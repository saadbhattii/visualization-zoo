(function () {
  const { col: C } = Q; const PI = Math.PI;
  const blob = (cx, cy, rx, ry, k = 0.12, ph = 0) => Q.pl(Q.range(0, 2 * PI, 120).map(t => { const r = 1 + k * Math.cos(3 * t + ph); return [cx + rx * r * Math.cos(t), cy + ry * r * Math.sin(t)]; })) + 'Z';
  const h2 = p => p <= 0 || p >= 1 ? 0 : -p * Math.log2(p) - (1 - p) * Math.log2(1 - p);
  Q.h2 = h2;

  V({ id: 'separable-convex-set', n: 153, cat: 'geom', dom: 'theory', form: 'geometric', name: 'Convex-set diagram of separable and entangled states',
    what: 'All density matrices of a composite system form a convex set. The separable states (mixtures of product states) form a smaller convex subset inside it, and everything outside that subset is entangled.',
    read: 'This is a schematic, since the real sets live in 15 or more dimensions. Product pure states lie on the boundary of both sets. The maximally mixed state sits deep inside the separable set, surrounded by a ball of separable states (the Gurvits-Barnum ball). Pure entangled states such as Bell states are extreme points of the outer set.',
    ex: 'A two-dimensional cartoon of two-qubit state space showing the separable set, a Bell state, a product state, the maximally mixed state, and the straight line of Werner states joining I/4 to |Ψ−⟩, which crosses into the entangled region at p = 1/3.',
    used: 'Entanglement theory lectures and reviews (Horodecki et al.), entanglement witness construction, and resource-theory pictures.',
    w: ['Separable_state', 'Quantum_entanglement'], ax: ['quant-ph/0702225'], rel: ['entanglement-witness', 'werner-line', 'locc-slocc-classes'],
    draw: () => { const W = 460, H = 340; let s = Q.title(W, 'State space (schematic)'); s += Q.path(blob(230, 180, 190, 135, .1), C.ink, '#eef3fb', 1.6) + Q.path(blob(200, 190, 105, 85, .08, 1), C.teal, '#d7efe9', 1.6);
      s += Q.text(200, 230, 'separable', { size: 13, c: C.teal, w: 700 }) + Q.text(345, 95, 'entangled', { size: 13, c: C.blue, w: 700 });
      const I4 = [190, 185], B = [395, 140]; s += Q.line(...I4, ...B, C.amber, 2) + Q.circ(...I4, 4.5, C.ink) + Q.text(I4[0] - 8, I4[1] - 12, 'I/4', { size: 12, a: 'end' }) + Q.circ(...B, 5, C.red) + Q.text(B[0] + 6, B[1] - 12, '|Ψ−⟩', { size: 12, w: 700, c: C.red });
      const pc = [I4[0] + (B[0] - I4[0]) / 3, I4[1] + (B[1] - I4[1]) / 3]; s += Q.circ(...pc, 4, C.amber) + Q.text(pc[0] + 4, pc[1] + 16, 'p = 1/3', { size: 11, c: C.amber });
      s += Q.circ(110, 260, 4.5, C.teal) + Q.text(100, 275, 'product state', { size: 11, a: 'end' }) + Q.text(290, 135, 'Werner line', { size: 11, c: C.amber, rot: -12 }); return Q.svg(W, H, s); } });

  V({ id: 'entanglement-witness', n: 154, cat: 'geom', dom: 'theory', form: 'geometric', name: 'Entanglement witness hyperplane diagram',
    what: 'An entanglement witness is a Hermitian operator W with Tr(Wσ) ≥ 0 for every separable σ but Tr(Wρ) < 0 for some entangled ρ. Geometrically, W defines a hyperplane that separates part of the entangled region from the convex separable set.',
    read: 'States on the negative side of the hyperplane are detected as entangled. An optimal witness touches the separable set. No single witness detects every entangled state, which is why the picture usually shows several planes.',
    ex: 'Schematic with the witness W = I/2 − |Φ+⟩⟨Φ+| for two qubits. Its expectation is 1/2 − F, so any state with Bell fidelity F > 1/2 is certified entangled. A second, non-optimal witness is shown dashed.',
    used: 'Experimental entanglement certification (fidelity witnesses for GHZ and graph states), the Hahn-Banach theorem in quantum information, and SDP-based detection.',
    w: ['Entanglement_witness'], ax: ['quant-ph/0702225'], rel: ['separable-convex-set', 'werner-line'],
    draw: () => { const W = 460, H = 340; let s = Q.title(W, 'Witness hyperplanes (schematic)'); s += Q.path(blob(230, 185, 190, 130, .1), C.ink, '#eef3fb', 1.6) + Q.path(Q.pl(Q.range(0, 2 * PI, 100).map(t => [200 + 100 * Math.cos(t), 190 + 80 * Math.sin(t)])) + 'Z', C.teal, '#d7efe9', 1.6);
      const tx = 200 + 100 * Math.cos(-.5), ty = 190 + 80 * Math.sin(-.5), dx = -100 * Math.sin(-.5), dy = 80 * Math.cos(-.5), L = Math.hypot(dx, dy);
      s += Q.line(tx - dx / L * 160, ty - dy / L * 160, tx + dx / L * 130, ty + dy / L * 130, C.red, 2.4) + Q.line(tx - dx / L * 120 + 40, ty - dy / L * 120 + 25, tx + dx / L * 110 + 40, ty + dy / L * 110 + 25, C.violet, 1.8, '6 4');
      s += Q.text(380, 72, 'Tr(Wρ) < 0', { size: 12, c: C.red, w: 700 }) + Q.text(250, 205, 'separable', { size: 12, c: C.teal, w: 700 }) + Q.text(185, 250, 'Tr(Wσ) ≥ 0', { size: 11.5, c: C.ink }) + Q.circ(380, 100, 5, C.red) + Q.text(390, 112, 'detected ρ', { size: 11, a: 'start' }) + Q.circ(90, 270, 5, C.blue) + Q.text(100, 284, 'missed by W', { size: 11, a: 'start' }); return Q.svg(W, H, s); } });

  V({ id: 'werner-line', n: 155, cat: 'geom', dom: 'theory', form: 'geometric', name: 'Werner and isotropic state parameter line',
    what: 'The two-qubit Werner family ρ_p = p|Ψ−⟩⟨Ψ−| + (1 − p)I/4 is a single line in state space. Marking where different properties switch on along it makes the hierarchy of quantum correlations concrete.',
    read: 'For two qubits the Werner state is entangled (and distillable) exactly when p > 1/3, steerable with projective measurements exactly when p > 1/2, and violates CHSH exactly when p > 1/√2 ≈ 0.707. Werner showed in 1989 that some entangled states admit a local hidden-variable model, which is why the entangled and Bell-violating regions differ.',
    ex: 'The line from p = 0 (maximally mixed) to p = 1 (singlet) with the three thresholds 1/3, 1/2 and 1/√2 and colored regions between them.',
    used: 'Teaching the hierarchy entanglement ⊃ steering ⊃ Bell nonlocality, noise thresholds for protocols, and benchmark states in entanglement detection.',
    w: ['Werner_state', 'Quantum_steering', 'CHSH_inequality'], ax: ['quant-ph/0612147'], rel: ['separable-convex-set', 'concurrence-purity', 'local-polytope'],
    draw: () => { const W = 520, H = 210, x0 = 40, x1 = 480, X = p => x0 + (x1 - x0) * p; let s = Q.title(W, 'Werner states ρ = p|Ψ−⟩⟨Ψ−| + (1 − p) I/4');
      [[0, 1 / 3, '#e9edf1', 'separable'], [1 / 3, .5, '#d7efe9', 'entangled'], [.5, Math.SQRT1_2, '#dfe7fa', 'steerable'], [Math.SQRT1_2, 1, '#f6dcd6', 'CHSH violation']].forEach(([a, b, c, l]) => s += Q.rect(X(a), 70, X(b) - X(a), 40, c, 'none', 0) + Q.text((X(a) + X(b)) / 2, 90, l, { size: 11.5, w: 700 }));
      s += Q.rect(x0, 70, x1 - x0, 40, 'none', C.ink, 1.2); [[1 / 3, '1/3'], [.5, '1/2'], [Math.SQRT1_2, '1/√2']].forEach(([p, l]) => s += Q.line(X(p), 60, X(p), 120, C.ink, 1.6) + Q.text(X(p), 136, 'p = ' + l, { size: 11.5 }));
      s += Q.text(x0, 136, 'p = 0', { size: 11.5 }) + Q.text(x1, 136, 'p = 1', { size: 11.5 }) + Q.text(x0, 160, 'I/4', { size: 11, c: C.mute }) + Q.text(x1, 160, 'singlet', { size: 11, c: C.mute });
      s += Q.text(W / 2, 190, 'nested regions: each property implies the ones to its left', { size: 11, c: C.mute }); return Q.svg(W, H, s); } });

  V({ id: 'stabilizer-polytope', n: 156, cat: 'geom', dom: 'theory', form: 'geometric', name: 'Stabilizer polytope and magic states',
    what: 'Mixtures of single-qubit stabilizer states fill the octahedron with vertices at ±x, ±y, ±z inside the Bloch ball. States outside the octahedron are "magic": combined with Clifford operations they enable universal quantum computation.',
    read: 'The T-type magic state points along (1, 1, 1)/√3, through the center of a face, and the H-type magic state points along (1, 0, 1)/√2, through the middle of an edge. Noisy magic states inside the octahedron are useless for this purpose; distillation pushes them back outside.',
    ex: 'The octahedron with the H-type state |H⟩ (eigenstate of the Hadamard gate) and the T-type state |T⟩ (eigenstate of the Clifford gate SH) drawn on the Bloch sphere surface.',
    used: 'Magic state distillation (Bravyi and Kitaev), resource theory of magic, and fault-tolerant architecture design.',
    w: ['Magic_state_distillation', 'Clifford_gates'], ax: ['quant-ph/0403025'], rel: ['pauli-axes', 'magic-factory', 'discrete-wigner', 'wigner-negativity'],
    draw: () => { const V6 = [[1, 0, 0], [-1, 0, 0], [0, 1, 0], [0, -1, 0], [0, 0, 1], [0, 0, -1]]; return Q.bloch({ W: 380, H: 350, poles: [], extra: P => { let s = ''; const faces = []; for (const a of [0, 1]) for (const b of [2, 3]) for (const c of [4, 5]) faces.push([V6[a], V6[b], V6[c]]);
        faces.forEach(f => { const n = f[0].map((_, k) => f[0][k] + f[1][k] + f[2][k]); const d = P(...n)[2]; s += Q.poly(f.map(v => P(...v)), d > 0 ? '#7a4cc233' : '#7a4cc211', C.violet, 1); });
        const T = [1, 1, 1].map(x => x / Math.sqrt(3)), Hh = [Math.SQRT1_2, 0, Math.SQRT1_2]; [[T, '|T⟩', C.red], [Hh, '|H⟩', C.amber]].forEach(([v, l, c]) => { const o = P(0, 0, 0), p = P(...v); s += Q.line(o[0], o[1], p[0], p[1], c, 1.5, '4 3') + Q.circ(p[0], p[1], 6, c, '#fff', 1.2) + Q.text(p[0] + 10, p[1] - 8, l, { size: 13, w: 700, c, a: 'start' }); }); return s; } }); } });

  V({ id: 'weyl-chamber', n: 157, cat: 'geom', dom: 'computing', form: 'geometric', name: 'Weyl chamber of two-qubit gates',
    what: 'Up to single-qubit gates before and after, every two-qubit unitary has a Cartan (KAK) form U = k₁ exp[(i/2)(c₁XX + c₂YY + c₃ZZ)] k₂. The coordinates (c₁, c₂, c₃) of all inequivalent gates fill a tetrahedron called the Weyl chamber.',
    read: 'Each point is a class of locally equivalent gates. In the convention of Zhang, Vala, Sastry and Whaley the vertices are O = (0, 0, 0) and A₁ = (π, 0, 0) (both the identity class), A₂ = (π/2, π/2, 0) (iSWAP and DCNOT), and A₃ = (π/2, π/2, π/2) (SWAP). CNOT sits at (π/2, 0, 0), √SWAP at (π/4, π/4, π/4) and the B gate at (π/2, π/4, 0).',
    ex: 'The Weyl tetrahedron with these standard gates marked.',
    used: 'Two-qubit gate design and calibration (choosing native entanglers), compiler synthesis counting how many native gates are needed, and the geometry of nonlocal operations.',
    w: ['KAK_decomposition'], ax: ['quant-ph/0209120'], rel: ['transpiled-circuit', 'circuit-diagram'],
    draw: () => { const v = (a, b, c) => [45 + 100 * a + 60 * b, 322 - 38 * b - 140 * c]; const O = v(0, 0, 0), A1 = v(PI, 0, 0), A2 = v(PI / 2, PI / 2, 0), A3 = v(PI / 2, PI / 2, PI / 2); let s = Q.title(440, 'Weyl chamber (c₁, c₂, c₃)');
      [[O, A1], [O, A2], [O, A3], [A1, A2], [A1, A3], [A2, A3]].forEach(([a, b], i) => s += Q.line(a[0], a[1], b[0], b[1], C.ink, 1.4, i === 0 ? '5 4' : ''));
      [[O, 'O = I', 0, 16], [A1, 'A₁ = I', 0, 16], [A2, 'A₂ = iSWAP', 4, 14], [A3, 'A₃ = SWAP', 0, -12]].forEach(([p, l, dx, dy]) => s += Q.circ(p[0], p[1], 4, C.ink) + Q.text(p[0] + dx, p[1] + dy, l, { size: 11.5, w: 700 }));
      [[[PI / 2, 0, 0], 'CNOT', C.red], [[PI / 4, PI / 4, PI / 4], '√SWAP', C.blue], [[PI / 2, PI / 4, 0], 'B', C.teal]].forEach(([c, l, col]) => { const p = v(...c); s += Q.circ(p[0], p[1], 6, col, '#fff', 1.2) + Q.text(p[0] + 10, p[1] - 8, l, { size: 12, w: 700, c: col, a: 'start' }); });
      s += Q.text(220, 352, 'c₁ along the base edge from O to A₁', { size: 11, c: C.mute }); return Q.svg(440, 365, s); } });

  V({ id: 'entanglement-polytope', n: 158, cat: 'geom', dom: 'theory', form: 'geometric', name: 'Entanglement polytope',
    what: 'For pure states of several qubits, the list of local eigenvalues (one spectrum per qubit) is constrained. The set of local spectra reachable from a given SLOCC entanglement class is a convex polytope, the entanglement polytope of that class (Walter, Doran, Gross and Christandl).',
    read: 'Axes are the smaller eigenvalue μᵢ ∈ [0, 1/2] of each one-qubit reduced state. For three qubits the GHZ class fills the whole allowed polytope (μᵢ ≤ μⱼ + μₖ), while the W class is the part with μ₁ + μ₂ + μ₃ ≤ 1. Measuring local spectra outside the W polytope therefore certifies GHZ-class entanglement.',
    ex: 'The three-qubit polytope with vertices (0,0,0) (product), (1/2,1/2,0), (1/2,0,1/2), (0,1/2,1/2) (Bell pair plus a qubit), and (1/2,1/2,1/2) (GHZ). The W polytope cuts off the GHZ corner at μ₁ + μ₂ + μ₃ = 1.',
    used: 'Entanglement classification from local measurements, the quantum marginal problem, and geometric invariant theory in quantum information.',
    w: ['Quantum_marginal_problem'], ax: ['1208.0365'], rel: ['marginal-polytope', 'locc-slocc-classes'],
    draw: () => { const v = (a, b, c) => [220 + (a - b) * 320, 300 - c * 260 - (a + b) * 120]; const Z = v(0, 0, 0), A = v(.5, .5, 0), B = v(.5, 0, .5), Cc = v(0, .5, .5), G = v(.5, .5, .5); let s = Q.title(440, 'Three-qubit entanglement polytopes');
      const mid = (p, q, t) => [p[0] + (q[0] - p[0]) * t, p[1] + (q[1] - p[1]) * t];
      [[Z, A], [Z, B], [Z, Cc], [A, B], [B, Cc], [Cc, A]].forEach(([a, b]) => s += Q.line(a[0], a[1], b[0], b[1], C.teal, 1.6));
      [[A, G], [B, G], [Cc, G]].forEach(([a, b]) => s += Q.line(a[0], a[1], b[0], b[1], C.red, 1.6, '5 3'));
      const g1 = mid(A, G, 1 / 1), cut = [mid(A, G, 0), mid(B, G, 0), mid(Cc, G, 0)]; s += Q.poly([A, B, Cc].map(p => [p[0], p[1]]), '#0e8a7e22', C.teal, 1);
      s += Q.poly([A, B, G].map(p => [p[0], p[1]]), '#c2452d14', 'none', 0) + Q.poly([B, Cc, G].map(p => [p[0], p[1]]), '#c2452d14', 'none', 0);
      [[Z, 'product (0,0,0)', 0, 16], [A, '(½,½,0)', 34, 4], [B, '(½,0,½)', 36, -6], [Cc, '(0,½,½)', -36, -6], [G, 'GHZ (½,½,½)', 0, -14]].forEach(([p, l, dx, dy]) => s += Q.circ(p[0], p[1], 4, C.ink) + Q.text(p[0] + dx, p[1] + dy, l, { size: 11 }));
      s += Q.text(220, 330, 'teal: W polytope (μ₁+μ₂+μ₃ ≤ 1); red dashed: extra GHZ-class region', { size: 11, c: C.ink }); return Q.svg(440, 345, s); } });

  V({ id: 'marginal-polytope', n: 159, cat: 'geom', dom: 'theory', form: 'geometric', name: 'Quantum marginal problem polytope',
    what: 'The quantum marginal problem asks which collections of reduced density matrices are compatible with a single global state. For spectra of the marginals the answer is always a convex polytope given by linear inequalities (Klyachko).',
    read: 'For a pure three-qubit state with smallest local eigenvalues μ₁, μ₂, μ₃, compatibility is exactly μᵢ ≤ μⱼ + μₖ for all permutations (Higuchi, Sudbery and Szulc). Fixing one value and plotting the other two gives a polygon.',
    ex: 'The slice μ₃ = 0.25: the allowed (μ₁, μ₂) region is the band |μ₁ − μ₂| ≤ 0.25 ≤ μ₁ + μ₂ inside the square [0, 1/2]², computed point by point from the three inequalities.',
    used: 'N-representability in quantum chemistry, entanglement polytopes, generalized Pauli constraints for fermions, and consistency checks in tomography.',
    w: ['Quantum_marginal_problem'], ax: ['quant-ph/0212030'], rel: ['entanglement-polytope'],
    draw: () => { const m3 = .25; return Q.plot({ title: 'Allowed local spectra, slice μ₃ = 0.25', x: [0, .5], y: [0, .5], xl: 'μ₁', yl: 'μ₂', W: 400, H: 380, series: [], extra: A => { let s = ''; const N = 60; for (let i = 0; i < N; i++) for (let j = 0; j < N; j++) { const a = (i + .5) / N * .5, b = (j + .5) / N * .5; if (a <= b + m3 && b <= a + m3 && m3 <= a + b) s += Q.rect(A.X(i / N * .5), A.Y((j + 1) / N * .5), A.X(.5 / N) - A.X(0) + .5, A.Y(0) - A.Y(.5 / N) + .5, C.violet, 'none', 0, 0, 'opacity="0.55"'); }
        s += Q.text(A.X(.3), A.Y(.28), 'compatible', { size: 12, w: 700, c: '#fff' }) + Q.text(A.X(.07), A.Y(.06), 'μ₁+μ₂ < μ₃', { size: 10.5, c: C.mute }) + Q.text(A.X(.42), A.Y(.07), 'μ₁ > μ₂+μ₃', { size: 10.5, c: C.mute }); return s; } }); } });

  V({ id: 'entanglement-spectrum', n: 160, cat: 'geom', dom: 'theory', form: 'plot', name: 'Entanglement spectrum plot',
    what: 'The entanglement spectrum is the set of numbers ξᵢ = −ln λᵢ, where λᵢ are the Schmidt coefficients of a bipartition. Li and Haldane showed that its structure carries more information than the entanglement entropy alone, such as edge physics in topological phases.',
    read: 'Low-lying levels dominate the entanglement. Degeneracies and level counting reveal symmetry and topological order. A linear ladder, as below, means the reduced state looks thermal with respect to an "entanglement Hamiltonian".',
    ex: 'The two-mode squeezed vacuum with squeezing r = 1, whose Schmidt coefficients are exactly λₙ = (1 − x)xⁿ with x = tanh²r ≈ 0.58. The levels ξₙ form an evenly spaced ladder with spacing −ln x ≈ 0.54.',
    used: 'Topological phases (Li-Haldane), DMRG and MPS diagnostics, many-body localization, and continuous-variable entanglement.',
    w: ['Entanglement_spectrum'], ax: ['0805.0332'], rel: ['schmidt-diagram', 'area-volume-law'],
    draw: () => { const x = Math.tanh(1) ** 2; const pts = [...Array(10).keys()].map(n => [n, -Math.log((1 - x) * Math.pow(x, n))]);
      return Q.plot({ title: 'Entanglement spectrum of a two-mode squeezed vacuum, r = 1', x: [-.5, 9.5], y: [0, 6.5], xl: 'level index n', yl: 'ξₙ = −ln λₙ', xt: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9], series: [{ pts, c: C.violet, w: 0, mk: 5 }], extra: A => pts.map(p => Q.line(A.X(p[0]) - 14, A.Y(p[1]), A.X(p[0]) + 14, A.Y(p[1]), C.violet, 2.5)).join('') }); } });

  V({ id: 'concurrence-purity', n: 161, cat: 'geom', dom: 'theory', form: 'plot', name: 'Concurrence versus purity plot',
    what: 'Plotting an entanglement measure such as concurrence against a mixedness measure such as purity Tr ρ² shows how noise destroys entanglement for different families of states. The region reachable by all two-qubit states is bounded above by the maximally entangled mixed states (MEMS).',
    read: 'Pure states sit at purity 1 and can have any concurrence. Different noise processes trace different curves: some lose entanglement abruptly, others only gradually.',
    ex: 'Two exactly computed families. Werner states: purity (1 + 3p²)/4 and concurrence max(0, (3p − 1)/2). A Bell state with amplitude damping γ on one qubit: concurrence √(1 − γ) and purity [1 + 2(1 − γ) + (1 − γ)² + γ²]/4.',
    used: 'Entanglement under decoherence, MEMS studies (Munro, James, White and Kwiat), and experimental characterization of photonic and superconducting Bell pairs.',
    w: ['Concurrence_(quantum_computing)', 'Purity_(quantum_mechanics)'], ax: ['quant-ph/9709029'], rel: ['werner-line', 'schmidt-diagram'],
    draw: () => { const ps = Q.range(0, 1, 100), gs = Q.range(0, 1, 100); return Q.plot({ title: 'Entanglement versus mixedness (two qubits)', x: [.25, 1], y: [0, 1.02], xl: 'purity Tr ρ²', yl: 'concurrence C', series: [{ pts: ps.map(p => [(1 + 3 * p * p) / 4, Math.max(0, (3 * p - 1) / 2)]), c: C.red, label: 'Werner states' }, { pts: gs.map(g => [(1 + 2 * (1 - g) + (1 - g) ** 2 + g * g) / 4, Math.sqrt(1 - g)]), c: C.blue, label: 'Bell + amp. damping' }], legX: 70, legY: 40 }); } });

  V({ id: 'graph-state', n: 162, cat: 'geom', dom: 'theory', form: 'graph', name: 'Graph-state diagram',
    what: 'A graph state |G⟩ is made by putting every vertex qubit in |+⟩ and applying CZ along every edge. Its stabilizers are K_a = X_a ∏_{b∈N(a)} Z_b, one per vertex, so the graph completely specifies the state.',
    read: 'Vertices are qubits and edges are CZ gates (or, equivalently, the Z-correlations in the stabilizers). Graph states that differ by local Clifford operations are related by local complementation. Many entanglement properties, such as Schmidt rank across a cut, are graph quantities.',
    ex: 'A 5-vertex ring graph and its five stabilizer generators, for example K₁ = Z₅ X₁ Z₂.',
    used: 'Measurement-based quantum computing, quantum networks and repeaters, stabilizer codes, and multipartite entanglement theory (Hein et al.).',
    w: ['Graph_state'], ax: ['quant-ph/0602096'], rel: ['local-complementation', 'hypergraph-state', 'cluster-state-mbqc'],
    draw: () => { const N = [...Array(5).keys()].map(k => ({ id: k, x: 140 + 85 * Math.sin(2 * PI * k / 5), y: 150 - 85 * Math.cos(2 * PI * k / 5), label: String(k + 1), fill: '#e6edfb', r: 15, ls: 12, lw: 700 }));
      let s = Q.title(460, 'Ring graph state on 5 qubits') + Q.graph(N, [0, 1, 2, 3, 4].map(k => [k, (k + 1) % 5, { c: C.ink, w: 2 }]));
      ['K₁ = Z₅ X₁ Z₂', 'K₂ = Z₁ X₂ Z₃', 'K₃ = Z₂ X₃ Z₄', 'K₄ = Z₃ X₄ Z₅', 'K₅ = Z₄ X₅ Z₁'].forEach((t, i) => s += Q.text(280, 80 + i * 26, t, { size: 13, a: 'start', mono: true }));
      s += Q.text(140, 275, 'edge = CZ between |+⟩ qubits', { size: 11, c: C.mute }); return Q.svg(460, 290, s); } });

  V({ id: 'local-complementation', n: 163, cat: 'geom', dom: 'theory', form: 'graph', name: 'Local-complementation orbit diagram',
    what: 'Local complementation at a vertex a complements the subgraph induced by its neighbors: neighbor pairs that were connected become disconnected and vice versa. It corresponds to a local Clifford operation on the graph state, so graphs in the same orbit describe equally entangled states.',
    read: 'Arrows show local complementations. Any two graph states related by local Clifford operations are connected by a sequence of such moves (Van den Nest, Dehaene and De Moor). Orbit sizes are used to classify graph-state entanglement.',
    ex: 'The star graph on four vertices (center a) turns into the complete graph K₄ after local complementation at a. Both describe the 4-qubit GHZ state up to local unitaries.',
    used: 'Classifying graph states, optimizing photonic resource states, and reducing CZ counts in measurement-based protocols.',
    w: ['Graph_state', 'Local_complementation'], ax: ['quant-ph/0308151'], rel: ['graph-state', 'locc-slocc-classes'],
    draw: () => { const pos = (ox) => [{ id: 'a', x: ox, y: 150 }, { id: 'b', x: ox, y: 65 }, { id: 'c', x: ox - 75, y: 205 }, { id: 'd', x: ox + 75, y: 205 }].map(n => Object.assign(n, { label: n.id, r: 14, fill: n.id === 'a' ? '#fde6d6' : '#e6edfb', ls: 12, lw: 700 }));
      const L = pos(110), R = pos(370); let s = Q.title(480, 'Local complementation at vertex a') + Q.graph(L, [['a', 'b'], ['a', 'c'], ['a', 'd']].map(e => [...e, { c: C.ink, w: 2 }])) + Q.graph(R, [['a', 'b'], ['a', 'c'], ['a', 'd'], ['b', 'c', { c: C.red, w: 2 }], ['c', 'd', { c: C.red, w: 2 }], ['b', 'd', { c: C.red, w: 2 }]].map(e => e.length === 2 ? [...e, { c: C.ink, w: 2 }] : e));
      s += Q.arrow(200, 140, 280, 140, C.amber, 2.5, 10) + Q.text(240, 125, 'τ_a', { size: 13, it: true }) + Q.text(110, 250, 'star graph', { size: 11.5 }) + Q.text(370, 250, 'complete graph K₄ (new edges red)', { size: 11.5 }); return Q.svg(480, 270, s); } });

  V({ id: 'hypergraph-state', n: 164, cat: 'geom', dom: 'theory', form: 'graph', name: 'Hypergraph-state diagram',
    what: 'Hypergraph states generalize graph states by allowing hyperedges that join more than two vertices. A hyperedge on k vertices stands for a k-qubit controlled-Z gate (CZ, CCZ, ...) applied to qubits prepared in |+⟩.',
    read: 'Ordinary lines are CZ gates and shaded regions are multi-qubit hyperedges. Unlike graph states, hypergraph states with hyperedges of size three or more are generally not stabilizer states, so they can carry magic.',
    ex: 'Four qubits with an ordinary edge {3, 4} and a 3-hyperedge {1, 2, 3} representing CCZ. The state is CCZ₁₂₃ CZ₃₄ |++++⟩.',
    used: 'Measurement-based computation with non-Clifford resources, Bell nonlocality of hypergraph states, and quantum algorithms that produce phase states.',
    w: ['Graph_state', 'Hypergraph'], ax: ['1211.5554'], rel: ['graph-state', 'zh-diagram'],
    draw: () => { const N = [{ id: 1, x: 110, y: 80 }, { id: 2, x: 80, y: 210 }, { id: 3, x: 220, y: 170 }, { id: 4, x: 340, y: 120 }].map(n => Object.assign(n, { label: String(n.id), r: 15, fill: '#e6edfb', ls: 12, lw: 700 }));
      let s = Q.title(440, 'Hypergraph state with a CCZ hyperedge') + Q.poly([[110, 80], [80, 210], [220, 170]], '#7a4cc233', C.violet, 2) + Q.graph(N, [[3, 4, { c: C.ink, w: 2.2 }]]);
      s += Q.text(135, 150, 'CCZ', { size: 12, w: 700, c: C.violet }) + Q.text(285, 135, 'CZ', { size: 12, w: 700 }) + Q.text(220, 265, 'state = CCZ₁₂₃ CZ₃₄ |++++⟩', { size: 12.5, mono: true }); return Q.svg(440, 290, s); } });

  V({ id: 'locc-slocc-classes', n: 165, cat: 'geom', dom: 'theory', form: 'diagram', name: 'LOCC and SLOCC classification diagram',
    aka: 'Also called the onion diagram of three-qubit entanglement.',
    what: 'Under stochastic local operations and classical communication (SLOCC), pure three-qubit states fall into six classes: fully product, three biseparable classes (A-BC, B-AC, C-AB), the W class and the GHZ class (Dür, Vidal and Cirac). The diagram nests them by which can be reached from which.',
    read: 'Arrows point from a class to classes reachable by non-invertible SLOCC. GHZ and W cannot be converted into each other even probabilistically. The GHZ class is generic (open and dense) while the W class has measure zero but lies in the closure of the GHZ class.',
    ex: 'The six SLOCC classes of three qubits with representatives GHZ = (|000⟩ + |111⟩)/√2 and W = (|001⟩ + |010⟩ + |100⟩)/√3.',
    used: 'Multipartite entanglement theory, choosing resource states for protocols, and entanglement witnesses that distinguish GHZ from W types.',
    w: ['W_state', 'Greenberger%E2%80%93Horne%E2%80%93Zeilinger_state', 'LOCC'], ax: ['quant-ph/0005115'], rel: ['entanglement-polytope', 'local-complementation', 'separable-convex-set'],
    draw: () => { const W = 460, H = 330; let s = Q.title(W, 'SLOCC classes of three qubits');
      const box = (x, y, l, sub, c) => Q.rect(x - 62, y - 22, 124, 44, c + '22', c, 1.6, 8) + Q.text(x, y - 5, l, { size: 13, w: 700 }) + Q.text(x, y + 11, sub, { size: 10, c: C.mute });
      s += box(130, 70, 'GHZ', '(|000⟩+|111⟩)/√2', C.red) + box(330, 70, 'W', '|001⟩+|010⟩+|100⟩', C.blue);
      [['A-BC', 90], ['B-AC', 230], ['C-AB', 370]].forEach(([l, x]) => s += box(x, 180, l, 'Bell ⊗ qubit', C.teal));
      s += box(230, 285, 'A-B-C', 'product', C.ink);
      [130, 330].forEach(x => [90, 230, 370].forEach(y => s += Q.arrow(x, 94, y + (x - y) * .1, 156, C.mute, 1.2, 6)));
      [90, 230, 370].forEach(x => s += Q.arrow(x, 204, 230 + (x - 230) * .25, 261, C.mute, 1.2, 6));
      s += Q.text(230, 64, 'no SLOCC map either way', { size: 10, c: C.red }) + Q.line(195, 72, 265, 72, C.red, 1.2, '3 3'); return Q.svg(W, H, s); } });

  V({ id: 'mutual-info-heatmap', n: 166, cat: 'geom', dom: 'theory', form: 'matrix', name: 'Mutual-information heatmap',
    what: 'A heatmap of the quantum mutual information I(i : j) = S(i) + S(j) − S(ij) between every pair of sites. It reveals which parts of a many-body or circuit state are correlated, classically or quantum mechanically.',
    read: 'Bright off-diagonal cells are strongly correlated pairs. Bell pairs give I = 2 bits. GHZ-type correlations give I = 1 bit between every pair because the pair state is classically correlated. Distance dependence reveals locality or long-range order.',
    ex: 'Nine qubits: three Bell pairs nested as a rainbow (0-5, 1-4, 2-3) and a GHZ state on qubits 6, 7, 8. Values are exact: 2 bits for Bell pairs, 1 bit inside the GHZ triple, 0 elsewhere.',
    used: 'Tensor-network site ordering in quantum chemistry DMRG, rainbow chains, scrambling studies, and quantum circuit diagnostics.',
    w: ['Quantum_mutual_information'], rel: ['entropy-venn', 'area-volume-law'],
    draw: () => { const n = 9, M = Array.from({ length: n }, () => Array(n).fill(0)); [[0, 5], [1, 4], [2, 3]].forEach(([a, b]) => { M[a][b] = M[b][a] = 2; }); [[6, 7], [6, 8], [7, 8]].forEach(([a, b]) => { M[a][b] = M[b][a] = 1; }); const L = [...Array(n).keys()].map(String);
      return Q.heat({ M, vmin: 0, vmax: 2, rl: L, cl: L, title: 'Mutual information I(i : j) in bits', cblab: 'bits', vals: v => v ? String(v) : '', vc: v => v > 1 ? '#222' : '#fff', xl: 'qubit j', yl: 'qubit i', W: 440, H: 380 }); } });
})();
