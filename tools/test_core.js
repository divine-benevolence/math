/* Checks the arithmetic of the labs, the numbers in the quizzes, the Formula Board, the Big Picture and the order of the pages.
   node tools/test_core.js */
const C = require('../assets/js/core.js'), fs = require('fs'), path = require('path'), { PI } = Math, c = C.c;
let n = 0, bad = 0; const eq = (a, b, m, t = 1e-9) => { n++; const ok = typeof b === 'number' ? Math.abs(a - b) <= t : JSON.stringify(a) === JSON.stringify(b); if (!ok) { bad++; console.log('FAIL', m, a, b); } }, yes = (a, m) => eq(!!a, true, m);
const root = path.join(__dirname, '..'), read = f => fs.readFileSync(path.join(root, f), 'utf8'), last = a => a[a.length - 1], sq = C.sum;
/* chapters 1 to 6 */
const er = h => Math.abs(last(C.euler((t, y) => y, 1, 1, h))[1] - Math.E); eq(er(.01) / er(.005), 2, 'half the step, half the error', .02);
eq(last(C.solve((t, y) => [y[0]], [1], 1, 20))[1], Math.E, 'RK4 on growth', 1e-6); eq(C.resonance(.1, 1), 5, 'resonance at the own frequency'); eq(C.release(0, PI), -1, 'undamped swing'); yes(C.release(1, 2) > 0 && C.release(1.5, 2) > C.release(1, 2), 'critical damping is the fastest without a bounce');
eq(C.fate(-2, 5), 'stable spiral', 'chapter 4 quiz'); yes(/saddle/.test(C.fate(1, -1)), 'saddle'); yes(/cent/.test(C.fate(0, 1)), 'centre'); eq(C.jz[0][1] / C.jz[0][0], 2.295, 'drum rings', .001); C.jz.forEach((r, m) => r.forEach(z => eq(C.besselJ(m, z), 0, 'zero of J' + m, 1e-5)));
/* 7 to 10 */
eq(C.det2([1, 2, 3, 3]), -3, 'determinant'); { const e = C.eig2([2, 1, 1, 2]); eq(e.l[0], 3, 'eigenvalue'); eq(e.l[1], 1, 'eigenvalue'); eq(Math.pow(e.l[0], 10), 59049, 'three to the tenth', 1e-6); } eq(C.shoelace([[0, 0], [2, 0], [2, 3], [0, 3]]), 6, 'area by walking round');
/* 11, 12, Big Picture */
eq(C.pluck(.5, 2), 0, 'a pluck in the middle has no second wave', 1e-12); [1, 2, 3, 7].forEach(k => eq(C.pluck(.2, k), C.sineCoef(x => x < .2 ? x / .2 : (1 - x) / .8, k), 'pluck coefficient ' + k, 1e-4));
{ let a = 0, t = 0; for (let k = 1; k < 5000; k++) { const v = C.pluck(.2, k) ** 2; t += v; if (k < 5) a += v; } eq(a / t, .997, 'four waves hold 99.7%', .0006); eq(t, 2 / 3, 'Parseval for the corner', 1e-6); }
[1, 2, 3, 4].forEach((j, i) => eq(C.bead(10, j) ** 2, [.081, .317, .69, 1.169][i], 'eigenvalue ' + j + ' of ten beads', .0006)); eq(C.bead(400, 3) / C.bead(400, 1), 3, 'endless beads', .001); { const N = 10, j = 3, v = C.range(12, i => Math.sin(j * PI * i / 11)); eq(v[3] * 2 - v[2] - v[4], C.bead(N, j) ** 2 * v[3], 'the shape keeps its shape'); }
[[1, 1, 1.593], [2, 1, 2.136], [0, 2, 2.295]].forEach(q => eq(C.jz[q[0]][q[1] - 1] / C.jz[0][0], q[2], 'drum pitch', .001)); eq(1 * 30 - 2 * 26 + 1 * 22, 0, 'row 3');
{ const f = t => Math.sqrt(t / .00367) / 1.3, e = f(70) - 110, d3 = 2 * e, d2 = d3 / 1.3, d1 = d2 * f(70) * 1.3 / 140; eq(f(75.05), 110, 'tuned', .01); eq(f(70), 106.2, 'pitch', .05); eq(f(70) * 1.3, 138.1, 'speed', .05); eq(e * e, 14.2, 'error', .05); eq(d3, -7.53, 'blame, pitch', .005); eq(d2, -5.79, 'blame, speed', .005); eq(d1, -5.71, 'blame, tension', .005); }
{ const p = [.5, .25, .125, .0625, .0625]; eq(C.entropy(p), 1.875, 'surprise'); eq(C.cross(p, [.2, .2, .2, .2, .2]), 2.32, 'wrong belief', .003); }
/* 13 to 18 */
eq(c.abs([1, 1]), Math.SQRT2, 'length of 1 + i'); { const L = C.range(400, i => c.pol(2, i * PI / 200)); const I = C.contour(z => c.div([1, 0], z), L); eq(I[1], 2 * PI, 'once round 1/z', .001); eq(C.winding(L, [0, 0]), 1, 'winding', 1e-6); eq(c.abs(C.contour(z => c.div([1, 0], c.mul(z, z)), L)), 0, '1/z² gives nothing', 1e-6); const B = C.range(400, i => c.add([0, 2], c.pol(1, i * PI / 200))); eq(C.contour(z => c.div([1, 0], c.add(c.mul(z, z), [4, 0])), B)[0], PI / 2, 'chapter 16 quiz', .001); }
/* 19 to 23 */
eq((0.1 + 0.2) - 0.3, 5.6e-17, 'a leftover', 1e-18); eq(last(C.newton(x => x * x - 2, x => 2 * x, 1, 5)), Math.SQRT2, 'Newton', 1e-12); { const u = C.heatStep([0, 0, 1, 0, 0], .25); eq(u, [0, .25, .5, .25, 0], 'heat step'); }
/* 24 to 29 */
eq(C.bayes(.01, .99, .01).post, .5, 'chapter 24 quiz'); eq(1 - Math.pow(.95, 20), .64, 'twenty tries', .002); eq(1.96 * Math.sqrt(.81 * .19 / 500), .0344, 'error bar of a benchmark', .0005); eq(Math.pow(.9, -60), 556, 'sixty layers', 1); eq((2 + 8) / 14, .714, 'a posterior mean', .001);
{ const p = C.softmax([2, 1, 0], 1); eq(sq(p), 1, 'softmax adds up'); yes(p[0] > p[1], 'softmax order'); eq(C.simpson(x => C.betaPdf(x, 5, 3), 0, 1, 400), 1, 'beta adds up', 1e-6); eq(C.simpson(x => C.normPdf(x, 1, 2), -15, 17, 400), 1, 'bell adds up', 1e-6); eq(C.simpson(x => C.normPdf(x, 0, 1), -1, 1, 100), .6827, '68 of 100', 1e-4); }
{ const w = 1.3, q = C.neuron(w, .7, .2, 1), h = 1e-6, L = v => (Math.tanh(v * .7 + .2) - 1) ** 2, g = (L(w + h) - L(w - h)) / 2 / h; yes(Object.values(q).some(v => typeof v === 'number' && Math.abs(v - g) < 1e-5), 'backprop agrees with a small push'); }
yes(Math.hypot(...last(C.descend('gd', C.valley(9), [-4, 2], .2, 60))) < .01 && Math.hypot(...last(C.descend('gd', C.valley(9), [-4, 2], .23, 60))) > 10, 'the largest step is 2 ÷ curvature');
/* 30 to 36 */
{ const A = [[3, 1, 2], [0, 2, 1], [1, 1, 4]], d = C.svd(A), F = (X, Y) => Math.sqrt(sq(X.map((r, i) => sq(r.map((v, j) => (v - Y[i][j]) ** 2))))); eq(F(A, C.lowRank(d, 3)), 0, 'svd', 1e-6); } eq(16 * 8192, 131072, 'LoRA'); eq(16 * 8192 / 4096 ** 2, .008, 'LoRA share', .0003);
{ const r = C.rng(3), x = C.range(4000, () => 2 * r() - 1); eq(C.mse(x, 6, 1) / C.mse(x, 7, 1), 4, 'one more bit', .3); } eq(3.35e12 / 14e9, 240, 'tokens per second', 1);
eq(C.vote3(.4), .352, 'three votes'); eq(sq([3, 4, 5].map(k => [10, 5, 1][k - 3] * .4 ** k * .6 ** (5 - k))), .32, 'five votes', .003); eq(C.chain(.95, 50, 0), .08, 'fifty steps', .004); eq(C.chain(.99, 50, 0), .61, 'fifty good steps', .006); yes(C.back(1, 24).length === 25, 'noise walks back');
{ const h = 1e-4, a = .4, x = .3; eq(C.score(x, a), (Math.log(C.mixPdf(x + h, a)) - Math.log(C.mixPdf(x - h, a))) / 2 / h, 'the score is the slope of log p', 1e-4); }
/* the circle of a chapter: nail k is tied to nail (n + 1) × k */
eq(C.chords(12, 2).filter(q => q[0] === 5)[0], [5, 10], 'times table');
/* data and pages */
global.window = global; global.addEventListener = () => {}; ['viz', 'figs', 'figs2', 'board', 'bigpic'].forEach(f => require('../assets/js/' + f + '.js'));
const nav = read('_data/nav.yml').split('\n').filter(l => /- \{url:/.test(l)); eq(last(nav).includes('/sources'), true, 'the sources are last'); nav.forEach(l => { const m = l.match(/n: "(\d+)", k: (\d+)/); if (m) eq(+m[2], +m[1] + 1, 'circle of chapter ' + m[1]); });
const board = read('_data/board.yml').split('\n').filter(l => l[0] === '-').map(l => JSON.parse(l.slice(2))); eq(board.map(b => b.id).sort(), global.V.tile.ids.slice().sort(), 'a drawing for every formula'); eq(board.length, 64, 'sixty-four formulas'); board.forEach(b => { const l = nav.find(q => q.includes('url: ' + b.u + ',')); yes(l && l.includes(`n: "${b.c}"`), 'chapter of ' + b.id); yes(b.w && b.m && b.d && b.x, 'words of ' + b.id); });
eq(new Set(board.map(b => b.c)).size, 36, 'every chapter has a formula on the board');
global.document = { createElementNS: () => { const e = { a: {}, kids: [], style: {}, setAttribute(k, v) { e.a[k] = '' + v; }, appendChild(x) { e.kids.push(x); return x; } }; return e; }, createTextNode: t => ({ t }), createElement: () => global.document.createElementNS() };
board.forEach(b => { const o = JSON.stringify(global.V.tile(b.id).flat(3).map(e => e.a)); yes(!/NaN|undefined|Infinity/.test(o) && o.length > 300, 'drawing of ' + b.id); });
eq((read('big_picture.md').match(/class="stop-card"/g) || []).length, 18, 'eighteen stops'); eq(global.V._pages.length, 18, 'eighteen pictures');
const bench = read('labs.md'); [].concat(global.V._ids().labs).forEach(i => yes(bench.includes(`data-lab="${i}"`), 'on the bench: ' + i));
console.log(bad ? bad + ' of ' + n + ' checks failed' : 'ok: ' + n + ' checks'); process.exit(bad ? 1 : 0);
