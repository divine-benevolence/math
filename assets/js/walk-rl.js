/* walk-rl.js: reinforcement learning and preference tuning. Loaded by walk.js; the same file in every guide that uses it. */
(function () {
'use strict';
const WALK = typeof module !== 'undefined' && module.exports ? require('./walk.js') : window.WALK;
const { map, zip, flat, sum, mean, std, T, dot, mul, range, clip, n, sg, list, softmax } = WALK.h, add = WALK.add;
const N1 = x => n(x, 1), N2 = x => n(x, 2), N3 = x => n(x, 3), N4 = x => n(x, 4), ST = ['A', 'B', 'C', 'goal'], sc = { c: ST }, sig = v => 1 / (1 + Math.exp(-v)), GM = v => ({ k: 'γ', label: 'Discount γ', v, o: [[0.5, '0.5'], [0.9, '0.9'], [1, '1.0']] });

add('valueiter', {
  t: 'Value iteration: good news travels backwards',
  task: 'Three rooms in a row and a goal behind the last. Every step costs a little, and the goal pays. At first only the room next to the goal knows about it. Each sweep passes the news on by one room.',
  ctl: [GM(0.9)],
  given: () => ({ R: [[[-1, -1, 10, 0], [-1, -1, -1, 0]], 'Reward for going right and for going left from each room.', { d: 0, r: ['right', 'left'], c: ST }], N: [[[1, 2, 3, 3], [0, 0, 1, 3]], 'Room in which one lands (counted from 0).', { ty: 'int32', r: ['right', 'left'], c: ST, fix: 1 }], V: [[0, 0, 0, 0], 'Value of each room at the start.', { d: 2, ...sc }] }),
  run({ R, N, V }, c, s) {
    const back = V => map(R, (r, a, i) => i === 3 ? 0 : r + c.γ * V[N[a][i]]), mx = Q => T(Q).map(q => Math.max(...q)), o = { r: ['right', 'left'], c: ST }; let H = [V];
    for (let k = 1; k <= 3; k++) { const V0 = V, Q = back(V); V = mx(Q); H.push(V); if (k === 1) { s('Sweep 1: value of every move', 'Q = R + γ · V[N]', ['R', 'V', 'N'], { Q: [Q, 'reward now, plus the discounted value of the next room', o] }, `γ = ${c.γ}`, (a, i) => i === 3 ? 'the end' : `${n(R[a][i], 0)} + ${c.γ} · ${N2(V0[N[a][i]])} = ${N3(Q[a][i])}`); s('Sweep 1: take the better move', 'V ← max over the moves of Q', ['Q', 'V'], { V: [V] }, 'Only room C has seen the goal.'); } else s(`Sweep ${k}`, 'Q = R + γ · V[N],   V ← max over the moves of Q', ['R', 'V', 'N'], { Q: [Q], V: [V] }, k === 2 ? 'Now room B knows.' : 'Now room A knows.'); }
    for (let k = 0; k < 100; k++) V = mx(back(V)); const Q = back(V), pi = T(Q).map((q, i) => i === 3 ? '·' : q[0] >= q[1] ? '→' : '←');
    s('Continue until nothing changes', 'V = max_a (R + γ · V[N])', ['V'], { V: [V], H: [H, 'the first sweeps, one row each', { d: 2, r: H.map((_, i) => 'sweep ' + i), ...sc }] }, 'This is the Bellman equation. Each sweep shrinks the error by the factor γ or more.');
    s('Read off what to do', 'π = argmax_a Q', ['Q', 'V'], { π: [pi, 'best move in each room', { ty: 'move', ...sc }] }, '');
  }
});

add('td', {
  t: 'Monte Carlo and TD: learn from what happened',
  task: 'An agent walks through the rooms once. Monte Carlo waits for the end and uses the true return. Temporal difference learns after every step, by comparing its guess with the next guess.',
  ctl: [{ k: 'α', label: 'Learning rate', v: 0.5, o: [[0.1, '0.1'], [0.5, '0.5'], [1, '1.0']] }, GM(0.9)],
  given: () => ({ S: [['A', 'B', 'C'], 'Rooms visited, one after the other. Then the walk ends.', { ty: 'state' }], r: [[-1, -1, 10], 'Reward after leaving each room.', { d: 0, c: ['A', 'B', 'C'] }], V: [[2, 4, 6], 'Present guess of the value of each room.', { d: 1, c: ['A', 'B', 'C'] }] }),
  run({ r, V }, c, s) {
    const G = [0, 0, 0]; for (let t = 2; t >= 0; t--) G[t] = r[t] + (t < 2 ? c.γ * G[t + 1] : 0); const mc = V.map((v, t) => v + c.α * (G[t] - v)), nx = [V[1], V[2], 0], d = r.map((v, t) => v + c.γ * nx[t] - V[t]), td = V.map((v, t) => v + c.α * d[t]), cc = { c: ['A', 'B', 'C'] };
    s('Monte Carlo: add up the true return', 'G_t = r_t + γ · G_{t+1}', ['r'], { G: [G, 'what really followed each room', cc] }, 'Computed from the end backwards.', (i, t) => `${n(r[t], 0)} + ${c.γ} · ${N3(t < 2 ? G[t + 1] : 0)} = ${N3(G[t])}`);
    s('Monte Carlo: move towards it', 'V_{MC} = V + α · (G − V)', ['V', 'G'], { 'V_{MC}': [mc, 'new guess', cc] }, 'Right on average, but one walk can be very lucky or unlucky.');
    s('TD: how wrong was the guess?', 'δ_t = r_t + γ · V_{t+1} − V_t', ['r', 'V'], { δ: [d, 'surprise after each step', cc] }, 'The value after the end is 0.', (i, t) => `${n(r[t], 0)} + ${c.γ} · ${N1(nx[t])} − ${N1(V[t])} = ${N3(d[t])}`);
    s('TD: move by the surprise', 'V_{TD} = V + α · δ', ['V', 'δ'], { 'V_{TD}': [td, 'new guess', cc] }, 'It can learn before the walk is over, but from a guess that may be wrong.');
    s('How they are related', 'G_t − V_t = Σ_k γ^k · δ_{t+k}', ['G', 'V', 'δ'], { D: [G.map((v, t) => v - V[t]), 'Monte Carlo error', cc], Σ: [d.map((_, t) => sum(range(3 - t).map(k => c.γ ** k * d[t + k]))), 'discounted sum of the surprises', cc] }, 'The two rows are equal. Everything between TD and Monte Carlo is a matter of how many surprises are added.');
  }
});

add('qlearn', {
  t: 'Q-learning and SARSA: one update of the table',
  task: 'The table holds a guess for every move in every room. After each step one entry is corrected. Q-learning assumes that the best move follows, SARSA uses the move that was really taken.',
  ctl: [{ k: 'm', label: 'Method', v: 'q', o: [['q', 'Q-learning'], ['sarsa', 'SARSA'], ['exp', 'Expected SARSA']] }, { k: 'ε', label: 'Exploration ε', v: 0.2, o: [[0.1, '0.1'], [0.2, '0.2'], [0.5, '0.5']] }],
  given: () => ({ Q: [[[1.0, 0.5], [2.0, -4.0], [5.0, 1.0]], 'Guesses: 3 rooms × 2 moves.', { d: 1, r: ['A', 'B', 'C'], c: ['right', 'left'] }], step: [['A', 'right', '−1', 'B', 'left'], 'What happened: room, move, reward, next room, next move (an exploring one).', { ty: 'event' }] }),
  run({ Q }, c, s) {
    const α = 0.5, γ = 0.9, q = Q[1], best = Math.max(...q), p = q.map(v => c.ε / 2 + (v === best ? 1 - c.ε : 0)), nx = c.m === 'q' ? best : c.m === 'sarsa' ? q[1] : dot(p, q), y = -1 + γ * nx, d = y - Q[0][0], Q2 = map(Q, (v, i, j) => i === 0 && j === 0 ? v + α * d : v);
    s('Chances of the next move', 'p = @{ε}{2} + (1 − ε) · [best move]', ['Q'], { p: [p, 'what the agent would do in room B', { d: 2, c: ['right', 'left'] }] }, `ε = ${c.ε}`);
    s('Value of the next room', { q: 'v = max_a Q[B, a]', sarsa: 'v = Q[B, left]', exp: 'v = Σ_a p_a · Q[B, a]' }[c.m], ['Q', 'p'], { v: [nx, { q: 'as if the best move followed', sarsa: 'with the move that was taken', exp: 'averaged over what the agent might do' }[c.m]] }, { q: `max(${q.map(N1).join(', ')})`, sarsa: 'the agent went left', exp: `${N2(p[0])} · ${N1(q[0])} + ${N2(p[1])} · (${N1(q[1])})` }[c.m] + ` = ${N3(nx)}`);
    s('Target', 'y = r + γ · v', ['v'], { y: [y, 'better guess for the move that was made'] }, `−1 + 0.9 · ${N3(nx)} = ${N3(y)}`);
    s('Surprise', 'δ = y − Q[A, right]', ['y', 'Q'], { δ: [d, 'temporal-difference error'] }, `${N3(y)} − ${N1(Q[0][0])} = ${N3(d)}`);
    s('Correct one entry', 'Q[A, right] ← Q[A, right] + α · δ', ['Q', 'δ'], { Q: [Q2, null, { d: 2, r: ['A', 'B', 'C'], c: ['right', 'left'] }] }, 'α = 0.5. SARSA learns that room B is dangerous for someone who explores. Q-learning learns what a perfect agent could get.');
  }
});

add('dqn', {
  t: 'DQN: a network instead of a table, and a frozen copy as a guide',
  task: 'A small batch is drawn from memory. The target comes from an older copy of the network, so that it does not move while it is being chased. Double DQN chooses the move with one network and values it with the other.',
  ctl: [{ k: 'd', label: 'Target', v: 1, o: [[0, 'DQN'], [1, 'Double DQN']] }],
  given: () => ({ 'Q_n': [[[1.2, 0.8, 1.5], [2.0, 2.1, 1.0], [0.3, 0.2, 0.9]], 'Trained network: values of 3 moves in the next states.', { d: 1, c: ['left', 'stay', 'right'] }], 'Q_t': [[[1.0, 1.9, 1.1], [1.8, 1.2, 1.5], [0.4, 0.5, 0.6]], 'Older copy: the same states.', { d: 1, c: ['left', 'stay', 'right'] }], r: [[1, 0, -1], 'Rewards.', { d: 0 }], done: [[0, 0, 1], '1 if the episode ended.', { ty: 'bool', fix: 1 }], q: [[1.4, 2.5, -0.2], 'Trained network: value of the move that was made.', { d: 1 }] }),
  run({ 'Q_n': A, 'Q_t': B, r, done, q }, c, s) {
    const src = c.d ? A : B, a = src.map(v => v.indexOf(Math.max(...v))), v = a.map((k, i) => B[i][k]), y = r.map((x, i) => x + 0.99 * (1 - done[i]) * v[i]), e = q.map((x, i) => x - y[i]), h = e.map(x => Math.abs(x) <= 1 ? x * x / 2 : Math.abs(x) - 0.5);
    s('Choose the next move', c.d ? 'a = argmax Q_n' : 'a = argmax Q_t', [c.d ? 'Q_n' : 'Q_t'], { a: [a.map(k => ['left', 'stay', 'right'][k]), 'move that looks best in the next state', { ty: 'move' }] }, c.d ? 'The trained network chooses …' : 'The same network chooses and values. A lucky error is then chosen on purpose.');
    s('Value it with the frozen copy', 'v = Q_t[a]', ['Q_t', 'a'], { v: [v, 'value of that move'] }, c.d ? '… and the older copy says what it is worth.' : 'These are the largest numbers of each row.');
    s('Build the target', 'y = r + 0.99 · (1 − done) · v', ['r', 'done', 'v'], { y: [y, 'what Q should have said'] }, 'After the end of an episode nothing more follows.', (i, j) => `${n(r[j], 0)} + 0.99 · ${1 - done[j]} · ${N3(v[j])} = ${N3(y[j])}`);
    s('Error and loss', 'e = q − y,   L = mean Huber(e)', ['q', 'y'], { e: [e, 'the gradient flows through q only'], L: [mean(h), 'loss', { d: 4 }] }, 'Huber: squared for small errors, straight for large ones, so that a single surprise cannot wreck the network.');
    s('Refresh the copy now and then', 'θ_t ← θ_n   every 10,000 steps', [], { k: [10000, 'steps between two copies, a usual setting', 'count'] }, 'Or a little at every step: θ_t ← 0.995 θ_t + 0.005 θ_n.');
  }
});

add('reinforce', {
  t: 'REINFORCE: do more of what went well',
  task: 'The policy is a set of scores for three moves. One move is drawn and brings a reward. The gradient raises the score of that move if the reward was better than usual, and lowers it if it was worse.',
  ctl: [{ k: 'b', label: 'Baseline', v: 1, o: [[0, 'none'], [1, 'average reward']] }],
  given: () => ({ θ: [[0.2, 0.0, -0.1], 'Scores of the moves.', { d: 2, c: ['left', 'stay', 'right'] }], a: [2, 'Move that was drawn: right (counted from 0).', { ty: 'int32', fix: 1 }], R: [5, 'Reward it brought.', { d: 1 }], q: [[4.0, 4.5, 5.0], 'Average reward of each move, unknown to the agent. Used only to check the result.', { d: 1, c: ['left', 'stay', 'right'] }] }),
  run({ θ: t, a, R, q }, c, s) {
    const nm = { c: ['left', 'stay', 'right'] }, p = softmax(t), b = c.b ? dot(p, q) : 0, g = p.map((v, i) => (i === a ? 1 : 0) - v), G = g.map(v => v * (R - b)), t2 = t.map((v, i) => v + 0.1 * G[i]), ex = p.map((_, i) => sum(p.map((pa, k) => pa * (q[k] - b) * ((i === k ? 1 : 0) - p[i])))), sd = p.map((_, i) => Math.sqrt(Math.max(0, sum(p.map((pa, k) => pa * ((q[k] - b) * ((i === k ? 1 : 0) - p[i])) ** 2)) - ex[i] ** 2)));
    s('Probabilities', 'p = softmax(θ)', ['θ'], { p: [p, 'how often each move is made', nm] }, '');
    s('How to make this move more likely', 'g = onehot(a) − p', ['a', 'p'], { g: [g, 'gradient of ln p(a) with respect to θ', nm] }, '', (i, j) => `${j === a ? 1 : 0} − ${N3(p[j])} = ${N3(g[j])}`);
    s('Was it better than usual?', c.b ? 'A = R − b' : 'A = R', ['R'], { b: [b, 'baseline: the average reward of the present policy'], A: [R - b, 'advantage'] }, `${N1(R)} − ${N3(b)} = ${N3(R - b)}`);
    s('Update', 'θ ← θ + η · A · g', ['θ', 'A', 'g'], { θ: [t2, null, { d: 4, ...nm }] }, `η = 0.1. The chance of “right” goes from ${N3(p[2])} to ${N3(softmax(t2)[2])}`);
    s('Why a baseline helps', 'mean and spread of A · g over all moves', ['p', 'q', 'b'], { 'E[A·g]': [ex, 'average gradient: the same with and without a baseline', { d: 4, ...nm }], 'sd[A·g]': [sd, 'spread from draw to draw', { d: 4, ...nm }] }, 'Switch the baseline off: the first row stays, the second grows several times.');
  }
});

add('gae', {
  t: 'Generalised advantage estimation: how good was each step?',
  task: 'The critic guesses the value of every state. The surprise at one step is a cautious estimate of how good the step was. Adding later surprises, with falling weight, makes it more complete and more noisy.',
  ctl: [{ k: 'λ', label: 'λ', v: 0.95, o: [[0, '0 (one step)'], [0.5, '0.5'], [0.95, '0.95'], [1, '1 (Monte Carlo)']] }],
  given: () => ({ r: [[1, 0, 0, 5], 'Rewards of four steps.', { d: 0, c: range(4).map(i => 't ' + i) }], V: [[2.0, 1.5, 2.5, 3.0, 1.0], 'Values from the critic, with one more for the state after the last step.', { d: 1, c: range(5).map(i => 't ' + i) }] }),
  run({ r, V }, c, s) {
    const γ = 0.99, tc = { c: range(4).map(i => 't ' + i) }, d = r.map((v, t) => v + γ * V[t + 1] - V[t]), A = Array(4).fill(0); for (let t = 3; t >= 0; t--) A[t] = d[t] + (t < 3 ? γ * c.λ * A[t + 1] : 0); const m = mean(A), sd = std(A) || 1;
    s('Surprise at every step', 'δ_t = r_t + γ · V_{t+1} − V_t', ['r', 'V'], { δ: [d, 'temporal-difference errors', tc] }, 'γ = 0.99', (i, t) => `${n(r[t], 0)} + 0.99 · ${N1(V[t + 1])} − ${N1(V[t])} = ${N3(d[t])}`);
    s('Weights for later surprises', 'w_k = (γλ)^{k}', [], { w: [range(4).map(k => (γ * c.λ) ** k), 'how much a surprise k steps later counts', { c: range(4).map(k => '+' + k) }] }, `λ = ${c.λ}`);
    s('Add up from the end', 'A_t = δ_t + γλ · A_{t+1}', ['δ'], { A: [A, 'advantage of each step', tc] }, '', (i, t) => `${N3(d[t])} + ${N4(γ * c.λ)} · ${N3(t < 3 ? A[t + 1] : 0)} = ${N3(A[t])}`);
    s('Target for the critic', 'G = A + V', ['A', 'V'], { G: [A.map((v, t) => v + V[t]), 'what the critic should have said', tc] }, '');
    s('Normalise for the policy', "A' = @{A − mean(A)}{std(A)}", ['A'], { "A'": [A.map(v => (v - m) / sd), 'half of the steps are encouraged, half discouraged', tc] }, 'Done over a whole batch in practice.');
  }
});

add('ppo', {
  t: 'PPO: learn from a batch several times without going too far',
  task: 'Data collected by the old policy are used for several updates. The more the new policy differs from the old, the less the data say about it. PPO takes away the reward for going further than a small range.',
  ctl: [{ k: 'ε', label: 'Clip range ε', v: 0.2, o: [[0.1, '0.1'], [0.2, '0.2'], [0.5, '0.5']] }],
  given: () => ({ 'l_0': [[-1.2, -0.7, -2.0, -0.4], 'Log-probability of the moves under the old policy.', { d: 2 }], l: [[-0.8, -0.8, -1.9, -0.9], 'The same moves under the present policy.', { d: 2 }], A: [[1.5, -0.6, 0.8, -1.2], 'Advantages.', { d: 1 }] }),
  run({ 'l_0': o, l, A }, c, s) {
    const r = l.map((v, i) => Math.exp(v - o[i])), a = r.map((v, i) => v * A[i]), k = r.map(v => clip(v, 1 - c.ε, 1 + c.ε)), b = k.map((v, i) => v * A[i]), m = a.map((v, i) => Math.min(v, b[i])), act = a.map((v, i) => v <= b[i] + 1e-12 ? 1 : 0);
    s('How has the policy changed?', 'r = e^{l − l_0}', ['l', 'l_0'], { r: [r, 'ratio: above 1 means the move has become more likely'] }, '', (i, j) => `e^{${N2(l[j])} − (${N2(o[j])})} = ${N3(r[j])}`);
    s('Plain objective', 'u = r · A', ['r', 'A'], { u: [a, 'would push good moves without limit'] }, '');
    s('Limited objective', 'c = clip(r, 1 − ε, 1 + ε) · A', ['r', 'A'], { c: [b, 'stops growing at the edge of the range'] }, `ε = ${c.ε}: between ${N1(1 - c.ε)} and ${N1(1 + c.ε)}`);
    s('Take the smaller one', 'J = min(u, c),   L = −mean(J)', ['u', 'c'], { J: [m, 'cautious estimate'], L: [-mean(m), 'loss of the policy', { d: 4 }] }, '');
    s('Who still learns?', 'active = [u ≤ c]', ['u', 'c'], { active: [act, '1 if the sample still gives a gradient', 'bool'] }, 'A good move that has already become much more likely gets no further push. Going the wrong way is never cut off.');
    s('Watch the distance', 'KL ≈ mean(r − 1 − ln r)', ['r'], { KL: [mean(r.map(v => v - 1 - Math.log(v))), 'if this grows beyond about 0.02, stop this round', { d: 4 }] }, '');
  }
});

add('bandit', {
  t: 'Bandits: try the unknown, or stay with the best?',
  task: 'Three machines with unknown pay-out. UCB adds a bonus to every machine that has been tried rarely, and plays the one with the highest sum. Being optimistic is a way to learn.',
  ctl: [{ k: 'c', label: 'Curiosity c', v: 1, o: [[0, '0 (greedy)'], [1, '1'], [2, '2']] }],
  given: () => ({ S: [[6.0, 1.2, 9.6], 'Sum of the rewards of each machine so far.', { d: 1, c: ['one', 'two', 'three'] }], N: [[10, 2, 20], 'How often each was played.', { ty: 'count', c: ['one', 'two', 'three'] }] }),
  run({ S, N }, c, s) {
    const nm = { c: ['one', 'two', 'three'] }, t = sum(N), m = S.map((v, i) => v / N[i]), b = N.map(v => c.c * Math.sqrt(2 * Math.log(t) / v)), u = m.map((v, i) => v + b[i]), k = u.indexOf(Math.max(...u)), r = 0.4, S2 = S.map((v, i) => v + (i === k ? r : 0)), N2_ = N.map((v, i) => v + (i === k ? 1 : 0));
    s('Average so far', 'm = @{S}{N}', ['S', 'N'], { m: [m, 'estimated pay-out', nm] }, '');
    s('Bonus for what is unknown', 'b = c · √(@{2 ln t}{N})', ['N'], { b: [b, 'large for machines that were played rarely', nm] }, `t = ${t} plays, c = ${c.c}`, (i, j) => `${c.c} · √(2 · ${N3(Math.log(t))} / ${N[j]}) = ${N3(b[j])}`);
    s('Add', 'u = m + b', ['m', 'b'], { u: [u, 'as good as the machine might plausibly be', nm] }, '');
    s('Play the highest', 'a = argmax u', ['u'], { a: [k + 1, 'chosen machine', 'int32'] }, `the greedy choice would be machine ${m.indexOf(Math.max(...m)) + 1}`);
    s('Learn from the result', 'S_a ← S_a + r,   N_a ← N_a + 1', ['S', 'N', 'a'], { S: [S2], N: [N2_] }, `it paid r = ${r}. The bonus of this machine shrinks and those of the others grow slowly.`);
  }
});

add('rewardmodel', {
  t: 'Reward model: learn a score from comparisons',
  task: 'People find it hard to give a text 7 out of 10, and easy to say which of two is better. The Bradley–Terry model turns such choices into a score.',
  given: () => ({ F: [[[0.8, 0.2, 0.5], [0.3, 0.9, 0.1], [0.6, 0.6, 0.9]], 'Features of the preferred answers.', { d: 1 }], G: [[[0.2, 0.4, 0.3], [0.5, 0.3, 0.7], [0.4, 0.1, 0.2]], 'Features of the rejected answers.', { d: 1 }], w: [[0.1, -0.2, 0.3], 'Weights of the scoring layer.', { d: 1 }] }),
  run({ F, G, w }, c, s) {
    const f = w => F.map((r, i) => dot(r, w) - dot(G[i], w)), d = f(w), p = d.map(sig), L = w => -mean(f(w).map(v => Math.log(sig(v)))), D = zip(F, G, (a, b) => a - b), g = T(D).map(k => -mean(k.map((v, i) => v * (1 - p[i])))); let v = w; for (let i = 0; i < 50; i++) { const q = f(v).map(sig); v = v.map((a, j) => a + mean(D.map((r, k) => r[j] * (1 - q[k])))); }
    s('Score both answers', 'a = F w,   b = G w', ['F', 'G', 'w'], { a: [F.map(r => dot(r, w)), 'scores of the preferred answers'], b: [G.map(r => dot(r, w)), 'scores of the rejected answers'] }, 'In practice F and G come from a language model.');
    s('Chance that people prefer the first', 'p = σ(a − b)', ['a', 'b'], { p: [p, 'Bradley–Terry probability'] }, 'Only the difference counts, so a score has no absolute meaning.');
    s('Loss', 'L = −mean ln p', ['p'], { L: [L(w), 'small if the preferred answers score higher', { d: 4 }] }, '');
    s('Gradient', 'g = −mean((1 − p) · (F − G))', ['p', 'F', 'G'], { g: [g, 'pairs that are already clear hardly count'] }, '');
    s('Train', 'w ← w − η · g', ['w', 'g'], { w: [v], L: [L(v)] }, `50 steps. Scores of the pairs now differ by ${list(f(v))}`);
  }
});

add('dpo', {
  t: 'DPO: preferences without a reward model',
  task: 'For each prompt there is a preferred and a rejected answer. DPO raises the probability of the first and lowers that of the second, measured against the model from before training.',
  ctl: [{ k: 'β', label: 'β', v: 0.1, o: [[0.05, '0.05'], [0.1, '0.1'], [0.5, '0.5']] }],
  given: () => ({ w: [[-12.0, -20.5, -8.2], 'Log-probability of the preferred answers, present model.', { d: 1 }], l: [[-14.0, -18.0, -9.0], 'The same for the rejected answers.', { d: 1 }], 'w_0': [[-13.0, -20.0, -8.0], 'Preferred answers, reference model.', { d: 1 }], 'l_0': [[-13.5, -18.5, -8.0], 'Rejected answers, reference model.', { d: 1 }] }),
  run({ w, l, 'w_0': w0, 'l_0': l0 }, c, s) {
    const a = w.map((v, i) => v - w0[i]), b = l.map((v, i) => v - l0[i]), h = a.map((v, i) => c.β * (v - b[i])), p = h.map(sig), g = p.map(v => -c.β * (1 - v) / 3), pc = { c: ['pair 1', 'pair 2', 'pair 3'] };
    s('How far has the preferred answer moved?', 'a = w − w_0', ['w', 'w_0'], { a: [a, 'gain against the reference', { d: 2, ...pc }] }, 'A log-probability is the sum over all tokens of the answer.');
    s('And the rejected one?', 'b = l − l_0', ['l', 'l_0'], { b: [b, 'gain against the reference', { d: 2, ...pc }] }, '');
    s('Margin', 'h = β · (a − b)', ['a', 'b'], { h: [h, 'implied difference in reward', pc] }, `β = ${c.β}`, (i, j) => `${c.β} · (${N2(a[j])} − (${N2(b[j])})) = ${N3(h[j])}`);
    s('Loss', 'p = σ(h),   L = −mean ln p', ['h'], { p: [p, 'chance that the preferred answer wins', pc], L: [-mean(p.map(Math.log)), 'loss', { d: 4 }] }, 'At the start of training a = b = 0 and p = ½.');
    s('Gradient', 'g_w = −@{β}{N} (1 − p),   g_l = +@{β}{N} (1 − p)', ['p'], { 'g_w': [g, 'negative: this log-probability is raised', { d: 4, ...pc }], 'g_l': [g.map(v => -v), 'positive: this one is lowered', { d: 4, ...pc }] }, 'The loss also falls if both answers become less likely, as long as the rejected one falls faster. That is worth watching.');
  }
});

add('grpo', {
  t: 'GRPO: the group is the yardstick',
  task: 'A language model solves the same problem several times. A program checks the answers. Each is compared with the average of its group, so no critic network is needed.',
  ctl: [{ k: 'c', label: 'Right answers in the group', v: 1, data: 1, o: [[0, 'none of 4'], [1, '1 of 4'], [3, '3 of 4'], [4, 'all 4']] }],
  given: c => ({ r: [[0, 1, 2, 3].map(i => i < c.c ? 1 : 0), 'Reward of four answers: 1 if the check passes.', { ty: 'int32', c: range(4).map(i => 'answer ' + (i + 1)) }], 'l_0': [[-24.0, -30.0, -18.0, -27.0], 'Log-probability of each answer when it was written.', { d: 1 }], l: [[-23.8, -30.1, -18.0, -27.2], 'Log-probability under the present model.', { d: 1 }], T: [[40, 55, 30, 48], 'Length of each answer in tokens.', 'count'] }),
  run({ r, 'l_0': l0, l, T: tk }, c, s) {
    const pc = { c: range(4).map(i => 'answer ' + (i + 1)) }, m = mean(r), sd = std(r), A = r.map(v => (v - m) / (sd + 1e-6)), rt = l.map((v, i) => Math.exp(v - l0[i])), k = rt.map((v, i) => Math.min(v * A[i], clip(v, 0.8, 1.2) * A[i])), g = A.map((v, i) => v * rt[i] / 4);
    s('Average and spread of the group', 'μ = mean(r),   σ = std(r)', ['r'], { μ: [m, 'how hard the problem is for this model'], σ: [sd, 'spread'] }, '');
    s('Advantage', 'A = @{r − μ}{σ + ε}', ['r', 'μ', 'σ'], { A: [A, 'better or worse than the other tries', pc] }, sd ? 'A rare success gets a large push.' : 'All answers are alike, so there is nothing to learn. Problems of medium difficulty teach most.', (i, j) => `(${n(r[j], 0)} − ${N2(m)}) / ${N3(sd)} = ${N3(A[j])}`);
    s('Ratio to the model that wrote the answers', 'ρ = e^{l − l_0}', ['l', 'l_0'], { ρ: [rt, 'as in PPO; real code does this for every token', pc] }, '');
    s('Clipped objective', 'J = min(ρ · A,   clip(ρ, 0.8, 1.2) · A)', ['ρ', 'A'], { J: [k, 'contribution of each answer', pc], L: [-mean(k), 'loss', { d: 4 }] }, 'A penalty for the distance to the reference model can be added.');
    s('What is pushed up', 'g = @{1}{4} · ρ · A', ['ρ', 'A'], { g: [g, 'weight on the log-probability of each answer', { d: 4, ...pc }] }, 'Dividing by the length T would favour long wrong answers, because their push per token gets smaller. Dr. GRPO therefore divides by a constant.');
  }
});
})();
