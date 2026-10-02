(function () {
  const { col: C } = Q; const PI = Math.PI;
  /* ---------------- MBQC and photonic ---------------- */
  V({ id: 'cluster-state-mbqc', n: 224, cat: 'mbqc', dom: 'computing', form: 'graph', name: 'Cluster-state lattice with measurement pattern',
    what: 'In the one-way quantum computer (Raussendorf and Briegel) a large 2D cluster state is prepared first and the computation is carried out only by single-qubit measurements. A measurement-pattern diagram colors each qubit by how it is measured.',
    read: 'Qubits measured in Z delete themselves from the cluster and carve out the circuit layout. Chains of X or XY-plane measurements teleport logical qubits along wires and apply rotations. Measurement outcomes feed forward into later measurement angles.',
    ex: 'A 7 × 4 cluster patterned into two logical wires joined by a vertical bridge that implements a two-qubit gate. Gray qubits are removed by Z measurements, blue are measured in the XY plane, and the last column holds the outputs.',
    used: 'Measurement-based quantum computing, photonic architectures, and fault-tolerant topological cluster states.',
    w: ['One-way_quantum_computer', 'Cluster_state'], ax: ['quant-ph/0010033'], rel: ['graph-state', 'gflow-diagram', 'fusion-diagram'],
    draw: () => { const Wn = 7, Hn = 4, X = i => 50 + i * 60, Y = j => 60 + j * 60; const role = (i, j) => (j === 0 || j === 3) ? (i === 6 ? 'o' : 'm') : (j === 1 && i === 3) || (j === 2 && i === 3) ? 'm' : 'z'; let s = Q.title(460, 'Measurement pattern on a cluster state');
      for (let i = 0; i < Wn; i++) for (let j = 0; j < Hn; j++) { if (i < Wn - 1) s += Q.line(X(i), Y(j), X(i + 1), Y(j), role(i, j) !== 'z' && role(i + 1, j) !== 'z' ? C.ink : '#d5dbe1', 2); if (j < Hn - 1) s += Q.line(X(i), Y(j), X(i), Y(j + 1), role(i, j) !== 'z' && role(i, j + 1) !== 'z' ? C.ink : '#d5dbe1', 2); }
      for (let i = 0; i < Wn; i++) for (let j = 0; j < Hn; j++) { const r = role(i, j); s += Q.circ(X(i), Y(j), 11, r === 'z' ? '#e3e7ec' : r === 'o' ? '#fbe7e3' : '#dfe7fa', r === 'z' ? '#b8c1cc' : r === 'o' ? C.red : C.blue, 1.5); }
      s += Q.text(230, 290, 'gray: Z (removed), blue: XY-plane measurement, red: output', { size: 11, c: C.mute }); return Q.svg(460, 305, s); } });

  V({ id: 'gflow-diagram', n: 225, cat: 'mbqc', dom: 'computing', form: 'graph', name: 'Flow and gflow diagrams',
    what: 'A flow (Danos and Kashefi) assigns to each measured qubit i a successor f(i) in the graph such that Pauli corrections for i\'s random outcome can be pushed onto f(i) and its neighbors. Its existence guarantees deterministic computation; gflow generalizes it to sets of successors.',
    read: 'Arrows i → f(i) show where corrections go, and they induce a partial order of measurements. Inputs have no incoming arrow and outputs have no outgoing arrow. If no flow or gflow exists, the measurement pattern cannot be run deterministically.',
    ex: 'An open graph with inputs 1, 2 and outputs 5, 6 on a 2 × 3 grid, with flow f(1) = 3, f(2) = 4, f(3) = 5, f(4) = 6, which gives the measurement order {1, 2} then {3, 4}.',
    used: 'Compiling to MBQC, ZX-calculus circuit extraction, and verification of measurement patterns.',
    w: ['One-way_quantum_computer'], ax: ['quant-ph/0506062'], rel: ['cluster-state-mbqc', 'zx-diagram'],
    draw: () => { const P = { 1: [80, 90], 2: [80, 200], 3: [220, 90], 4: [220, 200], 5: [360, 90], 6: [360, 200] }; let s = Q.title(440, 'Open graph with flow');
      [[1, 3], [3, 5], [2, 4], [4, 6], [1, 2], [3, 4], [5, 6]].forEach(([a, b]) => s += Q.line(...P[a], ...P[b], C.mute, 2));
      [[1, 3], [2, 4], [3, 5], [4, 6]].forEach(([a, b]) => s += Q.path(`M${P[a][0] + 14} ${P[a][1] - 10}Q${(P[a][0] + P[b][0]) / 2} ${P[a][1] - 40} ${P[b][0] - 16} ${P[b][1] - 10}`, C.red, 'none', 2) + Q.poly([[P[b][0] - 14, P[b][1] - 10], [P[b][0] - 24, P[b][1] - 16], [P[b][0] - 22, P[b][1] - 5]], C.red, C.red, 1));
      Object.entries(P).forEach(([k, [x, y]]) => s += (k <= 2 ? Q.rect(x - 16, y - 16, 32, 32, '#e6edfb', C.blue, 1.5, 3) : Q.circ(x, y, 15, k >= 5 ? '#fbe7e3' : '#fff', k >= 5 ? C.red : C.ink, 1.5)) + Q.text(x, y, k, { size: 12, w: 700 }));
      s += Q.text(220, 270, 'squares: inputs, red circles: outputs, red arrows: i → f(i)', { size: 11, c: C.mute }); return Q.svg(440, 285, s); } });

  V({ id: 'fusion-diagram', n: 226, cat: 'mbqc', dom: 'hardware', form: 'graph', name: 'Fusion-based quantum computing diagram',
    what: 'In fusion-based quantum computing (Bartolucci et al.) many small, constant-size entangled resource states are produced repeatedly and joined by fusions: two-qubit entangling measurements (such as Bell measurements) that also yield parity-check information.',
    read: 'Small clusters are resource states, dashed links are fusion measurements between qubits of different resource states. A successful fusion merges the graphs; failures act like erasures that the surrounding error-correcting structure tolerates.',
    ex: 'Four 4-qubit star resource states joined by type-II fusions into a larger connected network.',
    used: 'Photonic quantum computer architectures (PsiQuantum and others), and fusion network design.',
    w: ['Linear_optical_quantum_computing'], ax: ['2101.09310'], rel: ['cluster-state-mbqc', 'repeater-chain'],
    draw: () => { let s = Q.title(460, 'Resource states joined by fusions'); const st = (cx, cy) => { const pts = [[cx, cy], [cx - 40, cy - 30], [cx + 40, cy - 30], [cx - 40, cy + 30], [cx + 40, cy + 30]]; let t = Q.circ(cx, cy, 52, '#f3ecfb', 'none', 0); pts.slice(1).forEach(p => t += Q.line(cx, cy, ...p, C.violet, 2)); pts.forEach(p => t += Q.circ(...p, 8, '#fff', C.violet, 1.5)); return { t, pts }; };
      const A = st(110, 100), B = st(330, 100), Cc = st(110, 230), D = st(330, 230); s += A.t + B.t + Cc.t + D.t;
      [[A.pts[2], B.pts[1]], [A.pts[4], Cc.pts[2]], [B.pts[4], D.pts[2]], [Cc.pts[4], D.pts[3]]].forEach(([p, q]) => s += Q.line(...p, ...q, C.red, 2, '5 4') + Q.text((p[0] + q[0]) / 2, (p[1] + q[1]) / 2 - 8, 'fusion', { size: 10, c: C.red }));
      s += Q.text(230, 305, 'each fusion: a two-qubit Bell-type measurement', { size: 11, c: C.mute }); return Q.svg(460, 315, s); } });

  V({ id: 'linear-optical-circuit', n: 227, cat: 'mbqc', dom: 'hardware', form: 'diagram', name: 'Linear-optical circuit diagram',
    what: 'Linear-optical circuits act on optical modes (waveguides or beams) with beam splitters and phase shifters. Any N-mode unitary can be built from a triangular (Reck) or rectangular (Clements) mesh of tunable Mach-Zehnder units.',
    read: 'Horizontal lines are modes. Crossings (directional couplers or beam splitters) mix two neighboring modes and small boxes are phase shifters. Depth and loss grow with the mesh size, so rectangular meshes are preferred for balanced loss.',
    ex: 'A 6-mode Clements-style rectangular mesh with alternating columns of beam splitters and phase shifters.',
    used: 'Integrated photonics, boson sampling, optical neural networks, and photonic quantum gates.',
    w: ['Linear_optical_quantum_computing'], ax: ['1603.08788'], rel: ['mach-zehnder', 'boson-sampling-diagram', 'hom-dip'],
    draw: () => { const n = 6, cols = 6; let s = Q.title(500, 'Rectangular beam-splitter mesh (6 modes)'); const Y = m => 50 + m * 40;
      for (let m = 0; m < n; m++) s += Q.line(30, Y(m), 470, Y(m), C.ink, 1.4) + Q.text(22, Y(m), String(m + 1), { size: 11, a: 'end' });
      for (let c = 0; c < cols; c++) for (let m = c % 2; m + 1 < n; m += 2) { const x = 70 + c * 66; s += Q.path(`M${x - 16} ${Y(m)}C${x} ${Y(m)} ${x} ${Y(m + 1)} ${x + 16} ${Y(m + 1)}M${x - 16} ${Y(m + 1)}C${x} ${Y(m + 1)} ${x} ${Y(m)} ${x + 16} ${Y(m)}`, C.blue, 'none', 2) + Q.rect(x + 22, Y(m) - 6, 12, 12, '#fde6d6', C.amber, 1.2, 2); }
      s += Q.text(250, 300, 'blue crossings: beam splitters; orange squares: phase shifters', { size: 11, c: C.mute }); return Q.svg(500, 312, s); } });

  V({ id: 'mach-zehnder', n: 228, cat: 'mbqc', dom: 'hardware', form: 'diagram', name: 'Mach-Zehnder interferometer diagram',
    what: 'A Mach-Zehnder interferometer splits light (or a single photon, or an atom) on a beam splitter, applies a relative phase φ between the two paths, and recombines them on a second beam splitter. It is the optical version of a Ramsey sequence H, phase, H.',
    read: 'With balanced 50:50 splitters the probability of exiting port 1 is cos²(φ/2) and port 2 is sin²(φ/2). Sensitivity to φ makes it the standard model for phase estimation and quantum metrology.',
    ex: 'The interferometer layout with source, two beam splitters, mirrors, a phase shifter and two detectors, plus the output probabilities as functions of φ.',
    used: 'Quantum optics teaching, photonic phase gates, gravitational-wave detectors (Michelson variant), and atom interferometry.',
    w: ['Mach%E2%80%93Zehnder_interferometer'], rel: ['linear-optical-circuit', 'ramsey-plot', 'sql-heisenberg-scaling'],
    draw: () => { const W = 520, H = 290; let s = Q.text(420, 18, 'Mach-Zehnder interferometer', { size: 13, w: 700 });
      const bs = (x, y) => Q.line(x - 14, y + 14, x + 14, y - 14, C.blue, 4); const mir = (x, y) => Q.line(x - 14, y + 14, x + 14, y - 14, C.ink, 5);
      s += Q.line(30, 200, 70, 200, C.red, 2) + Q.line(70, 200, 230, 200, C.red, 2) + Q.line(70, 200, 70, 70, C.red, 2) + Q.line(70, 70, 230, 70, C.red, 2) + Q.line(230, 200, 230, 70, C.red, 2) + Q.line(230, 70, 280, 70, C.red, 2) + Q.line(230, 70, 230, 30, C.red, 2);
      s += bs(70, 200) + mir(70, 70) + mir(230, 200) + bs(230, 70) + Q.rect(130, 58, 40, 24, '#fde6d6', C.amber, 1.5, 3) + Q.text(150, 70, 'φ', { size: 13, it: true, w: 700 }) + Q.rect(280, 60, 18, 20, C.ink, C.ink, 1) + Q.rect(221, 18, 18, 14, C.ink, C.ink, 1) + Q.text(306, 70, 'D1', { size: 11, a: 'start' }) + Q.text(246, 24, 'D2', { size: 11, a: 'start' }) + Q.text(30, 216, 'input', { size: 11, a: 'start' });
      const X = p => 340 + p / (2 * PI) * 160, Yp = v => 230 - v * 140; s += Q.line(340, 230, 500, 230, C.mute, 1) + Q.line(340, 90, 340, 230, C.mute, 1); s += Q.path(Q.pl(Q.range(0, 2 * PI, 80).map(p => [X(p), Yp(Math.cos(p / 2) ** 2)])), C.blue, 'none', 2) + Q.path(Q.pl(Q.range(0, 2 * PI, 80).map(p => [X(p), Yp(Math.sin(p / 2) ** 2)])), C.red, 'none', 2);
      s += Q.text(420, 250, 'phase φ from 0 to 2π', { size: 10.5 }) + Q.text(345, 82, 'P(D1) = cos²(φ/2)', { size: 10.5, a: 'start', c: C.blue }) + Q.text(420, 270, 'P(D2) = sin²(φ/2)', { size: 10.5, c: C.red }); return Q.svg(W, H, s); } });

  V({ id: 'hom-dip', n: 229, cat: 'mbqc', dom: 'hardware', form: 'plot', name: 'Hong-Ou-Mandel dip plot',
    what: 'When two identical single photons enter the two input ports of a 50:50 beam splitter at the same time, they always leave together through the same port. Coincidence counts between the two outputs therefore drop to zero at zero delay: the Hong-Ou-Mandel dip.',
    read: 'Far from zero delay the photons behave independently and the coincidence probability is 1/2. The dip depth (visibility V) measures how indistinguishable the photons are, and its width matches the photon coherence time.',
    ex: 'Coincidence probability P = ½[1 − V e^{−(τ/τc)²}] for Gaussian wave packets with V = 1 (ideal), V = 0.9, and V = 0 (fully distinguishable photons).',
    used: 'Characterizing single-photon sources, photonic quantum computing, boson sampling, and quantum networking.',
    w: ['Hong%E2%80%93Ou%E2%80%93Mandel_effect'], rel: ['g2-plot', 'boson-sampling-diagram', 'linear-optical-circuit'],
    draw: () => { const ts = Q.range(-4, 4, 200); return Q.plot({ title: 'Hong-Ou-Mandel dip', x: [-4, 4], y: [0, .6], xl: 'delay τ / τc', yl: 'coincidence probability', series: [1, .9, 0].map((V, i) => ({ pts: ts.map(t => [t, .5 * (1 - V * Math.exp(-t * t))]), c: [C.blue, C.teal, C.mute][i], label: 'V = ' + V, dash: i === 2 ? '6 4' : '' })), legX: 290, legY: 200 }); } });

  V({ id: 'boson-sampling-diagram', n: 230, cat: 'mbqc', dom: 'hardware', form: 'diagram', name: 'Boson-sampling interferometer diagram',
    what: 'Boson sampling (Aaronson and Arkhipov) sends n identical photons into an m-mode random linear interferometer and samples which output modes they exit. Output probabilities are squared permanents of n × n submatrices of the unitary, which are #P-hard to compute.',
    read: 'Filled circles on the left are occupied input modes. The box is the random unitary U. Each detection pattern on the right is one sample. Gaussian boson sampling replaces single photons with squeezed light and hafnians replace permanents.',
    ex: 'Three photons in eight modes entering a random interferometer, with detectors at every output and one sampled click pattern.',
    used: 'Quantum advantage experiments (Jiuzhang, Borealis), photonic chip benchmarking, and complexity theory.',
    w: ['Boson_sampling'], ax: ['1011.3140'], rel: ['linear-optical-circuit', 'hom-dip', 'cross-entropy-plot'],
    draw: () => { const m = 8, Y = k => 45 + k * 30, inp = [0, 2, 5], out = [1, 4, 7]; let s = Q.title(460, 'Boson sampling: 3 photons, 8 modes');
      for (let k = 0; k < m; k++) s += Q.line(60, Y(k), 400, Y(k), C.ink, 1.3) + Q.circ(44, Y(k), 7, inp.includes(k) ? C.red : '#fff', C.ink, 1.3) + Q.path(`M400 ${Y(k) - 9}A9 9 0 0 1 400 ${Y(k) + 9}Z`, out.includes(k) ? C.amber : '#fff', C.ink, 1.3);
      s += Q.rect(130, 30, 200, 240, '#eef3fb', C.blue, 1.6, 8) + Q.text(230, 150, 'random unitary U', { size: 13, w: 700 }) + Q.text(230, 170, 'm = 8 modes', { size: 11, c: C.mute }); s += Q.text(44, 290, 'photons in', { size: 10.5 }) + Q.text(405, 290, 'clicks', { size: 10.5 }); return Q.svg(460, 300, s); } });

  /* ---------------- hardware ---------------- */
  const heavyHex = () => { // 27-qubit heavy-hex style layout (Falcon-like); coordinates and edges
    const P = {}, E = []; const rows = [[0, 1, 2, 3, 4, 5, 6, 7, 8, 9], [10, 11, 12], [13, 14, 15, 16, 17, 18, 19, 20, 21, 22], [23, 24, 25]];
    // build two horizontal chains and connector qubits (simplified heavy-hex with 26 qubits)
    rows[0].forEach((q, i) => P[q] = [40 + i * 46, 60]); rows[2].forEach((q, i) => P[q] = [40 + i * 46, 170]);
    [[10, 1, 13 + 1], [11, 5, 13 + 5], [12, 9, 13 + 9]].forEach(([c, a, b]) => { P[c] = [P[a][0], 115]; E.push([a, c], [c, b]); });
    [[23, 3 + 13], [24, 7 + 13]].forEach(([c, a]) => { P[c] = [P[a][0], 225]; E.push([a, c]); });
    rows[0].slice(0, -1).forEach((q, i) => E.push([q, q + 1])); rows[2].slice(0, -1).forEach((q, i) => E.push([q, q + 1])); P[25] = [P[22][0] + 46, 170]; E.push([22, 25]);
    return { P, E }; };
  Q.heavyHex = heavyHex;
  const errCol = v => Q.vir(1 - Math.min(1, v / 0.02));

  V({ id: 'coupling-map', n: 54, cat: 'hw', dom: 'hardware', form: 'graph', name: 'Gate map / coupling map',
    aka: 'Also covers the coupling graph (merged).',
    what: 'A coupling map (gate map) is a graph whose nodes are physical qubits and whose edges are the pairs on which native two-qubit gates can be applied. It is the most basic description of device connectivity.',
    read: 'Two-qubit gates between non-adjacent qubits need SWAPs (or other routing), which add depth and error. Node and edge colors often encode calibration data, such as readout error on nodes and two-qubit gate error on edges.',
    ex: 'A heavy-hex style layout with 26 qubits, nodes colored by a synthetic readout error and edges by a synthetic CNOT error (illustrative values between 0.2% and 2%).',
    used: 'Transpiler layout and routing, device documentation (for example plot_gate_map and plot_error_map in Qiskit), and benchmarking.',
    w: ['Superconducting_quantum_computing'], x: [['Qiskit on GitHub', 'https://github.com/Qiskit/qiskit']], rel: ['heavy-hex', 'error-map', 'layout-overlay'],
    draw: () => { const { P, E } = heavyHex(), r = Q.rng(21); let s = Q.title(560, 'Coupling map with error coloring (synthetic data)'); E.forEach(([a, b]) => s += Q.line(...P[a], ...P[b], errCol(.002 + .018 * r()), 6)); Object.entries(P).forEach(([q, p]) => s += Q.circ(...p, 13, errCol(.002 + .018 * r()), C.ink, 1) + Q.text(...p, q, { size: 9.5, w: 700, c: '#fff' }));
      s += Q.cbar(510, 50, 12, 150, v => errCol(v), 0, .02, 'error'); return Q.svg(560, 260, s); } });

  V({ id: 'heavy-hex', n: 56, cat: 'hw', dom: 'hardware', form: 'graph', name: 'Heavy-hex layout',
    what: 'The heavy-hexagon lattice, used by IBM superconducting processors, places qubits on the vertices and on the edges of a hexagonal lattice. Each qubit has at most three neighbors.',
    read: 'Low degree reduces frequency collisions and crosstalk for fixed-frequency transmons, at the cost of more SWAPs for routing. Degree-2 qubits on the edges and degree-3 qubits on the vertices play different roles in the heavy-hex error-correcting code.',
    ex: 'One unit cell pattern of the heavy-hex lattice: hexagons whose edges each carry an extra qubit, with vertex qubits in blue and edge qubits in orange.',
    used: 'IBM Quantum devices, the heavy-hex code (Chamberland et al.), and routing studies.',
    w: ['Superconducting_quantum_computing'], ax: ['1907.09528'], rel: ['coupling-map', 'heavy-square', 'square-grid'],
    draw: () => { let s = Q.title(460, 'Heavy-hex lattice'); const hx = (cx, cy, R) => [0, 1, 2, 3, 4, 5].map(k => [cx + R * Math.cos(PI / 6 + k * PI / 3), cy + R * Math.sin(PI / 6 + k * PI / 3)]); const centers = [[140, 120], [140 + 104, 120], [140 + 208, 120], [192, 210], [296, 210]]; const V0 = new Map(), Ed = new Set();
      const key = p => p.map(v => Math.round(v)).join(','); centers.forEach(c => { const h = hx(...c, 60); h.forEach((p, k) => { V0.set(key(p), p); const q = h[(k + 1) % 6]; Ed.add([key(p), key(q)].sort().join('|')); }); });
      Ed.forEach(e => { const [a, b] = e.split('|').map(k => V0.get(k)); s += Q.line(...a, ...b, C.mute, 2.5) + Q.circ((a[0] + b[0]) / 2, (a[1] + b[1]) / 2, 8, '#fde6d6', C.amber, 1.4); }); V0.forEach(p => s += Q.circ(...p, 10, '#dfe7fa', C.blue, 1.5));
      s += Q.text(230, 285, 'blue: degree-3 vertex qubits; orange: degree-2 edge qubits', { size: 11, c: C.mute }); return Q.svg(460, 295, s); } });

  V({ id: 'heavy-square', n: 57, cat: 'hw', dom: 'hardware', form: 'graph', name: 'Heavy-square layout',
    what: 'The heavy-square lattice places qubits on the vertices of a square lattice and an extra qubit on every edge. Vertex qubits have degree 4 and edge qubits degree 2. It was proposed together with heavy-hex as a low-degree layout for subsystem error-correcting codes.',
    read: 'It is denser than heavy-hex but still avoids direct vertex-to-vertex couplings, which helps with frequency allocation. Edge qubits act as couplers or as flag and syndrome qubits.',
    ex: 'A 4 × 3 block of the heavy-square lattice.',
    used: 'Architecture studies for superconducting qubits and the heavy-square code (Chamberland et al.).',
    w: ['Superconducting_quantum_computing'], ax: ['1907.09528'], rel: ['heavy-hex', 'square-grid'],
    draw: () => { let s = Q.title(440, 'Heavy-square lattice'); const X = i => 70 + i * 100, Y = j => 60 + j * 90; for (let i = 0; i < 4; i++) for (let j = 0; j < 3; j++) { if (i < 3) s += Q.line(X(i), Y(j), X(i + 1), Y(j), C.mute, 2.5) + Q.circ((X(i) + X(i + 1)) / 2, Y(j), 8, '#fde6d6', C.amber, 1.4); if (j < 2) s += Q.line(X(i), Y(j), X(i), Y(j + 1), C.mute, 2.5) + Q.circ(X(i), (Y(j) + Y(j + 1)) / 2, 8, '#fde6d6', C.amber, 1.4); }
      for (let i = 0; i < 4; i++) for (let j = 0; j < 3; j++) s += Q.circ(X(i), Y(j), 11, '#dfe7fa', C.blue, 1.5); s += Q.text(220, 270, 'blue: degree-4 vertex qubits; orange: degree-2 edge qubits', { size: 11, c: C.mute }); return Q.svg(440, 280, s); } });

  V({ id: 'square-grid', n: 58, cat: 'hw', dom: 'hardware', form: 'graph', name: 'Square-grid layout',
    what: 'A two-dimensional grid where each qubit couples to its four nearest neighbors. It matches the surface code directly and is used by Google\'s Sycamore and Willow processors (drawn rotated by 45° in their papers) and by many tunable-coupler designs.',
    read: 'Degree 4 allows the surface code\'s weight-4 stabilizer checks without extra qubits. Checkerboard coloring separates data and measure qubits in surface-code use.',
    ex: 'A 6 × 6 square grid colored as a surface-code checkerboard: data qubits in blue and measure qubits in orange.',
    used: 'Surface-code experiments, random circuit sampling, and 2D quantum simulation.',
    w: ['Sycamore_processor', 'Surface_code'], ax: ['1910.11333'], rel: ['surface-code-patch', 'heavy-hex', 'coupling-map'],
    draw: () => { let s = Q.title(380, 'Square grid with checkerboard roles'); const X = i => 60 + i * 52, Y = j => 50 + j * 52; for (let i = 0; i < 6; i++) for (let j = 0; j < 6; j++) { if (i < 5) s += Q.line(X(i), Y(j), X(i + 1), Y(j), C.mute, 2); if (j < 5) s += Q.line(X(i), Y(j), X(i), Y(j + 1), C.mute, 2); }
      for (let i = 0; i < 6; i++) for (let j = 0; j < 6; j++) s += Q.circ(X(i), Y(j), 10, (i + j) % 2 ? '#fde6d6' : '#dfe7fa', (i + j) % 2 ? C.amber : C.blue, 1.5); return Q.svg(380, 360, s); } });

  V({ id: 'error-map', n: 59, cat: 'hw', dom: 'hardware', form: 'plot', name: 'Error map (per-qubit and per-gate)',
    what: 'An error map combines a device\'s coupling graph with calibration data: colored nodes for single-qubit and readout errors, colored edges for two-qubit gate errors, often with histograms of the same numbers alongside.',
    read: 'Hot spots identify qubits and couplers to avoid. The histograms show the spread across the chip, which matters more for large circuits than the best or median values alone.',
    ex: 'Histograms of synthetic per-qubit readout errors (log-normal around 1.5%) and per-pair CNOT errors (log-normal around 0.8%) for a 26-qubit device; the same data drive the colors in the coupling-map entry.',
    used: 'Device selection, noise-aware compilation, and Qiskit\'s plot_error_map.',
    w: ['Superconducting_quantum_computing'], rel: ['coupling-map', 'calibration-heatmap', 'backend-dashboard'],
    draw: () => { const r = Q.rng(4); const ro = [...Array(26)].map(() => .015 * Math.exp(.5 * Q.gauss(r))), cx = [...Array(29)].map(() => .008 * Math.exp(.5 * Q.gauss(r))); const hist = (v, lo, hi, nb) => { const h = Array(nb).fill(0); v.forEach(x => h[Math.min(nb - 1, Math.max(0, Math.floor((x - lo) / (hi - lo) * nb)))]++); return h; };
      const b = 12, hr = hist(ro, 0, .05, b), hc = hist(cx, 0, .05, b); return Q.bars({ labels: [...Array(b).keys()].map(i => (i % 2 ? '' : (i * 5 / b * 1).toFixed(1) + '%')), groups: [{ vals: hr, c: C.amber, label: 'readout error' }, { vals: hc, c: C.violet, label: 'CNOT error' }], yl: 'count', xl: 'error rate bin', title: 'Distribution of device errors (synthetic)' }); } });

  V({ id: 'calibration-heatmap', n: 60, cat: 'hw', dom: 'hardware', form: 'matrix', name: 'Calibration heatmap',
    what: 'A table-like heatmap with one row per qubit and one column per calibration metric (T1, T2, frequency, readout error, gate error), with each column normalized so that problems stand out.',
    read: 'Columns are colored relative to their own median, so a dark cell is a qubit that is unusually bad on that metric. Rows that are dark across several columns are candidates to exclude from a layout.',
    ex: 'Ten qubits with synthetic but realistic values (T1 and T2 around 100 to 200 µs, frequencies near 5 GHz, readout error around 1.5%, single-qubit error around 0.03%), displayed as z-scores.',
    used: 'Daily device calibration review, backend properties pages, and automated qubit selection.',
    w: ['Superconducting_quantum_computing'], ax: ['1904.06560'], rel: ['error-map', 'backend-dashboard', 't1-decay'],
    draw: () => { const r = Q.rng(9); const cols = ['T1 (µs)', 'T2 (µs)', 'f (GHz)', 'readout err', '1q err']; const raw = [...Array(10)].map(() => [150 + 40 * Q.gauss(r), 120 + 40 * Q.gauss(r), 5 + .15 * Q.gauss(r), .015 * Math.exp(.4 * Q.gauss(r)), .0003 * Math.exp(.4 * Q.gauss(r))]); raw[6][0] = 45; raw[6][1] = 30; raw[3][3] = .06;
      const z = raw.map(row => row.map((v, j) => { const col = raw.map(rw => rw[j]), m = col.reduce((a, b) => a + b) / col.length, sd = Math.sqrt(col.reduce((a, b) => a + (b - m) ** 2, 0) / col.length); return (v - m) / sd * (j < 2 ? -1 : j === 2 ? 0 : 1); }));
      return Q.heat({ M: z, vmin: -2.5, vmax: 2.5, cm: v => Q.div(v / 2.5), rl: z.map((_, i) => 'Q' + i), cl: cols, rotc: -30, vals: (v, i, j) => { const x = raw[i][j]; return j < 2 ? x.toFixed(0) : j === 2 ? x.toFixed(2) : (x * 100).toFixed(j === 3 ? 1 : 2) + '%'; }, title: 'Calibration table (synthetic), colored by badness', cblab: 'z-score', W: 520, H: 440, m: { b: 70, r: 90 } }); } });

  V({ id: 'crosstalk-matrix', n: 61, cat: 'hw', dom: 'hardware', form: 'matrix', name: 'Crosstalk matrix plot',
    aka: 'Also covers the crosstalk heatmap (merged).',
    what: 'A matrix whose entry (i, j) quantifies how much operating qubit j disturbs qubit i: classical drive leakage, residual ZZ coupling, or the change in error rate under simultaneous operation.',
    read: 'Off-diagonal brightness means crosstalk. Nearest neighbors usually dominate. ZZ crosstalk matrices are symmetric, while microwave drive crosstalk is generally not.',
    ex: 'A synthetic static ZZ crosstalk matrix (in kHz) for eight qubits on a line, with couplings of 30 to 80 kHz between neighbors and a few kHz beyond.',
    used: 'Characterizing superconducting chips, scheduling simultaneous gates, and designing echoes or tunable couplers to suppress ZZ.',
    w: ['Crosstalk'], ax: ['1904.06560'], rel: ['frequency-allocation', 'calibration-heatmap'],
    draw: () => { const r = Q.rng(13), n = 8; const M = [...Array(n)].map(() => Array(n).fill(0)); for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) { const d = j - i, v = d === 1 ? 30 + 50 * r() : d === 2 ? 2 + 6 * r() : r() * 1.5; M[i][j] = M[j][i] = v; }
      const L = [...Array(n).keys()].map(i => 'Q' + i); return Q.heat({ M, vmin: 0, vmax: 80, cm: v => Q.hot(v / 80), rl: L, cl: L, vals: v => v >= 1 ? v.toFixed(0) : '', vc: v => v > 40 ? '#fff' : C.ink, title: 'Static ZZ crosstalk (kHz, synthetic)', cblab: 'kHz', W: 440, H: 390 }); } });

  V({ id: 'frequency-allocation', n: 62, cat: 'hw', dom: 'hardware', form: 'plot', name: 'Frequency-allocation diagram',
    what: 'For fixed-frequency transmons coupled by cross-resonance, neighboring qubit frequencies must avoid collision conditions, such as being equal, or one qubit\'s 0-1 frequency equaling a neighbor\'s 1-2 frequency. A frequency-allocation plot shows each qubit\'s frequency and the forbidden windows.',
    read: 'Points are qubit frequencies along a chain. Shaded bands around each neighbor are forbidden zones (here ±17 MHz for equal frequencies and around f − |α| for the 1-2 transition). Qubits that land inside a band need retuning or must be avoided.',
    ex: 'A pattern of three frequencies (5.00, 5.07, 5.14 GHz) repeated along a chain, with anharmonicity −330 MHz. Illustrative values in the spirit of IBM\'s collision analysis.',
    used: 'Superconducting chip design, laser annealing of junctions to tune frequencies, and yield estimation.',
    w: ['Transmon'], ax: ['2009.00781'], rel: ['crosstalk-matrix', 'chip-floorplan', 'heavy-hex'],
    draw: () => { const pat = [5.0, 5.07, 5.14], fs = [...Array(9).keys()].map(i => pat[i % 3] + [0, .004, -.006, .003, .002, -.004, .005, -.002, 0][i]); const a = -.33;
      return Q.plot({ title: 'Qubit frequencies and collision bands', x: [-.5, 8.5], y: [4.6, 5.3], xl: 'qubit index along the chain', yl: 'frequency (GHz)', xt: [0, 1, 2, 3, 4, 5, 6, 7, 8], series: [{ pts: fs.map((f, i) => [i, f]), c: C.blue, w: 0, mk: 5, label: 'f₀₁' }, { pts: fs.map((f, i) => [i, f + a]), c: C.red, w: 0, mk: 4, label: 'f₁₂ = f₀₁ + α' }], legX: 300, legY: 210,
        extra: A => fs.map((f, i) => Q.rect(A.X(i) - 12, A.Y(f + .017), 24, A.Y(f - .017) - A.Y(f + .017), '#2f5bd322', 'none', 0)).join('') }); } });

  V({ id: 'chip-floorplan', n: 63, cat: 'hw', dom: 'hardware', form: 'diagram', name: 'Chip floorplan diagram',
    what: 'A schematic of the physical chip layout: qubit islands, couplers or bus resonators, readout resonators, the shared readout feedline, control lines and wire-bond pads.',
    read: 'Squares or crosses are qubits, meandering lines are resonators, and long straight lines are feedlines. Distances and routing explain crosstalk patterns and where frequency collisions or parasitic modes can arise.',
    ex: 'A simplified four-qubit superconducting chip with cross-shaped transmons, a coupling bus, four meandered readout resonators on one feedline, and individual drive lines.',
    used: 'Device design and review, papers describing new processors, and onboarding hardware engineers.',
    w: ['Transmon', 'Superconducting_quantum_computing'], ax: ['1904.06560'], rel: ['wiring-diagram', 'frequency-allocation', 'resonator-s21'],
    draw: () => { const W = 520, H = 320; let s = Q.title(W, 'Four-qubit chip floorplan (schematic)') + Q.rect(20, 30, 480, 275, '#f6f7f9', C.mute, 1.4, 6); const xs = [100, 210, 320, 430];
      s += Q.line(40, 70, 480, 70, C.violet, 3) + Q.text(260, 58, 'readout feedline', { size: 10.5, c: C.violet });
      xs.forEach((x, i) => { const mz = [x - 16, 75]; let d = `M${x} 75`; for (let k = 0; k < 5; k++) d += `h${k % 2 ? -16 : 16}v10`; d += 'V150'; s += Q.path(d, C.teal, 'none', 2); s += Q.path(`M${x - 18} 170h36M${x} 152v36`, C.blue, 'none', 9) + Q.text(x + 24, 185, 'Q' + (i + 1), { size: 11, w: 700, a: 'start' }); s += Q.line(x, 240, x, 290, C.red, 2) + Q.text(x + 4, 282, 'XY', { size: 9.5, a: 'start', c: C.red }); s += Q.rect(x - 10, 290, 20, 10, C.amber, C.amber, 1); });
      s += Q.path('M100 200 V215 H430 V200', C.amber, 'none', 3) + Q.text(265, 228, 'coupling bus', { size: 10.5, c: C.amber }) + Q.text(120, 125, 'readout resonators', { size: 10, c: C.teal, a: 'start' }).replace('120', '128'); return Q.svg(W, H, s); } });

  V({ id: 'wiring-diagram', n: 64, cat: 'hw', dom: 'hardware', form: 'diagram', name: 'Wiring diagram (control electronics)',
    what: 'A wiring diagram traces each signal from room-temperature electronics through the cryostat to the chip and back: arbitrary waveform generators and mixers, attenuators at each temperature stage, filters, circulators or isolators, and amplifiers on the output line.',
    read: 'Input lines are heavily attenuated (often about 60 dB in total) to suppress thermal photons. Output lines go through isolators to a near-quantum-limited amplifier (such as a traveling-wave parametric amplifier), then a HEMT amplifier at 4 K, then room-temperature amplifiers.',
    ex: 'A typical drive line with 20 dB attenuation at 4 K, 10 dB at the cold plate and 20 dB at the mixing chamber, and a readout output chain with isolators, a TWPA, a 4 K HEMT and a room-temperature amplifier. Values are representative, not those of a specific system.',
    used: 'Building and documenting cryogenic setups, noise budgeting, and papers\' supplementary materials.',
    w: ['Dilution_refrigerator', 'Superconducting_quantum_computing'], ax: ['1904.06560'], rel: ['fridge-stack', 'chip-floorplan'],
    draw: () => { const W = 540, H = 330, st = [['300 K', 50], ['50 K', 100], ['4 K', 150], ['still', 195], ['cold plate', 235], ['MXC 10 mK', 280]]; let s = Q.title(W, 'Drive and readout wiring (representative)');
      st.forEach(([l, y]) => s += Q.line(110, y, 520, y, C.grid, 1.2) + Q.text(100, y, l, { size: 10.5, a: 'end' }));
      const comp = (x, y, l, c) => Q.rect(x - 22, y - 10, 44, 20, c + '22', c, 1.4, 3) + Q.text(x, y, l, { size: 9.5, w: 700 });
      s += Q.line(200, 35, 200, 310, C.blue, 2) + comp(200, 150, '−20 dB', C.blue) + comp(200, 235, '−10 dB', C.blue) + comp(200, 280, '−20 dB', C.blue) + comp(200, 40, 'AWG', C.ink) + Q.text(200, 318, 'drive in', { size: 10, c: C.blue });
      s += Q.line(400, 35, 400, 310, C.red, 2) + comp(400, 290, 'isolator', C.red) + comp(400, 265, 'TWPA', C.red) + comp(400, 150, 'HEMT', C.red) + comp(400, 50, 'amp', C.red) + Q.text(400, 318, 'readout out', { size: 10, c: C.red }) + Q.arrow(400, 250, 400, 170, C.red, 1.5);
      s += Q.rect(270, 295, 60, 22, '#fde6d6', C.amber, 1.5, 3) + Q.text(300, 306, 'chip', { size: 10.5, w: 700 }) + Q.line(200, 306, 270, 306, C.blue, 1.5) + Q.line(330, 306, 400, 306, C.red, 1.5); return Q.svg(W, H, s); } });

  V({ id: 'fridge-stack', n: 65, cat: 'hw', dom: 'hardware', form: 'diagram', name: 'Fridge stack diagram (cryostat schematic)',
    what: 'A cross-section of a dilution refrigerator showing its nested temperature stages, from room temperature down to the mixing chamber plate where the quantum chip sits at around 10 mK.',
    read: 'Each plate is colder than the one above it. Typical stage temperatures are about 50 K and 4 K (cooled by a pulse tube), around 0.8 K at the still, about 100 mK at the cold plate, and about 10 mK at the mixing chamber. Cooling power drops steeply with temperature, which limits wiring and dissipation at the bottom.',
    ex: 'A schematic stack with the five plates, their typical temperatures, and the sample mounted under the mixing chamber.',
    used: 'Explaining cryogenic infrastructure for superconducting and spin qubits, and planning heat loads.',
    w: ['Dilution_refrigerator'], rel: ['wiring-diagram', 'chip-floorplan'],
    draw: () => { const W = 440, H = 340; let s = Q.title(W, 'Dilution refrigerator stages (typical)'); const plates = [['50 K plate', 60, 260], ['4 K plate', 110, 230], ['still ≈ 0.8 K', 160, 200], ['cold plate ≈ 100 mK', 205, 175], ['mixing chamber ≈ 10 mK', 250, 150]];
      plates.forEach(([l, y, w], i) => { s += Q.rect(170 - w / 2, y, w, 12, Q.vir(.9 - i * .2), C.ink, 1, 2) + Q.text(170 + w / 2 + 12, y + 6, l, { size: 11, a: 'start' }); if (i) { const p = plates[i - 1]; [-.3, .3].forEach(f => s += Q.line(170 + f * w, p[1] + 12, 170 + f * w, y, C.mute, 2)); } });
      s += Q.rect(150, 275, 40, 30, '#fde6d6', C.amber, 1.5, 3) + Q.text(170, 290, 'chip', { size: 10.5, w: 700 }) + Q.line(170, 262, 170, 275, C.mute, 2) + Q.text(170, 42, 'room temperature top plate', { size: 10.5, c: C.mute }); return Q.svg(W, H, s); } });
})();
