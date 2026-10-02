(function () {
  const { col: C } = Q; const PI = Math.PI;
  const noisy = (f, xs, sd, seed) => { const r = Q.rng(seed); return xs.map(x => [x, f(x) + sd * Q.gauss(r)]); };
  const dataFit = (o) => Q.plot(Object.assign({ series: [{ pts: noisy(o.f, o.xs, o.sd || .025, o.seed || 1), c: C.blue, w: 0, mk: 3, label: 'data (simulated)' }, { pts: Q.range(o.x[0], o.x[1], 300).map(x => [x, o.f(x)]), c: C.red, label: o.fitl || 'fit' }], legX: o.legX ?? 290, legY: o.legY ?? 40 }, o));

  V({ id: 'rabi-plot', n: 66, cat: 'cal', dom: 'hardware', form: 'plot', name: 'Rabi oscillation plot',
    what: 'A Rabi experiment drives a qubit with a pulse of varying amplitude (or duration) and measures the excited-state population. The population oscillates as sin²(Ωt/2), and the drive needed for a π rotation is read off the first maximum.',
    read: 'The first peak marks the π-pulse amplitude; the midpoint marks π/2. Decay of the oscillation envelope with duration reflects decoherence during driving. Asymmetric or distorted oscillations hint at leakage or amplitude nonlinearity.',
    ex: 'Simulated amplitude-Rabi data P₁ = 0.5[1 − cos(π A/A_π)] with A_π = 0.42 (arbitrary units), readout noise of 2.5%, and the fitted cosine.',
    used: 'Basic single-qubit gate calibration on every platform (superconducting, trapped ions, spins, neutral atoms).',
    w: ['Rabi_cycle'], ax: ['1904.06560'], rel: ['rabi-chevron', 'ramsey-plot', 'pulse-envelope'],
    draw: () => dataFit({ f: a => .5 * (1 - Math.cos(PI * a / .42)), xs: Q.range(0, 1.2, 49), x: [0, 1.2], y: [-.05, 1.08], xl: 'drive amplitude (arb.)', yl: 'P(|1⟩)', title: 'Amplitude Rabi oscillation', vl: [{ x: .42, label: 'π pulse' }], legX: 290, legY: 225 }) });

  V({ id: 'ramsey-plot', n: 67, cat: 'cal', dom: 'hardware', form: 'plot', name: 'Ramsey fringe plot',
    what: 'A Ramsey experiment applies π/2, waits a variable time t, then applies π/2 again. With the drive detuned by Δ from the qubit, the population oscillates at frequency Δ and decays with the dephasing time T2*.',
    read: 'The fringe frequency gives the detuning, which calibrates the qubit frequency to high precision. The envelope e^{−t/T2*} (or Gaussian for 1/f noise) gives T2*. Beating patterns indicate two frequencies, such as charge-parity switching.',
    ex: 'Simulated fringes P₁ = 0.5[1 − e^{−t/T2*} cos(2πΔt)] with Δ = 0.2 MHz and T2* = 20 µs.',
    used: 'Qubit frequency calibration, T2* measurement, atomic clocks and atom interferometers.',
    w: ['Ramsey_interferometry'], ax: ['1904.06560'], rel: ['t2-echo', 'rabi-plot', 'noise-spectroscopy'],
    draw: () => dataFit({ f: t => .5 * (1 - Math.exp(-t / 20) * Math.cos(2 * PI * .2 * t)), xs: Q.range(0, 40, 101), x: [0, 40], y: [-.05, 1.08], xl: 'delay t (µs)', yl: 'P(|1⟩)', title: 'Ramsey fringes, Δ = 0.2 MHz, T2* = 20 µs', legY: 225, seed: 2 }) });

  V({ id: 't1-decay', n: 68, cat: 'cal', dom: 'hardware', form: 'plot', name: 'T1 decay curve',
    what: 'The qubit is prepared in |1⟩ and measured after a variable delay. The excited population decays exponentially, P₁(t) = e^{−t/T1}, as energy relaxes to the environment.',
    read: 'T1 is the 1/e time. A non-exponential shape suggests two-level-system defects, quasiparticles or measurement-induced effects. T1 sets an upper limit T2 ≤ 2T1.',
    ex: 'Simulated data with T1 = 120 µs and 2.5% readout noise, with the exponential fit shown also on a log inset scale through its straight-line behavior.',
    used: 'Daily calibration, materials and fabrication studies, and error budgets.',
    w: ['Spin%E2%80%93lattice_relaxation', 'Superconducting_quantum_computing'], ax: ['1904.06560'], rel: ['t2-echo', 'calibration-heatmap', 'logical-t1'],
    draw: () => dataFit({ f: t => Math.exp(-t / 120), xs: Q.range(0, 500, 41), x: [0, 500], y: [-.05, 1.05], xl: 'delay (µs)', yl: 'P(|1⟩)', title: 'Energy relaxation, T1 = 120 µs', fitl: 'fit e^(−t/T1)', seed: 3, vl: [{ x: 120, label: 'T1' }] }) });

  V({ id: 't2-echo', n: 69, cat: 'cal', dom: 'hardware', form: 'plot', name: 'T2 echo decay curve',
    what: 'A Hahn echo inserts a π pulse halfway through a Ramsey sequence (π/2, wait t/2, π, wait t/2, π/2). The π pulse refocuses slow frequency fluctuations, so the remaining coherence decays with the echo time T2E, usually longer than T2*.',
    read: 'Comparing T2E with T2* tells how much dephasing comes from slow (refocusable) noise. CPMG and other dynamical-decoupling sequences with more π pulses extend coherence further.',
    ex: 'Simulated echo contrast decaying as e^{−t/T2E} with T2E = 150 µs, compared with the Ramsey envelope e^{−t/20 µs} on the same axis.',
    used: 'Coherence characterization, noise spectroscopy, and spin qubits where echo times greatly exceed T2*.',
    w: ['Spin_echo', 'Dynamical_decoupling'], ax: ['1904.06560'], rel: ['ramsey-plot', 't1-decay', 'noise-spectroscopy'],
    draw: () => { const r = Q.rng(4); return Q.plot({ title: 'Echo versus Ramsey coherence', x: [0, 400], y: [-.05, 1.05], xl: 'total delay (µs)', yl: 'coherence', series: [{ pts: Q.range(0, 400, 33).map(t => [t, Math.exp(-t / 150) + .025 * Q.gauss(r)]), c: C.blue, w: 0, mk: 3, label: 'echo data' }, { pts: Q.range(0, 400, 200).map(t => [t, Math.exp(-t / 150)]), c: C.blue, label: 'echo fit, T2E = 150 µs' }, { pts: Q.range(0, 400, 200).map(t => [t, Math.exp(-t / 20)]), c: C.amber, dash: '6 4', label: 'Ramsey envelope, T2* = 20 µs' }], legX: 230, legY: 40 }); } });

  V({ id: 'rb-decay', n: 70, cat: 'cal', dom: 'hardware', form: 'plot', name: 'Randomized benchmarking decay plot',
    what: 'Randomized benchmarking applies random sequences of m Clifford gates followed by the inverting Clifford and measures the survival probability. Averaged over sequences it decays as A·pᵐ + B, and the error per Clifford is r = (1 − p)(d − 1)/d.',
    read: 'The fit is insensitive to state preparation and measurement errors, which go into A and B. Interleaving a specific gate and comparing decays (interleaved RB) estimates that gate\'s error.',
    ex: 'Simulated single-qubit RB with p = 0.998 (error per Clifford 0.1%), 10 random sequences per length, sequence lengths up to 1000, and an interleaved curve with p = 0.996.',
    used: 'Standard gate benchmarking (Magesan, Gambetta and Emerson), vendor specifications, and calibration tracking.',
    w: ['Randomized_benchmarking'], ax: ['1009.3639', '1203.4550'], rel: ['cycle-benchmarking', 'fidelity-decay', 'layer-fidelity'],
    draw: () => { const r = Q.rng(6), ms = [1, 50, 100, 200, 300, 400, 600, 800, 1000]; const pts = [], pts2 = []; ms.forEach(m => { for (let k = 0; k < 10; k++) { pts.push([m, .5 * Math.pow(.998, m) + .5 + .012 * Q.gauss(r)]); pts2.push([m, .5 * Math.pow(.996, m) + .5 + .012 * Q.gauss(r)]); } });
      return Q.plot({ title: 'Randomized benchmarking', x: [0, 1000], y: [.4, 1.02], xl: 'sequence length m (Cliffords)', yl: 'survival probability', series: [{ pts, c: '#9db4ee', w: 0, mk: 1.8 }, { pts: pts2, c: '#e7a99b', w: 0, mk: 1.8 }, { pts: Q.range(0, 1000, 200).map(m => [m, .5 * Math.pow(.998, m) + .5]), c: C.blue, label: 'standard RB: p = 0.998' }, { pts: Q.range(0, 1000, 200).map(m => [m, .5 * Math.pow(.996, m) + .5]), c: C.red, label: 'interleaved: p = 0.996' }], hl: [{ y: .5, label: 'B = 0.5' }] }); } });

  V({ id: 'cycle-benchmarking', n: 71, cat: 'cal', dom: 'hardware', form: 'plot', name: 'Cycle benchmarking plot',
    what: 'Cycle benchmarking (Erhard et al.) estimates the fidelity of a whole layer (cycle) of gates on many qubits. It prepares Pauli eigenstates, applies the cycle repeatedly with random Pauli twirls, and fits a decay for each Pauli observable; the process fidelity is the average of these Pauli fidelities.',
    read: 'Each curve decays as f_Pᵐ for one Pauli P. Spread between curves shows which error directions dominate. The average of the f_P values estimates the process fidelity of the cycle.',
    ex: 'Simulated decays for four Pauli observables of a two-qubit cycle with f_P between 0.985 and 0.995, and the mean decay.',
    used: 'Benchmarking parallel gate layers on trapped-ion and superconducting devices, and validating randomized compiling.',
    w: ['Randomized_benchmarking'], ax: ['1902.08543'], rel: ['rb-decay', 'layer-fidelity'],
    draw: () => { const fs = [.995, .992, .989, .985], ms = [2, 4, 8, 16, 32, 64]; const r = Q.rng(8); return Q.plot({ title: 'Pauli decays in cycle benchmarking', x: [0, 66], y: [.3, 1.02], xl: 'number of cycles m', yl: '⟨P⟩ (normalized)', series: [...fs.map((f, i) => ({ pts: ms.map(m => [m, Math.pow(f, m) + .01 * Q.gauss(r)]), c: [C.blue, C.teal, C.amber, C.red][i], mk: 3, label: ['XI', 'ZZ', 'YX', 'XY'][i] + ': f = ' + f })), { pts: ms.map(m => [m, fs.reduce((a, f) => a + Math.pow(f, m), 0) / 4]), c: C.ink, dash: '6 4', label: 'mean' }], legX: 70, legY: 210 }); } });

  V({ id: 'process-tomography-chi', n: 72, cat: 'cal', dom: 'hardware', form: 'matrix', name: 'Process tomography matrix plot (chi matrix)',
    aka: 'Also covers the process matrix (chi-matrix) plot (merged).',
    what: 'The χ matrix describes a quantum channel in the Pauli basis: E(ρ) = Σ_mn χ_mn P_m ρ P_n†. Process tomography reconstructs it from experiments; plotting its entries (often as a city or heatmap) shows what a gate actually does.',
    read: 'An ideal Pauli gate has a single entry of 1 on the diagonal at that Pauli. Small diagonal entries elsewhere are stochastic Pauli errors. Off-diagonal entries are coherent errors such as over-rotation. The process fidelity with the ideal unitary is the corresponding diagonal element.',
    ex: 'A simulated X gate with a small over-rotation and depolarizing noise: χ_XX = 0.955, χ_II = χ_YY = χ_ZZ = 0.01, and an imaginary coherence between I and X from the over-rotation (real part shown).',
    used: 'Gate characterization in early experiments and small systems, and teaching channel representations.',
    w: ['Quantum_process_tomography', 'Quantum_tomography'], rel: ['ptm-plot', 'choi-matrix', 'state-tomography-plot'],
    draw: () => { const L = ['I', 'X', 'Y', 'Z'], M = [[.025, .03, 0, 0], [.03, .955, 0, 0], [0, 0, .01, 0], [0, 0, 0, .01]]; return Q.heat({ M, vmin: -1, vmax: 1, cm: v => Q.div(v), rl: L, cl: L, vals: v => v ? v.toFixed(3) : '0', vc: v => v > .5 ? '#fff' : C.ink, title: 'Re χ for a noisy X gate (simulated)', cblab: 'Re χ', W: 420, H: 360 }); } });

  V({ id: 'state-tomography-plot', n: 73, cat: 'cal', dom: 'hardware', form: 'matrix', name: 'State tomography matrix plot',
    what: 'State tomography reconstructs a density matrix from measurements in several bases (typically all Pauli bases), usually with maximum-likelihood or Bayesian estimation to keep the result physical. The reconstruction is plotted next to the target state.',
    read: 'Compare cell by cell with the ideal matrix. Reduced off-diagonal terms mean dephasing; extra population in other states means preparation or readout error. The state fidelity summarizes the agreement in one number.',
    ex: 'A simulated reconstruction of a Bell state ρ = 0.9|Φ+⟩⟨Φ+| + 0.1 I/4 with a small population imbalance, shown beside the ideal |Φ+⟩. Its fidelity with |Φ+⟩ is 0.925.',
    used: 'Verifying state preparation, entanglement certification, and small-scale experiments (larger systems use shadows or direct fidelity estimation).',
    w: ['Quantum_tomography'], rel: ['state-city', 'density-heatmap', 'process-tomography-chi'],
    draw: () => { const id = [[.5, 0, 0, .5], [0, 0, 0, 0], [0, 0, 0, 0], [.5, 0, 0, .5]], p = .9; const rec = id.map((r, i) => r.map((v, j) => p * v + (i === j ? (1 - p) / 4 : 0))); rec[0][0] += .01; rec[3][3] -= .01; const L = ['00', '01', '10', '11'];
      const a = Q.heat({ M: id, vmin: -.5, vmax: .5, cm: v => Q.div(v / .5), rl: L, cl: L, mono: true, title: 'ideal |Φ+⟩', cbar: false, W: 260, H: 280, m: { l: 50, r: 10 }, vals: v => v ? v.toFixed(2) : '' }), b = Q.heat({ M: rec, vmin: -.5, vmax: .5, cm: v => Q.div(v / .5), rl: L, cl: L, mono: true, title: 'reconstructed (F = 0.925)', cbar: false, W: 260, H: 280, m: { l: 50, r: 10 }, vals: v => v > .001 ? v.toFixed(3) : '' });
      return Q.svg(520, 280, a.replace(/^<svg[^>]*>/, '<g>').replace(/<\/svg>$/, '</g>') + b.replace(/^<svg[^>]*>/, '<g transform="translate(260,0)">').replace(/<\/svg>$/, '</g>')); } });

  V({ id: 'gst-report', n: 74, cat: 'cal', dom: 'hardware', form: 'plot', name: 'Gate-set tomography report',
    what: 'Gate-set tomography (GST) estimates a self-consistent model of all gates, the state preparation and the measurement together, without assuming any of them is perfect. Its reports (for example from the pyGSTi package) include per-gate error metrics and a model-violation score.',
    read: 'Gate infidelity captures average error and diamond-norm distance captures worst-case error; a diamond norm much larger than infidelity signals coherent error. A large model-violation score means the Markovian model does not fit the data (drift or non-Markovian noise).',
    ex: 'An illustrative summary for a gate set {Gi, Gx, Gy, Gcnot}: infidelity and diamond-norm error per gate on a log scale. Numbers are invented for the illustration and do not come from a real device.',
    used: 'High-precision characterization in trapped-ion, superconducting and spin-qubit labs, and the pyGSTi software.',
    w: ['Quantum_tomography'], ax: ['1605.07674', '2009.07301'], x: [['pyGSTi on GitHub', 'https://github.com/sandialabs/pyGSTi']], rel: ['process-tomography-chi', 'rb-decay'],
    draw: () => Q.bars({ labels: ['Gi', 'Gx', 'Gy', 'Gcnot'], groups: [{ vals: [1.2e-4, 3.1e-4, 2.8e-4, 6.5e-3].map(v => Math.log10(v) + 5), c: C.blue, label: 'infidelity' }, { vals: [6e-4, 4.4e-3, 3.9e-3, 2.4e-2].map(v => Math.log10(v) + 5), c: C.red, label: 'diamond norm' }], y: [0, 4], yt: [0, 1, 2, 3, 4], ylab: v => '1e' + (v - 5), yl: 'error (log scale)', title: 'GST summary (illustrative numbers)' }) });

  V({ id: 'spectroscopy-plot', n: 75, cat: 'cal', dom: 'hardware', form: 'plot', name: 'Spectroscopy plot (qubit frequency sweep)',
    what: 'Qubit spectroscopy sweeps the frequency of a long, weak drive and records the readout response. A peak appears when the drive is resonant with the qubit transition.',
    read: 'The peak center is the qubit frequency. Its width combines the intrinsic linewidth (1/T2) and power broadening, so it narrows at lower drive power. Extra peaks can be the 0-2 two-photon transition or neighboring qubits.',
    ex: 'Simulated Lorentzian responses centered at 5.000 GHz for two drive powers, with half-widths of 0.5 MHz and 2 MHz, plus a small two-photon 0-2/2 peak at 4.875 GHz (anharmonicity −250 MHz) visible at high power.',
    used: 'Bring-up of new qubits, frequency tracking, and identifying transitions.',
    w: ['Spectroscopy'], ax: ['1904.06560'], rel: ['two-tone-spectroscopy', 'resonator-s21', 'energy-level-diagram'],
    draw: () => { const L = (f, f0, g) => 1 / (1 + ((f - f0) / g) ** 2), fs = Q.range(4.85, 5.02, 400); return Q.plot({ title: 'Qubit spectroscopy', x: [4.85, 5.02], y: [0, 1.08], xl: 'drive frequency (GHz)', yl: 'excited population (norm.)', series: [{ pts: fs.map(f => [f, L(f, 5, .0005)]), c: C.blue, label: 'low power' }, { pts: fs.map(f => [f, L(f, 5, .002) + .35 * L(f, 4.875, .001)]), c: C.red, label: 'high power' }], legX: 70, legY: 40, notes: [[4.875, .42, '0-2 two-photon', { size: 10.5 }]] }); } });

  V({ id: 'two-tone-spectroscopy', n: 76, cat: 'cal', dom: 'hardware', form: 'plot', name: 'Two-tone spectroscopy plot',
    what: 'In two-tone spectroscopy one tone continuously probes the readout resonator while a second tone sweeps across the qubit frequency. Repeating this while changing a control parameter, such as flux bias, maps how the qubit frequency depends on that parameter.',
    read: 'Bright points trace the qubit transition. For a flux-tunable transmon with a symmetric SQUID the frequency follows f(Φ) ≈ f_max √|cos(πΦ/Φ₀)|. The top of the arc is the "sweet spot", first-order insensitive to flux noise.',
    ex: 'A simulated two-tone map with f_max = 6.0 GHz and Lorentzian linewidth 15 MHz, over one flux period.',
    used: 'Tunable-transmon and coupler calibration, finding sweet spots, and spotting avoided crossings with two-level systems.',
    w: ['Transmon', 'SQUID'], ax: ['1904.06560'], rel: ['flux-tuning-arc', 'spectroscopy-plot', 'avoided-crossing'],
    draw: () => Q.field({ f: (ph, f) => { const f0 = 6 * Math.sqrt(Math.abs(Math.cos(PI * ph))); return 1 / (1 + ((f - f0) / .015) ** 2); }, xr: [-.5, .5], yr: [3, 6.3], n: 90, xl: 'flux Φ/Φ₀', yl: 'probe frequency (GHz)', title: 'Two-tone spectroscopy vs flux (simulated)', cblab: 'response', W: 460, H: 360 }) });

  V({ id: 'resonator-s21', n: 77, cat: 'cal', dom: 'hardware', form: 'plot', name: 'Resonator response plot (S21)',
    what: 'The transmission S21 through a feedline coupled to a readout resonator shows a dip (notch) at the resonance. Because of the dispersive interaction, the resonance shifts by 2χ depending on whether the qubit is in |0⟩ or |1⟩, which is how readout works.',
    read: 'The dip position gives the resonator frequency, the width gives the linewidth κ (total quality factor), and the depth relates internal and coupling quality factors. The best readout frequency is often between the two dips, where the phase difference is largest.',
    ex: 'Notch-type model S21 = 1 − (Q/Q_c)/(1 + 2iQ(f − f_r)/f_r) with f_r = 7.000 GHz, Q = 7000, Q_c = 9000 and dispersive shift 2χ/2π = 1 MHz, for both qubit states.',
    used: 'Readout resonator design and calibration, punch-out measurements, and quality factor studies of materials.',
    w: ['Scattering_parameters', 'Circuit_quantum_electrodynamics'], ax: ['1904.06560'], rel: ['punch-out', 'iq-plane', 'spectroscopy-plot'],
    draw: () => { const S = (f, fr) => { const Qt = 7000, Qc = 9000, x = 2 * Qt * (f - fr) / fr, den = 1 + x * x; return [1 - (Qt / Qc) / den, (Qt / Qc) * x / den]; }; const fs = Q.range(6.997, 7.003, 400);
      return Q.plot({ title: 'Readout resonator |S21| for both qubit states', x: [6.997, 7.003], y: [-15, 1], xl: 'frequency (GHz)', yl: '|S21| (dB)', xt: [6.997, 6.999, 7.001, 7.003], series: [{ pts: fs.map(f => [f, 20 * Math.log10(Math.hypot(...S(f, 7.0005)))]), c: C.blue, label: 'qubit in |0⟩' }, { pts: fs.map(f => [f, 20 * Math.log10(Math.hypot(...S(f, 6.9995)))]), c: C.red, label: 'qubit in |1⟩' }], legX: 300, legY: 160 }); } });

  V({ id: 'allan-deviation', n: 78, cat: 'cal', dom: 'hardware', form: 'plot', name: 'Allan deviation plot (frequency stability)',
    what: 'The Allan deviation σ(τ) measures how much a repeatedly measured frequency (of a clock, laser or qubit) fluctuates between successive averages of length τ. Different noise types show up as different slopes on a log-log plot.',
    read: 'Slope −1/2 is white frequency noise, which averages down. A flat floor is flicker (1/f) noise. Slope +1/2 is random-walk frequency noise or drift. The minimum tells the best averaging time and achievable stability.',
    ex: 'σ(τ) = √(h₀/(2τ) + 2 ln2 · h₋₁ + (2π²/3) h₋₂ τ) with h₀ = 10⁻², h₋₁ = 10⁻⁷ and h₋₂ = 10⁻¹¹ (arbitrary units), showing all three regimes.',
    used: 'Atomic clocks, qubit frequency and T1 fluctuation studies, laser stabilization, and drift tracking in quantum computers.',
    w: ['Allan_variance'], rel: ['noise-spectroscopy', 'ramsey-plot'],
    draw: () => { const h0 = 1e-2, hm1 = 1e-7, hm2 = 1e-11; const ts = Q.range(0, 6, 200).map(x => Math.pow(10, x)); return Q.plot({ title: 'Allan deviation with three noise types', x: [1, 1e6], y: [1e-4, 1e-1], logx: true, logy: true, xl: 'averaging time τ (s)', yl: 'σ(τ)', series: [{ pts: ts.map(t => [t, Math.sqrt(h0 / (2 * t) + 2 * Math.LN2 * hm1 + 2 * PI * PI / 3 * hm2 * t)]), c: C.violet, label: 'total' }, { pts: ts.map(t => [t, Math.sqrt(h0 / (2 * t))]), c: C.mute, dash: '4 4', label: 'white: τ^(−1/2)' }, { pts: ts.map(t => [t, Math.sqrt(2 * PI * PI / 3 * hm2 * t)]), c: C.amber, dash: '4 4', label: 'random walk: τ^(1/2)' }], legX: 70, legY: 230 }); } });

  V({ id: 'rabi-chevron', n: 247, cat: 'cal', dom: 'hardware', form: 'plot', name: 'Rabi chevron and two-qubit swap chevron',
    what: 'Sweeping both the drive detuning Δ and the pulse duration t in a Rabi experiment gives a chevron pattern. The same picture appears when two qubits are tuned into resonance and exchange an excitation (a swap chevron).',
    read: 'On resonance (Δ = 0) the oscillation is full and slowest. Off resonance it is faster, with frequency √(Ω² + Δ²), and weaker, with amplitude Ω²/(Ω² + Δ²). The symmetry axis marks the exact resonance, which is used to calibrate frequencies or iSWAP and CZ interaction points.',
    ex: 'The exact two-level formula P = Ω²/(Ω² + Δ²) sin²(√(Ω² + Δ²) t/2) with Ω/2π = 5 MHz.',
    used: 'Calibrating qubit frequency and two-qubit swap or CZ gates in superconducting circuits, and Rydberg atom experiments.',
    w: ['Rabi_problem', 'Rabi_cycle'], ax: ['1904.06560'], rel: ['rabi-plot', 'two-tone-spectroscopy'],
    draw: () => { const Om = 2 * PI * 5; return Q.field({ f: (d, t) => { const D = 2 * PI * d, W2 = Om * Om + D * D; return Om * Om / W2 * Math.sin(Math.sqrt(W2) * t / 2) ** 2; }, xr: [-20, 20], yr: [0, .4], n: 90, xl: 'detuning Δ/2π (MHz)', yl: 'pulse duration (µs)', title: 'Rabi chevron, Ω/2π = 5 MHz', cblab: 'P(|1⟩)', W: 460, H: 360 }); } });

  V({ id: 'allxy', n: 248, cat: 'cal', dom: 'hardware', form: 'plot', name: 'AllXY plot',
    what: 'AllXY applies 21 pairs of pulses drawn from {I, X, Y, X/2, Y/2} and measures the excited population after each pair. Ideally the result is a staircase: 0 for the first 5 pairs, 0.5 for the next 12 and 1 for the last 4.',
    read: 'Each kind of miscalibration (amplitude error, detuning, DRAG error) produces a distinctive deviation from the staircase, so one quick experiment diagnoses several problems at once.',
    ex: 'The ideal staircase and simulated data with a 3% amplitude over-rotation, which mainly disturbs pairs that include π/2 pulses. Upper-case letters are π pulses and lower-case are π/2 pulses.',
    used: 'Quick single-qubit calibration check in superconducting qubit labs (Reed\'s AllXY sequence).',
    w: ['Superconducting_quantum_computing'], ax: ['1904.06560'], rel: ['rabi-plot', 'drag-calibration'],
    draw: () => { const L = ['II', 'XX', 'YY', 'XY', 'YX', 'xI', 'yI', 'xy', 'yx', 'xY', 'yX', 'Xy', 'Yx', 'xX', 'Xx', 'yY', 'Yy', 'XI', 'YI', 'xx', 'yy']; const ideal = L.map((_, i) => i < 5 ? 0 : i < 17 ? .5 : 1); const r = Q.rng(5); const dev = [0, .006, .006, .004, .004, .047, .047, .02, -.02, -.05, .05, .05, -.05, .14, .14, .14, .14, -.002, -.002, -.005, -.005];
      return Q.bars({ labels: L, values: ideal.map((v, i) => v + dev[i]), y: [0, 1.1], c: C.blue, yl: 'P(|1⟩)', title: 'AllXY with a 3% amplitude error (simulated)', mono: true, ls: 10, rotl: -60, m: { b: 56 }, extra: A => Q.path(Q.pl(ideal.flatMap((v, i) => [[A.X(i), A.Y(v)], [A.X(i + 1), A.Y(v)]])), C.red, 'none', 2) + Q.text(A.X(2), A.Y(.62), 'red: ideal staircase', { size: 11, c: C.red }) }); } });

  V({ id: 'drag-calibration', n: 249, cat: 'cal', dom: 'hardware', form: 'plot', name: 'DRAG calibration plot',
    what: 'The DRAG coefficient β (the size of the derivative quadrature in a pulse) is calibrated by running two pulse sequences that are sensitive to phase error with opposite signs, for example X·Y/2 and Y·X/2, while sweeping β.',
    read: 'Each sequence gives a line in β with opposite slope. Where they cross, the phase error vanishes, and that crossing is the optimal β. Repeating with more pulse pairs sharpens the measurement.',
    ex: 'Simulated linear responses of the two sequences crossing at β = 0.42 (arbitrary units).',
    used: 'Transmon single-qubit gate tune-up, alongside AllXY and amplitude error amplification.',
    w: ['Superconducting_quantum_computing'], ax: ['0901.0534', '1904.06560'], rel: ['pulse-envelope', 'allxy'],
    draw: () => { const bs = Q.range(-.4, 1.2, 17), r = Q.rng(12); return Q.plot({ title: 'DRAG β calibration (simulated)', x: [-.4, 1.2], y: [0, 1], xl: 'DRAG coefficient β', yl: 'P(|1⟩)', series: [{ pts: bs.map(b => [b, .5 + .35 * (b - .42) + .015 * Q.gauss(r)]), c: C.blue, mk: 3.5, label: 'X · Y/2' }, { pts: bs.map(b => [b, .5 - .35 * (b - .42) + .015 * Q.gauss(r)]), c: C.red, mk: 3.5, label: 'Y · X/2' }], vl: [{ x: .42, label: 'optimal β' }], legX: 290, legY: 40 }); } });

  V({ id: 'flux-tuning-arc', n: 250, cat: 'cal', dom: 'hardware', form: 'plot', name: 'Flux-tuning arc (qubit frequency vs flux)',
    what: 'A transmon whose Josephson junction is replaced by a SQUID can be tuned by magnetic flux. Its frequency follows f(Φ) ≈ f_max [cos²(πΦ/Φ₀) + d² sin²(πΦ/Φ₀)]^{1/4}, where d is the junction asymmetry.',
    read: 'Symmetric SQUIDs (d = 0) tune all the way down near half a flux quantum; asymmetric ones have a limited tuning range with two sweet spots. The slope df/dΦ sets sensitivity to flux noise and is zero at the sweet spots.',
    ex: 'Exact arcs (in the transmon approximation) for f_max = 6 GHz and asymmetry d = 0, 0.3 and 0.6.',
    used: 'Designing tunable qubits and couplers, choosing operating points, and flux-pulse gates.',
    w: ['Transmon', 'SQUID'], rel: ['two-tone-spectroscopy', 'transmon-potential'],
    draw: () => { const ps = Q.range(-1, 1, 400); return Q.plot({ title: 'Tunable transmon frequency vs flux', x: [-1, 1], y: [0, 6.3], xl: 'flux Φ/Φ₀', yl: 'f₀₁ (GHz)', series: [0, .3, .6].map((d, i) => ({ pts: ps.map(p => [p, 6 * Math.pow(Math.cos(PI * p) ** 2 + d * d * Math.sin(PI * p) ** 2, .25)]), c: [C.blue, C.teal, C.red][i], label: 'd = ' + d })), legX: 300, legY: 225 }); } });

  V({ id: 'punch-out', n: 251, cat: 'cal', dom: 'hardware', form: 'plot', name: 'Readout punch-out plot',
    what: 'A punch-out measurement sweeps readout power and frequency. At low power the resonator frequency is pulled by the qubit (dispersive regime); at high power the qubit nonlinearity saturates and the resonator snaps back to its bare frequency.',
    read: 'Seeing the shift between low-power and high-power frequencies confirms that a qubit is coupled and alive. The transition power indicates where readout begins to perturb the qubit, which bounds the usable readout power.',
    ex: 'A schematic map with dressed resonator frequency 7.002 GHz at low power, bare frequency 7.000 GHz at high power, and a smooth crossover centered at −20 dBm (illustrative values).',
    used: 'Bring-up of new superconducting devices and readout power selection.',
    w: ['Circuit_quantum_electrodynamics'], ax: ['1904.06560'], rel: ['resonator-s21', 'iq-plane'],
    draw: () => Q.field({ f: (f, P) => { const w = 1 / (1 + Math.exp(-(P + 20) / 3)); const fr = 7.002 * (1 - w) + 7.0 * w; return -1 / (1 + ((f - fr) / .0004) ** 2); }, xr: [6.998, 7.004], yr: [-50, 10], n: 80, xl: 'readout frequency (GHz)', yl: 'readout power (dBm, at device)', title: 'Punch-out (schematic)', cblab: 'transmission dip', W: 460, H: 360, xt: [6.998, 7, 7.002, 7.004] }) });

  V({ id: 'charge-stability', n: 252, cat: 'cal', dom: 'hardware', form: 'plot', name: 'Charge stability diagram (spin qubits and quantum dots)',
    what: 'For a double quantum dot, a charge stability diagram maps the stable electron numbers (n₁, n₂) as two gate voltages are swept. The boundaries between charge states form a characteristic honeycomb pattern.',
    read: 'Each cell is one charge configuration. Nearly vertical and horizontal lines are where an electron enters dot 1 or dot 2. Short diagonal segments are interdot transitions, and their length reflects the mutual charging energy. Spin qubits are operated near specific transitions such as (1,1) to (0,2).',
    ex: 'Ground-state charge configurations of a constant-interaction double-dot model with E_c1 = E_c2 = 1, mutual charging energy E_cm = 0.35 and small cross-capacitance, computed by minimizing the electrostatic energy at each point. Colors encode (n₁, n₂); white lines are boundaries.',
    used: 'Tuning semiconductor spin qubits, automated tune-up with machine learning, and teaching Coulomb blockade.',
    w: ['Quantum_dot', 'Coulomb_blockade', 'Spin_qubit_quantum_computer'], ax: ['cond-mat/0205350'], rel: ['transmon-potential', 'spectroscopy-plot'],
    draw: () => { const gs = (v1, v2) => { const x1 = v1 + .1 * v2, x2 = v2 + .1 * v1; let best = 1e9, bn = [0, 0]; for (let a = 0; a < 5; a++) for (let b = 0; b < 5; b++) { const E = .5 * (a - x1) ** 2 + .5 * (b - x2) ** 2 + .35 * (a - x1) * (b - x2); if (E < best) { best = E; bn = [a, b]; } } return bn; };
      return Q.field({ f: (v1, v2) => { const [a, b] = gs(v1, v2); return a + 3.1 * b; }, xr: [-.2, 3.2], yr: [-.2, 3.2], n: 110, xl: 'gate voltage V₁ (arb.)', yl: 'gate voltage V₂ (arb.)', title: 'Double-dot charge stability diagram', cblab: 'n₁ + 3.1 n₂', W: 460, H: 400, extra: (A, vals) => { let s = ''; const N = 110, h = 3.4 / N; for (let i = 0; i < N; i++) for (let j = 0; j < N; j++) { const v = vals[i][j]; if ((j + 1 < N && vals[i][j + 1] !== v) || (i + 1 < N && vals[i + 1][j] !== v)) s += Q.rect(A.X(-.2 + (j + .5) * h) - 1, A.Y(-.2 + (i + .5) * h) - 1, 2.4, 2.4, '#ffffff', 'none', 0); }
        [[.4, .4, '(0,0)'], [1.45, .35, '(1,0)'], [.35, 1.45, '(0,1)'], [1.5, 1.5, '(1,1)'], [2.5, .4, '(2,0)'], [.4, 2.5, '(0,2)']].forEach(([x, y, l]) => s += Q.text(A.X(x), A.Y(y), l, { size: 11, w: 700, c: '#fff' })); return s; } }); } });

  V({ id: 'transmon-potential', n: 253, cat: 'cal', dom: 'hardware', form: 'plot', name: 'Transmon potential and energy-level plot',
    what: 'The transmon Hamiltonian is H = 4E_C(n − n_g)² − E_J cos φ. Plotting the cosine potential with its lowest energy levels shows why the transmon behaves like a slightly anharmonic oscillator.',
    read: 'Near the bottom the cosine is almost a parabola, so levels are almost evenly spaced at √(8E_J E_C). The cosine flattens higher up, lowering upper levels: the anharmonicity is about −E_C. Large E_J/E_C makes the qubit insensitive to charge noise.',
    ex: 'E_J/E_C = 50 with levels from the asymptotic formula of Koch et al., E_m ≈ −E_J + √(8E_J E_C)(m + ½) − (E_C/12)(6m² + 6m + 3), compared with the harmonic approximation.',
    used: 'Superconducting qubit design (Koch et al. 2007), teaching circuit QED, and leakage analysis.',
    w: ['Transmon'], ax: ['cond-mat/0703002', '1904.06560'], rel: ['energy-level-diagram', 'flux-tuning-arc', 'leakage-plot'],
    draw: () => { const EJ = 50, EC = 1, wp = Math.sqrt(8 * EJ * EC); const Em = m => -EJ + wp * (m + .5) - EC / 12 * (6 * m * m + 6 * m + 3); const phs = Q.range(-PI, PI, 300);
      return Q.plot({ title: 'Transmon potential, E_J/E_C = 50', x: [-PI, PI], y: [-52, 30], xl: 'phase φ', yl: 'energy (units of E_C)', xt: [-3, -2, -1, 0, 1, 2, 3], series: [{ pts: phs.map(p => [p, -EJ * Math.cos(p)]), c: C.ink, label: '−E_J cos φ' }, { pts: phs.map(p => [p, -EJ + EJ * p * p / 2]), c: C.mute, dash: '5 4', label: 'harmonic approx.' }], legX: 290, legY: 40,
        extra: A => [0, 1, 2, 3, 4].map(m => { const E = Em(m), ph = Math.acos(Math.max(-1, -E / EJ)); return Q.line(A.X(-ph), A.Y(E), A.X(ph), A.Y(E), C.blue, 2) + Q.text(A.X(ph) + 6, A.Y(E), '|' + m + '⟩', { size: 10.5, a: 'start', c: C.blue }); }).join('') }); } });
})();
