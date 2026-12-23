/* Feel good: food swaps, short guided workouts, sleep. No calories, no weight, no streak loss. Stays on this device. */
globalThis.FEEL_S = S; globalThis.FEEL_V = () => view;
(() => {
/* made from vibha/feel.js by tools/make_jeevika_copy.py: change it there */
const state = globalThis.FEEL_S, TODAY = today, STATUS_STATE = "", E = esc, mark = () => { if (!state.days.includes(today())) state.days.push(today()); };
const render = () => go(FEEL_V(), 1), topBar = t => ``;
const $ = id => document.getElementById(id), day = () => TODAY();
const F = () => { if (!state.feel || typeof state.feel !== "object" || Array.isArray(state.feel)) state.feel = {}; return state.feel; };
const T = () => { const f = F(), k = day(); if (!f[k]) f[k] = {}; return f[k]; };
const dow = () => new Date().getDay(), doy = () => Math.floor((new Date(new Date().toDateString()) - new Date(new Date().getFullYear(), 0, 0)) / 864e5);

/* craving -> swap that still tastes good */
const SWAPS = [
 ["Chips", "Roasted makhana or masala chana", "Same salty crunch, and it keeps you full longer.", "Warm 1 tsp ghee, add 2 handfuls of makhana, stir 5 minutes, then salt and chaat masala.", "Try roasted makhana for the same crunch", "s_chips"],
 ["Soda", "Fizzy lime water", "Still fizzy, still fun, and you choose how sweet.", "Sparkling water, half a lime, a pinch of salt and roasted cumin.", "Try fizzy lime water", "s_soda"],
 ["Instant noodles", "Noodles, upgraded", "Still noodles. The extras turn a snack into a real meal.", "Cook with peas, carrot and spinach. Add an egg or paneer. Use half the seasoning.", "Add an egg and veggies to the bowl", "s_noodles"],
 ["Pizza", "Two slices and a side", "You don't have to skip it. A side of protein or salad keeps you full.", "Have it with cucumber and tomato, or make a quick one on whole wheat roti with paneer.", "Have two slices with something fresh", "s_pizza"],
 ["Fries", "Crispy oven potatoes", "Crispy, salty, and you control the oil.", "Cut thin, toss with 1 tbsp oil and chili powder, bake at 425°F for about 25 minutes, turn once.", "Try crispy oven potatoes", "s_fries"],
 ["Ice cream", "Frozen mango yogurt", "Cold, creamy and sweet, with protein.", "Blend frozen mango with thick yogurt. Ready in 2 minutes.", "Try frozen mango yogurt", "s_ice"],
 ["Boba or frappe", "Iced chai at home", "All the flavor, and you decide how sweet.", "Strong chai, milk, ice, 1 tsp sugar. Earlier in the day is better for sleep.", "Try iced chai at home", "s_chai"],
 ["Chocolate", "Dark chocolate and nuts", "A few squares with almonds hits the spot and lasts.", "3 squares and a small handful of almonds. Sit down and enjoy it.", "Have a few dark squares with almonds", ""],
 ["Burger or fast food", "Build a better order", "Eating out is fine. One change makes it work better for you.", "Grilled over fried, add a salad or beans, and swap the soda for water.", "Get the burger, swap the soda for water", ""]
];
/* away from home, or no time to cook */
const EAT = {
 School: [["Grilled or baked main with fruit", "Add milk or water. It keeps you going until the last bell."], ["Bowl with beans or chicken, rice and salsa", "Beans and chicken fill you up for longer."], ["Trail mix or a granola bar from the machine", "It lasts longer than candy."], ["Roti roll and an apple from home", "Make it the night before. It fits in your bag."]],
 "Drive-thru": [["The burger you like, small fries and water", "Keep the part you want. One small change is enough."], ["Grilled chicken wrap or nuggets with fruit", "Same place, same speed, and you stay full."], ["Bean burrito or burrito bowl", "Ask for extra lettuce, salsa and guacamole."], ["Sub with egg, paneer or chicken and lots of veggies", "Pick the bread you like and fill it up."]],
 Home: [["Eggs on toast", "Ready in five minutes."], ["Yogurt rice with cucumber and peanuts", "No cooking if the rice is already made."], ["Peanut butter and banana on toast", "Sweet, filling and quick."], ["Leftover dal and rice", "Heat it until it is steaming, then add lemon."]]
};
/* one easy home plate for each meal, changes daily. The lists have different lengths, so the same day of the week does not repeat. */
const PLATE = {
 Breakfast: ["Egg bhurji with whole wheat toast", "Moong dal chilla with yogurt", "Vegetable upma with peanuts", "Idli with sambar and chutney", "Oats with milk, banana and nuts", "Paneer paratha with yogurt", "Ragi dosa with peanut chutney", "Boiled eggs, toast and fruit"],
 Lunch: ["Rajma, rice and salad", "Chicken wrap with veggies", "Dal, roti and sabzi", "Egg bhurji roti roll", "Chole with roti and cucumber", "Sambar rice with beans poriyal", "Paneer rice bowl with veggies", "Vegetable khichdi with yogurt", "Peanut lemon rice with a boiled egg"],
 Snack: ["Fruit and a handful of nuts", "Roasted makhana", "Sprouts chaat", "Yogurt with berries", "Boiled egg and an orange", "Hummus with carrots", "Peanut butter on apple slices", "Roasted chana and a banana", "Cheese and whole wheat crackers", "Corn chaat with lemon", "Yogurt smoothie with mango"],
 Dinner: ["Palak dal, rice and salad", "Grilled chicken, roti and sabzi", "Vegetable khichdi with yogurt", "Fish or tofu curry with rice and beans", "Whole wheat dosa with sambar", "Egg curry, roti and cabbage", "Mixed vegetable pulao with raita", "Paneer tikka, roti and salad", "Chicken curry with rice and salad", "Dal, roti and okra"]
};
const plate = (k, add) => PLATE[k][(doy() + (add || 0)) % PLATE[k].length];
const soakTomorrow = () => ["Lunch", "Dinner"].map(k => plate(k, 1)).find(d => /rajma|chole/i.test(d));

/* stick figure poses: head, neck, spine, hip, kneeL, footL, kneeR, footR, elbowL, handL, elbowR, handR */
const S = [100,30, 100,46, 100,68, 100,90, 93,119, 90,148, 107,119, 110,148, 86,66, 82,87, 114,66, 118,87];
const MOVES = {
 march: ["March in place", "Lift your knees, swing your arms.", [100,30, 98,46, 97,68, 96,90, 96,119, 94,148, 122,98, 119,127, 114,62, 124,46, 84,64, 78,84], [100,30, 98,46, 97,68, 96,90, 122,98, 119,127, 96,119, 94,148, 84,64, 78,84, 114,62, 124,46], 700, "", [100,32, 98,48, 97,69, 96,91, 93,120, 90,148, 101,120, 99,148, 93,69, 96,88, 102,69, 105,87]],
 squat: ["Squat to a chair", "Sit back as if a chair is behind you, then stand tall.", [101,30, 98,46, 97,68, 96,90, 98,119, 95,148, 100,119, 99,148, 102,67, 104,88, 102,67, 104,88], [110,62, 101,75, 90,94, 78,112, 107,119, 95,148, 109,119, 99,148, 121,82, 141,82, 121,82, 141,82], 1500],
 wall: ["Wall push-up", "Hands on a wall. Bend your elbows, then push away.", [119,38, 113,52, 106,73, 98,95, 90,122, 82,148, 92,122, 85,148, 136,57, 158,60, 136,57, 158,60], [143,46, 135,59, 124,79, 112,99, 97,124, 82,148, 99,124, 85,148, 140,81, 158,60, 140,81, 158,60], 1500, "wall"],
 bridge: ["Glute bridge", "On your back, feet flat. Lift your hips, squeeze, lower slowly.", [38,138, 54,142, 76,144, 98,145, 122,121, 128,148, 125,121, 132,148, 74,147, 94,148, 74,147, 94,148], [38,138, 54,142, 76,133, 98,121, 126,117, 128,148, 129,117, 132,148, 74,147, 94,148, 74,147, 94,148], 1600],
 lunge: ["Step-back lunge", "Big step back, bend both knees, stand. Switch legs each time. Hold a chair if you like.", [101,30, 98,46, 97,68, 96,90, 98,119, 95,148, 100,119, 99,148, 106,66, 100,84, 106,66, 100,84], [103,46, 101,62, 100,84, 99,106, 126,119, 122,148, 88,134, 60,145, 109,82, 102,99, 109,82, 102,99], 1600, "alt"],
 plank: ["Knee plank", "Knees down, body in one straight line. Breathe slowly.", [152,99, 138,107, 114,117, 90,130, 64,146, 36,142, 66,146, 38,142, 139,127, 139,148, 141,127, 143,148], [152,101, 138,109, 114,119, 90,131, 64,146, 36,142, 66,146, 38,142, 141,129, 139,148, 143,129, 143,148], 2200],
 jack: ["Jumping jacks", "No jump? Step out one side at a time.", S, [100,30, 100,46, 100,68, 100,90, 84,117, 70,148, 116,117, 130,148, 79,36, 86,14, 121,36, 114,14], 650],
 side: ["Side step", "Step side to side with your favorite song.", [82,30, 84,46, 85,68, 86,90, 76,119, 72,148, 90,119, 88,148, 68,60, 58,44, 98,64, 108,80], [118,30, 116,46, 115,68, 114,90, 110,119, 112,148, 124,119, 128,148, 102,64, 92,80, 132,60, 142,44], 750, "", [100,33, 100,49, 100,71, 100,93, 82,120, 72,148, 118,120, 128,148, 84,64, 76,80, 116,64, 124,80]],
 punch: ["Air punches", "Stand strong. Punch forward, one arm at a time.", [100,30, 98,46, 97,68, 96,92, 88,120, 78,148, 108,120, 114,148, 118,52, 140,48, 110,64, 112,48], [100,30, 98,46, 97,68, 96,92, 88,120, 78,148, 108,120, 114,148, 110,64, 112,48, 118,52, 140,48], 520],
 cat: ["Cat and cow", "Round your back up, then let it dip. Move with your breath.", [146,122, 130,110, 104,90, 80,108, 80,147, 54,148, 83,147, 57,148, 130,129, 130,148, 133,129, 134,148], [147,96, 130,108, 104,124, 80,106, 80,147, 54,148, 83,147, 57,148, 130,128, 130,148, 133,128, 134,148], 2600],
 child: ["Rest pose", "Sit back on your heels, arms long, forehead down.", [124,140, 111,134, 90,118, 70,128, 94,146, 62,148, 96,146, 64,148, 134,143, 156,148, 136,143, 158,148], [125,141, 112,136, 90,122, 70,130, 94,146, 62,148, 96,146, 64,148, 136,144, 160,148, 138,144, 162,148], 3000],
 fold: ["Forward fold", "Soft knees. Hang down, let your head be heavy. Roll up slowly.", [101,30, 98,46, 97,68, 96,90, 98,119, 95,148, 100,119, 99,148, 102,67, 104,88, 102,67, 104,88], [124,126, 116,112, 110,92, 92,88, 98,119, 95,148, 100,119, 99,148, 116,130, 114,146, 118,130, 118,146], 3000],
 heel: ["Heel raise", "Rise up on your toes, hold for one second, lower slowly. Touch a wall for balance.", S, [100,23, 100,39, 100,61, 100,83, 94,112, 92,143, 106,112, 108,143, 86,59, 82,80, 114,59, 118,80], 1100],
 leg: ["Side leg lift", "Stand tall and lift one leg out to the side. Switch legs each time.", S, [96,30, 97,46, 98,68, 99,90, 95,119, 93,148, 121,111, 143,130, 80,64, 70,82, 112,64, 124,80], 1300, "alt"],
 twist: ["Standing twist", "Hands at your chest. Turn side to side, slowly.", [92,30, 97,46, 99,68, 100,90, 91,119, 88,148, 109,119, 112,148, 78,60, 74,46, 104,64, 84,54], [108,30, 103,46, 101,68, 100,90, 91,119, 88,148, 109,119, 112,148, 96,64, 116,54, 122,60, 126,46], 1100],
 reach: ["Reach and bend", "Arms up, lean to one side, then the other.", [90,31, 94,46, 97,68, 100,90, 93,119, 90,148, 107,119, 110,148, 74,38, 60,20, 112,28, 100,8], [110,31, 106,46, 103,68, 100,90, 93,119, 90,148, 107,119, 110,148, 88,28, 100,8, 126,38, 140,20], 2400]
};
const WORK = {
 strong: { n: "Strong", d: "Squats, wall pushes and bridges.", w: 30, r: 12, m: ["march","squat","wall","bridge","lunge","plank","squat","wall","bridge","lunge","plank","reach"] },
 dance:  { n: "Dance", d: "Put on 2 songs and go.", w: 35, r: 10, m: ["march","side","jack","punch","side","march","jack","punch","side","march","reach"] },
 calm:   { n: "Calm", d: "Slow stretches for tired or stressed days.", w: 45, r: 6, m: ["reach","cat","child","cat","child","fold","reach"] }
};
const pick = () => dow() === 0 ? "calm" : dow() % 2 ? "strong" : "dance";
/* every 3 finished workouts add one new move, up to three */
const NEWM = ["heel", "leg", "twist"], lvl = () => Math.min(3, Math.floor((F().done || 0) / 3));
const plan = k => { const w = WORK[k]; if (!w || k === "calm") return w; const m = w.m.slice(); m.splice(-1, 0, ...NEWM.slice(0, lvl())); return Object.assign({}, w, { m }); };
const mins = k => Math.round((plan(k).m.length * (WORK[k].w + WORK[k].r)) / 60);

const svg = (id) => `<svg id="${id}" class="fl-fig" viewBox="20 0 160 158" role="img" aria-label="Moving figure showing the exercise"><line x1="24" y1="153" x2="176" y2="153" class="fl-floor"/><line class="fl-wall" x1="163" y1="16" x2="163" y2="153"/><path class="fl-b"/><path class="fl-a"/><circle class="fl-h" r="11"/></svg>`;
function draw(el, m, t, n) {
  let A = m[2], B = m[3], C = m[6], q = t; if (C) { if (t < .5) { B = C; q = t * 2; } else { A = C; q = t * 2 - 1; } }
  let p = A.map((v, i) => v + (B[i] - v) * q); if (m[5] === "alt" && n % 2) p = p.slice(0, 8).concat(p.slice(12, 16), p.slice(8, 12), p.slice(16));
  const g = i => p[i * 2].toFixed(1) + " " + p[i * 2 + 1].toFixed(1);
  const cx = 2 * p[4] - (p[2] + p[6]) / 2, cy = 2 * p[5] - (p[3] + p[7]) / 2;
  el.querySelector(".fl-b").setAttribute("d", `M${g(3)} L${g(4)} L${g(5)} M${g(1)} L${g(8)} L${g(9)}`);
  el.querySelector(".fl-a").setAttribute("d", `M${g(1)} Q${cx.toFixed(1)} ${cy.toFixed(1)} ${g(3)} L${g(6)} L${g(7)} M${g(1)} L${g(10)} L${g(11)}`);
  const h = el.querySelector(".fl-h"); h.setAttribute("cx", p[0]); h.setAttribute("cy", p[1] - 2);
  el.querySelector(".fl-wall").style.display = m[5] === "wall" ? "" : "none";
}
const ease = x => (1 - Math.cos(x * Math.PI * 2)) / 2, still = () => matchMedia("(prefers-reduced-motion:reduce)").matches;

/* a human voice for the coach and the food ideas (recorded clips in voice/, the device voice only if a clip is missing) */
const vkey = t => { let a = 0x811c9dc5, b = 0x1000193; for (let i = 0; i < t.length; i++) { const c = t.charCodeAt(i); a = Math.imul(a ^ c, 16777619) >>> 0; b = Math.imul(b ^ c, 2246822519) >>> 0; } return ("0000000" + a.toString(16)).slice(-8) + ("0000000" + b.toString(16)).slice(-8); };
const VBASE = new URL("voice/", (document.currentScript || {}).src || location.href).href, LNG = { ready: "Get ready.", rest: "Rest. Next up.", end: "Done. That counts. Nice work. Drink some water." };
let VS = null, VA = null, vt = 0;
try { fetch(VBASE + "index.json").then(r => r.json()).then(j => { VS = new Set(j.k); }).catch(() => {}); } catch (e) {}
function hush() { vt++; try { if (VA) VA.pause(); speechSynthesis.cancel(); } catch (e) {} }
function sayAll(L, end) {
  hush(); const my = vt; let i = 0; VA = VA || new Audio();
  (function step() { if (my !== vt) return; if (i >= L.length) return end && end(); const t = L[i++], k = vkey(t);
    if (VS && VS.has(k)) { VA.onended = step; VA.onerror = step; VA.src = VBASE + k + ".mp3"; VA.play().catch(() => {}); }
    else try { const u = new SpeechSynthesisUtterance(t); u.rate = .95; u.onend = step; speechSynthesis.speak(u); } catch (e) {} })();
}
const cue = m => `${m[0]}. ${m[1]}`, swapLine = s => `${s[1]}. ${s[2]}`, eatLine = x => `${x[0]}. ${x[1]}`;
const vlines = () => [...Object.values(LNG), ...Object.values(MOVES).map(cue), ...SWAPS.flatMap(s => [swapLine(s), s[3]]), ...Object.values(EAT).flat().map(eatLine)];
let LB = null;
function quiet() { hush(); if (LB) { delete LB.dataset.on; LB.textContent = "▶ Listen"; LB = null; } }
function listen(b, n) {
  if (b.dataset.on) return quiet(); quiet(); LB = b; b.dataset.on = 1; b.textContent = "■ Stop";
  const L = typeof n === "string" ? EAT[n].map(eatLine) : [swapLine(SWAPS[n]), SWAPS[n][3]]; sayAll(L, quiet);
  const my = vt, iv = setInterval(() => { if (LB !== b || my !== vt) return clearInterval(iv); if (!b.isConnected) { clearInterval(iv); quiet(); } }, 200); /* she left the page: stop */
}
document.addEventListener("click", e => { if (e.target.closest && e.target.closest("[data-cook]")) quiet(); }, true);
/* dishes that have cooking steps with moving pictures */
const COOK = [[/egg bhurji/i, "eggb"], [/chilla|dosa/i, "dosa"], [/upma/i, "upma"], [/^idli/i, "idli"], [/rajma/i, "rajma"], [/^chicken curry/i, "chicken"], [/chicken wrap|grilled chicken/i, "tikkac"], [/paneer rice bowl|paneer tikka/i, "tikka"], [/chole/i, "chana"], [/^dal|sambar rice|palak dal/i, "dal"], [/sprouts/i, "salad"], [/khichdi/i, "khichdi"], [/fish/i, "fishg"], [/egg curry/i, "egg"], [/pulao/i, "pulao"], [/smoothie/i, "s_ice"], [/^roasted makhana/i, "s_chips"]];
const cookBtn = d => { const k = window.VFCOOK && COOK.find(x => x[0].test(d)); return k ? `<button class="chip fl-ck" aria-label="How to make ${d}" ${VFCOOK.attr({ name: d, kind: k[1], kid: 1 })}>▶ How to make it</button>` : ""; };

/* guided workout */
let P = null, AC = null;
const mute = () => !!F().mute;
function beep(f) { if (mute()) return; try { AC = AC || new (window.AudioContext || window.webkitAudioContext)(); if (AC.state === "suspended") AC.resume(); const o = AC.createOscillator(), g = AC.createGain(); o.frequency.value = f; g.gain.setValueAtTime(.12, AC.currentTime); g.gain.exponentialRampToValueAtTime(.001, AC.currentTime + .25); o.connect(g).connect(AC.destination); o.start(); o.stop(AC.currentTime + .26); } catch (e) {} }
function start(k) {
  if (P) return; const w = plan(k); if (!w) return; quiet();
  const d = document.createElement("dialog"); d.className = "fl-dlg"; d.setAttribute("aria-label", w.n);
  d.innerHTML = `<div class="fl-top"><b>${w.n}</b><button class="fl-snd" id="flSnd"></button><button class="fl-x" aria-label="Close workout">×</button></div><div class="fl-seg">${w.m.map(() => "<i></i>").join("")}</div>${svg("flFig")}<div class="fl-lab" id="flLab" aria-live="polite"></div><div class="fl-name" id="flName"></div><div class="fl-cue" id="flCue"></div><div class="fl-time" id="flTime"></div><div class="fl-btns"><button class="m-btn" id="flPause">Pause</button><button class="m-btn alt" id="flSkip">Skip</button></div><div class="fl-safe">Pain or dizzy? Stop, sit and drink water.</div>`;
  document.body.append(d); d.showModal();
  const snd = () => { $("flSnd").textContent = mute() ? "Sound off" : "Sound on"; $("flSnd").setAttribute("aria-pressed", String(!mute())); }; snd(); $("flSnd").onclick = () => { F().mute = mute() ? 0 : 1; if (mute()) hush(); save(); snd(); };
  P = { k, w, d, i: 0, moved: 0, rest: true, left: 5, run: true, last: performance.now(), t0: performance.now(), first: true };
  d.querySelector(".fl-x").onclick = () => d.close();
  d.addEventListener("close", () => { const p = P; P = null; hush(); d.remove(); try { if (p.wl) p.wl.release(); } catch (e) {} if (p && p.moved >= 60) { F().done = (F().done || 0) + 1; tick("move", true); } redo("start"); });
  awake();
  $("flPause").onclick = () => { P.run = !P.run; if (!P.run) hush(); P.last = performance.now(); $("flPause").textContent = P.run ? "Pause" : "Keep going"; };
  $("flSkip").onclick = () => { if (P.rest) { P.rest = false; P.left = P.w.w; paint(); } else next(); };
  paint(); requestAnimationFrame(loop); beep(520);
}
function paint() {
  const m = MOVES[P.w.m[P.i]];
  $("flLab").textContent = P.rest ? (P.first ? "Get ready" : "Rest. Next up") : `Move ${P.i + 1} of ${P.w.m.length}`;
  $("flName").textContent = m[0]; $("flCue").textContent = m[1];
  P.d.classList.toggle("rest", P.rest);
  P.d.querySelectorAll(".fl-seg i").forEach((e, n) => e.className = n < P.i ? "on" : n === P.i && !P.rest ? "now" : "");
  draw($("flFig"), m, 0, 0);
  if (P.rest && !mute()) sayAll([P.first ? LNG.ready : LNG.rest, cue(m)]);
}
function next() { P.i++; if (P.i >= P.w.m.length) return done(); P.rest = true; P.first = false; P.left = P.w.r; paint(); beep(520); }
function done() {
  const ok = P.moved >= 60; P.fin = ok; P.end = true; P.run = false; const d = P.d, n = (F().done || 0) + 1, nw = ok && n % 3 === 0 && NEWM[n / 3 - 1], x = ok && STATUS_STATE === "ok" && target();
  d.innerHTML = `<div class="fl-done">${ok ? `<div class="fl-tick">✓</div>` : ""}<div class="fl-name">${ok ? "Done. That counts." : P.moved > 4 ? "Good start." : "No problem."}</div><div class="fl-cue">${ok ? "Nice work. Drink some water." : P.moved > 4 ? "Every bit counts." : "Come back when you have a few minutes."}</div>${nw ? `<div class="fl-new">New move next time: <b>${MOVES[nw][0]}</b></div>` : ""}${x ? `<div class="fl-new">Got 10 minutes? Do the next small step of <b>${E(x.s.t)}</b>.</div>` : ""}<div class="fl-btns">${x ? `<button class="m-btn" id="flNx">Show me the step</button>` : ""}<button class="m-btn ${x ? "alt" : ""}" id="flOk">Finish</button></div></div>`;
  $("flOk").onclick = () => d.close(); if (x) $("flNx").onclick = () => { d.addEventListener("close", () => setTimeout(() => { const a = document.querySelector(".fl-ap"); if (a) a.scrollIntoView({ block: "center" }); }, 60)); d.close(); };
  $(x ? "flNx" : "flOk").focus(); beep(780); if (ok && !mute()) sayAll([LNG.end]); else hush();
}
function loop(now) {
  if (!P || P.end) return;
  const m = MOVES[P.w.m[P.i]], dt = Math.min(1, (now - P.last) / 1000); P.last = now;
  if (P.run) { const b = Math.ceil(P.left); P.left -= dt; if (!P.rest) P.moved += dt; const a = Math.ceil(P.left); if (a !== b && a <= 3 && a > 0) beep(440); if (P.left <= 0) { if (P.rest) { P.rest = false; P.left = P.w.w; paint(); beep(660); } else { next(); if (!P || P.end) return; } } }
  { const c = (now - P.t0) / (m[4] * 2); if (P.run || still()) draw($("flFig"), m, still() ? 1 : ease(c), Math.floor(c)); }
  $("flTime").textContent = Math.max(0, Math.ceil(P.left)); requestAnimationFrame(loop);
}
/* keep the screen on while she moves */
async function awake() { try { if (P && navigator.wakeLock && document.visibilityState === "visible") { const w = await navigator.wakeLock.request("screen"); if (P) P.wl = w; else w.release(); } } catch (e) {} }
document.addEventListener("visibilitychange", () => { if (P) { P.last = performance.now(); awake(); } });
/* redraw, stay in place, keep the keyboard focus */
function redo(k) { const y = scrollY; render(); scrollTo(0, y); const e = k && document.querySelector(`[data-fk="${k}"]`); if (e) e.focus({ preventScroll: true }); }
/* small looping figure on the page */
function mini() { const el = $("flMini"); if (!el) return; const m = MOVES[WORK[ui.w].m[1]], t0 = performance.now(); let l = 0; const f = n => { if (!el.isConnected) return; if (n - l > 33 || still()) { l = n; const c = (n - t0) / (m[4] * 2); draw(el, m, still() ? 1 : ease(c), Math.floor(c)); } if (!still()) requestAnimationFrame(f); }; requestAnimationFrame(f); }

const ui = { s: -1, w: pick(), wake: "", at: "", d: {} };
/* sleep: until 6 PM the row is about last night, and it counts for yesterday */
const lastNight = () => new Date().getHours() < 18, yday = () => { const d = new Date(); d.setDate(d.getDate() - 1); return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0"); };
const box = k => { if (k !== "sleep" || !lastNight()) return T(); const f = F(), y = yday(); if (!f[y]) f[y] = {}; return f[y]; };
function tick(k, on) { quiet(); const t = box(k), v = on === undefined ? !t[k] : on; if (v && !t[k] && !t["x" + k]) { state.xp += 10; t["x" + k] = 1; mark(); toast({ eat: "Nice pick", move: "You moved today", sleep: lastNight() ? "Nice, phone away" : "Sleep well" }[k] + " · +10 XP"); } t[k] = v ? 1 : 0; save(); }
const GOAL = { eat: "One good swap", move: "Move your body", get sleep() { return lastNight() ? "Phone away last night?" : "Phone away, lights out"; } };
function week(back) { const o = [], d = new Date(); d.setDate(d.getDate() - ((d.getDay() + 6) % 7) - (back || 0)); for (let i = 0; i < 7; i++) { const k = d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0"), v = F()[k] || {}; o.push({ k, n: "MTWTFSS"[i], c: (v.eat ? 1 : 0) + (v.move ? 1 : 0) + (v.sleep ? 1 : 0) }); d.setDate(d.getDate() + 1); } return o; }
function rows() { const s = SWAPS[doy() % SWAPS.length], w = plan(pick());
  const sub = { eat: `Craving ${s[0].toLowerCase()}? ${s[4]}`, move: `${mins(pick())} minutes here, or a 20-minute walk`, sleep: lastNight() ? "Yes? Tick it, and yesterday's circle fills in" : "8 to 10 hours helps you focus" };
  return ["eat", "move", "sleep"].map(k => `<label class="fl-row"><input type="checkbox" data-fk="r${k}" ${box(k)[k] ? "checked" : ""} onchange="FEEL.tick('${k}');FEEL.redo('r${k}')"><span><b>${GOAL[k]}</b><span class="m-sub">${sub[k]}</span></span></label>`).join(""); }
function card() { return `<h2>Feel good today</h2><div class="card">${rows()}<div class="m-row"><button class="m-btn" data-fk="start" onclick="FEEL.start('${pick()}')">Start ${mins(pick())}-minute workout</button><button class="m-btn alt" onclick="go('feel')">Food, moves, sleep</button></div></div>`; }

function bed(v) { const [h, m] = v.split(":").map(Number), f = x => { x = (x + 1440) % 1440; const H = Math.floor(x / 60), M = x % 60; return ((H + 11) % 12 + 1) + ":" + String(M).padStart(2, "0") + (H < 12 ? " AM" : " PM"); }, t = h * 60 + m; return [f(t - 540), f(t - 570)]; }
const det = (k, title, body) => `<details class="fl-det" ${(ui.d[k] === undefined ? innerWidth >= 900 : ui.d[k]) ? "open" : ""} ontoggle="FEEL.det('${k}',this.open)"><summary>${title}</summary>${body}</details>`;
function view() {
  const w = week(), good = w.filter(x => x.c).length, lw = week(7).filter(x => x.c).length, n = F().done || 0, t = T(), W = plan(ui.w); ui.wake = ui.wake || F().wake || "06:45";
  let h = `<button class="back-btn" onclick="go('today')">‹ Today</button>` + topBar("Feel good");
  /* left: move, today, apply, sleep */
  h += `<div class="fl-cols"><div><div class="card fl-hero"><div class="fl-mv">${svg("flMini")}<div><div class="fl-big">${W.n} · ${mins(ui.w)} minutes</div><div class="m-sub">${W.d} No equipment.${n ? `<br><b>${n} workout${n > 1 ? "s" : ""} done so far.</b>` : ""}</div></div></div><button class="m-btn fl-go" data-fk="start" onclick="FEEL.start('${ui.w}')">Start</button><div class="fl-chips">${Object.keys(WORK).map(k => `<button class="chip" data-fk="w${k}" aria-pressed="${ui.w === k}" onclick="FEEL.work('${k}')">${WORK[k].n}</button>`).join("")}<button class="chip" data-fk="walk" onclick="FEEL.tick('move',true);FEEL.redo('rmove')" ${t.move ? "disabled" : ""}>${t.move ? "Moved today ✓" : "I walked or danced"}</button></div>${ui.w !== "calm" && lvl() < 3 ? `<div class="m-sub" style="margin-top:12px">${3 - n % 3} more workout${n % 3 === 2 ? "" : "s"} and you get a new move.</div>` : ""}</div>`;
  h += `<h2>Today</h2><div class="card"><div class="fl-week">${w.map(x => `<span class="${x.k === day() ? "t" : ""}"><i class="c${x.c}">${x.c === 3 ? "✓" : ""}</i>${x.n}</span>`).join("")}</div><div class="m-sub">${good ? `${good} good day${good > 1 ? "s" : ""} this week.` : box("sleep").sleep ? "Last night counts. Pick one more for today." : "Pick one small thing to start the week."}${lw ? ` Last week: ${lw}.` : ""}</div>${rows()}</div>`;
  h += apply();
  const b = bed(ui.wake);
  h += det("s", "Sleep", `<div class="card"><label class="fl-wake"><span><b>I wake up at</b></span><input type="time" data-fk="wake" value="${ui.wake}" onchange="FEEL.wake(this.value)"></label><div class="fl-bed"><div><div class="m-sub">Phone away</div><div class="fl-big">${b[1]}</div></div><div><div class="m-sub">Lights out</div><div class="fl-big">${b[0]}</div></div></div><div class="m-sub">That gives you 9 hours. Teens do best with 8 to 10.</div></div>`);
  h += `</div><div>`;
  /* right: food */
  h += `<h2>What are you craving?</h2><div class="card"><div class="fl-chips">${SWAPS.map((s, n) => `<button class="chip" data-fk="s${n}" aria-pressed="${ui.s === n}" onclick="FEEL.swap(${n})">${s[0]}</button>`).join("")}</div>${ui.s < 0 ? `<div class="m-sub" style="margin-top:10px">Tap one. You get something close that keeps you going longer.</div>` : (s => `<div class="fl-swap"><div class="fl-big">${s[1]}</div><p>${s[2]}</p><p><b>How:</b> ${s[3]}</p><div class="m-row"><button class="m-btn" onclick="FEEL.tick('eat',true);FEEL.redo('reat')" ${t.eat ? "disabled" : ""}>${t.eat ? "Done for today ✓" : "I'll have this"}</button><button class="m-btn alt" onclick="FEEL.listen(this,${ui.s})">▶ Listen</button>${s[5] && window.VFCOOK ? `<button class="m-btn alt" ${VFCOOK.attr({ name: s[1], kind: s[5], kid: 1 })}>Show me</button>` : ""}</div></div>`)(SWAPS[ui.s])}</div>`;
  h += `<h2>Where are you eating?</h2><div class="card"><div class="fl-chips">${Object.keys(EAT).map(k => `<button class="chip" data-fk="e${k}" aria-pressed="${ui.at === k}" onclick="FEEL.at('${k}')">${k}</button>`).join("")}</div>${ui.at ? `<div class="fl-swap">${EAT[ui.at].map(x => `<div class="fl-pick"><b>${x[0]}</b><span class="m-sub">${x[1]}</span></div>`).join("")}<div class="m-row"><button class="m-btn" onclick="FEEL.tick('eat',true);FEEL.redo('reat')" ${t.eat ? "disabled" : ""}>${t.eat ? "Done for today ✓" : "I'll have one of these"}</button><button class="m-btn alt" onclick="FEEL.listen(this,'${ui.at}')">▶ Listen</button></div></div>` : `<div class="m-sub" style="margin-top:10px">Quick picks for the lunch line, the drive-thru, or five minutes at home.</div>`}</div>`;
  const so = soakTomorrow(), now = ["Lunch", "Dinner"].some(k => /rajma|chole/i.test(plate(k)));
  h += det("p", "Easy plates for today", `<div class="card">${Object.keys(PLATE).map(k => `<div class="fl-meal"><span class="m-sub">${k}</span><b>${plate(k)}</b>${cookBtn(plate(k))}</div>`).join("")}${now ? `<div class="fl-note">Beans not soaked? Use a can. Rinse them first.</div>` : ""}${so ? `<div class="fl-note"><b>Tonight:</b> soak the beans for tomorrow. ${so}.</div>` : ""}<div class="fl-plate"><svg viewBox="0 0 64 64" aria-hidden="true"><circle cx="32" cy="32" r="30" class="p0"/><path d="M32 32V2a30 30 0 0 0 0 60z" class="p1"/><path d="M32 32V2a30 30 0 0 1 30 30z" class="p2"/><path d="M32 32h30a30 30 0 0 1-30 30z" class="p3"/></svg><div class="m-sub"><b class="k1">Half</b> vegetables and fruit, <b class="k2">a quarter</b> protein (dal, egg, paneer, chicken), <b class="k3">a quarter</b> rice or roti. Any food fits. Don't skip meals. Swap anything you can't eat.</div></div></div>`);
  h += `<div class="card fl-help"><b>Not feeling right?</b><div class="m-sub" style="margin-top:4px">If you're tired all the time, something in your body feels off, or food starts to stress you out, tell Mom or Dad. A doctor can really help, and it's not a bother.</div></div></div></div>`;
  { const w = document.createElement("div"); w.className = "fl-page"; w.innerHTML = h; show("Feel good", [w]); mini(); }
}
/* the one application that matters most this week, with its next small step */
const same = (a, b) => { a = String(a || "").toLowerCase(); b = String(b || "").toLowerCase(); return a.length > 5 && b.length > 5 && (a.includes(b.slice(0, 12)) || b.includes(a.slice(0, 12))); };
function target() {
  if (typeof STATUS_STATE === "undefined" || STATUS_STATE !== "ok") return null;
  const L = openItems().filter(s => dleft(s.d) >= 0), s = L.find(x => x.kind !== "aid") || L[0]; if (!s) return null;
  return { s, td: (STATUS.todos || []).find(t => !state.td[t.id] && t.who !== "Parents" && same(t.t, s.t)) };
}
function applyKeys() { const x = target(); return x ? { id: x.td && x.td.id, names: [x.s.t].concat(x.td ? [x.td.t] : []) } : { id: null, names: [] }; }
function apply() {
  if (STATUS_STATE !== "ok") return "";
  const x = target(), n = !x && oppList(STATUS.opps)[0];
  if (!x && !n) return "";
  if (!x) return `<h2>Apply this week</h2><div class="card fl-ap"><div class="fl-big">${E(n.t)}</div><div class="m-sub">${n.date ? "By " + fmtD(n.date) : "Open now"}${n.elig ? " · " + E(n.elig) : ""}</div><div class="m-row">${/^https:\/\//.test(n.url || "") ? `<a class="m-btn" href="${E(n.url)}" target="_blank" rel="noopener noreferrer">Open the page</a>` : ""}<button class="m-btn alt" onclick="go('status')">See all</button></div></div>`;
  const { s, td } = x, how = td && td.how || [], early = td && td.due && td.due < s.d && dleft(td.due) >= 0 ? td.due : "", d = dleft(early || s.d);
  let at = 0; try { at = ((JSON.parse(localStorage.getItem("quest.v1")) || {}).step || {})[td.id] || 0; } catch (e) {}
  const more = at < how.length, id = E(String(s.id)), url = td && /^https:\/\//.test(td.url || "") ? td.url : "";
  return `<h2>Apply this week</h2><div class="card fl-ap"><div class="fl-aph"><div class="fl-big">${E(s.t)}</div><span class="tag ${d <= 7 ? "soon" : ""}">${d === 0 ? "today" : d === 1 ? "tomorrow" : d + " days"}</span></div><div class="m-sub">${early ? `Aim for ${fmtD(early)}, due ${fmtD(s.d)}` : `Due ${fmtD(s.d)}`}${s.amt ? " · " + E(String(s.amt)) : ""}</div>
    ${how.length ? `<div class="fl-seg" style="margin-bottom:0" role="img" aria-label="${Math.min(at, how.length)} of ${how.length} steps done">${how.map((_, k) => `<i class="${k < at ? "on" : ""}"></i>`).join("")}</div><div class="fl-first">${more ? `<span class="m-sub">Step ${at + 1} of ${how.length}</span><div><b>${E(how[at])}</b></div>` : "<b>Every step is done. Send it.</b>"}</div>` : `<div class="m-sub" style="margin-top:8px">Set a 25-minute timer and do only the first part today.</div>`}
    <div class="m-row">${more ? `<button class="m-btn" data-fk="ap" onclick="QUEST.step('${E(String(td.id))}');FEEL.redo('ap')">Step done</button>` : `<button class="m-btn" data-fk="ap" onclick="FEEL.sent('${id}')">I sent it</button>`}${url ? `<a class="m-btn alt" href="${E(url)}" target="_blank" rel="noopener noreferrer">Open the page</a>` : `<button class="m-btn alt" onclick="go('aid')">Open it</button>`}${more ? `<button class="m-btn alt" onclick="FEEL.sent('${id}')">I sent it</button>` : ""}</div></div>`;
}
function sent(id) {
  const x = target(), td = x && String(x.s.id) === String(id) ? x.td : null, was = state.sch[id];
  state.sch[id] = Object.assign({}, sget(id), { st: "sub", subAt: new Date().toISOString() }); const ring = state.rings && state.rings.apply; if (state.rings) state.rings.apply = Math.min(1, (ring || 0) + 1); if (td) state.td[td.id] = true; state.xp += 50; mark(); save(); redo("ap");
  document.querySelectorAll(".fl-undo,.mw-toast").forEach(x => x.remove());
  const b = document.createElement("div"); b.className = "fl-undo"; b.setAttribute("role", "status"); b.innerHTML = `<span>Marked as sent. +50 XP</span><button>Undo</button>`; document.body.append(b);
  const tm = setTimeout(() => b.remove(), 9000);
  b.querySelector("button").onclick = () => { clearTimeout(tm); b.remove(); if (was) state.sch[id] = was; else delete state.sch[id]; if (td) delete state.td[td.id]; if (state.rings) state.rings.apply = ring; state.xp -= 50; save(); redo("ap"); };
  b.querySelector("button").focus({ preventScroll: true }); /* a second Enter must not send the next one */
}
V.feel = view;
{ const t0 = V.today; V.today = function () { t0(); const m = document.getElementById("main"); if (!m || !state.name) return; const w = document.createElement("div"); w.className = "fl-home"; w.innerHTML = card(); const h = [...m.children].find(x => x.classList.contains("sp-coach")); if (h) h.after(w); else m.append(w); }; }
if (state.name && FEEL_V() === "today") V.today();
window.FEEL = { tick, start, card, view, apply,
  redo, applyKeys, swap: n => { quiet(); ui.s = ui.s === n ? -1 : n; redo("s" + n); }, work: k => { ui.w = k; redo("w" + k); }, at: k => { quiet(); ui.at = ui.at === k ? "" : k; redo("e" + k); }, det: (k, o) => { ui.d[k] = o; },
  wake: v => { if (/^\d\d:\d\d$/.test(v)) { ui.wake = v; F().wake = v; save(); redo("wake"); } },
  sent, listen, lines: vlines };
const c = document.createElement("style"); c.textContent = `
.fl-page,.fl-home{grid-column:1/-1;min-width:0}.fl-page h2,.fl-home h2{margin:22px 2px 10px}.fl-page .card,.fl-home .card{margin:0 0 10px;text-align:left}.fl-page .m-sub,.fl-home .m-sub,.fl-dlg .m-sub{color:var(--mu);font-size:14px;line-height:1.45}
.fl-page .m-btn,.fl-home .m-btn,.fl-dlg .m-btn{border:0;border-radius:980px;background:var(--ac);color:#fff;font:inherit;font-size:16px;font-weight:650;padding:0 18px;min-height:44px;cursor:pointer}.fl-page .m-btn.alt,.fl-home .m-btn.alt,.fl-dlg .m-btn.alt{background:var(--s3);color:var(--tx)}.m-btn:disabled{opacity:.6}
.m-row{display:flex;flex-wrap:wrap;gap:10px;margin-top:12px}.fl-page .back-btn{border:0;background:none;color:var(--mu);font:inherit;font-weight:600;min-height:44px;padding:0;cursor:pointer}.fl-page .chip{flex:none;padding:8px 14px}.fl-page .m-sub,.fl-home .m-sub{font-weight:400}.fl-page label b,.fl-home label b{font-size:17px;color:var(--tx);font-weight:650}
#main:has(>.fl-page){display:block!important;columns:auto!important}.fl-page>.back-btn{display:block;margin:0 0 6px!important}
.fl-row{display:flex;gap:12px;align-items:flex-start;padding:11px 0;min-height:44px;cursor:pointer;border-bottom:1px solid var(--ln)}.fl-row:last-of-type{border-bottom:0}.fl-row input{width:24px;height:24px;flex:none;margin:1px 0 0;accent-color:var(--ac)}.fl-row span{min-width:0}.fl-row b,.fl-row .m-sub{display:block}
.fl-big{font-size:20px;font-weight:700;letter-spacing:-.02em;line-height:1.25}.fl-chips{display:flex;flex-wrap:wrap;gap:8px}.fl-chips .chip{min-height:44px;font:inherit;font-size:15px;cursor:pointer}.fl-chips .chip[aria-pressed=true]{background:var(--acs);border-color:var(--ac);color:var(--tx)}
.fl-swap{margin-top:14px;padding:16px;border-radius:14px;background:var(--s2)}.fl-swap p{margin:8px 0;line-height:1.5}.fl-swap .m-btn{margin-top:6px}
.fl-ck{grid-column:2;justify-self:start;min-height:44px;font:inherit;font-size:15px;font-weight:600;cursor:pointer}.ck-d{background:var(--s1)!important;color:var(--tx)!important}.ck-d h2{text-transform:none!important;letter-spacing:-.01em!important;color:var(--tx)!important;font-size:21px!important}.ck-d button.go{background:var(--ac)!important}.ck-d .ck-dots .on{background:var(--ac)!important}.fl-meal{display:grid;grid-template-columns:92px 1fr;gap:10px;padding:11px 0;border-bottom:1px solid var(--ln)}.fl-plate{display:flex;gap:14px;align-items:center;margin-top:14px}.fl-plate svg{width:64px;flex:none}.fl-plate .p0{fill:var(--s3)}.fl-plate .p1{fill:#34c759}.fl-plate .p2{fill:#ff9f0a}.fl-plate .p3{fill:#64d2ff}.k1{color:#34c759}.k2{color:#ff9f0a}.k3{color:#64d2ff}
.fl-mv{display:flex;gap:16px;align-items:center;margin-top:14px}.fl-mv .fl-fig{width:132px;flex:none}.fl-mv>div{min-width:0;flex:1}
.fl-fig{display:block;background:var(--s2);border-radius:16px}.fl-fig path{fill:none;stroke-width:8;stroke-linecap:round;stroke-linejoin:round}.fl-a{stroke:var(--ac)}.fl-b{stroke:var(--ac);opacity:.45}.fl-h{fill:var(--ac)}.fl-floor,.fl-wall{stroke:var(--mu);stroke-width:2;opacity:.5}
.fl-wake{display:flex;justify-content:space-between;align-items:center;gap:12px}.fl-wake input{background:var(--s2);color:var(--tx);border:1px solid var(--ln);border-radius:12px;font:inherit;font-size:17px;padding:10px 12px;min-height:44px;color-scheme:dark}.fl-bed{display:grid;grid-template-columns:1fr 1fr;gap:12px;margin:14px 0}.fl-bed>div{background:var(--s2);border-radius:14px;padding:12px 14px}
.fl-week{display:flex;justify-content:space-between;max-width:420px;margin-bottom:10px}.fl-week span{display:flex;flex-direction:column;align-items:center;gap:6px;font-size:13px;color:var(--mu)}.fl-week .t{color:var(--tx);font-weight:700}.fl-week i{width:32px;height:32px;border-radius:50%;background:var(--s3);display:grid;place-items:center;font-style:normal;color:#000;font-weight:800}.fl-week .t i{box-shadow:0 0 0 2px var(--ac)}.fl-week .c1{background:color-mix(in srgb,#34c759 35%,var(--s3))}.fl-week .c2{background:color-mix(in srgb,#34c759 65%,var(--s3))}.fl-week .c3{background:#34c759}
#app .quick-chip{max-width:100%;white-space:normal}.fl-undo{position:fixed;left:50%;transform:translateX(-50%);bottom:calc(96px + env(safe-area-inset-bottom));z-index:60;display:flex;align-items:center;gap:14px;background:var(--s3);color:var(--tx);border-radius:14px;padding:6px 8px 6px 16px;box-shadow:0 8px 28px rgba(0,0,0,.5);white-space:nowrap}.fl-undo button{min-height:44px;padding:0 14px;border:0;border-radius:10px;background:none;color:var(--ac);font:inherit;font-weight:700;cursor:pointer}.fl-aph{display:flex;justify-content:space-between;gap:10px;align-items:flex-start}.fl-aph .tag{flex:none}.fl-first{margin-top:10px;padding:12px 14px;border-radius:14px;background:var(--s2)}.fl-ap a.m-btn{text-decoration:none;display:inline-flex;align-items:center}
.fl-dlg{width:100vw;max-width:none;height:100dvh;max-height:none;margin:0;border:0;padding:max(14px,env(safe-area-inset-top)) 20px max(18px,env(safe-area-inset-bottom));box-sizing:border-box;background:#000;color:var(--tx);text-align:center;overflow:auto}.fl-dlg[open]{display:flex;flex-direction:column;align-items:center;justify-content:center}.fl-dlg>*{width:100%;max-width:440px}
.fl-top{display:flex;justify-content:space-between;align-items:center;font-size:17px}.fl-x{width:44px;height:44px;border:0;border-radius:50%;background:var(--s2);color:var(--tx);font-size:24px;line-height:1;cursor:pointer}.fl-seg{display:flex;gap:4px;margin:10px 0 14px}.fl-seg i{flex:1;height:4px;border-radius:2px;background:var(--s3)}.fl-seg .on{background:var(--ac)}.fl-seg .now{background:var(--ac);opacity:.55}
.fl-snd{margin-left:auto;margin-right:8px;min-height:44px;padding:0 14px;border:0;border-radius:22px;background:var(--s2);color:var(--mu);font:inherit;font-size:14px;cursor:pointer}.fl-dlg .fl-fig{max-height:38dvh}.fl-dlg.rest .fl-fig{opacity:.55}.fl-lab{color:var(--mu);font-size:15px;margin-top:14px}.fl-name{font-size:28px;font-weight:700;letter-spacing:-.02em}.fl-cue{color:var(--mu);font-size:16px;line-height:1.4;min-height:44px;margin-top:4px}.fl-time{font-size:64px;font-weight:700;font-variant-numeric:tabular-nums;line-height:1.1}.fl-dlg.rest .fl-time{color:var(--mu)}.fl-btns{display:flex;gap:10px;justify-content:center;margin-top:10px}.fl-safe{color:var(--mu);font-size:13px;margin-top:14px}.fl-tick{width:84px;height:84px;border-radius:50%;background:#34c759;color:#000;font-size:44px;font-weight:800;display:grid;place-items:center;margin:0 auto 18px}
:root{color-scheme:dark}#mw .cx-card{background:var(--s1);color:var(--tx);border-radius:18px}#mw .cx-card p{color:var(--mu)}#mw .cx-chip{background:var(--s2);border-color:var(--ln);color:var(--tx);min-height:44px}#mw .cx-chip small{color:var(--ac)}#mw .cx-chip.done{background:color-mix(in srgb,#34c759 18%,var(--s2));border-color:#34c759}
.app .mw-chip,.app .mg-more button,.app .back-btn,.app .nl-a{min-height:44px!important}
@media(max-width:899px){#mw .cx-chips{flex-wrap:nowrap;overflow-x:auto;margin:0 -16px;padding:0 16px 4px;scrollbar-width:none}#mw .cx-chip{flex:none}}
@media(max-height:560px) and (min-width:560px){.fl-dlg[open]{display:grid;grid-template-columns:42% 1fr;column-gap:24px;align-content:center;justify-content:normal}.fl-dlg>*{max-width:none}.fl-top,.fl-seg,.fl-done{grid-column:1/-1}.fl-dlg .fl-fig{grid-row:3/9;max-height:64dvh;align-self:center}.fl-time{font-size:36px}.fl-lab,.fl-safe{margin-top:4px}.fl-cue{min-height:0}}
body:has(#fl-top) .kk-fab,body[data-nofab] .kk-fab{display:none!important}.cu-all>summary{min-height:44px;display:flex;align-items:center;cursor:pointer;font-weight:700}body:has(#fl-top) .kk-fab,body:has(.fl-week) .kk-fab{display:none}.bn1{padding:14px 16px;border-radius:18px;background:var(--grad-hero);margin-bottom:10px;cursor:pointer}.bn1 b{font-size:20px;letter-spacing:-.02em}.bn1 .bar{margin:8px 0 6px}@media(min-width:900px){nav.tabs button,nav#nav button{min-height:44px!important}}
@media(max-height:560px) and (max-width:559px){.fl-dlg[open]{justify-content:flex-start}.fl-time{font-size:40px}}
html,body,body *{overflow-anchor:none!important}
.fl-cols{column-span:all}.fl-cols h2{font-size:20px!important;font-weight:700!important;letter-spacing:-.02em!important;text-transform:none!important;color:var(--tx)!important;margin:22px 2px 10px!important}.fl-cols>div{min-width:0}.fl-cols>div:first-child>.card:first-child{margin-top:0}@media(min-width:900px){.fl-cols{display:grid;grid-template-columns:1fr 1fr;gap:28px;align-items:start}.fl-cols>div+div>h2:first-child{margin-top:0!important}}
.fl-hero .fl-mv{margin-top:0}.fl-go{width:100%;min-height:54px!important;font-size:18px!important;margin:16px 0 12px}.fl-new{margin:14px auto 0;padding:12px 16px;border-radius:14px;background:var(--s2);font-size:16px;line-height:1.4}.fl-new+.fl-btns{margin-top:18px}.fl-note{margin-top:12px;padding:12px 14px;border-radius:14px;background:var(--s2);line-height:1.4}
.fl-pick{padding:10px 0;border-bottom:1px solid var(--ln)}.fl-pick b,.fl-pick .m-sub{display:block}.fl-pick:first-child{padding-top:0}
.fl-det{margin:22px 0 10px}.fl-det>summary{display:flex;align-items:center;justify-content:space-between;min-height:48px;padding:0 2px;font-size:20px;font-weight:700;letter-spacing:-.02em;cursor:pointer;list-style:none}.fl-det>summary::-webkit-details-marker{display:none}.fl-det>summary:after{content:"";width:9px;height:9px;margin-right:6px;border-right:2.5px solid var(--mu);border-bottom:2.5px solid var(--mu);transform:rotate(45deg)}.fl-det[open]>summary:after{transform:rotate(225deg)}
.fl-week .c0{box-shadow:inset 0 0 0 1.5px #c4c4cc}.fl-week .c1{background:#8fdba6}.fl-week .c2{background:#46b368}.fl-week .c3{background:#1b7f3b}.fl-week .t i{box-shadow:0 0 0 2px var(--s1),0 0 0 4px var(--ac)}.fl-tick{background:#1b7f3b;color:#fff}.fl-undo button{color:#9ecbff!important}.fl-swap .m-btn.alt{background:var(--s1)!important;box-shadow:inset 0 0 0 1px #b9b9c2!important;margin-top:0}.fl-swap .m-btn{margin-top:0}
.fl-cols .m-btn:disabled,.fl-cols .chip:disabled{background:#dcefe2!important;color:#14602c!important;opacity:1!important;cursor:default}
.fl-dlg{background:#fff!important}.fl-plate .p0,.fl-seg i{fill:var(--s3)}.fl-undo{background:#1d1d1f!important;color:#fff!important}.fl-week i{color:#fff!important}.fl-wake input{color-scheme:light!important}.k1{color:#1b7f3b!important}.k2{color:#8f5200!important}.k3{color:#0b6b87!important}`; document.head.append(c);
/* Today: apply, catch up and feel good come straight after the banner, also when another card arrives later */
let GRP = [];
function up() { const b = document.querySelector("#app .bn1"), n = $("fl-now"); if (!b) return; if (n) { GRP = [...n.children]; n.remove(); } const g = GRP.filter(x => x.isConnected || n); if (g.length && b.nextElementSibling !== g[0]) b.after(...g); }
const rt = window.renderToday; if (typeof rt === "function") { window.renderToday = function () { const x = rt.apply(this, arguments); up(); return x; }; new MutationObserver(up).observe($("app"), { childList: true }); }
if (state.view === "feel" || state.view === "today") render();
})();
