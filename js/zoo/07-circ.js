(function () {
  const { col: C } = Q; const PI = Math.PI;
  V({ id: 'circuit-diagram', n: 26, cat: 'circ', dom: 'computing', form: 'diagram', name: 'Quantum circuit diagram',
    what: 'The standard notation for quantum programs: horizontal wires are qubits, time runs left to right, boxes are gates, dots joined to ⊕ are controlled-NOTs, and meter symbols are measurements whose results go to classical bits (double lines).',
    read: 'Read left to right. Gates in the same vertical column act in parallel. A filled dot means "controlled on |1⟩". Classical wires carry measurement outcomes and can control later gates.',
    ex: 'A circuit that prepares the three-qubit GHZ state (|000⟩ + |111⟩)/√2 with H and two CNOTs, then measures all qubits.',
    used: 'Everywhere in quantum computing: textbooks (Nielsen and Chuang), papers, SDKs (Qiskit, Cirq, PennyLane) and hardware documentation.',
    w: ['Quantum_circuit', 'Quantum_logic_gate'], x: [['Cirq documentation', 'https://quantumai.google/cirq']], rel: ['circuit-drawer', 'time-sliced-circuit', 'dag-circuit', 'transpiled-circuit'],
    draw: () => Q.circuit(3, [{ t: 'g', q: 0, s: 'H' }, { t: 'cx', c: 0, q: 1 }, { t: 'cx', c: 1, q: 2 }, { t: 'bar', col: 3 }, { t: 'm', q: 0, col: 4 }, { t: 'm', q: 1, col: 5 }, { t: 'm', q: 2, col: 6 }], { cbit: true, title: 'GHZ preparation and measurement', labels: ['q₀', 'q₁', 'q₂'] }) });

  V({ id: 'circuit-drawer', n: 27, cat: 'circ', dom: 'computing', form: 'diagram', name: 'Circuit drawer renderings (text, matplotlib, LaTeX)',
    what: 'Quantum SDKs can render the same circuit in several styles: plain text with box-drawing characters for terminals, a matplotlib figure for notebooks, and LaTeX (quantikz or qcircuit) for papers.',
    read: 'All styles encode the same information. Text output is compact and diff-friendly; graphical output is easier to read; LaTeX output matches publication typography. Wire labels like q_0 and c: 2/ follow the SDK\'s naming.',
    ex: 'A Bell-state circuit with measurement in a text rendering of the kind produced by Qiskit\'s text drawer, beside a graphical rendering.',
    used: 'Qiskit (QuantumCircuit.draw with output text, mpl or latex), Cirq (text diagrams), and LaTeX packages quantikz and qcircuit.',
    x: [['Qiskit on GitHub', 'https://github.com/Qiskit/qiskit'], ['quantikz on CTAN', 'https://ctan.org/pkg/quantikz']], rel: ['circuit-diagram'],
    draw: () => { const L = ['     ┌───┐     ┌─┐   ', 'q_0: ┤ H ├──■──┤M├───', '     └───┘┌─┴─┐└╥┘┌─┐', 'q_1: ─────┤ X ├─╫─┤M├', '          └───┘ ║ └╥┘', 'c: 2/═══════════╩══╩═', '                0  1 '];
      let s = Q.text(130, 18, 'text output', { size: 12, w: 700 }) + Q.rect(10, 30, 250, 160, '#f4f6f8', C.grid, 1, 6); L.forEach((l, i) => s += `<text x="20" y="${56 + i * 19}" font-family="Consolas,'DejaVu Sans Mono',monospace" font-size="13" fill="${C.ink}" style="white-space:pre">${Q.esc(l)}</text>`);
      const g = Q.circuit(2, [{ t: 'g', q: 0, s: 'H' }, { t: 'cx', c: 0, q: 1 }, { t: 'm', q: 0, col: 2 }, { t: 'm', q: 1, col: 3 }], { raw: true, cbit: true, x0: 50, y0: 60, labels: ['q₀', 'q₁'] });
      s += `<g transform="translate(270,0)">${Q.text(130, 18, 'graphical output', { size: 12, w: 700 })}${g.s}</g>`; return Q.svg(540, 200, s); } });

  V({ id: 'brick-wall', n: 28, cat: 'circ', dom: 'computing', form: 'diagram', name: 'Brick-wall circuit diagram',
    what: 'A brick-wall circuit applies two-qubit gates to neighboring pairs in alternating layers: (0,1), (2,3), ... then (1,2), (3,4), ... The gates tile the circuit like bricks in a wall.',
    read: 'Each brick is a two-qubit gate, often random or parameterized. Depth counts layers. Information spreads by at most one site per layer, which gives a strict light cone.',
    ex: 'Six qubits and four brick layers of generic two-qubit unitaries.',
    used: 'Random circuit sampling, measurement-induced phase transitions, Trotterized simulation of 1D Hamiltonians, and hardware-efficient variational ansätze.',
    w: ['Random_circuit_sampling'], ax: ['1608.06950'], rel: ['light-cone', 'mipt-diagram', 'operator-spreading'],
    draw: () => { const n = 6, L = 4, dx = 70, dy = 40, x0 = 50, y0 = 40; let s = Q.title(380, 'Brick-wall circuit, 6 qubits, depth 4'); for (let q = 0; q < n; q++) s += Q.line(x0 - 20, y0 + q * dy + 10, x0 + L * dx + 10, y0 + q * dy + 10, C.ink, 1.2) + Q.text(x0 - 26, y0 + q * dy + 10, 'q' + q, { size: 11, a: 'end', it: true });
      for (let l = 0; l < L; l++) for (let q = l % 2; q + 1 < n; q += 2) s += Q.rect(x0 + l * dx + 8, y0 + q * dy, 44, dy + 20, l % 2 ? '#fbe7e3' : '#e6edfb', l % 2 ? C.red : C.blue, 1.4, 5) + Q.text(x0 + l * dx + 30, y0 + q * dy + dy / 2 + 10, 'U', { size: 12, it: true });
      return Q.svg(380, 290, s); } });

  V({ id: 'light-cone', n: 29, cat: 'circ', dom: 'computing', form: 'diagram', name: 'Light cone diagram',
    what: 'In a local circuit, each output qubit can only depend on inputs within a cone that widens by a fixed number of sites per layer. Shading the gates inside that cone shows which part of the circuit influences a given observable.',
    read: 'Gates outside the backward light cone of the measured qubit cancel out (U†U = I) when computing its local expectation value. This makes local observables cheap to simulate for shallow circuits and underlies Lieb-Robinson-type arguments.',
    ex: 'The backward light cone of qubit 4 in an 8-qubit, 4-layer brick-wall circuit. Gates in the cone are colored; the rest are faded.',
    used: 'Simulation of shallow circuits, QAOA locality arguments, operator spreading, and error propagation analysis.',
    w: ['Lieb%E2%80%93Robinson_bounds', 'Light_cone'], rel: ['brick-wall', 'operator-spreading', 'otoc-plot'],
    draw: () => { const n = 8, L = 4, dx = 70, dy = 34, x0 = 50, y0 = 36, tgt = 4; let s = Q.title(420, 'Backward light cone of qubit 4'); let lo = tgt, hi = tgt; const inCone = [];
      for (let l = L - 1; l >= 0; l--) { const gates = []; for (let q = l % 2; q + 1 < n; q += 2) gates.push(q); const cur = gates.filter(q => (q <= hi && q + 1 >= lo)); cur.forEach(q => inCone.push(l + ',' + q)); if (cur.length) { lo = Math.min(lo, ...cur); hi = Math.max(hi, ...cur.map(q => q + 1)); } }
      for (let q = 0; q < n; q++) s += Q.line(x0 - 20, y0 + q * dy + 8, x0 + L * dx + 20, y0 + q * dy + 8, q === tgt ? C.red : C.ink, q === tgt ? 2 : 1.1) + Q.text(x0 - 26, y0 + q * dy + 8, 'q' + q, { size: 11, a: 'end', it: true });
      for (let l = 0; l < L; l++) for (let q = l % 2; q + 1 < n; q += 2) { const c = inCone.includes(l + ',' + q); s += Q.rect(x0 + l * dx + 10, y0 + q * dy, 44, dy + 16, c ? '#f6d7b0' : '#f1f3f5', c ? C.amber : '#c8cfd6', 1.3, 5); }
      s += Q.text(x0 + L * dx + 28, y0 + tgt * dy + 8, 'measure Z₄', { size: 11, a: 'start', c: C.red }); return Q.svg(420, 330, s); } });

  V({ id: 'time-sliced-circuit', n: 30, cat: 'circ', dom: 'computing', form: 'diagram', name: 'Time-sliced (moment) circuit diagram',
    what: 'A circuit drawn with explicit time slices, called moments in Cirq or layers elsewhere. Every gate is assigned to a slice, and gates in the same slice act simultaneously on disjoint qubits.',
    read: 'Vertical separators mark slice boundaries and the slice count is the circuit depth. Idle positions are visible, which matters for noise (idling qubits still decohere) and for scheduling dynamical decoupling.',
    ex: 'A 4-qubit circuit split into five moments with dashed separators and moment numbers.',
    used: 'Cirq moments, depth counting, hardware scheduling, and noise-aware compilation.',
    w: ['Quantum_circuit'], x: [['Cirq documentation', 'https://quantumai.google/cirq']], rel: ['circuit-diagram', 'gate-schedule', 'dag-circuit'],
    draw: () => Q.circuit(4, [{ t: 'g', q: 0, s: 'H', col: 0 }, { t: 'g', q: 2, s: 'H', col: 0 }, { t: 'cx', c: 0, q: 1, col: 1 }, { t: 'cx', c: 2, q: 3, col: 1 }, { t: 'cz', c: 1, q: 2, col: 2 }, { t: 'g', q: 0, s: 'T', col: 3 }, { t: 'g', q: 3, s: 'S', col: 3 }, { t: 'm', q: 0, col: 4 }, { t: 'm', q: 1, col: 4 }, { t: 'm', q: 2, col: 4 }, { t: 'm', q: 3, col: 4 }], { dx: 70, H: 215, title: 'Circuit divided into moments', extra: ({ X, Yq }) => { let s = ''; for (let c = 0; c <= 5; c++) s += Q.line(X(c) - 35, Yq(0) - 22, X(c) - 35, Yq(3) + 22, C.violet, 1, '4 4'); for (let c = 0; c < 5; c++) s += Q.text(X(c), Yq(3) + 34, 'moment ' + c, { size: 10, c: C.violet }); return s; } }) });

  V({ id: 'gate-schedule', n: 31, cat: 'circ', dom: 'hardware', form: 'plot', name: 'Gate-level schedule diagram',
    what: 'A Gantt-style chart with one row per qubit and a bar for each operation, placed at its start time with length equal to its duration. It is the circuit after scheduling onto real hardware timing.',
    read: 'Long bars (two-qubit gates, measurement) dominate total runtime. Gaps are idle time where decoherence still acts. Different scheduling policies (as soon as possible, as late as possible) move single-qubit gates to shrink or relocate idle periods.',
    ex: 'An illustrative schedule for the GHZ circuit with typical superconducting durations: single-qubit gates 35 ns, CNOT 300 ns and measurement 1 µs.',
    used: 'Transpiler scheduling passes, dynamical decoupling insertion, and estimating circuit duration against T1 and T2.',
    w: ['Gantt_chart'], rel: ['pulse-schedule', 'time-sliced-circuit'],
    draw: () => { const ops = [[0, 0, 35, 'H', C.blue], [0, 35, 335, 'CX', C.violet], [1, 35, 335, 'CX', C.violet], [1, 335, 635, 'CX', C.violet], [2, 335, 635, 'CX', C.violet], [0, 635, 1635, 'measure', C.mute], [1, 635, 1635, 'measure', C.mute], [2, 635, 1635, 'measure', C.mute]];
      return Q.plot({ title: 'Scheduled GHZ circuit (illustrative durations)', x: [0, 1700], y: [-.6, 2.6], xl: 'time (ns)', yt: [0, 1, 2], ylab: v => 'q' + (2 - v), m: { l: 40 }, series: [], extra: A => ops.map(([q0, t0, t1, l, c]) => { const q = 2 - q0; return  Q.rect(A.X(t0), A.Y(q + .32), A.X(t1) - A.X(t0), A.Y(q - .32) - A.Y(q + .32), c + '33', c, 1.4, 3) + Q.text((A.X(t0) + A.X(t1)) / 2, A.Y(q), t1 - t0 < 50 ? '' : l, { size: 10.5, w: 700 }); }).join('') + Q.rect(A.X(0), A.Y(.32), A.X(335) - A.X(0), A.Y(-.32) - A.Y(.32), 'none', C.red, 1.2, 3, 'stroke-dasharray="4 3"') + Q.text(A.X(170), A.Y(.45), 'q2 idle', { size: 10, c: C.red }) }); } });

  V({ id: 'pulse-schedule', n: 32, cat: 'circ', dom: 'hardware', form: 'plot', name: 'Pulse schedule diagram',
    what: 'A pulse schedule shows the analog control waveforms sent to each hardware channel over time: qubit drive channels, cross-resonance or coupler channels, readout drive and acquisition windows.',
    read: 'Each row is a channel and each shape is a pulse envelope (real part shown). Overlapping pulses run simultaneously. Gate-level operations compile into these pulses, so the diagram reveals the true timing and amplitudes.',
    ex: 'An illustrative CNOT-like sequence: Gaussian single-qubit pulses on D0 and D1, an echoed flat-top cross-resonance drive on U0 with a refocusing π pulse between halves, then a readout pulse on M0 and the acquisition window on A0.',
    used: 'Pulse-level programming in tools such as Qiskit Dynamics and QuTiP control, optimal control, and calibration debugging.',
    w: ['Pulse_shaping'], ax: ['1904.06560'], rel: ['pulse-envelope', 'gate-schedule', 'drag-calibration'],
    draw: () => { const ch = ['D0', 'D1', 'U0', 'M0', 'A0'], W = 520, H = 330, x0 = 60, x1 = 500, T = 1000, X = t => x0 + (x1 - x0) * t / T; let s = Q.title(W, 'Pulse schedule (illustrative)');
      const g = (t0, w, a) => t => Math.abs(t - t0) < 2.5 * w ? a * Math.exp(-((t - t0) ** 2) / (2 * w * w)) : 0, flat = (t0, t1, r, a) => t => t < t0 || t > t1 ? 0 : a * Math.min(1, (t - t0) / r, (t1 - t) / r);
      const wf = [[g(30, 8, 1)], [g(30, 8, .7)], [flat(70, 290, 20, .6), flat(340, 560, 20, -.6)], [flat(620, 980, 15, .5)], []]; const D0extra = g(315, 8, 1);
      ch.forEach((c, i) => { const yc = 60 + i * 56; s += Q.line(x0, yc, x1, yc, C.grid, 1) + Q.text(x0 - 10, yc, c, { size: 12, a: 'end', w: 700, mono: true });
        const f = t => wf[i].reduce((a, fn) => a + fn(t), 0) + (i === 0 ? D0extra(t) : 0); if (i < 4) { const pts = Q.range(0, T, 500).map(t => [X(t), yc - 22 * f(t)]); s += Q.path(Q.pl(pts) + `L${x1} ${yc}L${x0} ${yc}Z`, 'none', [C.blue, C.blue, C.violet, C.amber][i] + '55', 0) + Q.path(Q.pl(pts), [C.blue, C.blue, C.violet, C.amber][i], 'none', 1.6); }
        else s += Q.rect(X(640), yc - 10, X(980) - X(640), 20, '#6b778533', C.mute, 1.2, 2) + Q.text(X(810), yc, 'acquire', { size: 10 }); });
      s += Q.text(X(315), 32, 'echo π', { size: 9.5, c: C.mute }) + Q.line(x0, 320, x1, 320, C.mute, 1) + [0, 250, 500, 750, 1000].map(t => Q.text(X(t), 312, t + ' ns', { size: 9.5, c: C.mute })).join(''); return Q.svg(W, H, s); } });

  V({ id: 'pulse-envelope', n: 33, cat: 'circ', dom: 'hardware', form: 'plot', name: 'Pulse envelope plot',
    what: 'A plot of the in-phase (I) and quadrature (Q) components of a single control pulse versus time. The envelope multiplies a carrier at the qubit frequency and sets the rotation angle and spectral content.',
    read: 'The area under the I envelope (times a calibration factor) sets the rotation angle, for example π for an X gate. For transmons the DRAG technique adds a Q component proportional to the time derivative of I to cancel leakage to |2⟩ and phase errors.',
    ex: 'A DRAG pulse: Gaussian I(t) = A exp(−(t − t₀)²/2σ²) with σ = 10 ns over 40 ns, and Q(t) = −β dI/dt with β = 0.5 ns (illustrative values).',
    used: 'Single-qubit gate design for superconducting qubits (Motzoi et al.), optimal control, and pulse-level programming.',
    w: ['Pulse_shaping'], ax: ['0901.0534', '1904.06560'], rel: ['pulse-schedule', 'drag-calibration', 'leakage-plot'],
    draw: () => { const sg = 10, t0 = 20, A = 1, b = .5 * 1, ts = Q.range(0, 40, 200); const I = t => A * Math.exp(-((t - t0) ** 2) / (2 * sg * sg)), dI = t => -(t - t0) / (sg * sg) * I(t);
      return Q.plot({ title: 'DRAG pulse envelope', x: [0, 40], y: [-.4, 1.1], xl: 'time (ns)', yl: 'amplitude (arb.)', series: [{ pts: ts.map(t => [t, I(t)]), c: C.blue, label: 'I(t): Gaussian', fill: true }, { pts: ts.map(t => [t, -b * dI(t) * 10]), c: C.red, label: 'Q(t) = −β dI/dt (×10)' }] }); } });

  V({ id: 'iq-plane', n: 34, cat: 'circ', dom: 'hardware', form: 'plot', name: 'IQ-plane plot (readout discrimination)',
    aka: 'Also covers the shot scatter plot of IQ blobs (merged).',
    what: 'Dispersive readout returns, for each shot, a point (I, Q) in the complex plane of the integrated readout signal. Shots for |0⟩ and |1⟩ form two Gaussian clouds; a decision boundary between them turns analog signals into bits.',
    read: 'Well-separated clouds mean high readout fidelity. Overlap gives assignment errors. A tail of |1⟩-prepared shots stretching toward the |0⟩ cloud is T1 decay during the measurement. A third cloud indicates leakage to |2⟩.',
    ex: 'Simulated single shots for |0⟩ and |1⟩ preparations (500 each, Gaussian noise of unit width, centers 3.2 apart), with 4% of |1⟩ shots decaying partway, and the linear decision boundary at the perpendicular bisector.',
    used: 'Readout calibration in superconducting and spin qubits, discriminator training (linear, quadratic or neural), and leakage detection.',
    w: ['Superconducting_quantum_computing', 'In-phase_and_quadrature_components'], ax: ['1904.06560'], rel: ['readout-confusion', 'resonator-s21', 'leakage-plot'],
    draw: () => { const r = Q.rng(7); const P0 = [], P1 = []; for (let i = 0; i < 500; i++) { P0.push([-1.6 + .9 * Q.gauss(r), .2 + .9 * Q.gauss(r)]); const f = r() < .04 ? r() : 1; P1.push([-1.6 + 3.2 * f + .9 * Q.gauss(r), .2 + .9 * Q.gauss(r)]); }
      return Q.plot({ title: 'Single-shot readout in the IQ plane', x: [-5, 5], y: [-4, 4], xl: 'I (arb.)', yl: 'Q (arb.)', W: 440, H: 380, series: [{ pts: P0, c: C.blue, w: 0, mk: 1.6, label: 'prepared |0⟩' }, { pts: P1, c: C.red, w: 0, mk: 1.6, label: 'prepared |1⟩' }], legX: 70, legY: 330, vl: [{ x: 0, c: C.ink, label: 'decision boundary' }] }); } });
})();
