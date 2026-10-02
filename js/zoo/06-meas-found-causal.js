(function () {
  const { col: C } = Q; const PI = Math.PI, box = Q.box;

  /* ---------------- measurement ---------------- */
  V({ id: 'naimark-dilation', n: 177, cat: 'meas', dom: 'theory', form: 'diagram', name: 'Naimark dilation diagram',
    what: 'Naimark\'s theorem says every POVM {Eᵢ} on a system can be implemented as a projective measurement on a larger space: attach an ancilla, apply a joint unitary, and measure projectively. The diagram shows that construction as a circuit.',
    read: 'The ancilla starts in a fixed state, U couples it to the system, and the projective measurement outcome i occurs with probability Tr(ρEᵢ), where Eᵢ = ⟨0|U†(I ⊗ |i⟩⟨i|)U|0⟩ on the system.',
    ex: 'The trine POVM on a qubit, whose three elements are (2/3)|ψₖ⟩⟨ψₖ| for states at 120° on a great circle, realized with one ancilla qubit and a two-qubit projective measurement with three used outcomes.',
    used: 'Implementing generalized measurements in photonics and superconducting circuits, proofs in quantum information, and unambiguous state discrimination.',
    w: ['POVM', 'Naimark%27s_dilation_theorem'], rel: ['stinespring-dilation', 'povm-bloch'],
    draw: () => { const W = 460, H = 220; let s = Q.title(W, 'Naimark dilation of a POVM'); s += Q.line(50, 80, 330, 80, C.ink, 1.6) + Q.line(50, 150, 330, 150, C.ink, 1.6) + Q.text(42, 80, 'ρ', { size: 14, a: 'end', it: true }) + Q.text(42, 150, '|0⟩_anc', { size: 12, a: 'end' });
      s += Q.rect(150, 55, 80, 120, '#f3ecfb', C.violet, 1.6, 6) + Q.text(190, 115, 'U', { size: 18, w: 700, it: true }) + Q.rect(300, 55, 70, 120, '#f1f3f5', C.ink, 1.4, 6) + Q.text(335, 108, 'proj.', { size: 11, w: 700 }) + Q.text(335, 124, 'meas.', { size: 11, w: 700 }) + Q.arrow(372, 115, 420, 115, C.ink, 1.6) + Q.text(430, 115, 'i', { size: 14, it: true, a: 'start' });
      s += Q.text(W / 2, 200, 'P(i) = Tr(ρ Eᵢ),  Eᵢ = ⟨0| U† (I ⊗ |i⟩⟨i|) U |0⟩', { size: 12, mono: true }); return Q.svg(W, H, s); } });

  V({ id: 'povm-bloch', n: 182, cat: 'meas', dom: 'theory', form: 'geometric', name: 'POVM elements on the Bloch sphere',
    what: 'Rank-one POVM elements of a qubit, Eᵢ = wᵢ|ψᵢ⟩⟨ψᵢ|, can be drawn as points (or weighted arrows) on the Bloch sphere. Completeness Σ Eᵢ = I requires the weighted Bloch vectors to sum to zero.',
    read: 'Two antipodal points is an ordinary projective measurement. The trine has three equally weighted points at 120° on a great circle. The SIC-POVM (symmetric informationally complete) has four points at the vertices of a regular tetrahedron, with pairwise overlaps |⟨ψᵢ|ψⱼ⟩|² = 1/3.',
    ex: 'The qubit SIC-POVM with Bloch vectors (0, 0, 1) and three vectors at z = −1/3 with horizontal radius √8/3 at azimuths 0, 2π/3, 4π/3, each with weight 1/2.',
    used: 'Minimal informationally complete tomography, QBism, state discrimination, and randomness certification.',
    w: ['SIC-POVM', 'POVM'], ax: ['quant-ph/0310075'], rel: ['naimark-dilation', 'mub-diagram', 'pauli-axes'],
    draw: () => { const vs = [[0, 0, 1], ...[0, 1, 2].map(k => [Math.sqrt(8) / 3 * Math.cos(2 * PI * k / 3), Math.sqrt(8) / 3 * Math.sin(2 * PI * k / 3), -1 / 3])];
      return Q.bloch({ W: 380, H: 350, poles: [], extra: P => { let s = ''; for (let a = 0; a < 4; a++) for (let b = a + 1; b < 4; b++) { const p = P(...vs[a]), q = P(...vs[b]); s += Q.line(p[0], p[1], q[0], q[1], C.teal, 1.6); } vs.forEach((v, i) => { const o = P(0, 0, 0), p = P(...v); s += Q.arrow(o[0], o[1], p[0], p[1], C.red, 2, 8) + Q.text(p[0] + 12, p[1] - 6, 'E' + (i + 1), { size: 12, w: 700, c: C.red, a: 'start' }); }); return s; } }); } });

  V({ id: 'mub-diagram', n: 183, cat: 'meas', dom: 'theory', form: 'matrix', name: 'Mutually unbiased bases diagram',
    what: 'Two orthonormal bases are mutually unbiased when every overlap |⟨aᵢ|bⱼ⟩|² equals 1/d: knowing the outcome in one basis tells you nothing about the other. A grid of overlaps between all basis vectors displays this structure.',
    read: 'Diagonal blocks are identity matrices (vectors within one basis are orthogonal). Off-diagonal blocks are flat at 1/d. In prime-power dimensions there are d + 1 MUBs; whether six-dimensional space has more than three is a famous open problem.',
    ex: 'The three qubit MUBs (Z, X and Y eigenbases): overlaps are exactly 1 or 0 within a basis and 1/2 between bases.',
    used: 'BB84 and six-state QKD, tomography, entropic uncertainty relations, and the d = 6 MUB problem.',
    w: ['Mutually_unbiased_bases'], rel: ['wootters-striation', 'pauli-axes', 'povm-bloch'],
    draw: () => { const s2 = Math.SQRT1_2; const St = [[[1, 0], [0, 0]], [[0, 0], [1, 0]], [[s2, 0], [s2, 0]], [[s2, 0], [-s2, 0]], [[s2, 0], [0, s2]], [[s2, 0], [0, -s2]]]; const L = ['0', '1', '+', '−', '+i', '−i'];
      const M = St.map(a => St.map(b => Q.cx.abs2(Q.cx.add(Q.cx.mul(Q.cx.conj(a[0]), b[0]), Q.cx.mul(Q.cx.conj(a[1]), b[1])))));
      return Q.heat({ M, vmin: 0, vmax: 1, rl: L.map(l => '|' + l + '⟩'), cl: L.map(l => '|' + l + '⟩'), vals: v => v.toFixed(2).replace(/\.?0+$/, '') || '0', vc: v => v > .7 ? '#222' : '#fff', title: 'Overlaps |⟨a|b⟩|² for the three qubit MUBs', cblab: 'overlap', W: 440, H: 380 }); } });

  V({ id: 'helstrom-geometry', n: 184, cat: 'meas', dom: 'theory', form: 'plot', name: 'Helstrom state-discrimination plot',
    what: 'The Helstrom bound gives the minimum error probability for telling apart two known states with prior probabilities p₀ and p₁: P_err = (1 − ‖p₀ρ₀ − p₁ρ₁‖₁)/2. For pure states this becomes (1 − √(1 − 4p₀p₁|⟨ψ₀|ψ₁⟩|²))/2.',
    read: 'Orthogonal states (overlap 0) are perfectly distinguishable. Identical states force guessing with the larger prior. The optimal measurement projects onto the eigenvectors of p₀ρ₀ − p₁ρ₁, which on the Bloch sphere lie symmetrically around the two states.',
    ex: 'Exact minimum error probability for pure states versus their overlap |⟨ψ₀|ψ₁⟩|², for equal priors and for priors 0.7 and 0.3.',
    used: 'Quantum hypothesis testing, optical communication receivers (Kennedy and Dolinar receivers), and quantum metrology and cryptography.',
    w: ['Helstrom_measurement', 'Quantum_state_discrimination'], rel: ['trace-distance-geometry', 'holevo-plot'],
    draw: () => { const os = Q.range(0, 1, 101), Pe = (p, o) => (1 - Math.sqrt(1 - 4 * p * (1 - p) * o)) / 2; return Q.plot({ title: 'Helstrom minimum error for two pure states', x: [0, 1], y: [0, .52], xl: 'overlap |⟨ψ₀|ψ₁⟩|²', yl: 'minimum error probability', series: [{ pts: os.map(o => [o, Pe(.5, o)]), c: C.blue, label: 'p₀ = p₁ = 0.5' }, { pts: os.map(o => [o, Pe(.7, o)]), c: C.red, label: 'p₀ = 0.7' }], legX: 70, legY: 40 }); } });

  V({ id: 'trace-distance-geometry', n: 185, cat: 'meas', dom: 'theory', form: 'geometric', name: 'Trace distance and fidelity geometry',
    what: 'For qubits, distance measures have simple geometric meanings in the Bloch ball. The trace distance D(ρ, σ) = ½‖ρ − σ‖₁ equals half the Euclidean distance between Bloch vectors. For pure states the fidelity is |⟨ψ|φ⟩|² = cos²(θ/2), where θ is the angle between the Bloch vectors, and θ/2 is the Fubini-Study distance.',
    read: 'Chord length gives trace distance, the angle at the center gives fidelity and the Fubini-Study angle. Trace distance bounds how well the states can be distinguished in a single shot, and it never increases under quantum channels.',
    ex: 'Two pure states at Bloch angle θ = 100°: trace distance sin(50°) ≈ 0.766, fidelity cos²(50°) ≈ 0.413, Fubini-Study distance 50°. A mixed state inside the ball illustrates the general case.',
    used: 'Comparing states in tomography, defining error thresholds, continuity bounds, and quantum metrology (Bures and Fubini-Study metrics).',
    w: ['Trace_distance', 'Fidelity_of_quantum_states', 'Fubini%E2%80%93Study_metric'], rel: ['helstrom-geometry', 'bloch-ball'],
    draw: () => { const W = 440, H = 340, cx = 190, cy = 180, R = 130, a1 = 70 * PI / 180, a2 = a1 + 100 * PI / 180; let s = Q.title(W, 'Distances in a Bloch-ball cross-section');
      s += Q.circ(cx, cy, R, '#f3f6fb', C.mute, 1.2); const p = [cx + R * Math.cos(a1), cy - R * Math.sin(a1)], q = [cx + R * Math.cos(a2), cy - R * Math.sin(a2)];
      s += Q.line(cx, cy, ...p, C.blue, 2) + Q.line(cx, cy, ...q, C.red, 2) + Q.line(...p, ...q, C.amber, 2.6) + Q.circ(...p, 5, C.blue) + Q.circ(...q, 5, C.red) + Q.text(p[0] + 10, p[1] - 6, 'ψ', { size: 14, it: true, a: 'start' }) + Q.text(q[0] - 10, q[1] - 6, 'φ', { size: 14, it: true, a: 'end' });
      s += Q.path(`M${Q.n2(cx + 30 * Math.cos(a1))} ${Q.n2(cy - 30 * Math.sin(a1))}A30 30 0 0 0 ${Q.n2(cx + 30 * Math.cos(a2))} ${Q.n2(cy - 30 * Math.sin(a2))}`, C.ink, 'none', 1.3) + Q.text(cx + 4, cy - 42, 'θ = 100°', { size: 11 });
      s += Q.circ(cx + 50, cy + 60, 5, C.teal) + Q.text(cx + 58, cy + 72, 'mixed σ', { size: 11, a: 'start', c: C.teal });
      s += Q.text(340, 120, 'D = ½ |r − s|', { size: 12, a: 'start', w: 700, c: C.amber }).replace('340', '330') + Q.text(330, 145, '= sin(θ/2) ≈ 0.766', { size: 11.5, a: 'start' }) + Q.text(330, 180, 'F = cos²(θ/2)', { size: 12, a: 'start', w: 700 }) + Q.text(330, 205, '≈ 0.413', { size: 11.5, a: 'start' }); return Q.svg(W, H, s); } });

  V({ id: 'readout-confusion', n: 186, cat: 'meas', dom: 'hardware', form: 'matrix', name: 'Readout assignment (confusion) matrix plot',
    what: 'The assignment matrix A has entries A_ij = P(measured i | prepared j). It is obtained by preparing each basis state many times and recording the outcome histogram, and it summarizes classical readout errors.',
    read: 'A perfect readout gives the identity. Off-diagonal entries are misassignments; asymmetry usually reflects T1 decay during readout (|1⟩ read as |0⟩ more often than the reverse). Inverting or regularizing A is the basis of readout error mitigation.',
    ex: 'A two-qubit assignment matrix built as the tensor product of single-qubit matrices with P(0|0) = 0.98, P(1|1) = 0.95 (qubit 0) and P(0|0) = 0.97, P(1|1) = 0.93 (qubit 1), illustrative values typical of superconducting devices.',
    used: 'Measurement error mitigation (for example M3 and matrix-free methods), device characterization, and benchmarking readout upgrades.',
    w: ['Confusion_matrix'], ax: ['2108.12518'], rel: ['iq-plane', 'measurement-histogram'],
    draw: () => { const a = [[.98, .05], [.02, .95]], b = [[.97, .07], [.03, .93]]; const M = [0, 1, 2, 3].map(i => [0, 1, 2, 3].map(j => b[i >> 1][j >> 1] * a[i & 1][j & 1])); const L = ['00', '01', '10', '11'];
      return Q.heat({ M, vmin: 0, vmax: 1, rl: L, cl: L, mono: true, vals: v => v.toFixed(3), vc: v => v > .6 ? '#222' : '#fff', xl: 'prepared state', yl: 'measured state', title: 'Two-qubit assignment matrix', W: 440, H: 380 }); } });

  /* ---------------- foundations ---------------- */
  V({ id: 'bell-test-setup', n: 187, cat: 'found', dom: 'theory', form: 'diagram', name: 'Bell-test setup diagram',
    what: 'A Bell test diagram shows a source sending systems to two separated parties, each choosing a measurement setting (x for Alice, y for Bob) and getting an outcome (a and b). The statistics P(ab|xy) are then tested against local hidden-variable models.',
    read: 'Boxes are treated as black boxes with inputs and outputs, which is the device-independent view. For the CHSH test with the singlet, the optimal settings are Alice at 0° and 90° and Bob at 45° and 135° (Bloch-sphere angles), giving S = 2√2.',
    ex: 'A CHSH experiment with the measurement directions drawn in the plane for each party.',
    used: 'Loophole-free Bell tests, device-independent QKD and randomness, and teaching nonlocality.',
    w: ['Bell_test', 'CHSH_inequality'], ax: ['1303.2849'], rel: ['local-polytope', 'pr-box', 'werner-line'],
    draw: () => { const W = 520, H = 280; let s = Q.title(W, 'CHSH Bell test'); s += Q.rect(70, 90, 110, 80, '#e6edfb', C.blue, 1.6, 6) + Q.text(125, 130, 'Alice', { size: 13, w: 700 }) + Q.rect(340, 90, 110, 80, '#fbe7e3', C.red, 1.6, 6) + Q.text(395, 130, 'Bob', { size: 13, w: 700 });
      s += Q.circ(260, 130, 16, '#fff', C.ink, 1.6) + Q.text(260, 130, 'S', { size: 12, w: 700 }) + Q.arrow(244, 130, 182, 130, C.ink, 1.4) + Q.arrow(276, 130, 338, 130, C.ink, 1.4) + Q.text(260, 104, 'singlet source', { size: 10.5, c: C.mute });
      s += Q.arrow(125, 50, 125, 88, C.ink, 1.4) + Q.text(125, 42, 'x ∈ {0,1}', { size: 11 }) + Q.arrow(125, 172, 125, 205, C.ink, 1.4) + Q.text(125, 216, 'a = ±1', { size: 11 }) + Q.arrow(395, 50, 395, 88, C.ink, 1.4) + Q.text(395, 42, 'y ∈ {0,1}', { size: 11 }) + Q.arrow(395, 172, 395, 205, C.ink, 1.4) + Q.text(395, 216, 'b = ±1', { size: 11 });
      const dial = (cx, cy, angs, c, labs) => { let t = Q.circ(cx, cy, 22, 'none', C.grid, 1); angs.forEach((a, i) => { t += Q.arrow(cx, cy, cx + 22 * Math.cos(a), cy - 22 * Math.sin(a), c, 1.6, 5) + Q.text(cx + 34 * Math.cos(a), cy - 34 * Math.sin(a), labs[i], { size: 9.5 }); }); return t; };
      s += dial(60, 245, [0, PI / 2], C.blue, ['0°', '90°']) + dial(460, 245, [PI / 4, 3 * PI / 4], C.red, ['45°', '135°']);
      s += Q.text(260, 250, 'S = ⟨a₀b₀⟩ + ⟨a₀b₁⟩ + ⟨a₁b₀⟩ − ⟨a₁b₁⟩', { size: 11.5, mono: true }) + Q.text(260, 268, 'local ≤ 2, quantum ≤ 2√2', { size: 11 }); return Q.svg(W, H + 5, s); } });

  V({ id: 'local-polytope', n: 188, cat: 'found', dom: 'theory', form: 'geometric', name: 'Local polytope, quantum set and no-signaling polytope',
    what: 'In a Bell scenario the possible correlations P(ab|xy) form three nested convex sets: the local polytope L (explainable by shared randomness), the quantum set Q (achievable with quantum states and measurements), and the no-signaling polytope NS. L ⊂ Q ⊂ NS, with strict inclusions.',
    read: 'Facets of L are Bell inequalities. The quantum set is convex but not a polytope, with curved boundary. Along the CHSH direction the three sets reach S = 2, 2√2 (Tsirelson\'s bound) and 4 (the PR box).',
    ex: 'A schematic two-dimensional slice of the three sets, plus an exact one-dimensional scale of CHSH values.',
    used: 'Bell nonlocality theory (Brunner et al.), device-independent protocols, and studies of why quantum theory is not maximally nonlocal.',
    w: ['Tsirelson%27s_bound', 'Bell%27s_theorem'], ax: ['1303.2849'], rel: ['npa-hierarchy', 'pr-box', 'bell-test-setup'],
    draw: () => { const W = 500, H = 330; let s = Q.title(W, 'L ⊂ Q ⊂ NS (schematic slice)'); const cx = 170, cy = 175;
      s += Q.poly([[cx, cy - 135], [cx + 135, cy], [cx, cy + 135], [cx - 135, cy]], '#f6dcd6', C.red, 1.5) + Q.circ(cx, cy, 95, '#dfe7fa', C.blue, 1.5) + Q.poly([[cx, cy - 67], [cx + 67, cy], [cx, cy + 67], [cx - 67, cy]], '#d7efe9', C.teal, 1.5);
      s += Q.text(cx, cy, 'L', { size: 16, w: 700, c: C.teal }) + Q.text(cx + 52, cy - 52, 'Q', { size: 16, w: 700, c: C.blue }) + Q.text(cx + 76, cy - 76, 'NS', { size: 15, w: 700, c: C.red }) + Q.circ(cx + 135, cy, 5, C.red) + Q.text(cx + 140, cy + 16, 'PR box', { size: 11, a: 'start' });
      const X = v => 340 + v * 30, y = 120; s += Q.line(X(0), y, X(4), y, C.ink, 2); [[2, 'local 2', C.teal], [2 * Math.SQRT2, 'Tsirelson 2√2', C.blue], [4, 'PR 4', C.red]].forEach(([v, l, c], i) => s += Q.line(X(v), y - 10, X(v), y + 10, c, 2.5) + Q.text(X(v), y + 24 + i * 15, l, { size: 11, c, w: 700 }));
      s += Q.text(X(2), y - 28, 'CHSH value S', { size: 11.5 }) + Q.text(X(0), y - 14, '0', { size: 10 }); return Q.svg(W, H, s); } });

  V({ id: 'npa-hierarchy', n: 189, cat: 'found', dom: 'theory', form: 'geometric', name: 'NPA hierarchy nested-set diagram',
    what: 'The Navascués-Pironio-Acín (NPA) hierarchy is a sequence of semidefinite programs whose feasible sets Q₁ ⊇ Q₂ ⊇ Q₃ ⊇ ... converge to the set of quantum correlations (in the commuting-operator sense) from outside. The diagram shows these as nested outer approximations.',
    read: 'Each level gives an upper bound on the maximum quantum value of a Bell expression; the bounds tighten with the level. Combined with a matching quantum strategy from inside, it certifies optimal violations such as Tsirelson\'s bound, which already appears at level 1 for CHSH.',
    ex: 'Schematic nested convex sets Q₁ ⊇ Q₂ ⊇ Q, with the local polytope inside and an arrow showing bounds tightening.',
    used: 'Computing quantum bounds of Bell inequalities, device-independent security proofs, and self-testing.',
    w: ['Quantum_nonlocality'], ax: ['0803.4290'], rel: ['local-polytope'],
    draw: () => { const W = 440, H = 320, cx = 220, cy = 170; let s = Q.title(W, 'Outer approximations of the quantum set (schematic)'); const blob = (r, k, c, f) => Q.path(Q.pl(Q.range(0, 2 * PI, 120).map(t => { const rr = r * (1 + k * Math.cos(4 * t)); return [cx + rr * Math.cos(t), cy + rr * Math.sin(t) * .85]; })) + 'Z', c, f, 1.5);
      s += blob(140, .09, C.violet, '#7a4cc214') + blob(118, .05, C.blue, '#2f5bd314') + blob(100, .02, C.ink, '#2f5bd322') + Q.poly([[cx, cy - 52], [cx + 62, cy], [cx, cy + 52], [cx - 62, cy]], '#d7efe9', C.teal, 1.5);
      s += Q.text(cx + 150, cy - 70, 'Q₁', { size: 14, w: 700, c: C.violet }) + Q.text(cx + 112, cy - 60, 'Q₂', { size: 14, w: 700, c: C.blue }) + Q.text(cx + 62, cy - 52, 'Q', { size: 14, w: 700 }) + Q.text(cx, cy, 'L', { size: 14, w: 700, c: C.teal }) + Q.text(cx, 305, 'Q₁ ⊇ Q₂ ⊇ ... ⊇ Q ⊇ L', { size: 12, mono: true }); return Q.svg(W, H + 10, s); } });

  V({ id: 'pr-box', n: 190, cat: 'found', dom: 'theory', form: 'diagram', name: 'PR-box diagram',
    what: 'The Popescu-Rohrlich (PR) box is a hypothetical two-party device with binary inputs x, y and outputs a, b such that a ⊕ b = x·y always, with each output individually random. It respects no-signaling but reaches the algebraic maximum CHSH value of 4.',
    read: 'The table lists P(ab|xy): each input pair allows only two output pairs, each with probability 1/2. Because quantum mechanics stops at 2√2, the PR box is the standard example of a "post-quantum" correlation, studied to find principles that single out quantum theory.',
    ex: 'The PR box as a black box and its full probability table.',
    used: 'Foundations of quantum theory (information causality, communication complexity collapse), and generalized probabilistic theories.',
    w: ['Quantum_nonlocality'], ax: ['quant-ph/0508042'], rel: ['local-polytope', 'bell-test-setup'],
    draw: () => { const W = 500, H = 260; let s = Q.title(W, 'PR box: a ⊕ b = x·y'); s += Q.rect(40, 70, 150, 110, '#fbe7e3', C.red, 1.6, 8) + Q.text(115, 125, 'PR box', { size: 15, w: 700 }) + Q.arrow(60, 40, 60, 68, C.ink, 1.3) + Q.text(60, 34, 'x', { size: 12, it: true }) + Q.arrow(170, 40, 170, 68, C.ink, 1.3) + Q.text(170, 34, 'y', { size: 12, it: true }) + Q.arrow(60, 182, 60, 210, C.ink, 1.3) + Q.text(60, 222, 'a', { size: 12, it: true }) + Q.arrow(170, 182, 170, 210, C.ink, 1.3) + Q.text(170, 222, 'b', { size: 12, it: true });
      const ab = ['00', '01', '10', '11'], xy = ['00', '01', '10', '11']; s += Q.text(360, 44, 'P(ab|xy)', { size: 12, w: 700 }); ab.forEach((a, j) => s += Q.text(270 + j * 50, 64, 'ab=' + a, { size: 10.5, c: C.mute })); xy.forEach((x, i) => { s += Q.text(232, 88 + i * 36, 'xy=' + x, { size: 10.5, a: 'end', c: C.mute }); ab.forEach((a, j) => { const ok = ((+a[0]) ^ (+a[1])) === ((+x[0]) & (+x[1])); s += Q.rect(247 + j * 50, 72 + i * 36, 46, 32, ok ? '#fbe7e3' : '#f4f6f8', '#fff', 1) + Q.text(270 + j * 50, 88 + i * 36, ok ? '1/2' : '0', { size: 12 }); }); }); return Q.svg(W, H, s); } });

  V({ id: 'peres-mermin-square', n: 191, cat: 'found', dom: 'theory', form: 'diagram', name: 'Peres-Mermin square',
    what: 'A 3 × 3 grid of two-qubit Pauli observables in which the three observables in each row and each column commute. The product of each row is +I, and the products of the columns are +I, +I and −I.',
    read: 'A noncontextual hidden-variable model would assign ±1 to all nine entries consistently with these products, but multiplying all row constraints gives +1 while the columns give −1, a contradiction. It is a state-independent proof of the Kochen-Specker theorem.',
    ex: 'The square with rows (XI, IX, XX), (IZ, ZI, ZZ), (XZ, ZX, YY). Row products are all +I; column products are +I, +I and −I (the last because XX · ZZ · YY = −I).',
    used: 'Contextuality proofs and experiments, the magic square nonlocal game (quantum pseudo-telepathy), and self-testing.',
    w: ['Quantum_pseudo-telepathy', 'Kochen%E2%80%93Specker_theorem'], rel: ['mermin-star', 'ks-orthogonality', 'exclusivity-graph'],
    draw: () => { const M = [['XI', 'IX', 'XX'], ['IZ', 'ZI', 'ZZ'], ['XZ', 'ZX', 'YY']]; const W = 400, H = 330, ox = 90, oy = 50, c = 72; let s = Q.title(W, 'Peres-Mermin square');
      M.forEach((r, i) => r.forEach((v, j) => s += Q.rect(ox + j * c, oy + i * c, c - 4, c - 4, '#eef3fb', C.blue, 1.3, 6) + Q.text(ox + j * c + c / 2 - 2, oy + i * c + c / 2 - 2, v, { size: 17, w: 700, mono: true })));
      [0, 1, 2].forEach(i => s += Q.text(ox + 3 * c + 14, oy + i * c + c / 2, '+I', { size: 13, a: 'start', c: C.teal, w: 700 }));
      ['+I', '+I', '−I'].forEach((v, j) => s += Q.text(ox + j * c + c / 2, oy + 3 * c + 16, v, { size: 13, c: j === 2 ? C.red : C.teal, w: 700 }));
      s += Q.text(ox + 3 * c + 14, oy - 12, 'row product', { size: 10, a: 'start', c: C.mute }) + Q.text(ox + c * 1.5, oy + 3 * c + 36, 'column products', { size: 10, c: C.mute }); return Q.svg(W, H, s); } });

  V({ id: 'mermin-star', n: 192, cat: 'found', dom: 'theory', form: 'diagram', name: 'Mermin star',
    what: 'Ten three-qubit Pauli observables placed on the ten intersection points of a pentagram. Each of the five lines carries four mutually commuting observables. Four lines multiply to +I and one line (the four three-qubit observables XXX, XYY, YXY, YYX) multiplies to −I.',
    read: 'Each point lies on exactly two lines, so in any noncontextual ±1 assignment the product over all lines would be +1, contradicting the single −I line. Like the Peres-Mermin square it proves Kochen-Specker contextuality, and it underlies the GHZ-Mermin argument.',
    ex: 'The star with the single-qubit observables X₁, X₂, X₃, Y₁, Y₂, Y₃ and the products X₁X₂X₃, X₁Y₂Y₃, Y₁X₂Y₃, Y₁Y₂X₃, placed so that every line contains four commuting observables. The −I line is drawn in red.',
    used: 'Contextuality and GHZ paradox teaching, three-qubit nonlocal games, and tests of quantum computers.',
    w: ['Kochen%E2%80%93Specker_theorem', 'Greenberger%E2%80%93Horne%E2%80%93Zeilinger_state'], rel: ['peres-mermin-square', 'ks-orthogonality'],
    draw: () => { const cx = 220, cy = 200, R = 140; const P = [0, 1, 2, 3, 4].map(k => [cx + R * Math.sin(2 * PI * k / 5), cy - R * Math.cos(2 * PI * k / 5)]); const lines = [0, 1, 2, 3, 4].map(k => [P[k], P[(k + 2) % 5]]);
      const inter = (l1, l2) => { const [[x1, y1], [x2, y2]] = l1, [[x3, y3], [x4, y4]] = l2; const d = (x1 - x2) * (y3 - y4) - (y1 - y2) * (x3 - x4); const t = ((x1 - x3) * (y3 - y4) - (y1 - y3) * (x3 - x4)) / d; return [x1 + t * (x2 - x1), y1 + t * (y2 - y1)]; };
      const lab = { '0,1': 'X₁X₂X₃', '0,2': 'X₁Y₂Y₃', '0,3': 'Y₁X₂Y₃', '0,4': 'Y₁Y₂X₃', '1,2': 'X₁', '1,3': 'X₂', '1,4': 'X₃', '3,4': 'Y₁', '2,4': 'Y₂', '2,3': 'Y₃' };
      let s = Q.title(440, 'Mermin star'); lines.forEach((l, k) => s += Q.line(l[0][0], l[0][1], l[1][0], l[1][1], k === 0 ? C.red : C.mute, k === 0 ? 3 : 1.6));
      for (let a = 0; a < 5; a++) for (let b = a + 1; b < 5; b++) { const p = inter(lines[a], lines[b]); s += Q.circ(p[0], p[1], 22, '#fff', C.ink, 1.3) + Q.text(p[0], p[1], lab[a + ',' + b], { size: 10.5, w: 700, mono: true }); }
      s += Q.text(220, 372, 'red line: product −I; the other four lines: +I', { size: 11, c: C.mute }); return Q.svg(440, 385, s); } });

  V({ id: 'ks-orthogonality', n: 193, cat: 'found', dom: 'theory', form: 'graph', name: 'Kochen-Specker orthogonality diagram',
    what: 'Kochen-Specker proofs use a finite set of rays arranged into orthogonal bases. A noncontextual assignment must give exactly one ray in each basis the value 1. An orthogonality diagram lists the bases (or draws rays as nodes joined when orthogonal) to show that no such assignment exists.',
    read: 'In the parity proof below there are 9 bases and 18 rays, and every ray appears in exactly two bases. A valid assignment would mark 9 rays (one per basis), but each marked ray is counted twice, so the count of marks over bases would be even. Since 9 is odd, no assignment exists.',
    ex: 'An 18-ray, 9-basis parity proof in four dimensions (the structure of Cabello, Estebaranz and García-Alcaine). The specific rays were found and checked by computer from the 24 Peres rays; each column is an orthonormal basis (up to normalization) and colors mark rays shared between columns.',
    used: 'Contextuality theory, experimental KS tests with photons and ions, and minimal-proof searches.',
    w: ['Kochen%E2%80%93Specker_theorem'], ax: ['quant-ph/9706009'], rel: ['peres-mermin-square', 'exclusivity-graph', 'mermin-star'],
    draw: () => { const B = [['0001', '0010', '1-00', '1100'], ['0001', '01-0', '0110', '1000'], ['001-', '1---', '1-11', '1100'], ['001-', '1-00', '11--', '1111'], ['0010', '010-', '0101', '1000'], ['01-0', '1---', '1001', '111-'], ['010-', '1-1-', '10-0', '1111'], ['0101', '1-11', '10-0', '111-'], ['0110', '1-1-', '1001', '11--']];
      const rays = [...new Set(B.flat())]; const col = r => Q.hue(2 * PI * rays.indexOf(r) / rays.length, 52, 60); const fmt = r => [...r].map(c => c === '-' ? '−1' : c).join(' ');
      let s = Q.title(560, '18 rays in 9 bases: a parity proof'); B.forEach((b, i) => { s += Q.text(55 + i * 58, 42, 'B' + (i + 1), { size: 11.5, w: 700 }); b.forEach((r, j) => s += Q.rect(28 + i * 58, 54 + j * 44, 54, 38, col(r), '#fff', 1, 4, 'fill-opacity="0.35"') + Q.text(55 + i * 58, 73 + j * 44, fmt(r), { size: 8.5, mono: true })); });
      s += Q.text(280, 250, 'each ray appears in exactly two bases; 9 bases is odd, so no 0/1 assignment exists', { size: 11, c: C.mute }); return Q.svg(560, 265, s); } });

  V({ id: 'exclusivity-graph', n: 194, cat: 'found', dom: 'theory', form: 'graph', name: 'Exclusivity graph (graph-theoretic contextuality)',
    what: 'In the graph-theoretic approach of Cabello, Severini and Winter, events are vertices and an edge joins two events that cannot both occur. For a weighted sum of event probabilities, the classical bound is the independence number α(G), the quantum bound is the Lovász theta number ϑ(G), and the general probabilistic bound is the fractional packing number.',
    read: 'The pentagon (5-cycle) is the exclusivity graph of the KCBS inequality for a qutrit: classically the five probabilities sum to at most α = 2, quantum mechanics reaches ϑ = √5 ≈ 2.236, and the no-disturbance bound is 5/2.',
    ex: 'The KCBS pentagon with its three bounds.',
    used: 'Contextuality inequalities, Lovász theta and SDP methods, and connections between graph theory and quantum correlations.',
    w: ['Lov%C3%A1sz_number', 'Quantum_contextuality'], ax: ['1010.2163', '0706.0126'], rel: ['ks-orthogonality', 'peres-mermin-square'],
    draw: () => { const N = [0, 1, 2, 3, 4].map(k => ({ id: k, x: 150 + 95 * Math.sin(2 * PI * k / 5), y: 160 - 95 * Math.cos(2 * PI * k / 5), label: 'e' + (k + 1), r: 18, fill: '#eef3fb', ls: 12, lw: 700 }));
      let s = Q.title(460, 'KCBS exclusivity graph (pentagon)') + Q.graph(N, [0, 1, 2, 3, 4].map(k => [k, (k + 1) % 5, { c: C.ink, w: 2 }]));
      [['classical α(G)', '2'], ['quantum ϑ(G)', '√5 ≈ 2.236'], ['no-disturbance', '5/2']].forEach(([l, v], i) => s += Q.text(290, 110 + i * 34, l, { size: 12, a: 'start' }) + Q.text(440, 110 + i * 34, v, { size: 12, a: 'end', w: 700 }));
      s += Q.text(330, 220, 'bounds on Σ P(eᵢ)', { size: 11, c: C.mute }); return Q.svg(460, 290, s); } });

  V({ id: 'hardy-paradox', n: 195, cat: 'found', dom: 'theory', form: 'diagram', name: 'Hardy paradox diagram',
    what: 'Hardy\'s paradox is a proof of nonlocality without inequalities. Three outcome combinations never occur, which by local reasoning forbids a fourth event, yet quantum mechanics makes that fourth event occur with positive probability.',
    read: 'With settings A₁, A₂ for Alice and B₁, B₂ for Bob: P(A₁=1, B₂=0) = 0 means A₁=1 forces B₂=1; P(A₂=0, B₁=1) = 0 means B₁=1 forces A₂=1; and P(A₂=1, B₂=1) = 0 forbids both. Local reasoning then says A₁=1 and B₁=1 can never happen together, but quantum mechanics gives P(A₁=1, B₁=1) up to (5√5 − 11)/2 ≈ 0.09 for two qubits.',
    ex: 'The Hardy conditions drawn as implications (arrows) and an exclusion (red bar), with the paradoxical event at the bottom.',
    used: 'Teaching Bell nonlocality, photonic experiments, and self-testing.',
    w: ['Hardy%27s_paradox'], rel: ['bell-test-setup', 'local-polytope'],
    draw: () => { const W = 500, H = 280; let s = Q.title(W, 'Hardy\'s argument'); const n = (x, y, l, c) => Q.rect(x - 52, y - 18, 104, 36, c + '1f', c, 1.5, 6) + Q.text(x, y, l, { size: 12.5, w: 700, mono: true });
      s += n(110, 70, 'A₁ = 1', C.blue) + n(390, 70, 'B₂ = 1', C.red) + n(110, 175, 'B₁ = 1', C.red) + n(390, 175, 'A₂ = 1', C.blue);
      s += Q.arrow(162, 70, 336, 70, C.ink, 1.6) + Q.text(250, 56, 'since P(A₁=1, B₂=0) = 0', { size: 10.5 }) + Q.arrow(162, 175, 336, 175, C.ink, 1.6) + Q.text(250, 161, 'since P(A₂=0, B₁=1) = 0', { size: 10.5 });
      s += Q.line(390, 90, 390, 155, C.red, 3) + Q.line(378, 122, 402, 122, C.red, 3) + Q.text(410, 122, 'P(A₂=1, B₂=1) = 0', { size: 10.5, a: 'start', c: C.red });
      s += Q.text(250, 228, 'locally: A₁=1 and B₁=1 together would force A₂=1 and B₂=1, which is forbidden', { size: 11 }) + Q.text(250, 252, 'quantum: P(A₁=1, B₁=1) can reach (5√5 − 11)/2 ≈ 0.09', { size: 11.5, w: 700, c: C.red }); return Q.svg(W + 40, H, s); } });

  V({ id: 'wigners-friend', n: 196, cat: 'found', dom: 'theory', form: 'diagram', name: 'Wigner\'s-friend and extended-observer diagrams',
    what: 'Diagrams of nested observers: a friend inside a sealed lab measures a quantum system, while Wigner outside treats the whole lab (system plus friend) as a quantum system that he can measure in an entangled basis. Extended versions (Frauchiger and Renner; Brukner) use two labs and two outside observers.',
    read: 'Nested boxes are labs. The friend\'s record and the system are entangled from Wigner\'s point of view. No-go theorems derived from these setups constrain which assumptions (universality of quantum theory, single outcomes, consistency between agents) can hold together.',
    ex: 'A single Wigner\'s-friend scenario: the friend measures a qubit in a superposition; Wigner describes the lab by an entangled state and measures it.',
    used: 'Foundations of quantum mechanics, interpretations, and recent small-scale photonic "local friendliness" experiments.',
    w: ['Wigner%27s_friend'], ax: ['1604.07422'], rel: ['bell-test-setup'],
    draw: () => { const W = 500, H = 280; let s = Q.title(W, 'Wigner\'s friend'); s += Q.rect(40, 50, 270, 200, '#f4f6f8', C.ink, 1.8, 10) + Q.text(175, 70, 'sealed lab', { size: 11, c: C.mute });
      s += Q.circ(110, 160, 20, '#e6edfb', C.blue, 1.5) + Q.text(110, 160, 'qubit', { size: 10 }) + Q.text(110, 200, '(|0⟩ + |1⟩)/√2', { size: 10.5 }) + Q.circ(230, 150, 16, '#fde6d6', C.amber, 1.5) + Q.line(230, 166, 230, 205, C.amber, 2) + Q.line(212, 182, 248, 182, C.amber, 2) + Q.line(230, 205, 217, 228, C.amber, 2) + Q.line(230, 205, 243, 228, C.amber, 2) + Q.text(230, 125, 'friend', { size: 11.5, w: 700 }) + Q.arrow(132, 160, 210, 156, C.ink, 1.3);
      s += Q.circ(420, 130, 16, '#fbe7e3', C.red, 1.5) + Q.line(420, 146, 420, 185, C.red, 2) + Q.line(402, 162, 438, 162, C.red, 2) + Q.line(420, 185, 407, 208, C.red, 2) + Q.line(420, 185, 433, 208, C.red, 2) + Q.text(420, 105, 'Wigner', { size: 11.5, w: 700 }) + Q.arrow(395, 150, 315, 150, C.red, 1.6);
      s += Q.text(250, 268, 'Wigner: (|0⟩|friend saw 0⟩ + |1⟩|friend saw 1⟩)/√2', { size: 11.5, mono: true }); return Q.svg(W, H + 10, s); } });

  /* ---------------- causal structure ---------------- */
  V({ id: 'causal-network', n: 197, cat: 'causal', dom: 'theory', form: 'graph', name: 'Quantum causal network (quantum Bayesian network DAG)',
    what: 'A directed acyclic graph whose nodes are quantum operations (or classical variables) and whose edges are systems passed between them. It generalizes classical Bayesian networks to describe the causal structure of quantum experiments.',
    read: 'Arrows show the flow of systems. Nodes without parents are preparations, nodes without children are measurements. Comparing which correlations a given DAG allows, classically and quantumly, is the subject of causal inference; the triangle network and the instrumental scenario are well-known examples.',
    ex: 'The triangle network: three independent sources (squares) each shared by two of three parties (circles), with no common source for all three.',
    used: 'Quantum causal inference, network nonlocality, device-independent tests in networks, and quantum causal models (Allen et al.; Costa and Shrapnel).',
    w: ['Causal_model', 'Bayesian_network'], ax: ['1609.09487'], rel: ['quantum-comb', 'process-matrix', 'bell-test-setup'],
    draw: () => { const N = [{ id: 'A', x: 220, y: 60, label: 'A' }, { id: 'B', x: 90, y: 250, label: 'B' }, { id: 'C', x: 350, y: 250, label: 'C' }, { id: 's1', x: 155, y: 150, label: 'α', shape: 'sq' }, { id: 's2', x: 285, y: 150, label: 'β', shape: 'sq' }, { id: 's3', x: 220, y: 265, label: 'γ', shape: 'sq' }].map(n => Object.assign({ r: 18, fill: n.shape ? '#fde6d6' : '#e6edfb', ls: 13, lw: 700 }, n));
      const e = [['s1', 'A'], ['s1', 'B'], ['s2', 'A'], ['s2', 'C'], ['s3', 'B'], ['s3', 'C']]; let s = Q.title(440, 'Triangle network as a causal DAG'); e.forEach(([a, b]) => { const p = N.find(n => n.id === a), q = N.find(n => n.id === b); const d = Math.hypot(q.x - p.x, q.y - p.y); s += Q.arrow(p.x + (q.x - p.x) * 20 / d, p.y + (q.y - p.y) * 20 / d, q.x - (q.x - p.x) * 21 / d, q.y - (q.y - p.y) * 21 / d, C.ink, 1.5, 8); }); s += Q.graph(N, []);
      s += Q.text(220, 305, 'squares: independent sources; circles: measuring parties', { size: 11, c: C.mute }); return Q.svg(440, 320, s); } });

  V({ id: 'quantum-comb', n: 198, cat: 'causal', dom: 'theory', form: 'diagram', name: 'Quantum comb diagram',
    what: 'A quantum comb is a network of operations with open slots into which other operations can be inserted, like the teeth of a comb (Chiribella, D\'Ariano and Perinotti). It represents a higher-order transformation that maps channels to channels with a definite causal order.',
    read: 'The solid shape is the comb and the gaps are slots. Inputs and outputs of each slot are ordered in time, so what is plugged into slot 1 can influence slot 2 but not the reverse. Combs are characterized by Choi operators with a nested partial-trace condition.',
    ex: 'A two-slot comb with memory passed between its teeth, and channels A and B inserted into the slots.',
    used: 'Quantum circuit architecture, process tomography of non-Markovian dynamics, quantum strategies and games, and channel discrimination.',
    w: ['Quantum_channel'], ax: ['0712.1325'], rel: ['process-matrix', 'quantum-switch', 'causal-network'],
    draw: () => { const W = 500, H = 230; let s = Q.title(W, 'A quantum comb with two slots'); const f = '#f3ecfb';
      s += Q.path('M40 70 H110 V130 H180 V70 H250 V130 H320 V70 H390 V190 H40 Z', C.violet, f, 1.8) + Q.text(215, 165, 'comb (memory carried along the bottom)', { size: 11, c: C.violet });
      s += Q.rect(120, 78, 50, 40, '#e6edfb', C.blue, 1.5, 4) + Q.text(145, 98, 'A', { size: 15, w: 700, it: true }) + Q.rect(260, 78, 50, 40, '#fbe7e3', C.red, 1.5, 4) + Q.text(285, 98, 'B', { size: 15, w: 700, it: true });
      s += Q.arrow(5, 160, 40, 160, C.ink, 1.4) + Q.arrow(390, 160, 440, 160, C.ink, 1.4) + Q.text(460, 160, 'out', { size: 11, a: 'start' }) + Q.text(220, 215, 'time order: slot A before slot B', { size: 11, c: C.mute }); return Q.svg(W, H, s); } });

  V({ id: 'quantum-switch', n: 199, cat: 'causal', dom: 'theory', form: 'diagram', name: 'Quantum switch diagram',
    what: 'The quantum switch uses a control qubit to decide the order in which two operations A and B act on a target: B after A if the control is |0⟩, A after B if it is |1⟩. With the control in |+⟩ the order is in superposition, an example of indefinite causal order.',
    read: 'The two branches show the two orders. Measuring the control in the X basis afterwards reveals interference between orders; for example, it can tell whether two unitaries commute or anticommute with a single use of each.',
    ex: 'The quantum switch S(A, B) with control |+⟩: output (|0⟩BA|ψ⟩ + |1⟩AB|ψ⟩)/√2.',
    used: 'Indefinite causal order research, communication and metrology advantages claimed for causal superposition, and photonic experiments.',
    w: ['Indefinite_causal_order'], ax: ['0912.0195'], rel: ['process-matrix', 'quantum-comb'],
    draw: () => { const W = 520, H = 260; let s = Q.title(W, 'Quantum switch'); s += Q.text(40, 140, '|+⟩_c |ψ⟩', { size: 12.5, mono: true });
      s += Q.path('M110 135 C150 70, 170 70, 200 70', C.blue, 'none', 2) + Q.path('M110 145 C150 210, 170 210, 200 210', C.red, 'none', 2);
      s += Q.rect(200, 52, 50, 36, '#e6edfb', C.blue, 1.5, 4) + Q.text(225, 70, 'A', { size: 14, w: 700 }) + Q.rect(290, 52, 50, 36, '#fbe7e3', C.red, 1.5, 4) + Q.text(315, 70, 'B', { size: 14, w: 700 }) + Q.line(250, 70, 290, 70, C.blue, 2);
      s += Q.rect(200, 192, 50, 36, '#fbe7e3', C.red, 1.5, 4) + Q.text(225, 210, 'B', { size: 14, w: 700 }) + Q.rect(290, 192, 50, 36, '#e6edfb', C.blue, 1.5, 4) + Q.text(315, 210, 'A', { size: 14, w: 700 }) + Q.line(250, 210, 290, 210, C.red, 2);
      s += Q.path('M340 70 C370 70, 390 70, 420 135', C.blue, 'none', 2) + Q.path('M340 210 C370 210, 390 210, 420 145', C.red, 'none', 2) + Q.text(250, 40, 'control |0⟩: A then B', { size: 11, c: C.blue }).replace('250', '270') + Q.text(270, 246, 'control |1⟩: B then A', { size: 11, c: C.red }) + Q.text(430, 140, 'measure c in X basis', { size: 10.5, a: 'start' }); return Q.svg(W + 40, H, s); } });

  V({ id: 'process-matrix', n: 200, cat: 'causal', dom: 'theory', form: 'diagram', name: 'Process-matrix diagram',
    what: 'In the process-matrix framework (Oreshkov, Costa and Brukner), each party has a local laboratory with an input and output system, and everything outside the labs is a single object W, the process matrix. W need not correspond to any fixed causal order.',
    read: 'The labs are boxes with an input wire from W and an output wire back to W. Causally separable W can be written as mixtures of "A before B" and "B before A". Causally nonseparable W can violate causal inequalities or be detected by causal witnesses.',
    ex: 'Two labs, Alice (A_I → A_O) and Bob (B_I → B_O), connected only through a surrounding process W.',
    used: 'Indefinite causal order, quantum gravity motivated foundations, and higher-order quantum operations.',
    w: ['Indefinite_causal_order'], ax: ['1105.4464'], rel: ['quantum-switch', 'quantum-comb', 'choi-snake'],
    draw: () => { const W = 480, H = 270; let s = Q.title(W, 'Process matrix W'); s += Q.rect(40, 40, 400, 210, '#f3ecfb', C.violet, 1.8, 18) + Q.text(240, 235, 'W', { size: 22, w: 700, it: true, c: C.violet });
      [[130, 'Alice', C.blue, 'A'], [350, 'Bob', C.red, 'B']].forEach(([x, l, c, k]) => { s += Q.rect(x - 55, 90, 110, 80, '#fff', c, 1.6, 6) + Q.text(x, 130, l, { size: 13, w: 700, c }) + Q.arrow(x, 205, x, 172, C.ink, 1.4) + Q.text(x + 8, 195, k + '_I', { size: 11, a: 'start', it: true }) + Q.arrow(x, 88, x, 58, C.ink, 1.4) + Q.text(x + 8, 70, k + '_O', { size: 11, a: 'start', it: true }); });
      return Q.svg(W, H, s); } });

  V({ id: 'choi-snake', n: 201, cat: 'causal', dom: 'theory', form: 'diagram', name: 'Choi-Jamiołkowski cup and cap (snake) diagrams',
    what: 'In diagrammatic notation a maximally entangled state is a "cup" and its dual effect is a "cap". Bending wires with cups and caps turns a channel into its Choi state, J(N) = (id ⊗ N)(|Ω⟩⟨Ω|), and back again.',
    read: 'The snake (yanking) equation says a cap followed by a cup on a bent wire equals a straight wire. Read physically, it is post-selected teleportation. Sliding a box around a cup transposes it.',
    ex: 'Left: the Choi state of a channel N obtained by feeding one half of a cup into N. Right: the snake identity.',
    used: 'Categorical quantum mechanics, proofs of the Choi-Jamiołkowski isomorphism, channel-state duality in tomography, and ZX-calculus.',
    w: ['Channel-state_duality', 'Choi%27s_theorem_on_completely_positive_maps'], ax: ['quant-ph/0402130'], rel: ['string-diagram', 'dagger-compact', 'choi-matrix', 'cqm-diagram'],
    draw: () => { const W = 520, H = 250; let s = Q.title(W, 'Cups, caps and the snake equation');
      s += Q.path('M60 80 V160 A30 30 0 0 0 120 160 V80', C.ink, 'none', 2.2) + Q.rect(100, 95, 40, 34, '#e6edfb', C.blue, 1.5, 4) + Q.text(120, 112, 'N', { size: 14, w: 700, it: true }) + Q.text(90, 215, 'Choi state J(N)', { size: 11.5 });
      s += Q.path('M240 210 V100 A25 25 0 0 1 290 100 V160 A25 25 0 0 0 340 160 V50', C.ink, 'none', 2.2) + Q.text(380, 130, '=', { size: 24 }) + Q.line(430, 60, 430, 200, C.ink, 2.2) + Q.text(320, 230, 'snake (yanking) equation', { size: 11.5 });
      s += Q.text(240, 214, 'in', { size: 10, c: C.mute }) + Q.text(340, 50, 'out', { size: 10, c: C.mute }); return Q.svg(W, H, s); } });
})();
