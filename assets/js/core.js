/* Pure arithmetic of the labs, the Big Picture and the Formula Board. No drawing. Tested by tools/test_core.js. */
(function (root) {
  'use strict';
  var C = {}, PI = Math.PI, TAU = 2 * PI;
  C.sum = function (a) { return a.reduce(function (x, y) { return x + y; }, 0); };
  C.range = function (n, f) { var o = []; for (var i = 0; i < n; i++) o.push(f ? f(i) : i); return o; };
  C.rng = function (seed) { var a = seed >>> 0; return function () { a |= 0; a = a + 0x6D2B79F5 | 0; var t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; };
  C.gauss = function (r) { return Math.sqrt(-2 * Math.log(1 - r())) * Math.cos(TAU * r()); };
  C.simpson = function (f, a, b, n) { n = n || 400; var h = (b - a) / n, s = f(a) + f(b); for (var i = 1; i < n; i++) s += f(a + i * h) * (i % 2 ? 4 : 2); return s * h / 3; };

  /* ---- complex numbers are pairs [x, y] ---- */
  var c = C.c = {
    add: function (a, b) { return [a[0] + b[0], a[1] + b[1]]; }, sub: function (a, b) { return [a[0] - b[0], a[1] - b[1]]; },
    mul: function (a, b) { return [a[0] * b[0] - a[1] * b[1], a[0] * b[1] + a[1] * b[0]]; }, div: function (a, b) { var d = b[0] * b[0] + b[1] * b[1]; return [(a[0] * b[0] + a[1] * b[1]) / d, (a[1] * b[0] - a[0] * b[1]) / d]; },
    abs: function (a) { return Math.hypot(a[0], a[1]); }, arg: function (a) { return Math.atan2(a[1], a[0]); }, exp: function (a) { var e = Math.exp(a[0]); return [e * Math.cos(a[1]), e * Math.sin(a[1])]; }, pol: function (r, t) { return [r * Math.cos(t), r * Math.sin(t)]; }
  };

  /* ---- differential equations ---- */
  C.rk4 = function (f, t, y, h) { var a = function (p, q, s) { return p.map(function (v, i) { return v + s * q[i]; }); }, k1 = f(t, y), k2 = f(t + h / 2, a(y, k1, h / 2)), k3 = f(t + h / 2, a(y, k2, h / 2)), k4 = f(t + h, a(y, k3, h)); return y.map(function (v, i) { return v + h / 6 * (k1[i] + 2 * k2[i] + 2 * k3[i] + k4[i]); }); };
  C.solve = function (f, y0, T, n) { var h = T / n, y = [].concat(y0), o = [[0].concat(y)]; for (var i = 0; i < n; i++) { y = C.rk4(f, i * h, y, h); o.push([(i + 1) * h].concat(y)); } return o; };
  C.euler = function (f, y0, T, h) { var y = y0, o = [[0, y]], t = 0, n = Math.round(T / h + 1e-9); for (var i = 0; i < n; i++) { y += h * f(t, y); t = (i + 1) * h; o.push([t, y]); } return o; };
  /* x'' + 2 z x' + x = cos(r t) : size of the steady swing */
  C.resonance = function (z, r) { return 1 / Math.hypot(1 - r * r, 2 * z * r); };
  C.release = function (z, t) { if (z < 1) { var w = Math.sqrt(1 - z * z); return Math.exp(-z * t) * (Math.cos(w * t) + z / w * Math.sin(w * t)); } if (z === 1) return Math.exp(-t) * (1 + t); var s = Math.sqrt(z * z - 1), a = -z + s, b = -z - s; return (a * Math.exp(b * t) - b * Math.exp(a * t)) / (a - b); };
  /* ringing after one blow: x'' + 2 z x' + x = delta(t) */
  C.ring = function (z, t) { if (t < 0) return 0; var w = Math.sqrt(1 - z * z); return Math.exp(-z * t) * Math.sin(w * t) / w; };

  /* ---- 2 x 2 matrices as [a, b, c, d] ---- */
  C.det2 = function (m) { return m[0] * m[3] - m[1] * m[2]; };
  C.ap2 = function (m, v) { return [m[0] * v[0] + m[1] * v[1], m[2] * v[0] + m[3] * v[1]]; };
  C.eig2 = function (m) {
    var p = m[0] + m[3], q = C.det2(m), D = p * p - 4 * q, s = Math.sqrt(Math.abs(D)) / 2; if (D < -1e-12) return { p: p, q: q, D: D, re: p / 2, im: s, real: false, vec: [] };
    var l = [p / 2 + s, p / 2 - s], vec = l.map(function (x) { var v = Math.abs(m[1]) + Math.abs(m[0] - x) > 1e-9 ? [m[1], x - m[0]] : Math.abs(m[2]) + Math.abs(m[3] - x) > 1e-9 ? [x - m[3], m[2]] : null, n = v && Math.hypot(v[0], v[1]); return v && n > 1e-9 ? [v[0] / n, v[1] / n] : [1, 0]; });
    if (D < 1e-12) vec.pop(); return { p: p, q: q, D: D, l: l, real: true, vec: vec };
  };
  C.fate = function (p, q) { var D = p * p - 4 * q, e = 1e-9; if (q < -e) return 'saddle'; if (Math.abs(q) <= e) return 'line of rest points'; if (Math.abs(p) <= e) return 'centre'; var k = D < -e ? 'spiral' : 'node'; return (p < 0 ? 'stable ' : 'unstable ') + k; };
  C.sv2 = function (m) { var a = m[0] * m[0] + m[1] * m[1] + m[2] * m[2] + m[3] * m[3], d = Math.abs(C.det2(m)), r = Math.sqrt(Math.max(0, a * a - 4 * d * d)); return [Math.sqrt((a + r) / 2), Math.sqrt(Math.max(0, (a - r) / 2))]; };

  /* ---- strings, drums, heat ---- */
  /* harmonics of a string lifted to height 1 at the place p (0 to 1) */
  C.pluck = function (p, n) { return 2 / (n * n * PI * PI * p * (1 - p)) * Math.sin(n * PI * p); };
  C.modeSum = function (b, x) { var s = 0; for (var n = 0; n < b.length; n++) s += b[n] * Math.sin((n + 1) * PI * x); return s; };
  C.sineCoef = function (f, n) { return 2 * C.simpson(function (x) { return f(x) * Math.sin(n * PI * x); }, 0, 1, 400); };
  C.besselJ = function (m, x) { return C.simpson(function (t) { return Math.cos(m * t - x * Math.sin(t)); }, 0, PI, 60) / PI; };
  C.jz = [[2.404826, 5.520078, 8.653728], [3.831706, 7.015587, 10.173468], [5.135622, 8.417244, 11.619841], [6.380162, 9.761023, 13.015201], [7.588342, 11.064709, 14.372537]];
  /* N beads on a light string: frequency of mode j when k/m = 1 */
  C.bead = function (N, j) { return 2 * Math.sin(j * PI / (2 * (N + 1))); };
  /* one explicit step of the heat equation, ends held at 0 */
  C.heatStep = function (u, r) { return u.map(function (v, i) { return i === 0 || i === u.length - 1 ? 0 : v + r * (u[i - 1] - 2 * v + u[i + 1]); }); };

  /* ---- areas, series, poles ---- */
  C.shoelace = function (p) { var s = 0; p.forEach(function (a, i) { var b = p[(i + 1) % p.length]; s += (a[0] * b[1] - b[0] * a[1]) / 2; }); return s; };
  /* Taylor coefficients of 1/(1+x^2) around a, from the two poles at i and -i */
  C.runge = function (a, n) { var z = [a, -1], p = z, o = []; for (var k = 0; k <= n; k++) { var q = c.div([k % 2 ? -1 : 1, 0], p); o.push(q[1]); p = c.mul(p, z); } return o; };
  C.poly = function (co, h) { var s = 0; for (var k = co.length - 1; k >= 0; k--) s = s * h + co[k]; return s; };
  /* integral of f(z) dz along a closed list of points */
  C.contour = function (f, pts) { var s = [0, 0]; pts.forEach(function (a, i) { var b = pts[(i + 1) % pts.length], m = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2]; s = c.add(s, c.mul(f(m), c.sub(b, a))); }); return s; };
  C.winding = function (pts, z) { var s = 0; pts.forEach(function (a, i) { var b = pts[(i + 1) % pts.length], d = Math.atan2(b[1] - z[1], b[0] - z[0]) - Math.atan2(a[1] - z[1], a[0] - z[0]); while (d > PI) d -= TAU; while (d < -PI) d += TAU; s += d; }); return Math.round(s / TAU); };

  /* ---- answers from a computer ---- */
  C.newton = function (f, d, x, n) { var o = [x]; for (var i = 0; i < n; i++) { x = x - f(x) / d(x); o.push(x); if (!isFinite(x) || Math.abs(x) > 1e6) break; } return o; };
  C.condLines = function (deg) { return 1 / Math.tan(deg * PI / 360); };
  /* constraints a x + b y <= k ; corners of the allowed region */
  C.corners = function (cs) { var o = []; cs.forEach(function (p, i) { cs.slice(i + 1).forEach(function (q) { var d = p[0] * q[1] - q[0] * p[1]; if (Math.abs(d) < 1e-9) return; var x = (p[2] * q[1] - q[2] * p[1]) / d, y = (p[0] * q[2] - q[0] * p[2]) / d; if (cs.every(function (r) { return r[0] * x + r[1] * y <= r[2] + 1e-9; })) o.push([x, y]); }); }); var m = [C.sum(o.map(function (p) { return p[0]; })) / o.length, C.sum(o.map(function (p) { return p[1]; })) / o.length]; return o.sort(function (a, b) { return Math.atan2(a[1] - m[1], a[0] - m[0]) - Math.atan2(b[1] - m[1], b[0] - m[0]); }); };
  /* graph = {n, e:[[a,b,w],…]} ; every step of Dijkstra or Prim */
  C.walk = function (G, s, net) { var D = C.range(G.n, function () { return Infinity; }), P = [], done = [], O = []; D[s] = 0; O.push({ D: D.slice(), P: P.slice(), done: [], u: null }); for (var k = 0; k < G.n; k++) { var u = -1; D.forEach(function (d, i) { if (done.indexOf(i) < 0 && isFinite(d) && (u < 0 || d < D[u])) u = i; }); if (u < 0) break; done.push(u); G.e.forEach(function (e) { var v = e[0] === u ? e[1] : e[1] === u ? e[0] : -1; if (v < 0 || done.indexOf(v) >= 0) return; var d = net ? e[2] : D[u] + e[2]; if (d < D[v]) { D[v] = d; P[v] = u; } }); O.push({ D: D.slice(), P: P.slice(), done: done.slice(), u: u }); } return O; };

  /* ---- chance ---- */
  C.bayes = function (base, hit, fa) { var a = base * hit, b = (1 - base) * fa; return { tp: a, fp: b, post: a / (a + b) }; };
  C.lgamma = function (x) { var g = [676.5203681218851, -1259.1392167224028, 771.32342877765313, -176.61502916214059, 12.507343278686905, -0.13857109526572012, 9.9843695780195716e-6, 1.5056327351493116e-7], a = 0.99999999999980993; if (x < .5) return Math.log(PI / Math.sin(PI * x)) - C.lgamma(1 - x); x--; g.forEach(function (v, i) { a += v / (x + i + 1); }); var t = x + 7.5; return .5 * Math.log(TAU) + (x + .5) * Math.log(t) - t + Math.log(a); };
  C.betaPdf = function (x, a, b) { if (x <= 0 || x >= 1) return x <= 0 && a === 1 ? b : x >= 1 && b === 1 ? a : 0; return Math.exp((a - 1) * Math.log(x) + (b - 1) * Math.log(1 - x) + C.lgamma(a + b) - C.lgamma(a) - C.lgamma(b)); };
  C.normPdf = function (x, m, s) { return Math.exp(-.5 * (x - m) * (x - m) / s / s) / s / Math.sqrt(TAU); };
  C.vote3 = function (p) { return p * p * p + 3 * p * p * (1 - p); };
  C.chain = function (p, n, r) { return Math.pow(1 - Math.pow(1 - p, (r || 0) + 1), n); };
  C.entropy = function (p) { return -C.sum(p.map(function (x) { return x > 0 ? x * Math.log2(x) : 0; })); };
  C.cross = function (p, q) { return -C.sum(p.map(function (x, i) { return x > 0 ? x * Math.log2(q[i]) : 0; })); };
  C.softmax = function (z, T) { var m = Math.max.apply(0, z), e = z.map(function (x) { return Math.exp((x - m) / (T || 1)); }), s = C.sum(e); return e.map(function (x) { return x / s; }); };
  C.topP = function (p, P) { var ix = p.map(function (x, i) { return i; }).sort(function (a, b) { return p[b] - p[a]; }), s = 0, k = {}; for (var i = 0; i < ix.length; i++) { k[ix[i]] = 1; s += p[ix[i]]; if (s >= P - 1e-12) break; } return p.map(function (x, i) { return k[i] ? x / s : 0; }); };

  /* ---- learning ---- */
  C.valley = function (k) { return { f: function (p) { return .5 * (p[0] * p[0] + k * p[1] * p[1]); }, g: function (p) { return [p[0], k * p[1]]; } }; };
  C.descend = function (kind, F, p0, lr, n) { var p = p0.slice(), m = [0, 0], s = [0, 0], o = [p.slice()]; for (var t = 1; t <= n; t++) { var g = F.g(p); p = p.map(function (x, i) { if (kind === 'gd') return x - lr * g[i]; if (kind === 'mom') { m[i] = .9 * m[i] + g[i]; return x - lr * m[i]; } m[i] = .9 * m[i] + .1 * g[i]; s[i] = .999 * s[i] + .001 * g[i] * g[i]; return x - lr * (m[i] / (1 - Math.pow(.9, t))) / (Math.sqrt(s[i] / (1 - Math.pow(.999, t))) + 1e-8); }); o.push(p.slice()); if (Math.abs(p[0]) + Math.abs(p[1]) > 1e6) break; } return o; };
  /* L = (tanh(w x + b) - y)^2 with every value and every gradient */
  C.neuron = function (w, x, b, y) { var u = w * x, z = u + b, a = Math.tanh(z), e = a - y, L = e * e, dL = 1, de = 2 * e, da = de, dz = da * (1 - a * a), du = dz; return { u: u, z: z, a: a, e: e, L: L, dL: dL, de: de, da: da, dz: dz, du: du, db: dz, dw: du * x, dx: du * w }; };
  /* singular values by one-sided Jacobi. A is a list of rows; returns columns U, V and the values S, largest first */
  C.svd = function (A) { var m = A.length, n = A[0].length, U = C.range(n, function (j) { return A.map(function (r) { return r[j]; }); }), W = C.range(n, function (j) { return C.range(n, function (i) { return i === j ? 1 : 0; }); }); for (var sw = 0; sw < 40; sw++) { var off = 0; for (var p = 0; p < n; p++) for (var q = p + 1; q < n; q++) { var a = 0, b = 0, g = 0; for (var i = 0; i < m; i++) { a += U[p][i] * U[p][i]; b += U[q][i] * U[q][i]; g += U[p][i] * U[q][i]; } if (Math.abs(g) < 1e-13 * Math.sqrt(a * b) || !g) continue; off += Math.abs(g); var ze = (b - a) / (2 * g), t = (ze < 0 ? -1 : 1) / (Math.abs(ze) + Math.sqrt(1 + ze * ze)), co = 1 / Math.sqrt(1 + t * t), si = co * t; [U, W].forEach(function (M) { for (var i = 0; i < M[p].length; i++) { var x = M[p][i], y = M[q][i]; M[p][i] = co * x - si * y; M[q][i] = si * x + co * y; } }); } if (off < 1e-12) break; } var S = U.map(function (u) { return Math.sqrt(C.sum(u.map(function (x) { return x * x; }))); }), ix = C.range(n).sort(function (a, b) { return S[b] - S[a]; }); return { S: ix.map(function (i) { return S[i]; }), U: ix.map(function (i) { return U[i].map(function (x) { return S[i] > 1e-12 ? x / S[i] : 0; }); }), V: ix.map(function (i) { return W[i]; }) }; };
  C.lowRank = function (d, k) { var m = d.U[0].length, n = d.V[0].length; return C.range(m, function (i) { return C.range(n, function (j) { var s = 0; for (var r = 0; r < k; r++) s += d.S[r] * d.U[r][i] * d.V[r][j]; return s; }); }); };

  /* ---- numbers with few digits, memory, noise ---- */
  C.snap = function (x, bits, clip) { var L = Math.pow(2, bits - 1) - 1, s = clip / L; return Math.max(-L, Math.min(L, Math.round(x / s))) * s; };
  C.mse = function (xs, bits, clip) { return C.sum(xs.map(function (x) { var d = x - C.snap(x, bits, clip); return d * d; })) / xs.length; };
  /* one step of a made-up card (2 TB/s, 400 TFLOP/s, 80 GB) running an 8-billion model with 32 layers and 8 key heads of 128 */
  C.CARD = { bw: 2e12, fl: 4e14, mem: 80e9, P: 8e9, kv: 2 * 32 * 8 * 128 * 2 };
  C.serve = function (batch, bits, ctx) { var K = C.CARD, w = K.P * bits / 8, kv = batch * ctx * K.kv, by = w + kv, fl = 2 * K.P * batch, tm = by / K.bw, tc = fl / K.fl, t = Math.max(tm, tc); return { w: w, kv: kv, fits: by <= K.mem, tm: tm, tc: tc, each: 1 / t, all: batch / t, inten: fl / by, rate: fl / t }; };
  /* two peaks, blurred: x_t = sqrt(a) x_0 + sqrt(1-a) noise */
  C.MIX = [[.35, -1.5, .22], [.65, 1.2, .22]];
  C.abar = function (t) { return Math.pow(Math.cos(t * PI / 2 * .98 + .02), 2); };
  C.mixPdf = function (x, a) { return C.sum(C.MIX.map(function (m) { return m[0] * C.normPdf(x, Math.sqrt(a) * m[1], Math.sqrt(a * m[2] * m[2] + 1 - a)); })); };
  C.score = function (x, a) { var n = 0, d = 0; C.MIX.forEach(function (m) { var v = a * m[2] * m[2] + 1 - a, p = m[0] * C.normPdf(x, Math.sqrt(a) * m[1], Math.sqrt(v)); d += p; n += p * (Math.sqrt(a) * m[1] - x) / v; }); return n / d; };
  /* walk back from noise in n equal steps with the exact score (the DDIM step, no new noise) */
  C.back = function (x, n) { var o = [x]; for (var i = n; i > 0; i--) { var a = C.abar(i / n), b = C.abar((i - 1) / n), e = -Math.sqrt(1 - a) * C.score(x, a), x0 = (x - Math.sqrt(1 - a) * e) / Math.sqrt(a); x = Math.sqrt(b) * x0 + Math.sqrt(1 - b) * e; o.push(x); } return o; };
  /* value iteration on a grid. walls = {index:1}, goal index worth 1, pit index worth -1 */
  C.sweep = function (G, V) { var W = G.w, N = W * G.h, A = [[0, -1], [1, 0], [0, 1], [-1, 0]], out = [], best = []; for (var i = 0; i < N; i++) { if (G.walls[i]) { out.push(0); best.push(-1); continue; } if (i === G.goal || i === G.pit) { out.push(i === G.goal ? 1 : -1); best.push(-1); continue; } var x = i % W, y = (i - x) / W, b = -1e9, k = 0; A.forEach(function (d, j) { var u = x + d[0], v = y + d[1], t = u < 0 || v < 0 || u >= W || v >= G.h || G.walls[v * W + u] ? i : v * W + u, q = G.gamma * V[t]; if (q > b + 1e-12) { b = q; k = j; } }); out.push(b); best.push(b > 1e-9 ? k : -1); } return { V: out, best: best }; };
  /* A cos t + B sin t = R cos(t - phi) */
  C.oneWave = function (A, B) { return { R: Math.hypot(A, B), phi: Math.atan2(B, A) }; };
  /* nails on a circle: nail k is tied to nail m k */
  C.chords = function (N, m) { var o = []; for (var k = 0; k < N; k++) { var j = k * m % N; if (j !== k) o.push([k, j]); } return o; };

  if (typeof module !== 'undefined') module.exports = C; root.C = C;
})(typeof window !== 'undefined' ? window : globalThis);
