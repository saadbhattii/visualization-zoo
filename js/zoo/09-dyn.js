(function () {
  const { col: C } = Q; const PI = Math.PI;
  /* small state-vector simulator for N qubits (bit q of index = qubit q) */
  const SV = {
    zero: N => { const re = new Float64Array(1 << N), im = new Float64Array(1 << N); re[0] = 1; return { N, re, im }; },
    rand: (N, r) => { const re = new Float64Array(1 << N), im = new Float64Array(1 << N); let n = 0; for (let i = 0; i < re.length; i++) { re[i] = Q.gauss(r); im[i] = Q.gauss(r); n += re[i] ** 2 + im[i] ** 2; } n = Math.sqrt(n); for (let i = 0; i < re.length; i++) { re[i] /= n; im[i] /= n; } return { N, re, im }; },
    copy: s => ({ N: s.N, re: Float64Array.from(s.re), im: Float64Array.from(s.im) }),
    rx: (s, q, b) => { const c = Math.cos(b), sn = Math.sin(b), m = 1 << q; for (let i = 0; i < s.re.length; i++) if (!(i & m)) { const j = i | m, ar = s.re[i], ai = s.im[i], br = s.re[j], bi = s.im[j]; s.re[i] = c * ar + sn * bi; s.im[i] = c * ai - sn * br; s.re[j] = c * br + sn * ai; s.im[j] = c * bi - sn * ar; } },
    diag: (s, f) => { for (let i = 0; i < s.re.length; i++) { const ph = f(i), c = Math.cos(ph), sn = Math.sin(ph), a = s.re[i], b = s.im[i]; s.re[i] = c * a - sn * b; s.im[i] = c * b + sn * a; } },
    z: (s, q) => { const m = 1 << q; for (let i = 0; i < s.re.length; i++) if (i & m) { s.re[i] = -s.re[i]; s.im[i] = -s.im[i]; } },
    dot: (a, b) => { let re = 0, im = 0; for (let i = 0; i < a.re.length; i++) { re += a.re[i] * b.re[i] + a.im[i] * b.im[i]; im += a.re[i] * b.im[i] - a.im[i] * b.re[i]; } return [re, im]; },
  };
  Q.SV = SV;
  /* kicked Ising Floquet step: U = exp(-i sum(J ZZ + h Z)) exp(-i b sum X) */
  const KI = { J: PI / 4, b: PI / 4, h: 0.5 };
  const kiPhase = (N, sgn) => i => { let e = 0; for (let q = 0; q < N; q++) { const z = (i >> q & 1) ? -1 : 1; e += KI.h * z; if (q < N - 1) e += KI.J * z * ((i >> (q + 1) & 1) ? -1 : 1); } return -sgn * e; };
  const kiStep = (s, inv) => { const N = s.N; if (!inv) { for (let q = 0; q < N; q++) SV.rx(s, q, KI.b); SV.diag(s, kiPhase(N, 1)); } else { SV.diag(s, kiPhase(N, -1)); for (let q = 0; q < N; q++) SV.rx(s, q, -KI.b); } };
  Q.kiStep = kiStep;
  /* 2x2 complex density matrix helpers for a driven, damped qubit (|0> ground, |1> excited) */
  const bloch2 = (Om, g, T, dt) => { // returns [[t, P1]] from master equation, start in |0>
    let r = [[1, 0], [0, 0], [0, 0], [0, 0]]; // rho00, rho01, rho10, rho11 as complex
    const f = (r) => { const [a, b, c, d] = r; // H = Om/2 X ; L = sqrt(g)|0><1|
      const mi = (z, s) => [z[1] * s, -z[0] * s]; // -i*z*s
      const comm = [Q.cx.add(c, Q.cx.sc(b, -1)), Q.cx.add(d, Q.cx.sc(a, -1)), Q.cx.add(a, Q.cx.sc(d, -1)), Q.cx.add(b, Q.cx.sc(c, -1))]; // [X,rho]
      const H = comm.map(z => mi(z, Om / 2));
      return [Q.cx.add(H[0], Q.cx.sc(d, g)), Q.cx.add(H[1], Q.cx.sc(b, -g / 2)), Q.cx.add(H[2], Q.cx.sc(c, -g / 2)), Q.cx.add(H[3], Q.cx.sc(d, -g))]; };
    const add = (r, k, h) => r.map((z, i) => Q.cx.add(z, Q.cx.sc(k[i], h))); const out = [];
    for (let t = 0; t <= T + 1e-9; t += dt) { out.push([t, r[3][0]]); const k1 = f(r), k2 = f(add(r, k1, dt / 2)), k3 = f(add(r, k2, dt / 2)), k4 = f(add(r, k3, dt)); r = r.map((z, i) => Q.cx.add(z, Q.cx.sc(Q.cx.add(Q.cx.add(k1[i], Q.cx.sc(k2[i], 2)), Q.cx.add(Q.cx.sc(k3[i], 2), k4[i])), dt / 6))); }
    return out; };

  V({ id: 'bloch-trajectory', n: 202, cat: 'dyn', dom: 'theory', form: 'geometric', name: 'Bloch-vector trajectory',
    what: 'A curve traced by the Bloch vector over time under some dynamics. Unitary evolution keeps the vector on the sphere, while decoherence pulls it inside, so the trajectory shows coherent and incoherent processes at once.',
    read: 'Rotation about z at the detuning frequency is free precession. Shrinking of the xy components is dephasing (time constant T2), and drift toward the north pole is energy relaxation to |0⟩ (time constant T1).',
    ex: 'A qubit starting at +x and evolving under the Bloch equations with precession frequency 2π × 1 (in units of 1/T2), T2 = 1.5 and T1 = 3: x = e^{−t/T2} cos ωt, y = e^{−t/T2} sin ωt, z = 1 − e^{−t/T1}. The spiral ends near |0⟩.',
    used: 'NMR and ESR, Ramsey and spin-echo explanations, optimal control, and visual checks of open-system simulations (for example QuTiP\'s Bloch class).',
    w: ['Bloch_equations', 'Relaxation_(NMR)'], rel: ['bloch-sphere', 'ramsey-plot', 't1-decay', 'state-evolution-timeline'],
    draw: () => { const T1 = 3, T2 = 1.5, w = 2 * PI; const pts = Q.range(0, 6, 500).map(t => [Math.exp(-t / T2) * Math.cos(w * t), Math.exp(-t / T2) * Math.sin(w * t), 1 - Math.exp(-t / T1)]); return Q.bloch({ W: 380, H: 350, ball: true, paths: [{ pts, c: C.red, w: 2 }], pts: [{ v: pts[0], c: C.blue, r: 5, label: 'start' }, { v: pts[pts.length - 1], c: C.ink, r: 4 }] }); } });

  V({ id: 'quantum-jump-trajectories', n: 203, cat: 'dyn', dom: 'theory', form: 'plot', name: 'Quantum-jump (stochastic trajectory) plot',
    what: 'In the quantum trajectory (Monte Carlo wave function) method, an open system is simulated as a pure state that evolves smoothly and occasionally jumps when a photon is emitted. Each run is one possible measurement record; averaging many runs reproduces the master equation.',
    read: 'Thin lines are single trajectories: smooth Rabi-like rises interrupted by sudden drops to the ground state at the moment of emission. The thick line is the average over trajectories and it agrees with the Lindblad master equation solution (dashed).',
    ex: 'A resonantly driven two-level atom with Rabi frequency Ω = 3γ, starting in the ground state, simulated with 400 first-order Monte Carlo wave function trajectories (dt = 0.005/γ). Three individual trajectories are shown together with the average and an RK4 master-equation solution.',
    used: 'Open quantum systems (Dalibard, Castin and Mølmer; Daley\'s review), photon counting experiments, continuous measurement, and QuTiP\'s mcsolve.',
    w: ['Quantum_jump_method', 'Lindbladian'], ax: ['1405.6694'], rel: ['population-dynamics', 'bloch-trajectory'],
    draw: () => { const Om = 3, g = 1, dt = .005, T = 6, ns = Math.round(T / dt) + 1, r = Q.rng(11); const avg = new Float64Array(ns), shown = [];
      for (let k = 0; k < 400; k++) { let a = [1, 0], b = [0, 0]; const tr = [];
        for (let i = 0; i < ns; i++) { const p1 = Q.cx.abs2(b); avg[i] += p1 / 400; if (k < 3) tr.push([i * dt, p1]);
          if (r() < g * p1 * dt) { a = [1, 0]; b = [0, 0]; continue; }
          const na = Q.cx.add(a, [Om / 2 * dt * b[1], -Om / 2 * dt * b[0]]), nb = Q.cx.add(Q.cx.sc(b, 1 - g / 2 * dt), [Om / 2 * dt * a[1], -Om / 2 * dt * a[0]]); const nn = Math.sqrt(Q.cx.abs2(na) + Q.cx.abs2(nb)); a = Q.cx.sc(na, 1 / nn); b = Q.cx.sc(nb, 1 / nn); }
        if (k < 3) shown.push(tr.filter((_, i) => i % 4 === 0)); }
      const me = bloch2(Om, g, T, .01);
      return Q.plot({ title: 'Driven two-level atom: jumps and their average', x: [0, T], y: [0, 1.05], xl: 'time (1/γ)', yl: 'excited population', series: [...shown.map((p, i) => ({ pts: p, c: ['#9db4ee', '#e7a99b', '#8fcfc5'][i], w: 1.2 })), { pts: [...avg].map((v, i) => [i * dt, v]).filter((_, i) => i % 4 === 0), c: C.ink, w: 2.6, label: 'average of 400' }, { pts: me, c: C.amber, dash: '6 4', w: 2, label: 'master equation' }] }); } });

  V({ id: 'population-dynamics', n: 204, cat: 'dyn', dom: 'theory', form: 'plot', name: 'Population dynamics plot',
    what: 'A plot of the occupation probabilities of energy levels (or basis states) versus time. It is the most direct way to show transfer, decay and cascades between levels.',
    read: 'Populations always sum to 1. A rise and fall of an intermediate level reveals a cascade. The time of its maximum and its peak height depend on the ratio of the two decay rates.',
    ex: 'A three-level cascade |2⟩ → |1⟩ → |0⟩ with rates γ₂ = 1 and γ₁ = 0.5, solved exactly: P₂ = e^{−γ₂t}, P₁ = γ₂(e^{−γ₂t} − e^{−γ₁t})/(γ₁ − γ₂), P₀ = 1 − P₁ − P₂.',
    used: 'Atomic physics, transmon leakage and decay of higher levels, chemical kinetics, and rate-equation models of devices.',
    w: ['Rate_equation'], rel: ['quantum-jump-trajectories', 'energy-level-diagram', 'leakage-plot'],
    draw: () => { const g2 = 1, g1 = .5, ts = Q.range(0, 12, 200); return Q.plot({ title: 'Cascade decay |2⟩ → |1⟩ → |0⟩', x: [0, 12], y: [0, 1.02], xl: 'time (1/γ₂)', yl: 'population', series: [{ pts: ts.map(t => [t, Math.exp(-g2 * t)]), c: C.red, label: 'P₂' }, { pts: ts.map(t => [t, g2 * (Math.exp(-g2 * t) - Math.exp(-g1 * t)) / (g1 - g2)]), c: C.amber, label: 'P₁' }, { pts: ts.map(t => [t, 1 - Math.exp(-g2 * t) - g2 * (Math.exp(-g2 * t) - Math.exp(-g1 * t)) / (g1 - g2)]), c: C.blue, label: 'P₀' }], legX: 300, legY: 150 }); } });

  V({ id: 'energy-level-diagram', n: 205, cat: 'dyn', dom: 'hardware', form: 'diagram', name: 'Energy-level diagram (Λ, V and ladder schemes)',
    what: 'Horizontal lines for energy eigenstates with arrows for drives, decays and couplings. It summarizes which transitions a system has and how they are addressed.',
    read: 'Vertical position is energy. Solid arrows are coherent drives, wavy or dashed arrows are spontaneous decay. In a ladder, unequal spacing (anharmonicity) is what lets a drive address only the lowest transition, which is what makes a transmon a qubit rather than a harmonic oscillator.',
    ex: 'Left: a transmon ladder with ω₀₁/2π = 5.0 GHz and anharmonicity α/2π = −250 MHz (typical values), compared with an evenly spaced harmonic oscillator. Right: a Λ system with two ground states coupled through one excited state, as used in Raman gates and EIT.',
    used: 'Superconducting and atomic qubit design, laser cooling and Raman transitions, and leakage analysis.',
    w: ['Transmon', 'Lambda-type_system'], ax: ['1904.06560'], rel: ['population-dynamics', 'transmon-potential', 'two-tone-spectroscopy'],
    draw: () => { const W = 520, H = 300; let s = Q.title(W, 'Level schemes'); const f01 = 5, a = -.25, E = [0, f01, 2 * f01 + a, 3 * f01 + 3 * a], Y = e => 260 - e * 13;
      E.forEach((e, k) => s += Q.line(40, Y(e), 130, Y(e), C.ink, 2.5) + Q.text(32, Y(e), '|' + k + '⟩', { size: 11, a: 'end' }) + Q.line(150, Y(k * f01), 200, Y(k * f01), C.mute, 2, '4 3'));
      s += Q.arrow(70, Y(0), 70, Y(f01) + 2, C.blue, 1.8) + Q.text(76, Y(f01 / 2), 'ω₀₁ = 5.0 GHz', { size: 10, a: 'start', c: C.blue }) + Q.arrow(105, Y(f01), 105, Y(E[2]) + 2, C.red, 1.8) + Q.text(110, Y((f01 + E[2]) / 2) - 8, 'ω₁₂ = 4.75', { size: 10, a: 'start', c: C.red }) + Q.text(175, 50, 'harmonic', { size: 10, c: C.mute }) + Q.text(85, 50, 'transmon', { size: 10, c: C.ink });
      const gx = 330, ex = 400, rx = 470; s += Q.line(gx - 30, 230, gx + 30, 230, C.ink, 2.5) + Q.line(rx - 30, 215, rx + 30, 215, C.ink, 2.5) + Q.line(ex - 30, 80, ex + 30, 80, C.ink, 2.5) + Q.text(gx, 248, '|g₁⟩', { size: 11 }) + Q.text(rx, 233, '|g₂⟩', { size: 11 }) + Q.text(ex, 64, '|e⟩', { size: 11 });
      s += Q.arrow(gx, 228, ex - 8, 84, C.blue, 1.8) + Q.arrow(rx, 213, ex + 8, 84, C.red, 1.8) + Q.text(345, 150, 'Ω₁', { size: 12, c: C.blue, a: 'end' }) + Q.text(455, 150, 'Ω₂', { size: 12, c: C.red, a: 'start' }) + Q.text(400, 280, 'Λ system', { size: 11.5, w: 700 }); return Q.svg(W, H, s); } });

  V({ id: 'avoided-crossing', n: 206, cat: 'dyn', dom: 'theory', form: 'plot', name: 'Avoided crossing and Landau-Zener diagram',
    what: 'When two levels are coupled with strength Δ, their energies E± = ±½√(ε² + Δ²) never cross as the bias ε is swept; they "avoid" each other with minimum gap Δ. Sweeping through the crossing at rate v = dε/dt leaves the system in the excited branch with the Landau-Zener probability P = exp(−πΔ²/(2ħv)).',
    read: 'Dashed lines are the uncoupled (diabatic) levels ±ε/2, solid lines are the adiabatic eigenstates. Slow sweeps follow the solid lines; fast sweeps jump across. The inset gives P for several sweep rates.',
    ex: 'H = (ε/2)σz + (Δ/2)σx with Δ = 1 (ħ = 1). Landau-Zener transition probabilities for sweep rates v = 0.5, 2 and 8 are exp(−π/1) ≈ 0.04, exp(−π/4) ≈ 0.46 and exp(−π/16) ≈ 0.82.',
    used: 'Adiabatic quantum computing, flux-qubit and spin-qubit control, Landau-Zener-Stückelberg interferometry, and molecular physics.',
    w: ['Avoided_crossing', 'Landau%E2%80%93Zener_formula'], rel: ['adiabatic-gap', 'two-tone-spectroscopy'],
    draw: () => { const es = Q.range(-4, 4, 200); return Q.plot({ title: 'Avoided crossing, gap Δ = 1', x: [-4, 4], y: [-2.3, 2.3], xl: 'bias ε', yl: 'energy', series: [{ pts: es.map(e => [e, e / 2]), c: C.mute, dash: '5 4' }, { pts: es.map(e => [e, -e / 2]), c: C.mute, dash: '5 4' }, { pts: es.map(e => [e, .5 * Math.hypot(e, 1)]), c: C.red, label: 'E₊' }, { pts: es.map(e => [e, -.5 * Math.hypot(e, 1)]), c: C.blue, label: 'E₋' }], legX: 60, legY: 40,
      extra: A => [[.5], [2], [8]].map(([v], i) => Q.text(A.X(1.2), A.Y(-1.5) + i * 15, `v = ${v}: P_LZ = ${Math.exp(-PI / (2 * v)).toFixed(2)}`, { size: 11, a: 'start' })).join('') + Q.line(A.X(0), A.Y(-.5), A.X(0), A.Y(.5), C.ink, 1.4) + Q.text(A.X(0) + 6, A.Y(0), 'Δ', { size: 12, a: 'start', it: true }) }); } });

  V({ id: 'adiabatic-gap', n: 207, cat: 'dyn', dom: 'computing', form: 'plot', name: 'Adiabatic spectral-gap plot',
    what: 'In adiabatic quantum computation the Hamiltonian is slowly changed from H₀ to H₁ via H(s) = (1 − s)H₀ + sH₁. A plot of the low-lying eigenvalues versus s reveals the minimum gap g_min, which sets the required runtime (roughly proportional to 1/g_min²).',
    read: 'The ground state (bottom curve) must be followed. Narrow avoided crossings mean long runtimes. Comparing g_min across problem sizes tells whether the algorithm is efficient.',
    ex: 'The unstructured search Hamiltonian with N = 16: H₀ = I − |+⟩⟨+|^{⊗4} and H₁ = I − |m⟩⟨m|. The two relevant levels are E = ½[1 ± √(1 − 4(1 − 1/N)s(1 − s))], and the remaining N − 2 levels stay at 1. The minimum gap is 1/√N = 0.25 at s = 1/2.',
    used: 'Adiabatic quantum computing and quantum annealing, runtime analysis (Roland and Cerf), and spectroscopy of annealers.',
    w: ['Adiabatic_quantum_computation', 'Quantum_annealing'], ax: ['quant-ph/0001106', 'quant-ph/0107015'], rel: ['avoided-crossing', 'grover-geometry'],
    draw: () => { const N = 16, ss = Q.range(0, 1, 200), E = (s, sg) => .5 * (1 + sg * Math.sqrt(1 - 4 * (1 - 1 / N) * s * (1 - s))); return Q.plot({ title: 'Spectrum of H(s) for adiabatic search, N = 16', x: [0, 1], y: [-.05, 1.15], xl: 'schedule s', yl: 'energy', series: [{ pts: ss.map(s => [s, E(s, -1)]), c: C.blue, label: 'ground' }, { pts: ss.map(s => [s, E(s, 1)]), c: C.red, label: 'first excited' }, { pts: ss.map(s => [s, 1]), c: C.mute, dash: '5 4', label: '14 degenerate levels' }], legX: 290, legY: 220, extra: A => Q.line(A.X(.5), A.Y(E(.5, -1)), A.X(.5), A.Y(E(.5, 1)), C.ink, 1.6) + Q.text(A.X(.5) + 6, A.Y(.5), 'g_min = 1/√N', { size: 11, a: 'start' }) }); } });

  V({ id: 'loschmidt-echo', n: 208, cat: 'dyn', dom: 'theory', form: 'plot', name: 'Loschmidt echo plot',
    what: 'The Loschmidt echo L(t) = |⟨ψ|e^{iH′t}e^{−iHt}|ψ⟩|² measures how well a state returns after evolving forward with H and backward with a slightly different H′. It quantifies sensitivity of quantum dynamics to perturbations.',
    read: 'L starts at 1. Fast, irreversible decay signals chaos or a large perturbation, while oscillating revivals signal simple integrable dynamics. Experiments realize it with time-reversal pulse sequences (NMR "magic echoes", trapped ions, superconducting qubits).',
    ex: 'A single qubit in |+⟩ with H = (ω/2)Z and H′ = (ω/2)Z + (δ/2)X, computed exactly with 2 × 2 exponentials for ω = 1 and δ = 0.2, 0.5 and 1. The echo oscillates with depth growing as δ increases.',
    used: 'Quantum chaos, decoherence and irreversibility, OTOC-related experiments, and robustness of control sequences.',
    w: ['Loschmidt_echo'], rel: ['otoc-plot', 'fidelity-decay'],
    draw: () => { const U = (h, t) => { const n = Math.hypot(...h); const c = Math.cos(n * t / 2), s = n ? Math.sin(n * t / 2) / n : 0; return [[[c, -s * h[2]], [-s * h[1], -s * h[0]]], [[s * h[1], -s * h[0]], [c, s * h[2]]]]; };
      const mv = (M, v) => [Q.cx.add(Q.cx.mul(M[0][0], v[0]), Q.cx.mul(M[0][1], v[1])), Q.cx.add(Q.cx.mul(M[1][0], v[0]), Q.cx.mul(M[1][1], v[1]))];
      const L = (d, t) => { const p = [[Math.SQRT1_2, 0], [Math.SQRT1_2, 0]]; const f = mv(U([0, 0, 1], t), p), b = mv(U([d, 0, 1], t), p); return Q.cx.abs2(Q.cx.add(Q.cx.mul(Q.cx.conj(b[0]), f[0]), Q.cx.mul(Q.cx.conj(b[1]), f[1]))); };
      const ts = Q.range(0, 30, 400); return Q.plot({ title: 'Loschmidt echo of a perturbed qubit', x: [0, 30], y: [0, 1.05], xl: 'time t (1/ω)', yl: 'L(t)', series: [.2, .5, 1].map((d, i) => ({ pts: ts.map(t => [t, L(d, t)]), c: [C.blue, C.teal, C.red][i], label: 'δ = ' + d })), legX: 290, legY: 220 }); } });

  V({ id: 'otoc-plot', n: 209, cat: 'dyn', dom: 'theory', form: 'matrix', name: 'OTOC plot and butterfly light cone',
    what: 'The out-of-time-order correlator F(t) = ⟨W(t)† V† W(t) V⟩ tests how much an operator W, evolved in the Heisenberg picture, fails to commute with a distant operator V. Plotting C = 1 − Re F for each distance and time shows the operator spreading through the system.',
    read: 'C ≈ 0 means W(t) has not reached site j yet; values of order 1 mean it has (C ranges from 0 to 2 for Pauli operators, reaching 2 when they anticommute). The boundary moves at the butterfly velocity and forms a light cone. Chaotic systems fill the cone completely; integrable systems show weaker or oscillating signals.',
    ex: 'Exact simulation of an 8-qubit kicked Ising chain (J = π/4, b = π/4, h = 0.5, open boundaries) with W = Z₀ and V = Z_j, using one Haar-random state as an estimate of the infinite-temperature average.',
    used: 'Scrambling and quantum chaos, black-hole information (fast scramblers), and experiments on superconducting processors and trapped ions.',
    w: ['Quantum_scrambling', 'Out-of-time-order_correlator'], ax: ['1608.06950'], rel: ['operator-spreading', 'light-cone', 'loschmidt-echo', 'krylov-complexity'],
    draw: () => { const N = 8, Tm = 10, r = Q.rng(3); const psi = SV.rand(N, r); const M = [];
      const Wt = (s, t) => { for (let k = 0; k < t; k++) kiStep(s, false); SV.z(s, 0); for (let k = 0; k < t; k++) kiStep(s, true); };
      for (let t = 0; t <= Tm; t++) { const row = []; for (let j = 0; j < N; j++) { const f = SV.copy(psi); SV.z(f, j); Wt(f, t); SV.z(f, j); Wt(f, t); const F = SV.dot(psi, f); row.push(Math.max(0, Math.min(2, 1 - F[0]))); } M.push(row); }
      return Q.heat({ M: M.slice().reverse(), vmin: 0, vmax: 2, rl: M.map((_, t) => String(Tm - t)), cl: [...Array(N).keys()].map(j => String(j)), xl: 'site j of V = Z_j', yl: 'Floquet period t', title: 'OTOC 1 − Re F(t) in a kicked Ising chain', cblab: '1 − Re F', W: 430, H: 400 }); } });

  V({ id: 'operator-spreading', n: 210, cat: 'dyn', dom: 'theory', form: 'plot', name: 'Operator-spreading (Pauli-weight front) plot',
    what: 'Under random local circuits an initially local operator grows into a superposition of longer Pauli strings. In random unitary circuits the right end of the operator performs a biased random walk, which predicts both the butterfly velocity and a diffusively broadening front (Nahum, Vijay and Haah; von Keyserlingk et al.).',
    read: 'Each curve is the probability distribution of the operator\'s right endpoint after t steps. The peak moves at the butterfly velocity v_B and the width grows like √t. For qubits (q = 2) in the model below, the endpoint moves right with probability q²/(q² + 1) = 4/5 and left with probability 1/5 per step, giving v_B = 3/5.',
    ex: 'Exact endpoint distributions of the biased random walk after 10, 30 and 60 steps, starting at the origin.',
    used: 'Scrambling theory, OTOC predictions, entanglement growth, and benchmarking of random circuit experiments.',
    w: ['Quantum_scrambling', 'Random_walk'], ax: ['1705.08975', '1705.08910'], rel: ['otoc-plot', 'brick-wall', 'light-cone'],
    draw: () => { const p = .8, dist = t => { const out = []; for (let k = 0; k <= t; k++) { let lc = 0; for (let i = 1; i <= k; i++) lc += Math.log((t - k + i) / i); out.push([2 * k - t, Math.exp(lc + k * Math.log(p) + (t - k) * Math.log(1 - p)) / 2]); } return out; };
      return Q.plot({ title: 'Operator right endpoint, biased random walk (q = 2)', x: [-15, 60], y: [0, .17], xl: 'position of right endpoint', yl: 'probability per site', series: [10, 30, 60].map((t, i) => ({ pts: dist(t), c: [C.blue, C.teal, C.red][i], label: 't = ' + t, fill: true })), legX: 70, legY: 40, vl: [10, 30, 60].map((t, i) => ({ x: .6 * t, c: [C.blue, C.teal, C.red][i] })) }); } });

  V({ id: 'krylov-complexity', n: 211, cat: 'dyn', dom: 'theory', form: 'plot', name: 'Krylov complexity plot',
    what: 'Krylov (spread) complexity tracks how a Heisenberg-evolved operator moves along the Krylov basis generated by repeated commutators with H. The Lanczos coefficients bₙ define a hopping chain, and K(t) = Σ n|φₙ(t)|² is the mean position on it.',
    read: 'The universal operator growth hypothesis (Parker et al.) says chaotic systems have bₙ growing linearly, bₙ ≈ αn, which makes K(t) grow exponentially. Slower growth of bₙ indicates integrable or free dynamics.',
    ex: 'The exactly solvable case bₙ = α√(n(n − 1 + η)) with α = 1 and η = 2, for which K(t) = η sinh²(αt). Left axis: bₙ; inset curve: K(t) on a log scale.',
    used: 'Quantum chaos, operator growth in SYK and spin models, and holographic complexity.',
    w: ['Krylov_subspace', 'Lanczos_algorithm'], ax: ['1812.08657'], rel: ['otoc-plot', 'complexity-growth'],
    draw: () => { const a = 1, eta = 2; const ns = [...Array(16).keys()].map(n => n + 1); return Q.plot({ title: 'Lanczos coefficients and Krylov complexity', x: [0, 16], y: [0, 17], xl: 'n (Lanczos index), or 4t for K(t)', yl: 'bₙ   and   log₂ K(t)', series: [{ pts: ns.map(n => [n, a * Math.sqrt(n * (n - 1 + eta))]), c: C.blue, mk: 3.5, label: 'bₙ = α√(n(n−1+η))' }, { pts: Q.range(.25, 16, 100).map(x => [x, Math.log2(eta * Math.sinh(a * x / 4) ** 2)]), c: C.red, label: 'log₂ K(t), t = x/4' }], legX: 70, legY: 40 }); } });

  V({ id: 'entanglement-growth', n: 212, cat: 'dyn', dom: 'theory', form: 'plot', name: 'Entanglement growth plot',
    what: 'After a quench from a product state, the entanglement entropy of half the system typically grows linearly in time (ballistic spreading of entangled pairs) and then saturates at a volume-law value set by the system size.',
    read: 'The slope is the entanglement velocity. The plateau for chaotic dynamics sits close to the Page value of a random state. Logarithmic growth instead indicates many-body localization; oscillations indicate integrable or weakly coupled dynamics.',
    ex: 'Exact state-vector simulation of a 10-qubit kicked Ising chain (J = π/4, b = π/4, h = 0.5) from |0000000000⟩. The plotted quantity is the half-chain Rényi-2 entropy S₂ = −log₂ Tr ρ_A². The dashed line is the Rényi-2 value of a typical random state, −log₂[(d_A + d_B)/(d_A d_B + 1)] ≈ 4.0 bits.',
    used: 'Quench dynamics, thermalization and MBL, simulation cost estimates for tensor networks, and randomized-measurement experiments that measure Rényi-2 entropy.',
    w: ['Entropy_of_entanglement', 'Many-body_localization'], ax: ['1608.06950'], rel: ['page-curve', 'area-volume-law', 'mipt-diagram'],
    draw: () => { const N = 10, nA = 5, dA = 1 << nA, s = SV.zero(N), pts = [];
      const S2 = () => { const re = s.re, im = s.im; let pur = 0; for (let a = 0; a < dA; a++) for (let b = 0; b < dA; b++) { let r = 0, i = 0; for (let k = 0; k < (1 << (N - nA)); k++) { const ia = a | (k << nA), ib = b | (k << nA); r += re[ia] * re[ib] + im[ia] * im[ib]; i += im[ia] * re[ib] - re[ia] * im[ib]; } pur += r * r + i * i; } return -Math.log2(pur); };
      for (let t = 0; t <= 14; t++) { pts.push([t, S2()]); kiStep(s, false); }
      const page = -Math.log2(64 / 1025); return Q.plot({ title: 'Half-chain Rényi-2 entropy after a quench', x: [0, 14], y: [0, 5], xl: 'Floquet periods t', yl: 'S₂ (bits)', series: [{ pts, c: C.blue, mk: 3.5, label: 'kicked Ising, N = 10' }], hl: [{ y: page, label: 'random-state value ≈ ' + page.toFixed(2) }], legX: 290, legY: 220 }); } });

  V({ id: 'mipt-diagram', n: 213, cat: 'dyn', dom: 'theory', form: 'plot', name: 'Measurement-induced phase transition diagram',
    what: 'In random circuits interleaved with local measurements, entanglement undergoes a phase transition as the measurement rate p increases: volume-law entanglement for p < p_c and area-law entanglement for p > p_c (Skinner, Ruhman and Nahum; Li, Chen and Fisher).',
    read: 'Curves of the half-chain entropy density S/L versus p for several sizes L cross near p_c. Below p_c the density stays finite; above it the density goes to zero as L grows. For Haar-random qubit brick-wall circuits numerical studies place p_c near 0.17.',
    ex: 'Schematic finite-size curves for L = 16, 32 and 64 built from a smooth crossover function centered at p_c = 0.17; the shapes are illustrative, the critical value is taken from the literature.',
    used: 'Monitored quantum dynamics, quantum error correction analogies, and experiments with mid-circuit measurements.',
    w: ['Measurement-induced_phase_transition'], ax: ['1808.05953', '1808.06134'], rel: ['brick-wall', 'entanglement-growth', 'area-volume-law'],
    draw: () => { const pc = .17, ps = Q.range(0, .4, 200); const f = (p, L) => .5 * Math.max(0, 1 - p / .5) * (1 / (1 + Math.exp((p - pc) * L * 0.9))) + 0.6 / L;
      return Q.plot({ title: 'Entanglement density vs measurement rate (schematic)', x: [0, .4], y: [0, .55], xl: 'measurement probability p', yl: 'S(L/2)/L', series: [16, 32, 64].map((L, i) => ({ pts: ps.map(p => [p, f(p, L)]), c: [C.blue, C.teal, C.red][i], label: 'L = ' + L })), vl: [{ x: pc, label: 'p_c ≈ 0.17' }], legX: 290, legY: 40, notes: [[.06, .08, 'volume law', { c: C.ink, w: 700 }], [.3, .08, 'area law', { c: C.ink, w: 700 }]] }); } });

  V({ id: 'complexity-growth', n: 214, cat: 'dyn', dom: 'theory', form: 'plot', name: 'Circuit-complexity growth plot',
    what: 'The quantum circuit complexity of e^{−iHt}|ψ⟩, the minimum number of gates needed to prepare it, is conjectured (Brown and Susskind) to grow linearly in time for chaotic systems until it saturates at a value exponential in the number of qubits, with rare recurrences after doubly exponential times.',
    read: 'Linear growth lasts far longer than entanglement growth, which saturates after a time proportional to system size. Haferkamp et al. proved linear growth for random circuits. The plot is a schematic on logarithmic time axes.',
    ex: 'Schematic curves: entanglement entropy saturating after time ~n, complexity growing linearly until time ~2ⁿ.',
    used: 'Holography (complexity equals volume or action), black-hole interiors, and random circuit theory.',
    w: ['Circuit_complexity'], ax: ['1701.01107', '2106.05305'], rel: ['entanglement-growth', 'krylov-complexity'],
    draw: () => { const ts = Q.range(0, 6, 200).map(x => Math.pow(10, x)); return Q.plot({ title: 'Complexity vs entanglement growth (schematic, n = 16)', x: [1, 1e6], y: [1, 1e6], logx: true, logy: true, xl: 'time', yl: 'value (arb.)', series: [{ pts: ts.map(t => [t, Math.min(t, 65536) * (1 + 0)]), c: C.red, label: 'complexity ~ t, saturates ~ 2ⁿ' }, { pts: ts.map(t => [t, Math.min(t, 16) * 1]), c: C.blue, label: 'entanglement ~ t, saturates ~ n' }], legX: 70, legY: 40 }); } });

  V({ id: 'path-sum-diagram', n: 215, cat: 'dyn', dom: 'theory', form: 'diagram', name: 'Feynman path-sum and Pauli-path diagrams',
    what: 'A path-sum diagram writes a circuit amplitude as a sum over computational-basis paths through the circuit, each path carrying a complex weight. Pauli-path diagrams do the same in the Pauli basis, which is the basis of several classical simulation algorithms for noisy circuits.',
    read: 'Columns are time steps and nodes are basis states. Each edge carries a gate matrix element. Paths ending at the same output add; opposite signs cancel, which is quantum interference made visible.',
    ex: 'Two Hadamards on one qubit starting from |0⟩. The two paths to |0⟩ each carry +1/2 and add to 1; the two paths to |1⟩ carry +1/2 and −1/2 and cancel.',
    used: 'Explaining interference, Feynman-path simulators, Pauli-path simulation of noisy circuits (Aharonov et al.), and complexity proofs.',
    w: ['Path_integral_formulation', 'Hadamard_transform'], ax: ['2211.03999'], rel: ['circuit-diagram', 'amplitude-bar-chart'],
    draw: () => { const W = 480, H = 280, X = [70, 240, 410], Y = { 0: 90, 1: 200 }; let s = Q.title(W, 'Paths through H then H, starting at |0⟩');
      const ed = (x1, b1, x2, b2, w, c) => Q.line(X[x1], Y[b1], X[x2], Y[b2], c, 2.2) + Q.text((X[x1] + X[x2]) / 2 + (b1 !== b2 ? 18 : 0), (Y[b1] + Y[b2]) / 2 - 8, w, { size: 12, w: 700, c });
      s += ed(0, 0, 1, 0, '+1/√2', C.blue) + ed(0, 0, 1, 1, '+1/√2', C.blue) + ed(1, 0, 2, 0, '+1/√2', C.teal) + ed(1, 1, 2, 0, '+1/√2', C.teal) + ed(1, 0, 2, 1, '+1/√2', C.amber) + ed(1, 1, 2, 1, '−1/√2', C.red);
      [[0, 0], [1, 0], [1, 1], [2, 0], [2, 1]].forEach(([x, b]) => s += Q.circ(X[x], Y[b], 15, '#fff', C.ink, 1.5) + Q.text(X[x], Y[b], '|' + b + '⟩', { size: 11 }));
      s += Q.text(450, 90, '1/2 + 1/2 = 1', { size: 11.5, a: 'start', w: 700 }).replace('450', '432') + Q.text(432, 200, '1/2 − 1/2 = 0', { size: 11.5, a: 'start', w: 700, c: C.red }) + Q.text(155, 255, 'H', { size: 13, w: 700 }) + Q.text(325, 255, 'H', { size: 13, w: 700 }); return Q.svg(W + 60, H, s); } });
})();
