(function () {
  const { col: C } = Q; const PI = Math.PI;
  const E = (th, ph) => Math.cos(th) + .5 * Math.sin(th) * Math.cos(ph); // energy landscape for H = Z + 0.5 X
  const gd = () => { let th = 1.2, ph = 0.5, eta = .35; const out = [[th, ph, E(th, ph)]]; for (let k = 0; k < 40; k++) { const gt = -Math.sin(th) + .5 * Math.cos(th) * Math.cos(ph), gp = -.5 * Math.sin(th) * Math.sin(ph); th -= eta * gt; ph -= eta * gp; out.push([th, ph, E(th, ph)]); } return out; };
  const Emin = -Math.sqrt(1.25);

  V({ id: 'state-evolution-timeline', n: 94, cat: 'algo', dom: 'computing', form: 'plot', name: 'State evolution timeline',
    what: 'A timeline that tracks some description of the quantum state (Bloch components, probabilities, or expectation values) after each gate of a circuit. It turns a static circuit into a step-by-step story.',
    read: 'The horizontal axis is the gate index. Steps show the effect of each gate: H swaps Z and X information, phase gates rotate X into Y, and the Z component changes only through gates that do not commute with Z.',
    ex: 'Exact Bloch components of one qubit through the sequence H, T, H, S, H applied to |0⟩.',
    used: 'Debugging circuits in simulators and step-through debuggers, teaching, and visual explanations of algorithms.',
    w: ['Quantum_logic_gate'], rel: ['bloch-vector', 'amplitude-evolution', 'bloch-trajectory'],
    draw: () => { const s2 = Math.SQRT1_2; const G = { H: [[[s2, 0], [s2, 0]], [[s2, 0], [-s2, 0]]], T: [[[1, 0], [0, 0]], [[0, 0], Q.cx.exp(PI / 4)]], S: [[[1, 0], [0, 0]], [[0, 0], [0, 1]]] }; const seq = ['H', 'T', 'H', 'S', 'H']; let v = [[1, 0], [0, 0]]; const B = [Q.blochOf(...v)];
      seq.forEach(g => { const M = G[g]; v = [Q.cx.add(Q.cx.mul(M[0][0], v[0]), Q.cx.mul(M[0][1], v[1])), Q.cx.add(Q.cx.mul(M[1][0], v[0]), Q.cx.mul(M[1][1], v[1]))]; B.push(Q.blochOf(...v)); });
      const step = k => B.flatMap((b, i) => [[i - .5, b[k]], [i + .5, b[k]]]); const lab = ['start', ...seq];
      return Q.plot({ title: 'Bloch components through H, T, H, S, H', x: [-.5, 5.5], y: [-1.1, 1.1], xl: 'after gate', yl: 'expectation value', xt: [0, 1, 2, 3, 4, 5], xlab: v => lab[v] || '', series: [{ pts: step(0), c: C.red, label: '⟨X⟩' }, { pts: step(1), c: C.green, label: '⟨Y⟩', dash: '6 3' }, { pts: step(2), c: C.blue, label: '⟨Z⟩' }], legX: 300, legY: 40 }); } });

  V({ id: 'amplitude-evolution', n: 95, cat: 'algo', dom: 'computing', form: 'plot', name: 'Amplitude evolution plot',
    what: 'A line plot of selected amplitudes (or probabilities) as functions of algorithm steps. It shows how an algorithm moves weight between basis states over time.',
    read: 'For Grover search the marked amplitude grows as sin((2k + 1)θ) and the unmarked amplitudes shrink as cos((2k + 1)θ)/√(N − 1). Running past the optimum makes the marked amplitude fall again.',
    ex: 'Exact Grover amplitudes for N = 64 over 12 iterations, where sin θ = 1/8. The optimum is near k = 6.',
    used: 'Teaching amplitude amplification, choosing iteration counts, and fixed-point search variants.',
    w: ['Grover%27s_algorithm'], ax: ['quant-ph/9605043'], rel: ['grover-iteration-plot', 'amplitude-bar-chart', 'grover-geometry'],
    draw: () => { const N = 64, th = Math.asin(1 / 8), ks = [...Array(13).keys()]; return Q.plot({ title: 'Grover amplitudes, N = 64', x: [0, 12], y: [-1, 1.05], xl: 'iteration k', yl: 'amplitude', series: [{ pts: ks.map(k => [k, Math.sin((2 * k + 1) * th)]), c: C.red, mk: 3.5, label: 'marked item' }, { pts: ks.map(k => [k, Math.cos((2 * k + 1) * th) / Math.sqrt(N - 1)]), c: C.blue, mk: 3.5, label: 'each unmarked item' }], legX: 290, legY: 220 }); } });

  V({ id: 'grover-iteration-plot', n: 96, cat: 'algo', dom: 'computing', form: 'plot', name: 'Grover iteration plot',
    what: 'The success probability of Grover search plotted against the number of iterations. It is a sinusoid in the number of iterations, P(k) = sin²((2k + 1)θ) with sin θ = √(M/N) for M marked items out of N.',
    read: 'The first maximum occurs near k ≈ (π/4)√(N/M), the famous quadratic speed-up. Overshooting reduces the probability, so knowing (or estimating) M matters.',
    ex: 'Exact curves for N = 16, 64 and 256 with one marked item, evaluated at integer iteration counts.',
    used: 'Algorithm courses, resource estimates for search-based subroutines, and amplitude amplification design.',
    w: ['Grover%27s_algorithm'], ax: ['quant-ph/9605043'], rel: ['amplitude-evolution', 'grover-geometry', 'q-sphere'],
    draw: () => Q.plot({ title: 'Grover success probability vs iterations', x: [0, 25], y: [0, 1.05], xl: 'iteration k', yl: 'P(success)', series: [16, 64, 256].map((N, i) => { const th = Math.asin(1 / Math.sqrt(N)); return { pts: [...Array(26).keys()].map(k => [k, Math.sin((2 * k + 1) * th) ** 2]), c: [C.blue, C.teal, C.red][i], mk: 2.8, label: 'N = ' + N }; }), legX: 300, legY: 220 }) });

  V({ id: 'phase-estimation-histogram', n: 97, cat: 'algo', dom: 'computing', form: 'plot', name: 'Phase estimation histogram',
    what: 'The outcome distribution of quantum phase estimation with t counting qubits. If the phase φ is exactly representable with t bits, one outcome has probability 1; otherwise the distribution peaks at the nearest t-bit fractions with a characteristic sinc-like spread.',
    read: 'The peak outcome m estimates φ ≈ m/2ᵗ. The probability of hitting one of the two nearest values is at least 8/π² ≈ 0.81. Tails can be suppressed by adding extra counting qubits.',
    ex: 'Exact probabilities P(m) = |2^{−t} Σₖ e^{2πik(φ − m/2ᵗ)}|² for t = 5 counting qubits and φ = 0.3, which lies between 9/32 ≈ 0.281 and 10/32 ≈ 0.313.',
    used: 'Shor\'s algorithm, quantum chemistry energy estimation, HHL, and hardware demonstrations of phase estimation.',
    w: ['Quantum_phase_estimation_algorithm'], rel: ['measurement-histogram', 'qft-phase-plot', 'shor-period-plot'],
    draw: () => { const t = 5, Nn = 32, phi = .3; const P = [...Array(Nn).keys()].map(m => { let re = 0, im = 0; for (let k = 0; k < Nn; k++) { const a = 2 * PI * k * (phi - m / Nn); re += Math.cos(a); im += Math.sin(a); } return (re * re + im * im) / (Nn * Nn); });
      return Q.bars({ labels: P.map((_, m) => m % 4 === 0 ? String(m) : ''), values: P, y: [0, .65], c: P.map((_, m) => m === 9 || m === 10 ? C.red : C.blue), yl: 'probability', xl: 'outcome m (estimate m/32)', title: 'Phase estimation with t = 5, φ = 0.3', vlab: v => v > .1 ? v.toFixed(3) : '' }); } });

  V({ id: 'variational-landscape', n: 98, cat: 'algo', dom: 'computing', form: 'plot', name: 'Variational landscape plot',
    aka: 'Also covers the loss landscape for VQE and QAOA (merged).',
    what: 'A heatmap or surface of the cost function (usually an energy ⟨ψ(θ)|H|ψ(θ)⟩) over two parameters of a variational circuit. It shows minima, saddles and flat regions that an optimizer must navigate.',
    read: 'Dark regions are low energy. Multiple equivalent minima often come from symmetries such as periodicity of rotation angles. Flat featureless landscapes signal barren plateaus; many local minima signal hard optimization.',
    ex: 'The exact landscape E(θ, φ) = cos θ + 0.5 sin θ cos φ for the one-qubit ansatz |ψ⟩ = Rz(φ)Ry(θ)|0⟩ and H = Z + 0.5X. The global minimum is −√1.25 ≈ −1.118.',
    used: 'VQE and QAOA research, choosing initial parameters, and diagnosing optimizer failures.',
    w: ['Variational_quantum_eigensolver', 'Quantum_approximate_optimization_algorithm'], ax: ['1304.3061', '1411.4028'], rel: ['cost-trajectory', 'parameter-trajectory', 'barren-plateau'],
    draw: () => Q.field({ f: (p, t) => E(t, p), xr: [0, 2 * PI], yr: [0, PI], n: 70, xl: 'φ', yl: 'θ', title: 'Energy landscape E(θ, φ)', cblab: 'E', W: 470, H: 340, xt: [0, PI / 2, PI, 3 * PI / 2, 2 * PI], xlab: v => ['0', 'π/2', 'π', '3π/2', '2π'][Math.round(v / (PI / 2))], yt: [0, PI / 2, PI], ylab: v => ['0', 'π/2', 'π'][Math.round(v / (PI / 2))] }) });

  V({ id: 'cost-trajectory', n: 99, cat: 'algo', dom: 'computing', form: 'plot', name: 'Cost-function trajectory plot',
    aka: 'Also covers the energy convergence plot (merged).',
    what: 'The value of the cost function (energy) after each optimizer iteration of a variational algorithm, usually with a reference line at the exact answer and sometimes a band for chemical accuracy.',
    read: 'Fast early decrease followed by a plateau is typical. The gap between the final value and the exact energy is the variational error. Noisy hardware curves fluctuate because energies are estimated from finite shots.',
    ex: 'Plain gradient descent (step size 0.35, exact gradients) on the landscape E(θ, φ) = cos θ + 0.5 sin θ cos φ starting at θ = 1.2, φ = 0.5, converging to the exact minimum −1.118. A second curve adds simulated shot noise with standard deviation 0.03.',
    used: 'Reporting VQE and QAOA results, comparing optimizers (SPSA, Adam, COBYLA), and convergence diagnostics.',
    w: ['Variational_quantum_eigensolver'], ax: ['1304.3061'], rel: ['variational-landscape', 'parameter-trajectory'],
    draw: () => { const tr = gd(), r = Q.rng(5); return Q.plot({ title: 'VQE energy vs iteration', x: [0, 40], y: [-1.25, 1], xl: 'iteration', yl: 'energy', series: [{ pts: tr.map((p, i) => [i, p[2] + .03 * Q.gauss(r)]), c: C.mute, w: 1.2, mk: 2, label: 'with shot noise' }, { pts: tr.map((p, i) => [i, p[2]]), c: C.blue, label: 'exact gradient descent' }], hl: [{ y: Emin, c: C.red, label: 'exact ground energy −1.118' }], legX: 290, legY: 40 }); } });

  V({ id: 'barren-plateau', n: 101, cat: 'algo', dom: 'computing', form: 'plot', name: 'Barren plateau plot (gradient variance)',
    what: 'A plot of the variance of cost-function gradients over random parameter initializations versus the number of qubits. McClean et al. showed that for sufficiently random (2-design) circuits this variance decays exponentially, so gradients become exponentially small: a barren plateau.',
    read: 'On a log scale an exponential decay is a straight line. A slope near −1 per qubit (variance ∝ 2^{−n}) is typical for global cost functions on deep random circuits; local costs with shallow circuits decay only polynomially (Cerezo et al.).',
    ex: 'Model curves: Var ∝ 2^{−n} for a global cost with a deep random ansatz, and Var ∝ n^{−2} for a local cost with a shallow ansatz. These are scaling laws taken from the literature, drawn with unit prefactors.',
    used: 'Variational algorithm design, choosing ansätze and cost functions, and initialization strategies.',
    w: ['Barren_plateau'], ax: ['1803.11173', '2001.00550'], rel: ['variational-landscape', 'cost-trajectory'],
    draw: () => { const ns = [...Array(19).keys()].map(n => n + 2); return Q.plot({ title: 'Gradient variance vs number of qubits (scaling models)', x: [2, 20], y: [1e-6, 1], logy: true, xl: 'number of qubits n', yl: 'Var[∂C/∂θ]', series: [{ pts: ns.map(n => [n, Math.pow(2, -n)]), c: C.red, mk: 3, label: 'global cost: 2^(−n)' }, { pts: ns.map(n => [n, 1 / (n * n)]), c: C.blue, mk: 3, label: 'local cost: n^(−2)' }], legX: 70, legY: 230 }); } });

  V({ id: 'parameter-trajectory', n: 102, cat: 'algo', dom: 'computing', form: 'plot', name: 'Parameter trajectory plot',
    what: 'The path taken by an optimizer through parameter space, drawn on top of the cost landscape. It shows how the optimizer moves, where it slows down, and which minimum it reaches.',
    read: 'Dense dots mean small steps (flat regions or small learning rate). Zig-zags indicate a poorly conditioned landscape. Paths ending in different minima from different starts reveal multiple solutions.',
    ex: 'The gradient-descent path from the cost-trajectory example, plotted in the (φ, θ) plane over the exact landscape. It ends at θ ≈ 2.68, φ = π, the global minimum.',
    used: 'Optimizer comparisons, teaching gradient descent and natural gradient, and diagnosing local minima.',
    w: ['Gradient_descent'], rel: ['variational-landscape', 'cost-trajectory'],
    draw: () => { const tr = gd(); return Q.field({ f: (p, t) => E(t, p), xr: [0, 2 * PI], yr: [0, PI], n: 60, xl: 'φ', yl: 'θ', title: 'Optimizer path on the energy landscape', cblab: 'E', W: 470, H: 340, extra: A => Q.path(Q.pl(tr.map(p => [A.X(p[1]), A.Y(p[0])])), '#ffffff', 'none', 2.4) + tr.map(p => Q.circ(A.X(p[1]), A.Y(p[0]), 2.6, C.red, '#fff', .8)).join('') + Q.text(A.X(tr[0][1]) + 8, A.Y(tr[0][0]) - 8, 'start', { size: 11, c: '#fff', a: 'start', w: 700 }) }); } });

  V({ id: 'grover-geometry', n: 216, cat: 'algo', dom: 'computing', form: 'geometric', name: 'Grover 2D rotation (geometric) picture',
    what: 'Grover search never leaves the plane spanned by the marked state |w⟩ and the uniform superposition of unmarked states |s′⟩. Each iteration (oracle then diffusion) rotates the state by 2θ toward |w⟩, where sin θ = 1/√N.',
    read: 'The starting state |s⟩ is at angle θ above |s′⟩. After k iterations the angle is (2k + 1)θ, so about (π/4)√N iterations reach |w⟩. The oracle reflects about |s′⟩ and the diffusion reflects about |s⟩.',
    ex: 'The plane for N = 16 (θ ≈ 14.5°) with the state after 0, 1, 2 and 3 iterations, at angles 14.5°, 43.4°, 72.3° and 101.2°; three iterations slightly overshoot |w⟩.',
    used: 'Teaching Grover\'s algorithm and amplitude amplification, and proofs of optimality.',
    w: ['Grover%27s_algorithm', 'Amplitude_amplification'], ax: ['quant-ph/9605043'], rel: ['amplitude-amplification', 'grover-iteration-plot'],
    draw: () => { const th = Math.asin(1 / 4), W = 420, H = 360, cx = 80, cy = 300, R = 240; let s = Q.title(W, 'Grover iterations rotate by 2θ (N = 16)');
      s += Q.arrow(cx, cy, cx + R + 20, cy, C.mute, 1.4) + Q.arrow(cx, cy, cx, cy - R - 20, C.mute, 1.4) + Q.text(cx + R + 22, cy + 14, '|s′⟩', { size: 13, a: 'start' }) + Q.text(cx - 6, cy - R - 26, '|w⟩', { size: 13, a: 'end' });
      for (let k = 0; k < 4; k++) { const a = (2 * k + 1) * th; s += Q.arrow(cx, cy, cx + R * Math.cos(a), cy - R * Math.sin(a), [C.blue, C.teal, C.amber, C.red][k], 2.2, 9) + Q.text(cx + (R + 16) * Math.cos(a), cy - (R + 16) * Math.sin(a), k === 0 ? '|s⟩' : 'k=' + k, { size: 12, w: 700, c: [C.blue, C.teal, C.amber, C.red][k] }); }
      s += Q.path(`M${cx + 60} ${cy}A60 60 0 0 0 ${Q.n2(cx + 60 * Math.cos(th))} ${Q.n2(cy - 60 * Math.sin(th))}`, C.ink, 'none', 1.2) + Q.text(cx + 72, cy - 8, 'θ', { size: 13, it: true }); return Q.svg(W, H, s); } });

  V({ id: 'amplitude-amplification', n: 217, cat: 'algo', dom: 'computing', form: 'geometric', name: 'Amplitude-amplification geometry diagram',
    what: 'Amplitude amplification (Brassard, Høyer, Mosca and Tapp) generalizes Grover search: any algorithm A that succeeds with probability a = sin²θ can be boosted by repeating Q = −A S₀ A† S_χ. Geometrically Q is the product of two reflections, which is a rotation by twice the angle between the mirrors.',
    read: 'The two mirror lines are the "bad" subspace (reflection S_χ) and the initial state A|0⟩ (reflection by A S₀ A†). Reflecting the state in both mirrors rotates it by 2θ toward the "good" subspace.',
    ex: 'One step drawn explicitly with θ = 20°: the state at 20° is reflected to −20° by the first mirror and then to 60° by the second, a net rotation of 2θ = 40°.',
    used: 'Quadratic speed-ups for Monte Carlo (amplitude estimation), quantum walk search, and fixed-point algorithms.',
    w: ['Amplitude_amplification'], ax: ['quant-ph/0005055'], rel: ['grover-geometry', 'qsp-polynomial'],
    draw: () => { const th = 20 * PI / 180, W = 420, H = 330, cx = 200, cy = 200, R = 140; let s = Q.title(W, 'Two reflections make a rotation');
      const ln = (a, c, l) => Q.line(cx - R * 1.05 * Math.cos(a), cy + R * 1.05 * Math.sin(a), cx + R * 1.05 * Math.cos(a), cy - R * 1.05 * Math.sin(a), c, 1.4, '6 4') + Q.text(cx + (R + 30) * Math.cos(a), cy - (R + 22) * Math.sin(a), l, { size: 11, c });
      s += Q.circ(cx, cy, R, 'none', C.grid, 1) + ln(0, C.violet, 'bad axis (S_χ)') + ln(th, C.teal, 'A|0⟩ axis');
      [[th, C.blue, 'ψ'], [-th, C.amber, 'after S_χ (−20°)'], [3 * th, C.red, 'after both (60°)']].forEach(([a, c, l]) => s += Q.arrow(cx, cy, cx + R * Math.cos(a), cy - R * Math.sin(a), c, 2.2, 9) + Q.text(cx + (R + 8) * Math.cos(a) + 8, cy - (R + 8) * Math.sin(a) + (a < 0 ? 12 : -4), l, { size: 11, a: 'start', c, w: 700 }));
      return Q.svg(W, H, s); } });

  V({ id: 'quantum-walk', n: 218, cat: 'algo', dom: 'computing', form: 'plot', name: 'Quantum walk probability-spread plot',
    what: 'The position distribution of a quantum walker after many steps, compared with a classical random walk. A discrete-time quantum walk uses a coin qubit and a conditional shift; interference produces ballistic spreading instead of diffusion.',
    read: 'The classical walk is a binomial centered at 0 with width ~√t. The Hadamard quantum walk has most probability near ±t/√2 and spreads linearly in t, with oscillating fringes. This faster spreading underlies quantum walk search speed-ups.',
    ex: 'Exact simulation of 100 steps of the Hadamard walk on a line from the symmetric coin state (|↑⟩ + i|↓⟩)/√2, compared with the classical binomial distribution (both shown on even sites only).',
    used: 'Quantum walk algorithms (spatial search, element distinctness), transport in photonic lattices, and teaching interference.',
    w: ['Quantum_walk'], ax: ['quant-ph/0303081'], rel: ['grover-iteration-plot', 'linear-optical-circuit'],
    draw: () => { const T = 100, L = 2 * T + 1; let a = Array.from({ length: L }, () => [0, 0]), b = Array.from({ length: L }, () => [0, 0]); a[T] = [Math.SQRT1_2, 0]; b[T] = [0, Math.SQRT1_2]; const h = Math.SQRT1_2;
      for (let t = 0; t < T; t++) { const na = Array.from({ length: L }, () => [0, 0]), nb = Array.from({ length: L }, () => [0, 0]); for (let x = 1; x < L - 1; x++) { const u = Q.cx.sc(Q.cx.add(a[x], b[x]), h), d = Q.cx.sc(Q.cx.add(a[x], Q.cx.sc(b[x], -1)), h); na[x - 1] = Q.cx.add(na[x - 1], u); nb[x + 1] = Q.cx.add(nb[x + 1], d); } a = na; b = nb; }
      const qp = [], cp = []; for (let x = 0; x < L; x += 2) { const pos = x - T; qp.push([pos, Q.cx.abs2(a[x]) + Q.cx.abs2(b[x])]); let lc = 0; const k = (pos + T) / 2; for (let i = 1; i <= k; i++) lc += Math.log((T - k + i) / i); cp.push([pos, Math.exp(lc - T * Math.LN2)]); }
      return Q.plot({ title: 'Quantum vs classical walk after 100 steps', x: [-100, 100], y: [0, .12], xl: 'position', yl: 'probability', series: [{ pts: cp, c: C.mute, label: 'classical random walk' }, { pts: qp, c: C.violet, label: 'Hadamard quantum walk' }], legX: 290, legY: 40 }); } });

  V({ id: 'qft-phase-plot', n: 219, cat: 'algo', dom: 'computing', form: 'plot', name: 'QFT periodicity plot',
    what: 'A two-panel picture of what the quantum Fourier transform does to periodic states: a comb of amplitudes with period r in the input becomes a comb of peaks spaced N/r apart in the output.',
    read: 'Top: input probabilities with period r. Bottom: output probabilities after the QFT. Measuring the output gives a multiple of N/r, from which r can be recovered. When N/r is not an integer the peaks broaden slightly.',
    ex: 'N = 32 basis states with input amplitude nonzero on x = 1, 5, 9, ..., 29 (period r = 4). The exact QFT output has four equal peaks at 0, 8, 16 and 24, each with probability 1/4.',
    used: 'Shor\'s algorithm, period finding, hidden subgroup problems, and teaching the QFT.',
    w: ['Quantum_Fourier_transform'], rel: ['shor-period-plot', 'phase-colored-amplitude', 'phase-estimation-histogram'],
    draw: () => { const N = 32, r = 4, inA = [...Array(N).keys()].map(x => x % r === 1 ? 1 / Math.sqrt(N / r) : 0); const out = [...Array(N).keys()].map(y => { let re = 0, im = 0; inA.forEach((a, x) => { re += a * Math.cos(2 * PI * x * y / N); im += a * Math.sin(2 * PI * x * y / N); }); return (re * re + im * im) / N; });
      const W = 480, H = 340; const A1 = Q.bars({ labels: inA.map((_, i) => i % 4 === 0 ? String(i) : ''), values: inA.map(a => a * a), y: [0, .3], c: C.blue, yl: 'P(x)', title: 'Input: period 4', W, H: 170, m: { b: 26, t: 28 } }), A2 = Q.bars({ labels: out.map((_, i) => i % 4 === 0 ? String(i) : ''), values: out, y: [0, .3], c: C.red, yl: 'P(y)', title: 'After QFT: peaks every N/r = 8', W, H: 170, m: { b: 26, t: 28 } });
      return Q.svg(W, H, A1.replace(/^<svg[^>]*>/, '<g>').replace(/<\/svg>$/, '</g>') + A2.replace(/^<svg[^>]*>/, '<g transform="translate(0,170)">').replace(/<\/svg>$/, '</g>')); } });

  V({ id: 'shor-period-plot', n: 220, cat: 'algo', dom: 'computing', form: 'plot', name: 'Shor period-finding peak plot',
    what: 'Shor\'s algorithm computes f(x) = aˣ mod N in superposition and Fourier transforms the input register. The measured value y is concentrated near multiples of Q/r, where r is the period of f; continued fractions then recover r.',
    read: 'Peaks appear near y ≈ kQ/r for k = 0, ..., r − 1. When r does not divide Q (as here) the peaks have small side lobes, but the continued-fraction step still works with high probability.',
    ex: 'Factoring N = 21 with a = 2, whose period is r = 6 (2⁶ = 64 ≡ 1 mod 21), using a Q = 256 input register. Probabilities are computed exactly as P(y) = Σ_v |Q⁻¹ Σ_{x: f(x) = v} e^{2πixy/Q}|², with peaks near multiples of 256/6 ≈ 42.7.',
    used: 'Teaching Shor\'s algorithm, interpreting hardware demonstrations, and resource estimates for cryptanalysis.',
    w: ['Shor%27s_algorithm', 'Continued_fraction'], ax: ['quant-ph/9508027'], rel: ['qft-phase-plot', 'phase-estimation-histogram', 'resource-estimation'],
    draw: () => { const Qn = 256, N = 21, a = 2; const f = [], cls = {}; let v = 1; for (let x = 0; x < Qn; x++) { f.push(v); (cls[v] = cls[v] || []).push(x); v = v * a % N; }
      const P = [...Array(Qn).keys()].map(y => Object.values(cls).reduce((s, xs) => { let re = 0, im = 0; xs.forEach(x => { re += Math.cos(2 * PI * x * y / Qn); im += Math.sin(2 * PI * x * y / Qn); }); return s + (re * re + im * im) / (Qn * Qn); }, 0));
      return Q.plot({ title: 'Shor output distribution, N = 21, a = 2, Q = 256', x: [0, 256], y: [0, .18], xl: 'measured y', yl: 'probability', series: [{ pts: P.flatMap((p, y) => [[y, 0], [y, p], [y, 0]]), c: C.violet, w: 1.4 }], vl: [1, 2, 3, 4, 5].map(k => ({ x: k * Qn / 6, c: C.red })) }); } });

  V({ id: 'qsp-polynomial', n: 221, cat: 'algo', dom: 'computing', form: 'plot', name: 'QSP and QSVT polynomial response plot',
    what: 'Quantum signal processing (Low and Chuang) interleaves a signal rotation W(x) with phase rotations e^{iφₖZ}. The resulting matrix element ⟨0|U|0⟩ is a polynomial P(x) in the signal x, whose shape is chosen through the phases. QSVT (Gilyén, Su, Low and Wiebe) applies the same polynomial to the singular values of a block-encoded matrix.',
    read: 'The horizontal axis is the signal x ∈ [−1, 1] (for QSVT, a singular value) and the vertical axis is the polynomial response. All-zero phases give the Chebyshev polynomial T_d(x); other phase sets give other bounded polynomials of degree at most d, for example approximations to sign or inverse functions.',
    ex: 'Exact computation of Re⟨0|U|0⟩ for degree d = 5 with W(x) = [[x, i√(1 − x²)], [i√(1 − x²), x]]: with all phases zero (equal to T₅(x)), and with the phase list (0.3, −0.6, 0.9, 0.9, −0.6, 0.3) as an example of a different response.',
    used: 'Hamiltonian simulation, matrix inversion, amplitude amplification, and the "grand unification" of quantum algorithms.',
    w: ['Quantum_signal_processing'], ax: ['1606.02685', '1806.01838'], rel: ['amplitude-amplification', 'trotter-error'],
    draw: () => { const resp = (ph, x) => { const s = Math.sqrt(1 - x * x); const Wm = [[[x, 0], [0, s]], [[0, s], [x, 0]]]; const Rz = p => [[Q.cx.exp(p), [0, 0]], [[0, 0], Q.cx.exp(-p)]]; const mm = (A, B) => [[Q.cx.add(Q.cx.mul(A[0][0], B[0][0]), Q.cx.mul(A[0][1], B[1][0])), Q.cx.add(Q.cx.mul(A[0][0], B[0][1]), Q.cx.mul(A[0][1], B[1][1]))], [Q.cx.add(Q.cx.mul(A[1][0], B[0][0]), Q.cx.mul(A[1][1], B[1][0])), Q.cx.add(Q.cx.mul(A[1][0], B[0][1]), Q.cx.mul(A[1][1], B[1][1]))]];
        let U = Rz(ph[0]); for (let k = 1; k < ph.length; k++) U = mm(mm(U, Wm), Rz(ph[k])); return U[0][0][0]; };
      const xs = Q.range(-1, 1, 300); return Q.plot({ title: 'QSP responses of degree 5', x: [-1, 1], y: [-1.1, 1.1], xl: 'signal x', yl: 'Re ⟨0|U|0⟩', series: [{ pts: xs.map(x => [x, resp([0, 0, 0, 0, 0, 0], x)]), c: C.blue, label: 'all phases 0: T₅(x)' }, { pts: xs.map(x => [x, resp([.3, -.6, .9, .9, -.6, .3], x)]), c: C.red, label: 'example phase list' }, { pts: xs.map(x => [x, 16 * x ** 5 - 20 * x ** 3 + 5 * x]), c: C.amber, dash: '3 5', w: 2.5, label: 'T₅ formula check' }], legX: 70, legY: 40 }); } });

  V({ id: 'trotter-error', n: 222, cat: 'algo', dom: 'computing', form: 'plot', name: 'Trotter error scaling plot',
    what: 'Product formulas approximate e^{−i(A+B)t} by alternating short evolutions under A and B. A log-log plot of the error against the number of steps n shows the order of the formula: first-order Lie-Trotter error falls as 1/n and second-order Strang splitting as 1/n².',
    read: 'Straight lines on log-log axes give the scaling exponent. The prefactor depends on commutators such as [A, B], which is why commuting or nearly commuting terms simulate cheaply.',
    ex: 'Exact operator-norm errors for A = X and B = Z on one qubit with t = 1, using closed-form SU(2) exponentials, for n = 1 to 1000.',
    used: 'Hamiltonian simulation resource estimates, choosing step sizes, and comparing product formulas with QSP and qubitization.',
    w: ['Hamiltonian_simulation', 'Lie_product_formula'], ax: ['1912.08854'], rel: ['qsp-polynomial', 'resource-estimation'],
    draw: () => { const ex = (h, t) => { const n = Math.hypot(...h), c = Math.cos(n * t), s = Math.sin(n * t) / n; return [[[c, -s * h[2]], [-s * h[1], -s * h[0]]], [[s * h[1], -s * h[0]], [c, s * h[2]]]]; };
      const mm = (A, B) => [[Q.cx.add(Q.cx.mul(A[0][0], B[0][0]), Q.cx.mul(A[0][1], B[1][0])), Q.cx.add(Q.cx.mul(A[0][0], B[0][1]), Q.cx.mul(A[0][1], B[1][1]))], [Q.cx.add(Q.cx.mul(A[1][0], B[0][0]), Q.cx.mul(A[1][1], B[1][0])), Q.cx.add(Q.cx.mul(A[1][0], B[0][1]), Q.cx.mul(A[1][1], B[1][1]))]];
      const pw = (M, n) => { let R = [[[1, 0], [0, 0]], [[0, 0], [1, 0]]]; for (let i = 0; i < n; i++) R = mm(R, M); return R; };
      const nrm = D => { const a = Q.cx.abs2(D[0][0]) + Q.cx.abs2(D[1][0]), d = Q.cx.abs2(D[0][1]) + Q.cx.abs2(D[1][1]), b = Q.cx.add(Q.cx.mul(Q.cx.conj(D[0][0]), D[0][1]), Q.cx.mul(Q.cx.conj(D[1][0]), D[1][1])); return Math.sqrt((a + d) / 2 + Math.sqrt(((a - d) / 2) ** 2 + Q.cx.abs2(b))); };
      const exact = ex([1, 0, 1], 1), err = (M) => nrm(M.map((r, i) => r.map((z, j) => Q.cx.add(z, Q.cx.sc(exact[i][j], -1)))));
      const ns = [1, 2, 3, 5, 8, 13, 20, 32, 50, 80, 130, 200, 320, 500, 1000];
      return Q.plot({ title: 'Product-formula error, H = X + Z, t = 1', x: [1, 1000], y: [1e-7, 1], logx: true, logy: true, xl: 'number of steps n', yl: 'operator-norm error', series: [{ pts: ns.map(n => [n, err(pw(mm(ex([1, 0, 0], 1 / n), ex([0, 0, 1], 1 / n)), n))]), c: C.red, mk: 3, label: '1st order (Lie-Trotter)' }, { pts: ns.map(n => [n, err(pw(mm(mm(ex([1, 0, 0], .5 / n), ex([0, 0, 1], 1 / n)), ex([1, 0, 0], .5 / n)), n))]), c: C.blue, mk: 3, label: '2nd order (Strang)' }], legX: 290, legY: 40 }); } });

  V({ id: 'complexity-classes', n: 223, cat: 'algo', dom: 'theory', form: 'diagram', name: 'Complexity-class inclusion diagram',
    what: 'A diagram of the known inclusions between complexity classes relevant to quantum computing: P ⊆ BPP ⊆ BQP ⊆ PP ⊆ PSPACE, NP ⊆ QMA ⊆ PP, and BQP ⊆ QMA. BQP is the class of problems efficiently solvable by a quantum computer with bounded error.',
    read: 'Nesting means inclusion. None of the drawn inclusions between P and PSPACE is known to be strict, and BQP versus NP is open in both directions. Problems such as factoring sit in BQP ∩ NP but are not believed to be NP-complete. PostBQP equals PP (Aaronson).',
    ex: 'Nested regions for P, BPP, BQP, NP, QMA, PP and PSPACE, with factoring marked inside BQP ∩ NP.',
    used: 'Understanding what quantum computers can and cannot do, quantum supremacy arguments, and Hamiltonian complexity (QMA-completeness of local Hamiltonians).',
    w: ['BQP', 'QMA'], x: [['Complexity Zoo', 'https://complexityzoo.net']], rel: ['shor-period-plot'],
    draw: () => { const W = 460, H = 360; let s = Q.title(W, 'Known inclusions (strictness unknown)'); const el = (cx, cy, rx, ry, c, l, lx, ly) => Q.path(`M${cx - rx} ${cy}A${rx} ${ry} 0 1 0 ${cx + rx} ${cy}A${rx} ${ry} 0 1 0 ${cx - rx} ${cy}Z`, c, c + '14', 1.6) + Q.text(lx, ly, l, { size: 12.5, w: 700, c });
      s += el(230, 200, 210, 150, C.ink, 'PSPACE', 230, 62) + el(230, 210, 180, 120, C.violet, 'PP = PostBQP', 230, 102) + el(230, 220, 150, 92, C.teal, 'QMA', 330, 150) + el(175, 235, 80, 62, C.blue, 'BQP', 125, 200) + el(280, 240, 75, 60, C.red, 'NP', 315, 215) + el(175, 250, 46, 36, C.amber, 'BPP', 150, 240) + el(175, 258, 24, 20, C.green, 'P', 175, 260);
      s += Q.circ(232, 240, 4, C.ink) + Q.text(236, 296, 'factoring', { size: 11 }) + Q.line(232, 244, 236, 286, C.ink, 1); return Q.svg(W, H, s); } });
})();
