/* Mana Shield: the only way this app talks to an outside service.
   Like a payment token: the real details stay on this device; the outside
   service only ever sees stand-ins such as [STUDENT] or [CITY].
   1. Block: personal numbers, emails, addresses, status/health/money words -> nothing is sent.
   2. Swap: private words (set by the app at run time, never stored in this file) -> stand-ins.
   3. Check: if any private word is still there, nothing is sent.
   4. Send: only to hosts on the allow list.
   5. Restore: stand-ins in the answer are swapped back on this device.
   6. Log: every send or block is kept on this device (last 50), so a parent can see what left. */
(function () {
  "use strict";
  var ALLOW = ["text.pollinations.ai", "en.wikipedia.org"];
  var LOGKEY = "shield.log";
  var priv = [];   // [{real, as}] in memory only

  var BLOCK = [
    [/\S+@\S+\.\S+/, "an email address"],
    [/(^|[^\d.,])\d{7,}(?![\d.,])/, "a long number"],
    [/\(?\b\d{3}\)?[\s.-]\d{3}[\s.-]\d{4}\b/, "a phone number"],
    [/\b\d{3}-\d{2}-\d{4}\b/, "an ID number"],
    [/\b\d+\s+\w+(\s\w+)?\s(st|street|ave|avenue|dr|drive|ln|lane|rd|road|blvd|ct|court|way|pkwy|cir)\b/i, "a street address"],
    [/^(?=[\s\S]*\b(my|our|i|i'm|im|we|me|us|mine|dad|mom|father|mother|family|sister|parents?)\b)[\s\S]*\b(visa|l-?1a?|l-?2s?|h-?1b|f-?1|uscis|i-?94|i-?140|i-?485|i-?797|ead|cspa|green ?card|immigra\w*|citizen\w*|deport\w*|asylum|passport|work (permit|authori\w*)|ssn|social security|a-?number)\b/i, "visa or status words about you or your family"],
    [/\b(my|i have|i'm on|i am on|i take|i'm taking|dad's|mom's|sister's)\s+(\w+\s+)?(diagnos\w*|medicat\w*|medicine|meds|prescription|blood pressure|therap\w*|doctor|disorder|illness|allerg\w*)\b/i, "personal health words"],
    [/\b(my|our|dad's|mom's|family)\s+(\w+\s+)?(salary|income|bank|account|credit card|debit card|pin|password|tax return|loan)\b/i, "money or account words"],
    [/\b(my|our)\s+(mom|mum|dad|mother|father|sister|brother|parents?|family|grand\w+|uncle|aunt)('s)?\s+(is|are|was|were|has|have|had|got|lost|left|moved|moving|works?|worked|earns?|makes?)\b/i, "family details"], [/\b(we('re| are)? (moving|moved|relocat\w*|going back)|we (live|lived) (at|on|in))\b/i, "where you live or are moving"], [/\b(i|i'm|im|she|he|mom|dad|my \w+)\s+(has|have|had|is|am|was|got)\s+(\w+\s+)?(anxiety|depress\w*|adhd|autis\w*|diabet\w*|asthma|cancer|seizure\w*|eating disorder|panic attacks?|ocd|bipolar|pregnan\w*)\b/i, "personal health details"], [/\bpassword|passcode\b/i, "a password"]
  ];

  function esc(s) { return s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"); }

  function setPrivate(list) {
    var seen = {};
    priv = (list || []).filter(function (p) {
      if (!p || !p.real || String(p.real).trim().length < 3) return false;
      var k = String(p.real).toLowerCase();
      if (seen[k]) return false; seen[k] = 1; return true;
    }).map(function (p) { return { real: String(p.real).trim(), as: p.as || "[PRIVATE]" }; })
      .sort(function (a, b) { return b.real.length - a.real.length; });   // longest first
  }

  function wrap(text, own) {   // own = text the app wrote itself: swap only, no word blocks
    var t = String(text || "");
    if (!own) for (var i = 0; i < BLOCK.length; i++) if (BLOCK[i][0].test(t)) return { ok: false, why: BLOCK[i][1] };
    var used = {};
    priv.forEach(function (p) {
      var re = new RegExp("\\b" + esc(p.real) + "('s)?\\b", "gi");
      if (re.test(t)) { used[p.as] = used[p.as] || p.real; t = t.replace(re, function (m, s) { return p.as + (s || ""); }); }
    });
    var low = t.toLowerCase();
    for (var j = 0; j < priv.length; j++) if (low.indexOf(priv[j].real.toLowerCase()) >= 0) return { ok: false, why: "a private word" };
    return { ok: true, text: t, map: used };
  }

  function restore(text, map) {
    var t = String(text || "");
    Object.keys(map || {}).forEach(function (tok) { t = t.split(tok).join(map[tok]); });
    return t;
  }

  function log(host, what, result) {
    try {
      var L = JSON.parse(localStorage.getItem(LOGKEY) || "[]");
      L.unshift({ at: new Date().toISOString(), host: host, sent: String(what || "").slice(0, 300), result: result });
      localStorage.setItem(LOGKEY, JSON.stringify(L.slice(0, 50)));
    } catch (e) {}
  }
  function getLog() { try { return JSON.parse(localStorage.getItem(LOGKEY) || "[]"); } catch (e) { return []; } }

  /* ask(host, parts, build): parts = {sys, q}; both are checked and swapped.
     build(sysText, qText) returns the full https URL. Returns {ok, text} or {ok:false, why}. */
  async function ask(host, parts, build, opts) {
    if (ALLOW.indexOf(host) < 0) { log(host, parts.q, "blocked: host not allowed"); return { ok: false, why: "that service is not allowed" }; }
    var a = wrap(parts.sys, true), b = wrap(parts.q);
    if (!a.ok || !b.ok) { var why = (!b.ok ? b : a).why; log(host, "(not sent)", "blocked: " + why); return { ok: false, why: why }; }
    var url = build(a.text, b.text);
    if (new URL(url).hostname !== host) { log(host, "(not sent)", "blocked: wrong host"); return { ok: false, why: "wrong service" }; }
    log(host, b.text, "sent");
    passes[url] = 1;
    var res = await fetch(url, Object.assign({ credentials: "omit", referrerPolicy: "no-referrer" }, opts || {}));
    var txt = await res.text();
    var map = Object.assign({}, a.map, b.map);
    priv.forEach(function (p) { if (!map[p.as]) map[p.as] = p.real; });
    return { ok: true, text: restore(txt, map) };
  }

  /* GUARD: every app that loads this file can only talk to its own site, the family's own Apps Script server
     (which runs the server-side Mana Shield), and font files. Anything else is stopped unless it came from Shield.ask. */
  var HOME = [location.host, "script.google.com", "script.googleusercontent.com", "fonts.googleapis.com", "fonts.gstatic.com"];
  var passes = {};
  function okUrl(u) {
    var h; try { h = new URL(String(u), location.href).host; } catch (e) { return false; }
    if (HOME.indexOf(h) >= 0) return true;
    if (passes[String(u)]) { delete passes[String(u)]; return true; }
    log(h, "(not sent)", "blocked: not through Mana Shield"); return false;
  }
  var realFetch = window.fetch.bind(window);
  window.fetch = function (input, init) {
    var u = typeof input === "string" ? input : (input && input.url) || String(input);
    if (!okUrl(u)) return Promise.reject(new Error("Mana Shield stopped a call to an outside service"));
    return realFetch(input, init);
  };
  var realOpen = XMLHttpRequest.prototype.open;
  XMLHttpRequest.prototype.open = function (m, u) { if (!okUrl(u)) throw new Error("Mana Shield stopped a call to an outside service"); return realOpen.apply(this, arguments); };
  if (navigator.sendBeacon) { var realBeacon = navigator.sendBeacon.bind(navigator); navigator.sendBeacon = function (u, d) { return okUrl(u) ? realBeacon(u, d) : false; }; }

  window.Shield = { setPrivate: setPrivate, wrap: wrap, restore: restore, ask: ask, log: getLog, allow: ALLOW.slice() };
})();
