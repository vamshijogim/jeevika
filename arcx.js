/* Arc extras (part of the Mana Illu family): badges on Me and an Explore deck on Path.
   Reads only what Arc already keeps on this phone (XP, streak, tasks, skills, focus, careers list).
   Saves only on this phone (key arcx1). Any error leaves Arc as it was. */
(function () {
  "use strict";
  var XKEY = "arcx1";
  var deckAt = 0;

  function X() { try { var o = JSON.parse(localStorage.getItem(XKEY) || "{}"); if (!o || typeof o !== "object" || Array.isArray(o)) o = {}; if (!o.ex || typeof o.ex !== "object" || Array.isArray(o.ex)) o.ex = {}; if (!o.seen || typeof o.seen !== "object" || Array.isArray(o.seen)) o.seen = {}; return o; } catch (e) { return { ex: {}, seen: {} }; } }
  function XS(o) { try { localStorage.setItem(XKEY, JSON.stringify(o)); } catch (e) {} }
  function has(n) { try { return typeof (0, eval)(n) !== "undefined"; } catch (e) { return false; } }
  function g(n) { try { return (0, eval)(n); } catch (e) { return undefined; } }
  function mk(t, a) { var e = document.createElement(t); if (a) for (var k in a) { if (k === "text") e.textContent = a[k]; else if (k === "cls") e.className = a[k]; else e.setAttribute(k, a[k]); } var kids = Array.prototype.slice.call(arguments, 2); (function put(list) { list.forEach(function (c) { if (c == null || c === false) return; if (Array.isArray(c)) put(c); else e.append(c.nodeType ? c : document.createTextNode(String(c))); }); })(kids); return e; }
  function say(t) { var f = g("toast"); if (typeof f === "function") try { f(t); } catch (e) {} }

  function num(v) { return typeof v === "number" && isFinite(v) ? v : 0; }
  function state() { var S = g("S"); return S && typeof S === "object" ? S : {}; }
  function streak() { var f = g("streakN"); try { return typeof f === "function" ? num(f()) : 0; } catch (e) { return 0; } }

  /* 8 badges, each from what Arc already counts */
  function badges() {
    var S = state(), sk = S.sk && typeof S.sk === "object" ? S.sk : {}, skills = Array.isArray(g("SKILLS")) ? g("SKILLS") : [];
    var tasksDone = (Array.isArray(S.tasks) ? S.tasks : []).filter(function (t) { return t && t.done; }).length;
    var mastered = skills.filter(function (s) { var x = sk[s.id]; return x && num(x.m) >= 0.8; }).length;
    var worlds = {}; skills.forEach(function (s) { var x = sk[s.id]; if (x && num(x.r) > 0) worlds[s.w] = 1; });
    var nW = Object.keys(worlds).length, W = g("WORLDS"), totW = W && typeof W === "object" ? Object.keys(W).length : 4;
    var xp = num(S.xp), str = streak(), foc = num(S.focus), grades = (Array.isArray(S.grades) ? S.grades : []).length;
    return [
      { id: "b1", e: "✨", n: "First spark", how: "Earn 50 XP", have: xp, need: 50 },
      { id: "b2", e: "🔥", n: "On fire", how: "Keep a 3-day streak", have: str, need: 3 },
      { id: "b3", e: "🗓️", n: "Week warrior", how: "Keep a 7-day streak", have: str, need: 7 },
      { id: "b4", e: "✅", n: "Planner pro", how: "Finish 5 tasks in Planner", have: tasksDone, need: 5 },
      { id: "b5", e: "🎯", n: "Skill master", how: "Master one skill (80%)", have: mastered, need: 1 },
      { id: "b6", e: "🌍", n: "World tour", how: "Practise in all " + totW + " worlds", have: nW, need: totW },
      { id: "b7", e: "⏱️", n: "Deep focus", how: "Finish 5 focus blocks", have: foc, need: 5 },
      { id: "b8", e: "💎", n: "Level up", how: "Earn 1,000 XP", have: xp, need: 1000 }
    ].map(function (b) { b.got = b.have >= b.need; return b; });
  }

  function badgeCard() {
    var B = badges(), got = B.filter(function (b) { return b.got; }).length, info = mk("p", { cls: "mu ax-info", "aria-live": "polite" }, "Tap a badge to see how to earn it.");
    var o = X(), fresh = B.filter(function (b) { return b.got && !o.seen[b.id]; });
    var grid = mk("div", { cls: "ax-grid" });
    B.forEach(function (b) {
      var btn = mk("button", { type: "button", cls: "ax-b" + (b.got ? " got" : ""), "aria-label": b.n + (b.got ? ", earned" : ", locked") },
        mk("span", { cls: "ax-e", "aria-hidden": "true" }, b.got ? b.e : "🔒"), mk("span", { cls: "ax-n" }, b.n));
      btn.addEventListener("click", function () { info.textContent = b.n + ": " + (b.got ? "earned. " : "") + b.how + (b.got ? "" : " (" + Math.min(b.have, b.need) + " of " + b.need + ")"); });
      grid.append(btn);
    });
    if (fresh.length) { fresh.forEach(function (b, i) { o.seen[b.id] = 1; if (i === 0) say("New badge: " + b.n); else setTimeout(function () { say("New badge: " + b.n); }, i * 2400); }); XS(o); }
    return [mk("h2", null, "Badges"), mk("div", { cls: "card ax-badges" }, mk("p", { cls: "mu", style: "margin-top:0" }, got + " of " + B.length + " earned"), grid, info)];
  }

  /* Explore deck over Arc's own careers list */
  function careers() { var C = g("CAREERS"); return Array.isArray(C) ? C.filter(function (c) { return c && c.n; }) : []; }
  function exploreCard() {
    var C = careers(); if (!C.length) return [];
    var o = X(), left = C.filter(function (c) { return !(c.n in o.ex); }), mine = C.filter(function (c) { return o.ex[c.n] === 1; });
    var box = mk("div", { cls: "card ax-deck", tabindex: "0", role: "group", "aria-label": "Explore careers" });
    function paint() {
      box.replaceChildren();
      var q = X(); left = C.filter(function (c) { return !(c.n in q.ex); }); mine = C.filter(function (c) { return q.ex[c.n] === 1; });
      if (deckAt >= left.length) deckAt = 0;
      if (!left.length) {
        box.append(mk("h3", null, "You've seen every career"), mk("p", { cls: "mu" }, mine.length + " you liked are below."));
        var sb = mk("button", { type: "button", cls: "btn s" }, "Shuffle back the Not nows");
        sb.addEventListener("click", function () { var z = X(); Object.keys(z.ex).forEach(function (k) { if (z.ex[k] !== 1) delete z.ex[k]; }); XS(z); deckAt = 0; paint(); try { box.focus(); } catch (e) {} });
        box.append(sb);
      } else {
        var c = left[deckAt];
        box.append(mk("p", { cls: "mu", style: "margin:0" }, (C.length - left.length + 1) + " of " + C.length),
          mk("div", { cls: "ax-body", "aria-live": "polite" }, mk("h3", null, c.n), c.path ? mk("p", { cls: "mu" }, c.path) : null, c.tip ? mk("p", null, c.tip) : null));
        var yes = mk("button", { type: "button", cls: "btn" }, "Interested"), no = mk("button", { type: "button", cls: "btn s" }, "Not now");
        yes.addEventListener("click", function () { vote(c, 1); });
        no.addEventListener("click", function () { vote(c, 0); });
        box.append(mk("div", { cls: "row", style: "margin-top:8px" }, yes, no));
      }
      if (mine.length) box.append(mk("p", { cls: "mu", style: "margin-bottom:4px" }, "My picks"), mk("div", { cls: "row" }, mine.map(function (m, i) {
        var b = mk("button", { type: "button", cls: "chip ax-pick", "aria-label": "Remove " + m.n + " from my picks" }, m.n + " ✕");
        b.addEventListener("click", function () { var z = X(); delete z.ex[m.n]; XS(z); paint(); var ch = box.querySelectorAll(".ax-pick"), nx = ch[Math.min(i, ch.length - 1)]; try { (nx || box).focus(); } catch (e) {} });
        return b;
      })));
    }
    function vote(c, v) { var z = X(); z.ex[c.n] = v; XS(z); if (v === 1) say("Saved to My picks"); paint(); try { box.focus(); } catch (e) {} }
    box.addEventListener("keydown", function (e) {
      var c = left[deckAt]; if (!c) return;
      if (e.key === "ArrowRight") { vote(c, 1); e.preventDefault(); } else if (e.key === "ArrowLeft") { vote(c, 0); e.preventDefault(); }
    });
    var x0 = null, y0 = null;
    box.addEventListener("touchstart", function (e) { var t = e.touches && e.touches[0]; x0 = t ? t.clientX : null; y0 = t ? t.clientY : null; }, { passive: true });
    box.addEventListener("touchend", function (e) { if (x0 == null) return; var t = e.changedTouches && e.changedTouches[0], dx = t ? t.clientX - x0 : 0, dy = t && y0 != null ? t.clientY - y0 : 0; x0 = y0 = null; var c = left[deckAt]; if (c && Math.abs(dx) > 50 && Math.abs(dx) > 1.5 * Math.abs(dy)) vote(c, dx > 0 ? 1 : 0); });
    paint();
    return [mk("h2", null, "Explore careers"), mk("p", { cls: "mu", style: "margin-top:-4px" }, "Swipe right or tap Interested. Swipe left for Not now."), box];
  }

  function css() {
    if (document.getElementById("ax-css")) return;
    var s = document.createElement("style"); s.id = "ax-css";
    s.textContent = ".ax-grid{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:8px}" +
      ".ax-b{min-height:72px;border-radius:14px;border:1px solid var(--ln,#333);background:transparent;color:inherit;font:inherit;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:4px;padding:6px 2px;cursor:pointer;opacity:.55}" +
      ".ax-b.got{opacity:1;border-color:var(--ac,#8b7bff);background:var(--acs,transparent)}.ax-e{font-size:24px;line-height:1}.ax-n{font-size:11px;text-align:center;line-height:1.2;overflow-wrap:anywhere}" +
      ".ax-deck{outline:none}.ax-deck:focus-visible{box-shadow:0 0 0 2px var(--ac,#8b7bff)}.ax-deck .btn{min-height:44px}" +
      "@media (max-width:360px){.ax-grid{grid-template-columns:repeat(2,minmax(0,1fr))}}" +
      "@media (prefers-reduced-motion:no-preference){.ax-body{animation:axIn .18s ease-out}@keyframes axIn{from{opacity:.3;transform:translateY(6px)}to{opacity:1;transform:none}}}";
    document.head.appendChild(s);
  }

  function addTo(name, make) {
    var V = g("V"); if (!V || typeof V[name] !== "function" || V[name].__ax) return;
    var f = V[name];
    var w = function () { var r = f.apply(this, arguments); try { var m = document.getElementById("main"); if (m && g("view") === name) { css(); make().forEach(function (n) { m.append(n); }); } } catch (e) {} return r; };
    w.__ax = true; V[name] = w;
  }

  try {
    addTo("me", badgeCard);
    addTo("path", exploreCard);
    var v = g("view"), V = g("V");
    if ((v === "me" || v === "path") && V && typeof V[v] === "function") V[v]();
  } catch (e) {}
  window.__arcx = { badges: badges, version: "arcx-1.0" };
})();
