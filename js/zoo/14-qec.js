(function () {
  const { col: C } = Q; const PI = Math.PI;
  /* rotated surface code of distance d: data at (i,j), i,j in 0..d-1; faces (i,j) in -1..d-1 */
  const surf = d => { const S = []; for (let i = -1; i < d; i++) for (let j = -1; j < d; j++) { const t = ((i + j) % 2 + 2) % 2 === 0 ? 'X' : 'Z'; const q = [[i, j], [i + 1, j], [i, j + 1], [i + 1, j + 1]].filter(([a, b]) => a >= 0 && b >= 0 && a < d && b < d); const bulk = q.length === 4, top = j === -1, bot = j === d - 1, left = i === -1, right = i === d - 1;
      if (bulk) S.push({ t, q, i, j }); else if (q.length === 2 && ((t === 'X' && (top || bot) && !left && !right) || (t === 'Z' && (left || right) && !top && !bot))) S.push({ t, q, i, j }); } return S; };
  Q.surf = surf;
  const drawPatch = (d, ox, oy, s0, o = {}) => { const S = surf(d); let s = ''; const X = i => ox + i * s0, Y = j => oy + j * s0;
    S.forEach(st => { const c = st.t === 'X' ? (o.xc || '#f2b8b0') : (o.zc || '#b8cdf2'); if (st.q.length === 4) s += Q.rect(X(st.i), Y(st.j), s0, s0, c, '#fff', 1.5); else { const [a, b] = st.q; const cx = (X(a[0]) + X(b[0])) / 2, cy = (Y(a[1]) + Y(b[1])) / 2; const hz = a[1] === b[1]; const sweep = (st.j === -1 || st.i === -1) ? 0 : 1; s += Q.path(hz ? `M${X(a[0])} ${Y(a[1])}A${s0 / 2} ${s0 / 2} 0 0 ${st.j === -1 ? 1 : 0} ${X(b[0])} ${Y(b[1])}Z` : `M${X(a[0])} ${Y(a[1])}A${s0 / 2} ${s0 / 2} 0 0 ${st.i === -1 ? 0 : 1} ${X(b[0])} ${Y(b[1])}Z`, '#fff', c, 1.5); } });
    if (o.anc) S.forEach(st => { const cx = st.q.reduce((a, q) => a + X(q[0]), 0) / st.q.length, cy = st.q.reduce((a, q) => a + Y(q[1]), 0) / st.q.length; const off = st.q.length === 2 ? (st.i === -1 ? [-s0 * .22, 0] : st.i === d - 1 ? [s0 * .22, 0] : st.j === -1 ? [0, -s0 * .22] : [0, s0 * .22]) : [0, 0]; s += Q.circ(cx + off[0], cy + off[1], 4.5, st.t === 'X' ? C.xrs : C.blue, '#fff', 1); });
    for (let i = 0; i < d; i++) for (let j = 0; j < d; j++) s += Q.circ(X(i), Y(j), o.r || 6, '#fff', C.ink, 1.4);
    return { s, X, Y, S }; };
  Q.drawPatch = drawPatch;
  const H7 = [[1, 0, 1, 0, 1, 0, 1], [0, 1, 1, 0, 0, 1, 1], [0, 0, 0, 1, 1, 1, 1]];

  V({ id: 'stabilizer-tableau', n: 79, cat: 'qec', dom: 'theory', form: 'matrix', name: 'Stabilizer tableau diagram',
    what: 'A stabilizer code (or stabilizer state) is specified by a list of commuting Pauli strings, its stabilizer generators. A tableau draws them as a grid with one row per generator and one column per qubit, each cell showing I, X, Y or Z, often with logical operators added below.',
    read: 'Rows must commute pairwise. For CSS codes the X-type and Z-type rows separate cleanly. The number of qubits minus the number of independent generators is the number of logical qubits.',
    ex: 'The Steane [[7,1,3]] code: three X-type and three Z-type generators built from the rows of the [7,4] Hamming parity-check matrix, plus the logical operators X̄ = X^⊗7 and Z̄ = Z^⊗7.',
    used: 'Stim, CHP and other stabilizer simulators (Aaronson-Gottesman tableaux), code design and teaching.',
    w: ['Stabilizer_code', 'Steane_code'], ax: ['quant-ph/9705052', 'quant-ph/0406196'], x: [['Error Correction Zoo: Steane code', 'https://errorcorrectionzoo.org/c/steane']], rel: ['check-matrix', 'tanner-graph', 'paulivec'],
    draw: () => { const rows = [...H7.map(r => r.map(b => b ? 'X' : 'I')), ...H7.map(r => r.map(b => b ? 'Z' : 'I')), 'XXXXXXX'.split(''), 'ZZZZZZZ'.split('')]; const lab = ['S₁', 'S₂', 'S₃', 'S₄', 'S₅', 'S₆', 'X̄', 'Z̄']; const col = { X: '#f2b8b0', Z: '#b8cdf2', I: '#f4f6f8' };
      let s = Q.title(440, 'Steane code stabilizer tableau'); rows.forEach((r, i) => { const y = 40 + i * 34 + (i >= 6 ? 12 : 0); s += Q.text(60, y + 15, lab[i], { size: 12, w: 700, a: 'end' }); r.forEach((p, j) => s += Q.rect(75 + j * 40, y, 38, 32, col[p], '#fff', 1, 3) + Q.text(94 + j * 40, y + 16, p, { size: 13, w: 700, mono: true, c: p === 'I' ? '#a9b2bc' : C.ink })); });
      [...Array(7).keys()].forEach(j => s += Q.text(94 + j * 40, 345, 'q' + (j + 1), { size: 10.5, c: C.mute })); s += Q.text(375, 120, 'X-type', { size: 11, a: 'start', c: C.xrs }) + Q.text(375, 220, 'Z-type', { size: 11, a: 'start', c: C.blue }) + Q.text(375, 305, 'logicals', { size: 11, a: 'start' }); return Q.svg(440, 355, s); } });

  V({ id: 'tanner-graph', n: 80, cat: 'qec', dom: 'theory', form: 'graph', name: 'Tanner graph',
    what: 'A Tanner graph is a bipartite graph with one node per qubit (or bit) and one node per parity check, with an edge whenever a check acts on a qubit. It encodes a code\'s parity-check matrix and is the structure on which belief-propagation decoders run.',
    read: 'Circles are qubits and squares are checks. Check degree is stabilizer weight; qubit degree is how many checks see that qubit. Short cycles in the graph hurt belief-propagation decoding, which matters for quantum LDPC codes.',
    ex: 'The Z-check Tanner graph of the Steane code, from the Hamming parity-check rows 1010101, 0110011 and 0001111. The X-check graph is identical.',
    used: 'Classical and quantum LDPC codes, belief-propagation and BP+OSD decoders, and code construction (hypergraph and lifted products).',
    w: ['Tanner_graph', 'Low-density_parity-check_code'], ax: ['2103.06309'], rel: ['stabilizer-tableau', 'decoding-graph', 'check-matrix'],
    draw: () => { let s = Q.title(460, 'Tanner graph of the Steane code (Z checks)'); const qx = j => 50 + j * 60, cx = i => 110 + i * 120; H7.forEach((r, i) => r.forEach((b, j) => { if (b) s += Q.line(cx(i), 80, qx(j), 220, C.mute, 1.6); }));
      H7.forEach((_, i) => s += Q.rect(cx(i) - 16, 64, 32, 32, '#b8cdf2', C.blue, 1.5, 3) + Q.text(cx(i), 80, 'c' + (i + 1), { size: 11, w: 700 })); [...Array(7).keys()].forEach(j => s += Q.circ(qx(j), 220, 15, '#fff', C.ink, 1.5) + Q.text(qx(j), 220, 'q' + (j + 1), { size: 10.5, w: 700 }));
      s += Q.text(230, 270, 'squares: Z-type checks, circles: data qubits', { size: 11, c: C.mute }); return Q.svg(460, 285, s); } });

  V({ id: 'decoding-graph', n: 81, cat: 'qec', dom: 'computing', form: 'graph', name: 'Decoding graph',
    aka: 'Also covers the detector graph (merged).',
    what: 'For codes where each error flips at most two checks (such as the surface code), errors are edges and checks (or detectors) are nodes of a decoding graph. An error that flips only one check becomes an edge to a virtual boundary node. In circuit-level noise the nodes are detectors (comparisons of consecutive measurements), and the graph is often called the detector graph or detector error model.',
    read: 'A syndrome lights up some nodes. The decoder must explain them by a set of edges whose endpoints are exactly the lit nodes; the most likely such set is found by minimum-weight perfect matching. Edge weights are log-likelihoods −log(p/(1 − p)).',
    ex: 'The X-error decoding graph of the distance-3 rotated surface code, computed directly from its four Z-type stabilizers: four check nodes, one boundary node, and one edge per data qubit labeled with the qubit index.',
    used: 'Matching decoders (PyMatching, Sparse Blossom), union-find decoders, and Stim detector error models.',
    w: ['Surface_code', 'Quantum_error_correction'], ax: ['2303.15933', '2103.02202'], x: [['Stim on GitHub', 'https://github.com/quantumlib/Stim']], rel: ['matching-graph', 'surface-code-patch', 'detector-slice'],
    draw: () => { const d = 3, S = surf(d).filter(s => s.t === 'Z'); const pos = S.map(st => [st.q.reduce((a, q) => a + q[0], 0) / st.q.length + (st.q.length === 2 ? (st.i === -1 ? -.4 : .4) : 0), st.q.reduce((a, q) => a + q[1], 0) / st.q.length]);
      const X = x => 150 + x * 88, Y = y => 70 + y * 90; let s = Q.title(460, 'Decoding graph for X errors, d = 3'); const B = [X(-1.1), Y(1)], B2 = [X(3.1), Y(1)];
      for (let i = 0; i < d; i++) for (let j = 0; j < d; j++) { const hit = S.map((st, k) => st.q.some(q => q[0] === i && q[1] === j) ? k : -1).filter(k => k >= 0); const lab = String(i + 3 * j);
        if (hit.length === 2) { const [a, b] = hit.map(k => [X(pos[k][0]), Y(pos[k][1])]); s += Q.line(...a, ...b, C.mute, 2) + Q.text((a[0] + b[0]) / 2 + 8, (a[1] + b[1]) / 2 - 8, 'q' + lab, { size: 10, c: C.mute }); }
        else if (hit.length === 1) { const a = [X(pos[hit[0]][0]), Y(pos[hit[0]][1])], bb = pos[hit[0]][0] < 1 ? B : B2; s += Q.line(...a, ...bb, C.mute, 1.6, '5 4') + Q.text((a[0] + bb[0]) / 2, (a[1] + bb[1]) / 2 - 8, 'q' + lab, { size: 10, c: C.mute }); } }
      pos.forEach(p => s += Q.circ(X(p[0]), Y(p[1]), 13, '#b8cdf2', C.blue, 1.5)); [B, B2].forEach(b => s += Q.rect(b[0] - 13, b[1] - 13, 26, 26, '#eef1f4', C.ink, 1.5, 3) + Q.text(b[0], b[1], 'B', { size: 11, w: 700 }));
      s += Q.text(230, 300, 'blue: Z checks; squares: boundary; edges: data qubits (dashed to boundary)', { size: 11, c: C.mute }); return Q.svg(460, 312, s); } });

  V({ id: 'matching-graph', n: 82, cat: 'qec', dom: 'computing', form: 'graph', name: 'Matching graph (minimum-weight perfect matching)',
    what: 'The matching graph is the decoding graph with the lit-up (defect) nodes highlighted and the decoder\'s solution drawn: a minimum-weight perfect matching that pairs defects with each other or with the boundary. The matched paths are the decoder\'s guess of where errors happened.',
    read: 'Red nodes are defects. Thick paths are the chosen matching. If the correction combined with the actual error forms a nontrivial loop (spanning between opposite boundaries), a logical error has occurred.',
    ex: 'A distance-5 rotated surface code with three X errors (marked ×). The Z checks they flip are computed from the code, and the matching shown pairs them along the shortest paths.',
    used: 'Explaining MWPM decoding (Edmonds\' blossom algorithm via PyMatching), and visualizing decoder failures.',
    w: ['Surface_code', 'Blossom_algorithm'], ax: ['2303.15933', 'quant-ph/0110143'], rel: ['decoding-graph', 'syndrome-spacetime', 'threshold-plot'],
    draw: () => { const d = 5, P = drawPatch(d, 90, 60, 50, { zc: '#d8e3f6', xc: '#f6e0dc' }); const errs = [[1, 1], [2, 1], [3, 3]]; let s = Q.title(380, 'Defects and matching, d = 5') + P.s;
      const Z = P.S.filter(st => st.t === 'Z'); const def = Z.filter(st => st.q.filter(q => errs.some(e => e[0] === q[0] && e[1] === q[1])).length % 2 === 1); const cen = st => [st.q.reduce((a, q) => a + P.X(q[0]), 0) / st.q.length, st.q.reduce((a, q) => a + P.Y(q[1]), 0) / st.q.length];
      errs.forEach(([i, j]) => s += Q.text(P.X(i), P.Y(j) + 1, '×', { size: 16, w: 700, c: C.red }));
      const cs = def.map(cen); if (cs.length >= 2) s += Q.line(...cs[0], ...cs[1], C.amber, 5); if (cs.length >= 4) s += Q.line(...cs[2], ...cs[3], C.amber, 5); if (cs.length === 3 || cs.length === 1) { const c = cs[cs.length - 1]; s += Q.line(...c, P.X(d - 1) + 25, c[1], C.amber, 5); }
      cs.forEach(c => s += Q.circ(...c, 8, C.red, '#fff', 1.5)); s += Q.text(190, 330, 'red: lit Z checks, orange: matched correction paths', { size: 11, c: C.mute }); return Q.svg(380, 342, s); } });

  V({ id: 'syndrome-spacetime', n: 83, cat: 'qec', dom: 'computing', form: 'geometric', name: 'Syndrome plot (defect locations in spacetime)',
    what: 'Because syndromes are measured repeatedly, defects (detection events) live in 2D space plus time. A syndrome plot stacks the rounds of syndrome measurement and marks where detection events occurred.',
    read: 'Data errors produce pairs of defects in the same round (horizontal neighbors). Measurement errors produce pairs in consecutive rounds at the same check (vertical). Isolated defects connect to the boundary. Clusters indicate correlated events such as leakage or cosmic-ray bursts.',
    ex: 'Five rounds of a distance-5 patch drawn as stacked layers, with simulated detection events from two data errors, one measurement error and one boundary-adjacent error.',
    used: 'Analyzing QEC experiments, debugging decoders, and spotting correlated noise.',
    w: ['Quantum_error_correction'], ax: ['2207.06431', '2408.13687'], rel: ['spacetime-qec', 'matching-graph', 'detector-slice'],
    draw: () => { const W = 460, H = 360; let s = Q.title(W, 'Detection events over 5 rounds'); const P = (x, y, t) => [110 + x * 40 + y * 22, 300 - t * 52 - y * 14];
      for (let t = 0; t < 5; t++) { const c = [P(-.5, -.5, t), P(4.5, -.5, t), P(4.5, 4.5, t), P(-.5, 4.5, t)]; s += Q.poly(c, '#eef3fb88', '#b8c1cc', 1) + Q.text(c[0][0] - 10, c[0][1], 'round ' + t, { size: 10, a: 'end', c: C.mute }); }
      const ev = [[1, 2, 1], [2, 2, 1], [3, 1, 2], [3, 1, 3], [0, 3, 4], [4, 0, 2]]; ev.forEach(([x, y, t]) => { const p = P(x, y, t); s += Q.circ(...p, 6, C.red, '#fff', 1.2); });
      s += Q.line(...P(1, 2, 1), ...P(2, 2, 1), C.amber, 3) + Q.line(...P(3, 1, 2), ...P(3, 1, 3), C.violet, 3);
      s += Q.text(330, 325, 'orange: data error (same round)', { size: 10.5, c: C.amber, a: 'start' }).replace('330', '250') + Q.text(250, 342, 'violet: measurement error (consecutive rounds)', { size: 10.5, c: C.violet, a: 'start' }); return Q.svg(W, H, s); } });

  V({ id: 'spacetime-qec', n: 84, cat: 'qec', dom: 'computing', form: 'diagram', name: 'Spacetime diagram of QEC cycles',
    what: 'A two-dimensional spacetime diagram for a one-dimensional code (such as the repetition code), with space horizontal and syndrome rounds vertical. Data qubits are columns, check measurements are nodes between them, and errors are edges in this spacetime lattice.',
    read: 'A data qubit flip between rounds produces two horizontally adjacent defects. A faulty measurement produces two vertically adjacent defects. Decoding matches defects in this 2D picture, which is why circuit-level QEC is a three-dimensional problem for 2D codes.',
    ex: 'A distance-5 repetition code over six rounds with one data error, one measurement error and one error chain touching the boundary, and the matched explanation.',
    used: 'Teaching fault-tolerant decoding, repetition-code experiments (Google 2021), and Stim detector diagrams.',
    w: ['Repetition_code', 'Quantum_error_correction'], ax: ['2102.06132'], rel: ['syndrome-spacetime', 'decoding-graph', 'fault-diagram'],
    draw: () => { const W = 460, H = 360, X = i => 70 + i * 80, Y = t => 310 - t * 50; let s = Q.title(W, 'Repetition code in spacetime (d = 5)');
      for (let t = 0; t < 6; t++) for (let i = 0; i < 4; i++) { s += Q.circ(X(i + .5), Y(t), 5, '#fff', C.blue, 1.4); if (t < 5) s += Q.line(X(i + .5), Y(t) - 5, X(i + .5), Y(t + 1) + 5, '#d5dbe1', 1); if (i < 3) s += Q.line(X(i + .5) + 5, Y(t), X(i + 1.5) - 5, Y(t), '#d5dbe1', 1); }
      for (let i = 0; i < 5; i++) s += Q.text(X(i), 340, 'd' + i, { size: 10.5, c: C.mute }); for (let t = 0; t < 6; t++) s += Q.text(30, Y(t), 'r' + t, { size: 10.5, c: C.mute });
      const lit = [[0.5, 1], [1.5, 1], [2.5, 3], [2.5, 4], [3.5, 2]]; s += Q.line(X(.5), Y(1), X(1.5), Y(1), C.amber, 4) + Q.line(X(2.5), Y(3), X(2.5), Y(4), C.violet, 4) + Q.line(X(3.5), Y(2), X(4.3), Y(2), C.teal, 4, '5 3');
      lit.forEach(([i, t]) => s += Q.circ(X(i), Y(t), 7, C.red, '#fff', 1.2)); s += Q.text(W - 20, 40, 'orange: data error; violet: measurement error; teal: to boundary', { size: 10, a: 'end', c: C.mute }); return Q.svg(W, H, s); } });

  V({ id: 'surface-code-patch', n: 85, cat: 'qec', dom: 'computing', form: 'diagram', name: 'Surface-code patch diagram',
    what: 'The rotated surface code of distance d places d² data qubits on a square grid with d² − 1 stabilizers: weight-4 checks on the faces in a checkerboard of X and Z types, and weight-2 checks on the boundary. One logical qubit is encoded.',
    read: 'Red faces are X stabilizers and blue faces are Z stabilizers; half-disks are the boundary checks. Edges where X-type half-disks sit are X boundaries, and the others are Z boundaries. Logical operators run between boundaries of the same kind, so their minimum length is d.',
    ex: 'A distance-5 rotated patch (25 data qubits, 24 stabilizers) generated programmatically, with measure qubits drawn as small dots.',
    used: 'The leading candidate for fault-tolerant superconducting and neutral-atom architectures (Fowler et al.), and Google, IBM and academic experiments.',
    w: ['Surface_code', 'Toric_code'], ax: ['1208.0928'], x: [['Error Correction Zoo: rotated surface code', 'https://errorcorrectionzoo.org/c/rotated_surface']], rel: ['logical-operator-strings', 'lattice-surgery', 'square-grid', 'toric-code'],
    draw: () => { const P = drawPatch(5, 80, 60, 55, { anc: true, r: 7 }); return Q.svg(380, 340, Q.title(380, 'Rotated surface code, d = 5') + P.s + Q.text(190, 325, 'red: X checks, blue: Z checks', { size: 11, c: C.mute })); } });

  V({ id: 'lattice-surgery', n: 86, cat: 'qec', dom: 'computing', form: 'diagram', name: 'Lattice surgery diagram',
    what: 'Lattice surgery (Horsman, Fowler, Devitt and Van Meter) performs logical operations between surface-code patches by temporarily merging them: measuring new stabilizers along the seam joins two patches and measures a joint logical operator such as X̄X̄ or Z̄Z̄; measuring the seam qubits individually splits them again.',
    read: 'The two original patches sit on either side. The highlighted seam shows the extra column of qubits and the new checks measured during the merge. The product of the new seam checks equals the joint logical operator, so its outcome is the logical measurement result.',
    ex: 'Two distance-3 patches merged across a seam column; the new seam stabilizers (highlighted) are measured for d rounds to obtain the joint logical parity.',
    used: 'Logical CNOTs, multi-qubit Pauli measurements and T-gate injection in surface-code architectures (Litinski\'s Game of Surface Codes).',
    w: ['Surface_code'], ax: ['1111.4022', '1808.02892'], rel: ['surface-code-patch', 'magic-factory', 'spacetime-cost'],
    draw: () => { let s = Q.title(520, 'Merging two patches by lattice surgery'); const A = drawPatch(3, 50, 70, 55), B = drawPatch(3, 340, 70, 55); s += A.s + B.s;
      s += Q.rect(170, 52, 160, 146, '#c98a1222', C.amber, 2, 8, 'stroke-dasharray="6 4"'); [0, 1, 2].forEach(j => s += Q.circ(250, 70 + j * 55, 7, '#fde6d6', C.amber, 1.5)); [0, 1].forEach(j => s += Q.rect(190, 70 + j * 55 + 12, 40, 30, '#f2b8b0', 'none', 0, 3, 'opacity="0.7"') + Q.rect(270, 70 + j * 55 + 12, 40, 30, '#f2b8b0', 'none', 0, 3, 'opacity="0.7"'));
      s += Q.text(250, 225, 'seam: new qubits and stabilizers', { size: 11, c: C.amber }) + Q.text(105, 225, 'patch A', { size: 11.5, w: 700 }) + Q.text(395, 225, 'patch B', { size: 11.5, w: 700 }) + Q.text(260, 255, 'product of new seam checks = joint logical operator of A and B', { size: 11, c: C.mute }); return Q.svg(520, 270, s); } });

  V({ id: 'logical-operator-strings', n: 87, cat: 'qec', dom: 'computing', form: 'diagram', name: 'Logical operator string diagram',
    what: 'Logical operators of topological codes are strings of Pauli operators that stretch across the code. Drawing them on the lattice shows why the distance equals the length of the shortest such string, and how logical operators can be deformed by multiplying with stabilizers.',
    read: 'In the rotated surface code below, X̄ is X on a full column (joining the two X-type boundaries, top and bottom) and Z̄ is Z on a full row (joining the Z-type boundaries, left and right). They cross on exactly one qubit, so they anticommute as logical X and Z must.',
    ex: 'X̄ on column 0 and Z̄ on row 2 of a distance-5 patch; both have weight 5. These operators were checked against all stabilizers for even overlap.',
    used: 'Explaining code distance, logical measurement, and lattice surgery.',
    w: ['Surface_code'], ax: ['1208.0928'], rel: ['surface-code-patch', 'toric-code'],
    draw: () => { const P = drawPatch(5, 80, 60, 55, { zc: '#dce6f7', xc: '#f7e1dc' }); let s = Q.title(380, 'Logical operators, d = 5') + P.s; for (let j = 0; j < 5; j++) s += Q.circ(P.X(0), P.Y(j), 10, C.red, '#fff', 1.5) + Q.text(P.X(0), P.Y(j), 'X', { size: 10, c: '#fff', w: 700 }); for (let i = 0; i < 5; i++) if (i) s += Q.circ(P.X(i), P.Y(2), 10, C.blue, '#fff', 1.5) + Q.text(P.X(i), P.Y(2), 'Z', { size: 10, c: '#fff', w: 700 });
      s += Q.text(190, 325, 'red column: X̄ (top to bottom); blue row: Z̄ (left to right)', { size: 11, c: C.mute }); return Q.svg(380, 340, s); } });

  const pth = .01, pL = (p, d) => .1 * Math.pow(p / pth, (d + 1) / 2);
  V({ id: 'logical-error-vs-distance', n: 91, cat: 'qec', dom: 'computing', form: 'plot', name: 'Logical-error-rate plot (vs code distance)',
    what: 'A plot of the logical error rate (per round or per shot) against code distance at a fixed physical error rate. Below threshold, increasing the distance suppresses logical errors exponentially, roughly p_L ≈ A (p/p_th)^{(d+1)/2}.',
    read: 'On a log scale the points fall on a straight line; the slope gives the suppression factor per distance step. Above threshold the line slopes upward and larger codes are worse.',
    ex: 'The standard heuristic model with A = 0.1 and p_th = 1% for physical error rates 0.1%, 0.3%, 0.5% and 1.5%, at odd distances 3 to 15.',
    used: 'Resource estimates (how large d must be for a target error), QEC experiments, and decoder comparisons.',
    w: ['Quantum_error_correction', 'Threshold_theorem'], ax: ['1208.0928'], rel: ['threshold-plot', 'below-threshold', 'resource-estimation'],
    draw: () => { const ds = [3, 5, 7, 9, 11, 13, 15]; return Q.plot({ title: 'Logical error vs distance (heuristic model)', x: [2, 16], y: [1e-12, 1], logy: true, xl: 'code distance d', yl: 'logical error rate p_L', xt: ds, series: [.001, .003, .005, .015].map((p, i) => ({ pts: ds.map(d => [d, Math.min(1, pL(p, d))]), c: [C.blue, C.teal, C.amber, C.red][i], mk: 3.5, label: 'p = ' + (p * 100).toFixed(1) + '%' })), legX: 70, legY: 230 }); } });

  V({ id: 'threshold-plot', n: 92, cat: 'qec', dom: 'computing', form: 'plot', name: 'Threshold plot (logical vs physical error rate)',
    what: 'Curves of logical error rate against physical error rate, one curve per code distance. All curves cross near a single point, the threshold p_th: below it larger codes do better, above it they do worse.',
    read: 'Find the crossing to read off the threshold. Steeper curves for larger d below threshold show stronger suppression. Code-capacity, phenomenological and circuit-level noise models give very different thresholds (about 10%, 3% and 1% for the surface code with matching).',
    ex: 'The model p_L = 0.1 (p/p_th)^{(d+1)/2} with p_th = 1% for d = 3, 5, 7 and 9, which crosses exactly at p_th.',
    used: 'Code and decoder evaluation, comparing noise models, and hardware target setting.',
    w: ['Threshold_theorem'], ax: ['quant-ph/0110143', '1208.0928'], rel: ['logical-error-vs-distance', 'random-bond-ising', 'below-threshold'],
    draw: () => { const ps = Q.range(-3.3, -1.5, 100).map(x => Math.pow(10, x)); return Q.plot({ title: 'Threshold crossing (heuristic model)', x: [5e-4, .03], y: [1e-8, 1], logx: true, logy: true, xl: 'physical error rate p', yl: 'logical error rate p_L', series: [3, 5, 7, 9].map((d, i) => ({ pts: ps.map(p => [p, Math.min(1, pL(p, d))]), c: [C.blue, C.teal, C.amber, C.red][i], label: 'd = ' + d })), vl: [{ x: .01, label: 'p_th = 1%' }], legX: 70, legY: 40 }); } });

  V({ id: 'below-threshold', n: 93, cat: 'qec', dom: 'hardware', form: 'plot', name: 'Below-threshold scaling plot',
    what: 'Experiments demonstrate operation below threshold by showing the logical error per cycle falling as the code distance grows, summarized by the suppression factor Λ = ε_d / ε_{d+2}. Λ > 1 means adding qubits helps.',
    read: 'Points on a log scale fall by a factor Λ per distance step. Projecting the line to larger d estimates the distance needed for a target logical error rate. Λ ≈ 2 means each step of two in distance roughly halves the error.',
    ex: 'Illustrative values with ε₃ = 3 × 10⁻³ and Λ = 2.14, the suppression factor reported for the 2024 Google surface-code memory experiment, extrapolated to d = 15.',
    used: 'Milestone QEC experiments (Google Quantum AI 2023 and 2024) and roadmaps.',
    w: ['Quantum_error_correction'], ax: ['2408.13687', '2207.06431'], rel: ['logical-error-vs-distance', 'threshold-plot'],
    draw: () => { const L = 2.14, e3 = 3e-3; const ds = [3, 5, 7]; return Q.plot({ title: 'Logical error per cycle vs distance (Λ = 2.14)', x: [2, 16], y: [1e-6, 1e-2], logy: true, xl: 'code distance d', yl: 'logical error per cycle', xt: [3, 5, 7, 9, 11, 13, 15], series: [{ pts: [3, 5, 7, 9, 11, 13, 15].map(d => [d, e3 / Math.pow(L, (d - 3) / 2)]), c: C.mute, dash: '6 4', label: 'projection' }, { pts: ds.map(d => [d, e3 / Math.pow(L, (d - 3) / 2)]), c: C.blue, w: 0, mk: 5, label: 'measured-style points' }], legX: 290, legY: 40 }); } });

  V({ id: 'toric-code', n: 231, cat: 'qec', dom: 'theory', form: 'diagram', name: 'Toric code lattice',
    what: 'Kitaev\'s toric code places qubits on the edges of a square lattice wrapped on a torus. Star operators A_v (X on the four edges at a vertex) and plaquette operators B_p (Z on the four edges around a face) are the stabilizers; two logical qubits are encoded in the two non-contractible cycles.',
    read: 'Highlighted crosses are star operators and squares are plaquettes. Logical Z operators are Z strings around the torus along lattice edges; logical X operators are X strings around the torus on the dual lattice. Error chains with endpoints create anyons (e and m particles).',
    ex: 'A 4 × 4 periodic lattice (32 qubits) with one star, one plaquette and two logical strings drawn. Dashed arrows indicate the periodic identifications.',
    used: 'Topological quantum memory, anyon theory, the surface code (its planar version), and condensed-matter models of topological order.',
    w: ['Toric_code'], ax: ['quant-ph/9707021'], x: [['Error Correction Zoo: toric code', 'https://errorcorrectionzoo.org/c/surface']], rel: ['surface-code-patch', 'anyon-worldline', 'random-bond-ising'],
    draw: () => { const L = 4, s0 = 65, ox = 70, oy = 50; let s = Q.title(420, 'Toric code on a 4 × 4 torus'); for (let i = 0; i <= L; i++) s += Q.line(ox + i * s0, oy, ox + i * s0, oy + L * s0, C.mute, 1.6, i === L ? '5 4' : '') + Q.line(ox, oy + i * s0, ox + L * s0, oy + i * s0, C.mute, 1.6, i === L ? '5 4' : '');
      for (let i = 0; i < L; i++) for (let j = 0; j < L; j++) s += Q.circ(ox + (i + .5) * s0, oy + j * s0, 5, '#fff', C.ink, 1.2) + Q.circ(ox + i * s0, oy + (j + .5) * s0, 5, '#fff', C.ink, 1.2);
      const v = [ox + s0, oy + 2 * s0]; [[.5, 0], [-.5, 0], [0, .5], [0, -.5]].forEach(([a, b]) => s += Q.circ(v[0] + a * s0, v[1] + b * s0, 8, C.xrs, '#fff', 1.4)); s += Q.text(v[0] - 20, v[1] - 20, 'A_v', { size: 11, w: 700, c: C.xrs });
      const p = [ox + 2.5 * s0, oy + .5 * s0]; [[.5, 0], [-.5, 0], [0, .5], [0, -.5]].forEach(([a, b]) => s += Q.circ(p[0] + a * s0, p[1] + b * s0, 8, C.blue, '#fff', 1.4)); s += Q.text(p[0], p[1], 'B_p', { size: 11, w: 700, c: C.blue });
      s += Q.line(ox, oy + 3 * s0, ox + L * s0, oy + 3 * s0, C.violet, 4) + Q.text(ox + L * s0 + 8, oy + 3 * s0, 'Z̄₁', { size: 12, a: 'start', c: C.violet, w: 700 }) + Q.line(ox + 3.5 * s0, oy - 10, ox + 3.5 * s0, oy + L * s0 + 10, C.amber, 4, '7 4') + Q.text(ox + 3.5 * s0, oy + L * s0 + 24, 'X̄₁ (dual string)', { size: 11, c: C.amber, w: 700 }); return Q.svg(420, 345, s); } });

  V({ id: 'color-code', n: 232, cat: 'qec', dom: 'theory', form: 'diagram', name: 'Color code lattice',
    what: '2D color codes (Bombin and Martin-Delgado) live on three-colorable lattices with qubits on vertices. Every face carries both an X and a Z stabilizer on its vertices. The smallest triangular color code is the Steane [[7,1,3]] code.',
    read: 'Faces are colored red, green and blue so that neighboring faces differ in color. Each face gives two stabilizers. Color codes allow the whole Clifford group transversally in 2D, which is their main advantage over the surface code.',
    ex: 'The distance-3 triangular color code: seven qubits (three corners, three edge midpoints and the center) and three quadrilateral faces, identical to the Steane code.',
    used: 'Transversal Clifford gates, trapped-ion QEC experiments with the Steane code, and code switching for magic.',
    w: ['Color_code', 'Steane_code'], ax: ['quant-ph/0605138'], x: [['Error Correction Zoo: color code', 'https://errorcorrectionzoo.org/c/color']], rel: ['stabilizer-tableau', 'surface-code-patch'],
    draw: () => { const A = [210, 50], B = [70, 290], Cc = [350, 290], m = (p, q) => [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2], O = [(A[0] + B[0] + Cc[0]) / 3, (A[1] + B[1] + Cc[1]) / 3]; const AB = m(A, B), BC = m(B, Cc), CA = m(Cc, A); let s = Q.title(420, 'Distance-3 color code (Steane code)');
      s += Q.poly([A, CA, O, AB], '#f2b8b0', '#fff', 2) + Q.poly([B, AB, O, BC], '#c9e8c0', '#fff', 2) + Q.poly([Cc, BC, O, CA], '#b8cdf2', '#fff', 2);
      [A, B, Cc, AB, BC, CA, O].forEach((p, i) => s += Q.circ(...p, 11, '#fff', C.ink, 1.6) + Q.text(...p, String(i + 1), { size: 10.5, w: 700 }));
      s += Q.text(210, 325, 'each colored face: one X and one Z stabilizer of weight 4', { size: 11, c: C.mute }); return Q.svg(420, 335, s); } });

  V({ id: 'floquet-code', n: 233, cat: 'qec', dom: 'theory', form: 'diagram', name: 'Floquet (honeycomb) code diagram',
    what: 'The honeycomb Floquet code (Hastings and Haah) measures only two-qubit Pauli checks on the edges of a honeycomb lattice, cycling through the three edge types in a fixed period. The instantaneous stabilizer group changes every round, and logical information is preserved by this dynamics.',
    read: 'Edges are colored by type (as in Kitaev\'s honeycomb model: XX, YY and ZZ checks on the three edge orientations). Each round measures one color. Only weight-2 measurements are needed, which suits architectures with native two-qubit parity measurements such as Majorana-based qubits.',
    ex: 'A patch of honeycomb lattice with edges colored by the three check types and the measurement sequence XX, YY, ZZ, XX, ....',
    used: 'Floquet and dynamical codes, measurement-only quantum computing, and Majorana hardware proposals.',
    w: ['Kitaev_honeycomb_model'], ax: ['2107.02194'], rel: ['surface-code-patch', 'color-code'],
    draw: () => { let s = Q.title(460, 'Honeycomb lattice with three check types'); const R = 32, cols = [C.red, C.green, C.blue]; const E = new Map(), Vt = new Map(); const key = p => p.map(v => Math.round(v)).join(',');
      for (let r = 0; r < 4; r++) for (let c = 0; c < 5; c++) { const cx = 70 + c * R * Math.sqrt(3) + (r % 2) * R * Math.sqrt(3) / 2, cy = 70 + r * R * 1.5; const h = [0, 1, 2, 3, 4, 5].map(k => [cx + R * Math.cos(PI / 6 + k * PI / 3 - PI / 2 + PI / 2), cy + R * Math.sin(PI / 6 + k * PI / 3)]); h.forEach((p, k) => { const q = h[(k + 1) % 6]; Vt.set(key(p), p); const ang = Math.round((Math.atan2(q[1] - p[1], q[0] - p[0]) * 180 / PI + 360) % 180); E.set([key(p), key(q)].sort().join('|'), [p, q, ang]); }); }
      const typ = a => a === 90 ? 0 : (a === 30 ? 1 : 2); E.forEach(([p, q, a]) => s += Q.line(...p, ...q, cols[typ(a)], 4)); Vt.forEach(p => s += Q.circ(...p, 5, '#fff', C.ink, 1.2));
      s += Q.text(230, 300, 'red: XX, green: YY, blue: ZZ checks; rounds cycle XX → YY → ZZ', { size: 11, c: C.mute }); return Q.svg(460, 312, s); } });

  V({ id: 'check-matrix', n: 234, cat: 'qec', dom: 'theory', form: 'matrix', name: 'Binary symplectic check-matrix plot',
    what: 'Pauli operators on n qubits can be written as binary vectors (x | z) of length 2n, with X ↔ (1|0), Z ↔ (0|1), Y ↔ (1|1). A stabilizer code is then a binary matrix [H_X | H_Z], and two operators commute exactly when their symplectic inner product x·z′ + z·x′ is 0 mod 2.',
    read: 'Left block: X parts, right block: Z parts. Linear algebra over GF(2) on this matrix finds logical operators, checks commutation, and computes code parameters, which is how stabilizer simulators work.',
    ex: 'The [[5,1,3]] perfect code with generators XZZXI, IXZZX, XIXZZ and ZXIXZ, shown as a 4 × 10 binary matrix. Every pair of rows has symplectic product 0 (verified).',
    used: 'Stabilizer formalism (Gottesman), code search and analysis software, and teaching.',
    w: ['Stabilizer_code', 'Five-qubit_error_correcting_code'], ax: ['quant-ph/9705052'], rel: ['stabilizer-tableau', 'pauli-frustration'],
    draw: () => { const G = ['XZZXI', 'IXZZX', 'XIXZZ', 'ZXIXZ']; const M = G.map(g => [...[...g].map(p => (p === 'X' || p === 'Y') ? 1 : 0), ...[...g].map(p => (p === 'Z' || p === 'Y') ? 1 : 0)]);
      let ok = true; for (let a = 0; a < 4; a++) for (let b = 0; b < 4; b++) { let sp = 0; for (let k = 0; k < 5; k++) sp += M[a][k] * M[b][5 + k] + M[a][5 + k] * M[b][k]; if (sp % 2) ok = false; }
      let s = Q.title(480, '[[5,1,3]] code as [H_X | H_Z]' + (ok ? ' (rows commute)' : '')); M.forEach((r, i) => { s += Q.text(70, 64 + i * 40, G[i], { size: 12, a: 'end', mono: true }); r.forEach((b, j) => s += Q.rect(85 + j * 36 + (j >= 5 ? 12 : 0), 46 + i * 40, 34, 36, b ? (j < 5 ? C.xrs : C.blue) : '#f4f6f8', '#fff', 1, 3) + Q.text(102 + j * 36 + (j >= 5 ? 12 : 0), 64 + i * 40, String(b), { size: 13, w: 700, c: b ? '#fff' : '#a9b2bc' })); });
      s += Q.text(175, 222, 'X part', { size: 11.5, c: C.xrs, w: 700 }) + Q.text(367, 222, 'Z part', { size: 11.5, c: C.blue, w: 700 }); return Q.svg(480, 240, s); } });

  V({ id: 'pauli-frustration', n: 235, cat: 'qec', dom: 'theory', form: 'graph', name: 'Pauli frustration (anticommutation) graph',
    what: 'Given a set of Pauli operators, for example the terms of a Hamiltonian, the frustration graph has one vertex per operator and an edge whenever two operators anticommute. Its structure decides measurement groupings, free-fermion solvability and classical simulability.',
    read: 'Independent sets are groups of commuting terms that can be measured together. Line graphs and claw-free graphs signal free-fermion solutions. Coloring the complement graph gives measurement schedules for VQE.',
    ex: 'The transverse-field Ising chain on three qubits, H = Z₁Z₂ + Z₂Z₃ + X₁ + X₂ + X₃, with anticommutation computed by the symplectic product. The graph is the path X₁, Z₁Z₂, X₂, Z₂Z₃, X₃, with edges only between consecutive terms.',
    used: 'Measurement grouping in VQE, free-fermion structure detection (Chapman and Flammia), and Hamiltonian simulation analysis.',
    w: ['Pauli_group'], ax: ['2003.05465'], rel: ['check-matrix', 'paulivec'],
    draw: () => { const T = ['ZZI', 'IZZ', 'XII', 'IXI', 'IIX'], lab = ['Z₁Z₂', 'Z₂Z₃', 'X₁', 'X₂', 'X₃']; const anti = (a, b) => { let c = 0; for (let k = 0; k < 3; k++) if (a[k] !== 'I' && b[k] !== 'I' && a[k] !== b[k]) c++; return c % 2 === 1; };
      const pos = { 2: [60, 150], 0: [150, 90], 3: [240, 150], 1: [330, 90], 4: [420, 150] }; const N = T.map((t, i) => ({ id: i, x: pos[i][0], y: pos[i][1], label: lab[i], r: 24, fill: t.includes('Z') ? '#b8cdf2' : '#f2b8b0', ls: 12, lw: 700 })); const E = []; for (let a = 0; a < 5; a++) for (let b = a + 1; b < 5; b++) if (anti(T[a], T[b])) E.push([a, b, { c: C.ink, w: 2 }]);
      return Q.svg(480, 240, Q.title(480, 'Frustration graph of the 3-site transverse-field Ising model') + Q.graph(N, E) + Q.text(240, 215, 'edges join anticommuting terms (' + E.length + ' edges found)', { size: 11, c: C.mute })); } });

  V({ id: 'hook-error', n: 236, cat: 'qec', dom: 'computing', form: 'diagram', name: 'Hook-error diagram',
    what: 'In syndrome extraction a single fault on the ancilla partway through the sequence of CNOTs spreads to several data qubits. Such hook errors can reduce the effective distance if they line up with a logical operator, so the CNOT order is chosen to make hooks perpendicular to the logical operators they could extend.',
    read: 'Numbers give the CNOT order on a weight-4 X check. A fault after the second CNOT propagates to data qubits 3 and 4. With the standard "N" (or "Z") ordering in the rotated surface code, these two-qubit hooks are oriented so that they do not shorten the logical operators of the same type.',
    ex: 'A weight-4 X plaquette with CNOT order 1 to 4 and the hook produced by an ancilla X fault after step 2.',
    used: 'Designing syndrome-extraction circuits, flag qubits (Chao and Reichardt), and circuit-level distance analysis.',
    w: ['Surface_code'], ax: ['1208.0928', '1705.02329'], rel: ['fault-diagram', 'surface-code-patch'],
    draw: () => { let s = Q.title(460, 'Hook error in an X-check circuit'); const P = [[90, 80], [190, 80], [90, 180], [190, 180]]; s += Q.rect(90, 80, 100, 100, '#f2b8b0', '#fff', 2) + Q.circ(140, 130, 9, C.xrs, '#fff', 1.4);
      P.forEach((p, i) => s += Q.circ(...p, 13, i >= 2 ? '#fde6d6' : '#fff', i >= 2 ? C.red : C.ink, 1.6) + Q.text(...p, String(i + 1), { size: 11, w: 700 })); s += Q.path('M90 80 L190 80 L90 180 L190 180', C.amber, 'none', 1.6, 'stroke-dasharray="5 3"') + Q.text(140, 215, 'CNOT order 1 → 2 → 3 → 4', { size: 11 });
      const c = Q.circuit(5, [{ t: 'cx', c: 4, q: 0 }, { t: 'cx', c: 4, q: 1 }, { t: 'g', q: 4, s: 'E', fill: '#fbe7e3' }, { t: 'cx', c: 4, q: 2 }, { t: 'cx', c: 4, q: 3 }], { raw: true, labels: ['d1', 'd2', 'd3', 'd4', 'anc'], dx: 40, dy: 34, x0: 40, y0: 50 });
      s += `<g transform="translate(240,0)">${c.s}</g>` + Q.text(345, 245, 'ancilla fault E after step 2 spreads to d3, d4', { size: 10.5, c: C.red }); return Q.svg(470, 260, s); } });

  V({ id: 'fault-diagram', n: 237, cat: 'qec', dom: 'computing', form: 'diagram', name: 'Fault and circuit-level noise diagram',
    what: 'A circuit-level noise diagram marks the locations in a syndrome-extraction circuit where faults can occur (after each gate, during idling, at preparation and measurement) and traces how a fault propagates through later gates to flip measurement outcomes.',
    read: 'Stars are fault locations. Arrows follow propagation: an X error on a data qubit before a CNOT that targets the ancilla copies onto the ancilla and flips its Z-measurement. Counting which faults flip which detectors builds the detector error model used by decoders.',
    ex: 'A ZZ parity check of two data qubits with one ancilla, showing a data X fault before the first CNOT that flips the ancilla measurement, and a measurement fault location.',
    used: 'Circuit-level QEC simulation (Stim), fault-tolerance proofs, and decoder construction.',
    w: ['Fault_tolerance', 'Quantum_error_correction'], ax: ['2103.02202'], x: [['Stim on GitHub', 'https://github.com/quantumlib/Stim']], rel: ['hook-error', 'spacetime-qec', 'detector-slice'],
    draw: () => { const c = Q.circuit(3, [{ t: 'cx', c: 0, q: 2, col: 1 }, { t: 'cx', c: 1, q: 2, col: 2 }, { t: 'm', q: 2, col: 3 }], { raw: true, labels: ['d1', 'd2', 'anc |0⟩'], dx: 90, x0: 80, y0: 75 }); let s = Q.title(460, 'Fault locations in a ZZ parity check') + c.s;
      const star = (x, y, col) => Q.text(x, y, '★', { size: 18, c: col }); s += star(c.X(.5), c.Yq(0) - 18, C.red) + Q.text(c.X(.5), c.Yq(0) - 34, 'X fault', { size: 10.5, c: C.red }) + Q.path(`M${c.X(.5)} ${c.Yq(0) + 4}L${c.X(1) - 6} ${c.Yq(0)}L${c.X(1) - 6} ${c.Yq(2) - 14}L${c.X(3) - 18} ${c.Yq(2) - 14}`, C.red, 'none', 2, 'stroke-dasharray="5 3"') + star(c.X(3), c.Yq(2) + 30, C.violet) + Q.text(c.X(3), c.Yq(2) + 46, 'measurement fault', { size: 10.5, c: C.violet }) + Q.text(c.X(2), c.Yq(2) - 26, 'flips outcome', { size: 10.5, c: C.red });
      return Q.svg(460, 230, s); } });

  V({ id: 'detector-slice', n: 238, cat: 'qec', dom: 'computing', form: 'diagram', name: 'Detector-slice and timeslice diagrams',
    what: 'Tools such as Stim and Crumble draw circuits as a sequence of time slices of the qubit layout, and can color each slice by the Pauli "detecting region" of a detector: the set of locations where an error would flip that detector.',
    read: 'Each panel is one tick of the circuit. Colored qubits are where a single Pauli error of the shown type would trigger the selected detector. Following a detector across slices shows it spreading from data qubits into the ancilla and back, which helps debug circuits and noise models.',
    ex: 'A schematic of a single Z-type detector of a distance-3 surface code across four ticks of the syndrome-extraction circuit: it begins on the four data qubits of its plaquette and collapses onto the measure qubit at readout.',
    used: 'Stim\'s diagram command (timeslice and detector-slice SVGs), Crumble, and QEC circuit debugging.',
    w: ['Surface_code'], ax: ['2103.02202'], x: [['Stim on GitHub', 'https://github.com/quantumlib/Stim'], ['Crumble', 'https://algassert.com/crumble']], rel: ['decoding-graph', 'fault-diagram', 'syndrome-spacetime'],
    draw: () => { let s = Q.title(560, 'One Z detector across four ticks (schematic)'); const ticks = [[[0, 0], [1, 0], [0, 1], [1, 1]], [[1, 0], [0, 1], [1, 1], 'a'], [[0, 1], [1, 1], 'a'], ['a']];
      ticks.forEach((act, t) => { const ox = 25 + t * 135, oy = 60, sc = 45; for (let i = 0; i < 3; i++) for (let j = 0; j < 3; j++) { const on = act.some(a => a !== 'a' && a[0] === i && a[1] === j); s += Q.circ(ox + i * sc + 15, oy + j * sc + 15, 9, on ? C.blue : '#fff', on ? C.blue : C.mute, 1.4); } const an = act.includes('a'); s += Q.circ(ox + 37.5, oy + 37.5, 7, an ? C.blue : '#eef1f4', C.blue, 1.4) + Q.text(ox + 60, oy + 150, 'tick ' + (t + 1), { size: 11.5, w: 700 }); });
      s += Q.text(280, 240, 'blue: locations where an X error would flip this detector', { size: 11, c: C.mute }); return Q.svg(560, 255, s); } });

  V({ id: 'random-bond-ising', n: 239, cat: 'qec', dom: 'theory', form: 'plot', name: 'Random-bond Ising mapping and code-capacity phase diagram',
    what: 'Dennis, Kitaev, Landahl and Preskill mapped optimal decoding of the toric code with independent bit flips (probability p) onto the random-bond Ising model (RBIM) with antiferromagnetic bond probability p. The code threshold equals the point where the Nishimori line meets the ferromagnetic phase boundary.',
    read: 'The ordered (ferromagnetic) phase corresponds to successful decoding. The Nishimori line, e^{−2/T} = p/(1 − p), is where the statistical model matches optimal decoding. It meets the boundary near p ≈ 0.109, the optimal code-capacity threshold for bit-flip noise.',
    ex: 'The exact Nishimori line together with a schematic phase boundary running from the pure Ising critical point T_c = 2/ln(1 + √2) ≈ 2.269 at p = 0 through the Nishimori point (0.109, 0.954) to p ≈ 0.104 at T = 0.',
    used: 'Threshold theory, statistical-mechanics mappings of decoders, and comparisons of optimal versus matching decoders.',
    w: ['Ising_model', 'Toric_code'], ax: ['quant-ph/0110143'], rel: ['threshold-plot', 'toric-code'],
    draw: () => { const Tc = 2 / Math.log(1 + Math.SQRT2), pN = .109, TN = 2 / Math.log((1 - pN) / pN); const boundary = [[0, Tc], [.03, 2.05], [.06, 1.7], [.09, 1.25], [pN, TN], [.106, .5], [.104, 0]];
      return Q.plot({ title: 'RBIM phase diagram and the Nishimori line', x: [0, .16], y: [0, 2.6], xl: 'bit-flip probability p', yl: 'temperature T', series: [{ pts: boundary, c: C.ink, label: 'phase boundary (schematic)' }, { pts: Q.range(.005, .16, 100).map(p => [p, 2 / Math.log((1 - p) / p)]), c: C.red, dash: '6 4', label: 'Nishimori line (exact)' }], legX: 270, legY: 40, notes: [[.035, .7, 'ordered: decoding succeeds', { w: 700, c: C.blue }], [pN + .004, TN + .14, 'p ≈ 0.109', { a: 'start', size: 10.5 }]], extra: A => Q.circ(A.X(pN), A.Y(TN), 5, C.red, '#fff', 1.2) }); } });

  V({ id: 'magic-factory', n: 240, cat: 'qec', dom: 'computing', form: 'plot', name: 'Magic-state distillation and T-factory plot',
    what: 'Fault-tolerant T gates consume magic states, which are produced by distillation factories. In the Bravyi-Kitaev 15-to-1 protocol, 15 noisy T states with error p yield one state with error about 35p³. Concatenating rounds reduces the error doubly exponentially, at a cost in qubits and time.',
    read: 'Curves below the diagonal improve the input. The steep cubic suppression explains why one or two rounds usually suffice. Factory layouts (Litinski) trade footprint against output rate and are a major part of resource estimates.',
    ex: 'Output error versus input error for one round (35p³) and two rounds (35(35p³)³) of 15-to-1 distillation, using the leading-order formula.',
    used: 'Resource estimation for fault-tolerant algorithms, factory design, and comparisons with magic-state cultivation.',
    w: ['Magic_state_distillation'], ax: ['quant-ph/0403025', '1905.06903'], rel: ['stabilizer-polytope', 'resource-estimation', 'lattice-surgery'],
    draw: () => { const ps = Q.range(-4, -1.3, 100).map(x => Math.pow(10, x)); return Q.plot({ title: '15-to-1 distillation (leading order)', x: [1e-4, .05], y: [1e-30, 1], logx: true, logy: true, yt: [1e-30, 1e-25, 1e-20, 1e-15, 1e-10, 1e-5, 1], xl: 'input error p', yl: 'output error', series: [{ pts: ps.map(p => [p, p]), c: C.mute, dash: '5 4', label: 'no distillation' }, { pts: ps.map(p => [p, 35 * p ** 3]), c: C.blue, label: '1 round: 35p³' }, { pts: ps.map(p => [p, 35 * (35 * p ** 3) ** 3]), c: C.red, label: '2 rounds' }], legX: 290, legY: 220 }); } });

  V({ id: 'clifford-hierarchy', n: 241, cat: 'qec', dom: 'theory', form: 'diagram', name: 'Clifford hierarchy diagram',
    what: 'The Clifford hierarchy (Gottesman and Chuang) is defined recursively: level 1 is the Pauli group, and level k + 1 contains the unitaries that map Paulis into level k under conjugation. Level 2 is the Clifford group. Higher levels are not groups but contain important non-Clifford gates.',
    read: 'Nested regions grow outward. Clifford gates (H, S, CNOT) are efficient to simulate classically (Gottesman-Knill) and are often transversal; adding any level-3 gate such as T or CCZ makes the gate set universal. Gate teleportation implements level-(k+1) gates using level-k corrections.',
    ex: 'Levels 1 to 4 with representative gates: Paulis; H, S, CNOT; T, CCZ, Toffoli; and √T (the π/8 rotation of level 4).',
    used: 'Fault-tolerant gate design, transversal gate theorems (Eastin-Knill, Bravyi-König), and magic-state theory.',
    w: ['Clifford_gates', 'Gottesman%E2%80%93Knill_theorem'], ax: ['quant-ph/9908010'], rel: ['magic-factory', 'stabilizer-polytope'],
    draw: () => { const W = 460, H = 320; let s = Q.title(W, 'Clifford hierarchy'); [[195, 'C₄', '√T = diag(1, e^{iπ/8})', C.violet], [150, 'C₃', 'T, CCZ, Toffoli', C.red], [105, 'C₂ (Clifford group)', 'H, S, CNOT, CZ', C.blue], [55, 'C₁ (Pauli group)', 'I, X, Y, Z', C.teal]].forEach(([r, l, g, c]) => s += Q.path(`M${230 - r} 300A${r} ${r * 1.25} 0 0 1 ${230 + r} 300Z`, c, c + '18', 1.6) + Q.text(230, 300 - r * 1.25 + 18, l, { size: 12, w: 700, c }) + Q.text(230, 300 - r * 1.25 + 34, g.replace('e^{iπ/8}', 'e^iπ/8'), { size: 11 }));
      return Q.svg(W, H, s); } });

  V({ id: 'code-parameters', n: 242, cat: 'qec', dom: 'theory', form: 'plot', name: 'Code-parameter plot with quantum bounds',
    what: 'A plot of code rate k/n against relative distance d/n, with known quantum codes as points and theoretical bounds as curves. It shows how far existing codes are from the limits of what is possible.',
    read: 'The quantum Singleton bound k/n ≤ 1 − 2d/n and the (nondegenerate) quantum Hamming bound k/n ≤ 1 − (δ/2)log₂3 − h(δ/2) cap achievable codes from above; the quantum Gilbert-Varshamov bound k/n ≥ 1 − δ log₂3 − h(δ) shows good codes exist below. Small named codes appear as points; surface codes have k = 1 and fall toward the origin as they grow.',
    ex: 'Asymptotic bounds plotted against δ = d/n with points for [[5,1,3]], [[7,1,3]], [[9,1,3]], [[23,1,7]], [[4,2,2]] and the d = 5 rotated surface code [[25,1,5]].',
    used: 'Code design, comparing quantum LDPC codes with surface codes, and teaching quantum coding theory.',
    w: ['Quantum_Hamming_bound', 'Quantum_Singleton_bound'], x: [['Error Correction Zoo', 'https://errorcorrectionzoo.org']], rel: ['stabilizer-tableau', 'tanner-graph'],
    draw: () => { const h2 = Q.h2, l3 = Math.log2(3), ds = Q.range(0, .5, 200); const codes = [[5, 1, 3], [7, 1, 3], [9, 1, 3], [23, 1, 7], [4, 2, 2], [25, 1, 5]];
      return Q.plot({ title: 'Rate vs relative distance', x: [0, .5], y: [0, 1], xl: 'relative distance δ = d/n', yl: 'rate k/n', series: [{ pts: ds.map(d => [d, Math.max(0, 1 - 2 * d)]), c: C.red, label: 'quantum Singleton' }, { pts: ds.map(d => [d, Math.max(0, 1 - d / 2 * l3 - h2(d / 2))]), c: C.amber, label: 'quantum Hamming' }, { pts: ds.map(d => [d, Math.max(0, 1 - d * l3 - h2(d))]), c: C.blue, label: 'Gilbert-Varshamov' }, { pts: codes.map(([n, k, d]) => [d / n, k / n]), c: C.ink, w: 0, mk: 4.5 }], legX: 290, legY: 40, extra: A => codes.map(([n, k, d]) => Q.text(A.X(d / n) + 6, A.Y(k / n) - 9, `[[${n},${k},${d}]]`, { size: 10, a: 'start' })).join('') }); } });
})();
