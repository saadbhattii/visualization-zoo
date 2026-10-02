(function () {
  const { col: C } = Q; const PI = Math.PI;
  /* ---------------- benchmarking ---------------- */
  V({ id: 'measurement-histogram', n: 104, cat: 'bench', dom: 'computing', form: 'plot', name: 'Measurement histogram',
    aka: 'Also covers the counts bar plot (merged).',
    what: 'A bar chart of how many times each bitstring was observed in a finite number of shots on a simulator or device. It is the raw output of almost every quantum program.',
    read: 'Bars show counts (or frequencies). Statistical fluctuation scales like √(counts), so small differences can be noise. Unexpected bitstrings reveal gate and readout errors. Comparing with the ideal probabilities quantifies the overall error.',
    ex: '1024 simulated shots of a Bell-state circuit on a noisy device with true outcome probabilities 0.48, 0.025, 0.025 and 0.47, with the ideal 0.5/0.5 levels marked.',
    used: 'Qiskit plot_histogram and similar functions, hardware results, and every tutorial.',
    w: ['Quantum_computing'], rel: ['probability-histogram', 'readout-confusion', 'hellinger-plot'],
    draw: () => { const p = [.48, .025, .025, .47], r = Q.rng(17), c = [0, 0, 0, 0]; for (let i = 0; i < 1024; i++) { let u = r(), k = 0; while (u > p[k] && k < 3) { u -= p[k]; k++; } c[k]++; }
      return Q.bars({ labels: ['00', '01', '10', '11'], values: c, y: [0, 600], c: C.blue, yl: 'counts', mono: true, title: 'Bell circuit, 1024 shots (simulated noisy device)', vlab: v => String(v), hl: [{ y: 512, label: 'ideal 512' }] }); } });

  V({ id: 'cross-entropy-plot', n: 106, cat: 'bench', dom: 'computing', form: 'plot', name: 'Cross-entropy benchmarking plot',
    what: 'Linear cross-entropy benchmarking (XEB) estimates the fidelity of random circuits from samples: F_XEB = 2ⁿ⟨P_ideal(x)⟩ − 1, averaged over the sampled bitstrings x. Plotted against circuit depth it decays roughly as a product of per-gate fidelities.',
    read: 'F_XEB ≈ 1 for a perfect device and ≈ 0 for uniformly random output. On a log scale the decay is a straight line whose slope gives the error per cycle. Extrapolating this model was central to quantum supremacy claims.',
    ex: 'Simulated XEB fidelities for a 20-qubit device with an error per cycle of about 0.6% per qubit, F = 0.994^{20d}, with sampling error bars.',
    used: 'Random circuit sampling experiments (Arute et al. 2019 and later), gate calibration, and benchmarking.',
    w: ['Cross-entropy_benchmarking'], ax: ['1910.11333', '1608.00263'], rel: ['porter-thomas', 'fidelity-decay', 'boson-sampling-diagram'],
    draw: () => { const r = Q.rng(23), ds = [2, 4, 6, 8, 10, 12, 14, 16, 18, 20]; return Q.plot({ title: 'XEB fidelity vs depth (simulated, n = 20)', x: [0, 21], y: [.05, 1], logy: true, xl: 'cycles d', yl: 'F_XEB', series: [{ pts: ds.map(d => [d, Math.pow(.994, 20 * d) * Math.exp(.05 * Q.gauss(r))]), c: C.blue, w: 0, mk: 4, label: 'measured (simulated)', err: ds.map(() => 0) }, { pts: Q.range(0, 21, 50).map(d => [d, Math.pow(.994, 20 * d)]), c: C.red, label: 'model 0.994^(20d)' }], legX: 290, legY: 40 }); } });

  V({ id: 'qv-heavy-output', n: 107, cat: 'bench', dom: 'computing', form: 'plot', name: 'Quantum volume heavy-output plot',
    what: 'Quantum volume (Cross et al.) runs random square circuits of width n and depth n and measures the heavy-output probability: how often the device outputs strings whose ideal probability is above the median. A width passes if this probability exceeds 2/3 with high confidence; the quantum volume is 2ⁿ for the largest passing n.',
    read: 'Ideal circuits give heavy-output probability (1 + ln 2)/2 ≈ 0.85 asymptotically, and a fully random device gives 0.5. Error bars are two-sigma confidence intervals; a width passes only if the lower bar stays above 2/3.',
    ex: 'Illustrative heavy-output probabilities for widths 2 to 7 on a hypothetical device, passing up to n = 5, so QV = 2⁵ = 32.',
    used: 'IBM and other vendors\' system benchmarks, and holistic comparisons of devices.',
    w: ['Quantum_volume'], ax: ['1811.12926'], rel: ['clops-plot', 'volumetric-benchmark'],
    draw: () => { const ns = [2, 3, 4, 5, 6, 7], hp = [.81, .78, .75, .71, .665, .62]; return Q.plot({ title: 'Heavy-output probability by width (illustrative)', x: [1.5, 7.5], y: [.5, .9], xl: 'circuit width = depth n', yl: 'heavy-output probability', xt: ns, series: [{ pts: ns.map((n, i) => [n, hp[i]]), c: C.blue, w: 0, mk: 5, err: ns.map(() => .03) }], hl: [{ y: 2 / 3, c: C.red, label: 'threshold 2/3' }, { y: (1 + Math.LN2) / 2, label: 'ideal ≈ 0.85' }], notes: [[5, .78, 'largest pass: QV = 32', { c: C.blue, w: 700 }]] }); } });

  V({ id: 'clops-plot', n: 108, cat: 'bench', dom: 'computing', form: 'plot', name: 'CLOPS scaling plot',
    what: 'CLOPS (circuit layer operations per second, Wack et al.) measures speed: how many layers of a quantum-volume-style circuit a system can execute per second including compilation, parameter updates, data transfer and execution. CLOPS = M·K·S·D / time with M templates, K updates, S shots and D layers.',
    read: 'Plotting total runtime against the number of layer executions gives a line whose slope is 1/CLOPS. A large intercept indicates fixed overheads such as queueing or compilation, which matter for variational workloads.',
    ex: 'Runtimes for two illustrative systems with throughput 2,000 and 15,000 layers per second and different fixed overheads.',
    used: 'System-level speed benchmarking alongside quality (QV, EPLG) and scale (qubit count).',
    w: ['Quantum_volume'], ax: ['2110.14108'], rel: ['qv-heavy-output', 'layer-fidelity'],
    draw: () => { const xs = Q.range(0, 5e5, 50); return Q.plot({ title: 'Runtime vs work (illustrative)', x: [0, 5e5], y: [0, 300], xl: 'layers executed (M·K·S·D)', yl: 'runtime (s)', series: [{ pts: xs.map(x => [x, 30 + x / 2000]), c: C.red, label: 'system A: 2,000 CLOPS' }, { pts: xs.map(x => [x, 10 + x / 15000]), c: C.blue, label: 'system B: 15,000 CLOPS' }], legX: 70, legY: 40 }); } });

  V({ id: 'hellinger-plot', n: 109, cat: 'bench', dom: 'computing', form: 'plot', name: 'Hellinger distance plot',
    what: 'The Hellinger distance H(P, Q) = (1/√2)‖√P − √Q‖₂ compares a measured output distribution with the ideal one. Qiskit and others also report the Hellinger fidelity (1 − H²)².',
    read: 'H = 0 means identical distributions and H = 1 means disjoint support. Plotted versus circuit size it shows how quickly a device\'s output drifts from ideal.',
    ex: 'Exact Hellinger distance between the ideal GHZ distribution (half |0...0⟩, half |1...1⟩) and a noisy model mixing it with the uniform distribution with weight ε = 1 − 0.97ⁿ, for n = 2 to 12.',
    used: 'Comparing simulator and hardware results, benchmark suites, and convergence checks.',
    w: ['Hellinger_distance'], rel: ['measurement-histogram', 'fidelity-decay'],
    draw: () => { const ns = [...Array(11).keys()].map(n => n + 2); const H = n => { const N = Math.pow(2, n), e = 1 - Math.pow(.97, n); const pi = .5, pn = (1 - e) * .5 + e / N, pu = e / N; const bc = 2 * Math.sqrt(pi * pn) + 0 * pu; return Math.sqrt(Math.max(0, 1 - bc)); };
      return Q.plot({ title: 'Distance from ideal GHZ output', x: [1, 13], y: [0, 1.02], xl: 'number of qubits n', yl: 'value', series: [{ pts: ns.map(n => [n, H(n)]), c: C.blue, mk: 4, label: 'Hellinger distance H' }, { pts: ns.map(n => [n, (1 - H(n) ** 2) ** 2]), c: C.teal, mk: 4, dash: '5 3', label: 'Hellinger fidelity' }], legX: 70, legY: 120 }); } });

  V({ id: 'fidelity-decay', n: 110, cat: 'bench', dom: 'computing', form: 'plot', name: 'Fidelity decay curve',
    what: 'A plot of state or process fidelity against time, depth or number of gates. For multi-qubit entangled states it reveals how decoherence scales with system size.',
    read: 'For a GHZ state of N qubits under independent dephasing, the coherence that defines the GHZ fidelity decays as e^{−Nt/T2}, N times faster than a single qubit. This "superdecoherence" is why large entangled states are fragile.',
    ex: 'Exact GHZ-state fidelity F = ½[1 + e^{−Nt/T2}] under independent pure dephasing for N = 1, 4 and 16 qubits.',
    used: 'Entanglement benchmarks, memory experiments, and scaling studies of coherence in ion traps and superconducting arrays.',
    w: ['Greenberger%E2%80%93Horne%E2%80%93Zeilinger_state', 'Quantum_decoherence'], rel: ['cross-entropy-plot', 'rb-decay', 'logical-t1'],
    draw: () => { const ts = Q.range(0, 2, 200); return Q.plot({ title: 'GHZ fidelity under independent dephasing', x: [0, 2], y: [.45, 1.02], xl: 'time t / T2', yl: 'fidelity', series: [1, 4, 16].map((N, i) => ({ pts: ts.map(t => [t, .5 * (1 + Math.exp(-N * t))]), c: [C.blue, C.teal, C.red][i], label: 'N = ' + N })), legX: 290, legY: 40 }); } });

  V({ id: 'logical-t1', n: 111, cat: 'bench', dom: 'hardware', form: 'plot', name: 'Logical T1 curve (break-even)',
    what: 'A plot comparing the decay of an encoded (logical) qubit with error correction running against the best physical qubit in the same system. Lasting longer than the best physical component is called the break-even point.',
    read: 'Exponential fits give logical and physical lifetimes. A logical curve above every physical curve means error correction is helping. The ratio of lifetimes is the main figure of merit of such experiments.',
    ex: 'Illustrative exponential decays: uncorrected transmon T1 = 100 µs, best physical encoding (Fock or cavity qubit) 200 µs, and a corrected logical qubit at 300 µs, in the spirit of bosonic break-even experiments.',
    used: 'Bosonic codes (cat, binomial, GKP) in circuit QED and surface-code memory experiments.',
    w: ['Quantum_error_correction'], ax: ['1602.04768'], rel: ['t1-decay', 'logical-error-vs-distance', 'gkp-wigner'],
    draw: () => { const ts = Q.range(0, 800, 200); return Q.plot({ title: 'Logical vs physical lifetimes (illustrative)', x: [0, 800], y: [0, 1.02], xl: 'time (µs)', yl: 'fidelity above 1/2, normalized', series: [[100, C.mute, 'transmon, 100 µs'], [200, C.amber, 'best physical, 200 µs'], [300, C.blue, 'logical with QEC, 300 µs']].map(([T, c, l]) => ({ pts: ts.map(t => [t, Math.exp(-t / T)]), c, label: l })), legX: 280, legY: 40 }); } });

  V({ id: 'porter-thomas', n: 254, cat: 'bench', dom: 'computing', form: 'plot', name: 'Porter-Thomas distribution plot',
    what: 'For random quantum circuits the output probabilities p of different bitstrings follow (for large n) the Porter-Thomas distribution: the scaled values Np are exponentially distributed, Pr(Np) = e^{−Np}. This speckle statistics is a fingerprint of chaotic, Haar-like circuits.',
    read: 'On a log-linear histogram the exponential is a straight line. Deviations indicate circuits that are not deep or random enough. XEB fidelity relies on this distribution, since ⟨Np⟩ = 2 for ideal samples and 1 for uniform noise.',
    ex: 'The 4096 output probabilities of one simulated Haar-random 12-qubit state, histogrammed as Np and compared with e^{−Np}.',
    used: 'Random circuit sampling theory, XEB, and speckle in boson sampling.',
    w: ['Cross-entropy_benchmarking'], ax: ['1608.00263'], rel: ['cross-entropy-plot', 'boson-sampling-diagram'],
    draw: () => { const N = 4096, r = Q.rng(31); const p = []; let s = 0; for (let i = 0; i < N; i++) { const v = Q.gauss(r) ** 2 + Q.gauss(r) ** 2; p.push(v); s += v; } const nb = 24, w = .4, h = Array(nb).fill(0); p.forEach(v => { const x = v / s * N, k = Math.floor(x / w); if (k < nb) h[k]++; });
      return Q.plot({ title: 'Porter-Thomas statistics of a random 12-qubit state', x: [0, 9.6], y: [1e-4, 1.2], logy: true, xl: 'N·p', yl: 'density', series: [{ pts: h.map((c, k) => [(k + .5) * w, Math.max(1.1e-4, c / N / w)]), c: C.blue, w: 0, mk: 4, label: 'histogram (simulated)' }, { pts: Q.range(0, 9.6, 100).map(x => [x, Math.exp(-x)]), c: C.red, label: 'e^(−Np)' }], legX: 290, legY: 40 }); } });

  V({ id: 'volumetric-benchmark', n: 255, cat: 'bench', dom: 'computing', form: 'matrix', name: 'Volumetric benchmarking chart',
    what: 'Volumetric benchmarking (Blume-Kohout and Young) runs a family of circuits over a grid of widths and depths and marks each cell by whether the device passes a success criterion. It generalizes quantum volume, which only tests square circuits.',
    read: 'Filled cells pass. The boundary of the passing region shows the device\'s capability frontier; it is often roughly a hyperbola width × depth ≈ constant, set by the total error budget.',
    ex: 'A synthetic pass/fail grid for widths 1 to 10 and depths 1 to 64, generated by a simple model in which a circuit passes when its estimated success (0.995 per qubit-layer) exceeds 2/3.',
    used: 'Comparing devices across workloads, and benchmark suites (QED-C).',
    w: ['Quantum_volume'], ax: ['1904.05546'], rel: ['qv-heavy-output'],
    draw: () => { const ws = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10], ds = [1, 2, 4, 8, 16, 32, 64]; const M = ds.slice().reverse().map(d => ws.map(w => Math.pow(.995, w * d) > 2 / 3 ? 1 : 0));
      return Q.heat({ M, vmin: 0, vmax: 1, cm: v => v ? C.teal : '#eef1f4', rl: ds.slice().reverse().map(String), cl: ws.map(String), xl: 'width (qubits)', yl: 'depth (layers)', title: 'Volumetric benchmark (synthetic): green = pass', cbar: false, W: 460, H: 360 }); } });

  V({ id: 'layer-fidelity', n: 256, cat: 'bench', dom: 'computing', form: 'plot', name: 'Layer-fidelity plot',
    what: 'Layer fidelity (McKay et al.) measures the fidelity of a full layer of two-qubit gates on a chain of qubits, using simultaneous direct RB on disjoint subsets. From it one derives the error per layered gate, EPLG = 1 − LF^{1/n₂q}.',
    read: 'Layer fidelity decreases with chain length; a smooth exponential trend means uniform error, while kinks show bad links. EPLG summarizes the device with one number comparable across sizes.',
    ex: 'Layer fidelity versus chain length for a synthetic device with two-qubit process fidelities drawn around 0.995 and one bad link, together with the resulting EPLG.',
    used: 'IBM device reporting and scalable benchmarking of large processors.',
    w: ['Randomized_benchmarking'], ax: ['2311.05933'], rel: ['rb-decay', 'cycle-benchmarking', 'clops-plot'],
    draw: () => { const r = Q.rng(29); const f = [...Array(99)].map((_, i) => i === 40 ? .97 : 1 - .005 * Math.exp(.3 * Q.gauss(r))); const ns = [...Array(100).keys()].slice(2); const LF = n => f.slice(0, n - 1).reduce((a, b) => a * b, 1);
      return Q.plot({ title: 'Layer fidelity vs chain length (synthetic)', x: [2, 100], y: [0, 1.02], xl: 'chain length (qubits)', yl: 'layer fidelity', series: [{ pts: ns.map(n => [n, LF(n)]), c: C.blue, label: 'layer fidelity' }], notes: [[60, .75, 'EPLG at n = 100: ' + (1 - Math.pow(LF(100), 1 / 99)).toFixed(4), { w: 700 }], [42, .55, 'bad link', { c: C.red }]] }); } });

  /* ---------------- noise ---------------- */
  const g = .3, sg = Math.sqrt(1 - g);
  V({ id: 'ptm-plot', n: 112, cat: 'noise', dom: 'theory', form: 'matrix', name: 'Pauli transfer matrix (PTM) plot',
    what: 'The Pauli transfer matrix R_ij = (1/d) Tr[P_i E(P_j)] represents a channel E as a real matrix acting on Pauli expectation values. It composes by matrix multiplication and is easy to read physically.',
    read: 'The first column shows how the identity is mapped (non-zero entries below the top mean the channel is non-unital). The diagonal shows how much each Pauli expectation survives. Unitary errors appear as rotations mixing rows.',
    ex: 'The exact PTM of amplitude damping with γ = 0.3: R = [[1, 0, 0, 0], [0, √0.7, 0, 0], [0, 0, √0.7, 0], [0.3, 0, 0, 0.7]] in the order I, X, Y, Z.',
    used: 'Gate set tomography, noise modeling, randomized compiling analysis, and simulators.',
    w: ['Quantum_channel'], rel: ['choi-matrix', 'kraus-plot', 'process-tomography-chi', 'channel-ellipsoid'],
    draw: () => { const L = ['I', 'X', 'Y', 'Z'], M = [[1, 0, 0, 0], [0, sg, 0, 0], [0, 0, sg, 0], [g, 0, 0, 1 - g]]; return Q.heat({ M, vmin: -1, vmax: 1, cm: v => Q.div(v), rl: L, cl: L, vals: v => v ? v.toFixed(3) : '0', vc: v => Math.abs(v) > .5 ? '#fff' : C.ink, title: 'PTM of amplitude damping, γ = 0.3', xl: 'input Pauli j', yl: 'output Pauli i', W: 420, H: 370 }); } });

  V({ id: 'choi-matrix', n: 114, cat: 'noise', dom: 'theory', form: 'matrix', name: 'Choi matrix plot',
    what: 'The Choi matrix J(E) = Σ_ij |i⟩⟨j| ⊗ E(|i⟩⟨j|) is the state obtained by sending half of an (unnormalized) maximally entangled state through the channel. The channel is completely positive exactly when J is positive semidefinite, and trace preserving when the partial trace over the output is the identity.',
    read: 'Rows and columns are labeled by (input, output) pairs. Off-diagonal entries between |00⟩ and |11⟩ measure how much coherence the channel preserves. Its eigenvectors give the Kraus operators.',
    ex: 'The exact Choi matrix of amplitude damping with γ = 0.3: entries 1 at (00,00), 0.3 at (10,10), 0.7 at (11,11) and √0.7 ≈ 0.837 at (00,11) and (11,00).',
    used: 'Checking complete positivity, channel tomography, semidefinite programs, and channel-state duality.',
    w: ['Choi%27s_theorem_on_completely_positive_maps', 'Channel-state_duality'], rel: ['choi-snake', 'ptm-plot', 'kraus-plot'],
    draw: () => { const L = ['00', '01', '10', '11'], M = [[1, 0, 0, sg], [0, 0, 0, 0], [0, 0, g, 0], [sg, 0, 0, 1 - g]]; return Q.heat({ M, vmin: -1, vmax: 1, cm: v => Q.div(v), rl: L, cl: L, mono: true, vals: v => v ? v.toFixed(3) : '0', vc: v => Math.abs(v) > .5 ? '#fff' : C.ink, title: 'Choi matrix of amplitude damping, γ = 0.3', xl: 'input ⊗ output index', W: 420, H: 370 }); } });

  V({ id: 'kraus-plot', n: 115, cat: 'noise', dom: 'theory', form: 'matrix', name: 'Kraus operator plot',
    what: 'Any channel can be written E(ρ) = Σₖ Kₖ ρ Kₖ† with Σₖ Kₖ†Kₖ = I. Drawing each Kraus operator as a small matrix heatmap shows the distinct "things that can happen" to the system.',
    read: 'Each panel is one Kraus operator. For amplitude damping, K₀ keeps |0⟩ and shrinks |1⟩ (no-jump evolution) and K₁ maps |1⟩ to |0⟩ (the jump). Kraus representations are not unique: unitary mixing of the Kₖ gives the same channel.',
    ex: 'The two Kraus operators of amplitude damping with γ = 0.3: K₀ = [[1, 0], [0, √0.7]] and K₁ = [[0, √0.3], [0, 0]].',
    used: 'Noise models in simulators, quantum trajectories, and error-correction conditions.',
    w: ['Quantum_operation'], rel: ['ptm-plot', 'choi-matrix', 'stinespring-dilation'],
    draw: () => { const K = [[[1, 0], [0, sg]], [[0, Math.sqrt(g)], [0, 0]]]; let s = ''; K.forEach((M, k) => { const ox = 60 + k * 220; s += Q.text(ox + 80, 28, 'K' + ['₀', '₁'][k] + (k ? ': jump' : ': no jump'), { size: 13, w: 700 }); M.forEach((r, i) => r.forEach((v, j) => s += Q.rect(ox + j * 80, 45 + i * 80, 80, 80, Q.div(v), '#fff', 2) + Q.text(ox + j * 80 + 40, 85 + i * 80, v.toFixed(3), { size: 13, c: v > .5 ? '#fff' : C.ink }))); s += Q.text(ox - 8, 85, '⟨0|', { size: 11, a: 'end' }) + Q.text(ox - 8, 165, '⟨1|', { size: 11, a: 'end' }) + Q.text(ox + 40, 220, '|0⟩', { size: 11 }) + Q.text(ox + 120, 220, '|1⟩', { size: 11 }); }); return Q.svg(480, 235, s); } });

  V({ id: 'noise-spectroscopy', n: 116, cat: 'noise', dom: 'hardware', form: 'plot', name: 'Noise spectroscopy plot (1/f and white noise spectra)',
    what: 'A log-log plot of the noise power spectral density S(f) affecting a qubit, reconstructed from dephasing measurements under different dynamical-decoupling sequences (each acting as a frequency filter).',
    read: 'A slope of −1 is 1/f (flicker) noise, typical of charge and flux noise in solid-state qubits. A flat part is white noise. Peaks reveal specific sources such as mechanical vibrations or coupled two-level systems.',
    ex: 'A model spectrum S(f) = A/f + B with A = 10⁻² and B = 10⁻⁶ (arbitrary units) plus a narrow peak at 50 kHz, with simulated noisy reconstructed points.',
    used: 'Characterizing flux and charge noise, designing decoupling sequences, and materials research.',
    w: ['Pink_noise', 'Spectral_density'], ax: ['1101.4707'], rel: ['allan-deviation', 't2-echo', 'ramsey-plot'],
    draw: () => { const S = f => 1e-2 / f + 1e-6 + 3e-6 * Math.exp(-(((Math.log10(f) - Math.log10(5e4)) / .03) ** 2)); const r = Q.rng(41); const fs = Q.range(2, 6.5, 300).map(x => Math.pow(10, x));
      return Q.plot({ title: 'Qubit noise spectrum (model)', x: [100, 3e6], y: [1e-7, 1e-3], logx: true, logy: true, xl: 'frequency (Hz)', yl: 'S(f) (arb.)', series: [{ pts: fs.map(f => [f, S(f)]), c: C.red, label: 'model A/f + B + peak' }, { pts: Q.range(2.2, 6.4, 22).map(x => Math.pow(10, x)).map(f => [f, S(f) * Math.exp(.2 * Q.gauss(r))]), c: C.blue, w: 0, mk: 3.5, label: 'reconstructed (simulated)' }], legX: 290, legY: 40 }); } });

  V({ id: 'leakage-plot', n: 117, cat: 'noise', dom: 'hardware', form: 'plot', name: 'Leakage population plot',
    what: 'Leakage is population escaping the computational subspace, for example to |2⟩ of a transmon. Leakage randomized benchmarking tracks the leaked population as a function of sequence length, which rises and saturates when leakage and seepage balance.',
    read: 'The model P_L(m) = L₁/(L₁ + L₂)[1 − (1 − L₁ − L₂)ᵐ] (Wood and Gambetta) gives the leakage rate L₁ per gate from the initial slope and the seepage rate L₂ from the saturation level.',
    ex: 'Curves for L₁ = 10⁻³ per gate with seepage L₂ = 10⁻² and 3 × 10⁻³, plus simulated data points for the first case.',
    used: 'Characterizing transmon gates and measurement, leakage reduction units in QEC, and trapped-ion and spin-qubit leakage.',
    w: ['Transmon'], ax: ['1704.03081'], rel: ['transmon-potential', 'population-dynamics', 'iq-plane'],
    draw: () => { const P = (L1, L2) => m => L1 / (L1 + L2) * (1 - Math.pow(1 - L1 - L2, m)); const ms = Q.range(0, 1500, 200), r = Q.rng(43);
      return Q.plot({ title: 'Leakage accumulation vs sequence length', x: [0, 1500], y: [0, .3], xl: 'number of gates m', yl: 'leaked population', series: [{ pts: ms.map(m => [m, P(1e-3, 1e-2)(m)]), c: C.blue, label: 'L₂ = 0.01' }, { pts: ms.map(m => [m, P(1e-3, 3e-3)(m)]), c: C.red, label: 'L₂ = 0.003' }, { pts: Q.range(0, 1500, 16).map(m => [m, P(1e-3, 1e-2)(m) + .004 * Q.gauss(r)]), c: C.blue, w: 0, mk: 3 }], legX: 290, legY: 40 }); } });

  V({ id: 'error-budget', n: 118, cat: 'noise', dom: 'hardware', form: 'plot', name: 'Error budget pie chart',
    what: 'An error budget splits a total error rate (for example the infidelity of a two-qubit gate or a QEC cycle) into contributions from different physical mechanisms, often drawn as a pie or stacked bar.',
    read: 'Slice sizes show where improvement would pay off most. Budgets come from models fed with measured parameters, so a gap between the budget total and the measured error points to unmodeled errors.',
    ex: 'An illustrative budget for a two-qubit gate with total error 0.5%: T1 decay 35%, dephasing 20%, leakage 10%, residual coherent error 15%, crosstalk 12%, other 8%.',
    used: 'Hardware roadmaps, papers presenting new gates, and QEC planning.',
    w: ['Pie_chart'], rel: ['calibration-heatmap', 'resource-estimation'],
    draw: () => { const parts = [['T1 decay', 35, C.blue], ['dephasing', 20, C.teal], ['leakage', 10, C.amber], ['coherent error', 15, C.red], ['crosstalk', 12, C.violet], ['other', 8, C.mute]]; const cx = 160, cy = 175, R = 125; let a = -PI / 2, s = Q.title(460, 'Two-qubit gate error budget (illustrative)');
      parts.forEach(([l, v, c], i) => { const b = a + 2 * PI * v / 100; s += Q.path(`M${cx} ${cy}L${Q.n2(cx + R * Math.cos(a))} ${Q.n2(cy + R * Math.sin(a))}A${R} ${R} 0 ${b - a > PI ? 1 : 0} 1 ${Q.n2(cx + R * Math.cos(b))} ${Q.n2(cy + R * Math.sin(b))}Z`, '#fff', c, 2); const m = (a + b) / 2; s += Q.text(cx + R * .65 * Math.cos(m), cy + R * .65 * Math.sin(m), v + '%', { size: 12, w: 700, c: '#fff' }); s += Q.rect(320, 90 + i * 26, 14, 14, c, 'none', 0) + Q.text(342, 97 + i * 26, l, { size: 12, a: 'start' }); a = b; });
      return Q.svg(460, 320, s); } });

  V({ id: 'zne-plot', n: 257, cat: 'noise', dom: 'computing', form: 'plot', name: 'Zero-noise extrapolation plot',
    what: 'Zero-noise extrapolation (Temme, Bravyi and Gambetta; Li and Benjamin) runs a circuit at several deliberately amplified noise levels λ ≥ 1, measures an expectation value at each, and extrapolates the trend back to λ = 0.',
    read: 'Points are measured values at noise scale factors. Curves are fit models (linear, Richardson polynomial, exponential). The intercept at λ = 0 is the mitigated estimate; its spread across models and its error bars show the uncertainty that mitigation adds.',
    ex: 'Simulated data from a model E(λ) = 0.9 e^{−0.25λ} at λ = 1, 1.5, 2, 3 with shot noise, extrapolated linearly and exponentially. The exact noiseless value is 0.9.',
    used: 'Error mitigation on current hardware (Mitiq, Qiskit), utility-scale experiments, and benchmarking mitigation methods.',
    w: ['Quantum_error_correction'], ax: ['1612.02058', '1611.09301'], rel: ['pec-plot', 'circuit-cutting'],
    draw: () => { const r = Q.rng(47), ls = [1, 1.5, 2, 3], ys = ls.map(l => .9 * Math.exp(-.25 * l) + .005 * Q.gauss(r)); const n = 4, mx = ls.reduce((a, b) => a + b) / n, my = ys.reduce((a, b) => a + b) / n; const sl = ls.reduce((a, l, i) => a + (l - mx) * (ys[i] - my), 0) / ls.reduce((a, l) => a + (l - mx) ** 2, 0), ic = my - sl * mx;
      const ly = ys.map(Math.log), mly = ly.reduce((a, b) => a + b) / n, sl2 = ls.reduce((a, l, i) => a + (l - mx) * (ly[i] - mly), 0) / ls.reduce((a, l) => a + (l - mx) ** 2, 0), ic2 = mly - sl2 * mx;
      return Q.plot({ title: 'Zero-noise extrapolation (simulated)', x: [0, 3.2], y: [.35, .95], xl: 'noise scale factor λ', yl: '⟨O⟩', series: [{ pts: ls.map((l, i) => [l, ys[i]]), c: C.ink, w: 0, mk: 4.5, label: 'measured', err: ls.map(() => .01) }, { pts: [[0, ic], [3.2, ic + sl * 3.2]], c: C.blue, dash: '6 4', label: 'linear fit → ' + ic.toFixed(3) }, { pts: Q.range(0, 3.2, 60).map(l => [l, Math.exp(ic2 + sl2 * l)]), c: C.red, label: 'exponential fit → ' + Math.exp(ic2).toFixed(3) }], hl: [{ y: .9, label: 'exact 0.9' }], legX: 280, legY: 70 }); } });

  V({ id: 'pec-plot', n: 258, cat: 'noise', dom: 'computing', form: 'plot', name: 'Quasi-probability (PEC) decomposition plot',
    what: 'Probabilistic error cancellation (PEC) writes the inverse of a noise channel as a linear combination of implementable operations with some negative coefficients, E⁻¹ = Σᵢ qᵢ Bᵢ. Sampling operations with probability |qᵢ|/γ and reweighting by sign gives unbiased estimates at a sampling cost growing like γ² per gate.',
    read: 'Bars are the quasi-probabilities qᵢ; negative bars are what makes the inverse unphysical. γ = Σ|qᵢ| is the one-norm; the total sampling overhead for L gates is about γ^{2L}.',
    ex: 'Exact inverse of the single-qubit depolarizing channel with error p = 0.03 (Pauli eigenvalue λ = 1 − 4p/3 = 0.96): q_I = (1 + 3/λ)/4 ≈ 1.031 and q_X = q_Y = q_Z = (1 − 1/λ)/4 ≈ −0.0104, so γ ≈ 1.0625.',
    used: 'Error mitigation in utility-scale experiments (with learned sparse Pauli-Lindblad noise models), and theory of mitigation costs.',
    w: ['Quantum_error_correction'], ax: ['1612.02058', '2201.09866'], rel: ['zne-plot', 'ptm-plot'],
    draw: () => { const lam = 1 - 4 * .03 / 3, qI = (1 + 3 / lam) / 4, qP = (1 - 1 / lam) / 4; return Q.bars({ labels: ['apply I', 'apply X', 'apply Y', 'apply Z'], values: [qI, qP, qP, qP], y: [-.2, 1.2], c: v => v >= 0 ? C.blue : C.red, yl: 'quasi-probability q', title: 'Inverse depolarizing channel, p = 0.03 (γ = ' + (qI - 3 * qP).toFixed(4) + ')', vlab: v => v.toFixed(4) }); } });

  V({ id: 'circuit-cutting', n: 259, cat: 'noise', dom: 'computing', form: 'diagram', name: 'Circuit-cutting and knitting diagram',
    what: 'Circuit cutting splits a large circuit into smaller fragments by cutting wires or gates. Each cut is replaced by a sum of measure-and-prepare (wire cut) or local operation (gate cut) terms, and results are recombined classically, at a sampling cost that grows exponentially in the number of cuts.',
    read: 'Scissors mark cuts. A wire cut uses the identity ρ = ½ Σ_P Tr(Pρ) P to replace a wire by measuring in Pauli bases on one side and preparing eigenstates on the other. Each cut multiplies the sampling overhead (by about 16 for an ordinary wire cut, or 4² in γ² terms).',
    ex: 'A 4-qubit circuit cut on one wire into two 2-qubit fragments, with the Pauli measurement and preparation terms indicated.',
    used: 'Running circuits larger than available hardware (Qiskit addon for circuit cutting, CutQC), and distributed quantum computing.',
    w: ['Quantum_computing'], ax: ['1904.00102', '2012.02333'], rel: ['zne-plot', 'circuit-diagram'],
    draw: () => { const c = Q.circuit(4, [{ t: 'g', q: 0, s: 'H' }, { t: 'cx', c: 0, q: 1 }, { t: 'cx', c: 1, q: 2, col: 3 }, { t: 'g', q: 3, s: 'H', col: 2 }, { t: 'cx', c: 2, q: 3, col: 4 }, { t: 'm', q: 0, col: 5 }, { t: 'm', q: 1, col: 5 }, { t: 'm', q: 2, col: 5 }, { t: 'm', q: 3, col: 5 }], { raw: true, dx: 62 });
      let s = Q.title(c.W + 40, 'Cutting one wire between two fragments') + `<g transform="translate(0,22)">${c.s}</g>`; const x = c.X(2.15), y = c.Yq(1) + 22; s += Q.text(x, y - 18, '✂', { size: 20, c: C.red }) + Q.line(x, y - 8, x, y + 8, C.red, 2.5, '3 2');
      s += Q.rect(28, c.Yq(0) + 2, c.X(2.15) - 28, c.Yq(1) - c.Yq(0) + 42, 'none', C.blue, 1.4, 8, 'stroke-dasharray="5 4"') + Q.text(60, c.H + 34, 'fragment A: measure qubit 1 in X, Y or Z at the cut', { size: 11, a: 'start', c: C.blue }) + Q.text(60, c.H + 52, 'fragment B: prepare Pauli eigenstates on the cut wire', { size: 11, a: 'start', c: C.violet });
      return Q.svg(c.W + 40, c.H + 64, s); } });
})();
