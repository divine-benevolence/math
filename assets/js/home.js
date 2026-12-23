/* Home page: one string you can pull. It is drawn as the sum of its first 24 pure waves. */
(function () {
  'use strict';
  var V = window.V, C = window.C, R = C.range, PI = Math.PI, SM = innerWidth < 700, W = SM ? 540 : 1200, H = SM ? 560 : 470, XA = SM ? 34 : 70, XB = W - XA, Y = 168, N = 24, F0 = 196, SLOW = 180;
  addEventListener('DOMContentLoaded', function () {
    var box = document.getElementById('string'); if (!box) return;
    var st = { p: .2, h: 118, touch: 0 }, t0 = 0, raf = 0, drag = false, amp = [];
    var svg = V.svg(W, H, [], { role: 'img', 'aria-label': 'A string between two nails. Pull it with the finger or the mouse and let go.' }), sh = V.g(0, 0, []), str = V.path('M0 0', 'nof hs'), fing = V.dot(0, 0, 13, 'nl fg'), low = V.g(0, 0, []), hint = V.t(0, 0, 'pull me', 'lg m');
    var hit = V.rect(XA, 0, XB - XA, 318, '', { fill: 'transparent', style: 'cursor:grab;touch-action:pan-y' });
    svg.appendChild(V.line(XA, Y, XB, Y, 'gr')); [sh, str].forEach(function (e) { svg.appendChild(e); }); [XA, XB].forEach(function (x) { svg.appendChild(V.dot(x, Y, 9, 'nl')); }); [low, fing, hint, hit].forEach(function (e) { svg.appendChild(e); }); box.appendChild(V.h('div', { class: 'hstage' }, [svg]));
    var X = function (u) { return XA + (XB - XA) * u; };
    function modes() { return R(N, function (i) { var n = i + 1; return st.touch && n % st.touch ? 0 : C.pluck(st.p, n); }); }
    function corner(cl) { return [[XA, Y], [X(st.p), Y - st.h], [XB, Y]]; }
    function at(b, u, w, k) { var s = 0; for (var i = 0; i < N; i++) if (b[i]) s += b[i] * k(i + 1) * Math.cos((i + 1) * w) * Math.sin((i + 1) * PI * u); return s; }
    function pts(b, w, k) { return R(161, function (i) { return [X(i / 160), Y - st.h * at(b, i / 160, w, k)]; }); }
    function fan(b) { sh.textContent = ''; R(13, function (j) { sh.appendChild(V.path(V.poly(pts(b, j * PI / 12, function () { return 1; })), 'nof hf')); }); }
    var bars = R(12, function (i) { var x = SM ? 34 + (i % 6) * 81.2 : 70 + i * 90.4, g = V.g(x, SM && i > 5 ? 494 : 394, [V.dot(0, 0, 3.4, 'nl'), V.dot(66, 0, 3.4, 'nl'), V.t(33, SM ? 55 : 62, i + 1, 'm sm')]), a = V.path('M0 0', 'nof hm'), b = V.path('M0 0', 'nof hm lo'); g.appendChild(b); g.appendChild(a); low.appendChild(g); return function (v) { [a, b].forEach(function (e, q) { e.setAttribute('d', V.poly(R(41, function (k) { return [66 * k / 40, (q ? 1 : -1) * 34 * v * Math.sin((i + 1) * PI * k / 40)]; }))); }); }; });
    low.appendChild(V.t(XA, 338, 'What it is made of: its first twelve pure waves', '')); 
    function meter(b, k) { var m = Math.max.apply(null, amp.map(Math.abs)) || 1; bars.forEach(function (f, i) { f(Math.sqrt(Math.abs(b[i] * k(i + 1)) / m)); }); }
    var say = V.h('p', { class: 'ho-o', 'aria-live': 'polite' }, []);
    function tell(b) { var t = C.sum(b.map(function (v) { return v * v; })), a = Math.round(100 * b[0] * b[0] / t), z = R(12, function (i) { return Math.abs(Math.sin((i + 1) * PI * st.p)) < .05 ? i + 1 : 0; }).filter(Boolean); say.textContent = st.touch ? 'You touch it ' + (st.touch === 2 ? 'in the middle' : 'at one third') + '. Only the waves that stand still there go on, and the note sounds ' + (st.touch === 2 ? 'twice' : 'three times') + ' as high.' : 'Pulled at ' + Math.round(st.p * 100) + '% of its length. The first wave carries ' + a + '% of the squared height' + (z.length ? (z.length > 1 ? '. Numbers ' + z.slice(0, -1).join(', ') + ' and ' + z[z.length - 1] + ' are' : '. Number ' + z[0] + ' is') + ' missing or nearly so, because the finger pulls where the wave stands still.' : '. Pull closer to the nail and the sound gets sharper.'); }
    function hold() { cancelAnimationFrame(raf); raf = 0; amp = modes(); sh.textContent = ''; str.setAttribute('d', V.poly(corner())); fing.setAttribute('cx', X(st.p)); fing.setAttribute('cy', Y - st.h); fing.style.display = ''; hint.setAttribute('x', X(st.p)); hint.setAttribute('y', Y - st.h + (st.h > 0 ? -26 : 40)); hint.style.display = drag ? 'none' : ''; meter(amp, function () { return 1; }); tell(amp); }
    function go(sound) { amp = modes(); if (Math.abs(st.h) < 6) return hold(); fing.style.display = 'none'; hint.style.display = 'none'; fan(amp); tell(amp); if (sound) V.tone(amp, F0, 2.6); if (V.still) { str.setAttribute('d', V.poly(pts(amp, .5, function () { return 1; }))); meter(amp, function () { return 1; }); return; } t0 = performance.now(); cancelAnimationFrame(raf); raf = requestAnimationFrame(step); }
    function step(now) { var t = (now - t0) / 1000, k = function (n) { return Math.exp(-t * .28 * (1 + .22 * n)); }, w = 2 * PI * F0 / SLOW * t; str.setAttribute('d', V.poly(pts(amp, w, k))); meter(amp, k); sh.style.opacity = Math.max(.12, 1 - t / 6); if (t < 11 && !drag) raf = requestAnimationFrame(step); else if (!drag) { sh.style.opacity = 1; hold(); } }
    function ptr(e) { var m = svg.getScreenCTM().inverse(), q = new DOMPoint(e.clientX, e.clientY).matrixTransform(m); st.p = Math.max(.04, Math.min(.96, (q.x - XA) / (XB - XA))); st.h = Math.max(-126, Math.min(140, Y - q.y)); sh.style.opacity = 1; hold(); }
    hit.addEventListener('pointerdown', function (e) { drag = true; try { hit.setPointerCapture(e.pointerId); } catch (_) {} ptr(e); });
    hit.addEventListener('pointermove', function (e) { if (drag) ptr(e); });
    hit.addEventListener('pointerup', function () { if (drag) { drag = false; go(true); } }); hit.addEventListener('pointercancel', function () { drag = false; go(false); });
    var B = function (t, v) { return V.h('button', { type: 'button', role: 'radio', 'aria-checked': v === st.touch, on: { click: function (e) { st.touch = v; [].forEach.call(e.currentTarget.parentNode.children, function (x) { x.setAttribute('aria-checked', x === e.currentTarget); }); go(true); } } }, [t]); };
    box.appendChild(V.h('div', { class: 'ho-c' }, [V.h('button', { type: 'button', class: 'go', on: { click: function () { st.p = .04 + Math.random() * .92; st.h = 118; go(true); } } }, ['Pluck it somewhere']), V.h('span', {}, ['Touch it lightly']), V.h('div', { role: 'radiogroup', 'aria-label': 'Touch it lightly' }, [B('nowhere', 0), B('in the middle', 2), B('at one third', 3)])]));
    box.appendChild(say); box.appendChild(V.h('p', { class: 'ho-o sm' }, ['You see it ' + SLOW + ' times slower than you hear it. The small waves are drawn larger than they are, by the square root.'])); V._home = { st: st, go: go, hold: hold };
    hold();
  });
})();
