(function () {
  const { col: C } = Q; const PI = Math.PI;
  /* braid renderer: n strands, word = [[i, +1|-1], ...] (i = 0-based left strand) */
  const braid = (n, word, o = {}) => { const dx = o.dx || 60, dy = o.dy || 50, x0 = o.x0 || 60, y0 = o.y0 || 40; const pos = [...Array(n).keys()], cols = o.cols || Q.PAL; let s = '';
    const seg = (x1, y1, x2, y2, c, halo) => { const d = `M${x1} ${y1}C${x1} ${(y1 + y2) / 2} ${x2} ${(y1 + y2) / 2} ${x2} ${y2}`; return (halo ? Q.path(d, '#fff', 'none', 9) : '') + Q.path(d, c, 'none', 3.2); };
    word.forEach(([i, sg], k) => { const y1 = y0 + k * dy, y2 = y1 + dy; let under = '', over = '', straight = '';
      pos.forEach((strand, p) => { if (p === i || p === i + 1) return; straight += Q.line(x0 + p * dx, y1, x0 + p * dx, y2, cols[strand % 8], 3.2); });
      const a = pos[i], b = pos[i + 1]; const sa = seg(x0 + i * dx, y1, x0 + (i + 1) * dx, y2, cols[a % 8], sg > 0), sb = seg(x0 + (i + 1) * dx, y1, x0 + i * dx, y2, cols[b % 8], sg < 0);
      s += straight + (sg > 0 ? sb + sa : sa + sb); pos[i] = b; pos[i + 1] = a; });
    return { s, H: y0 + word.length * dy }; };

  V({ id: 'anyon-worldline', n: 88, cat: 'topo', dom: 'theory', form: 'diagram', name: 'Anyon worldline diagram',
    aka: 'Also covers the general worldline diagram (merged).',
    what: 'In 2+1 dimensions the history of quasiparticles is drawn as worldlines in spacetime, with time running upward. Pairs are created from the vacuum (a cup), moved around each other, and fused (a cap). For anyons, the resulting picture is a link whose topology determines the quantum amplitude.',
    read: 'Only the topology of the worldlines matters, not their exact shape. A full loop of one anyon around another gives a monodromy phase (for example −1 for an e particle around an m particle in the toric code). For non-Abelian anyons, the fusion outcome at the top can change, which is the basis of topological gates.',
    ex: 'Two anyon pairs created from vacuum (red and blue). The inner red and blue anyons are exchanged twice, so one winds fully around the other (the braid σ₂²), and then each pair fuses again. The two closed worldlines form a Hopf link.',
    used: 'Topological quantum computation (Kitaev; Nayak et al.), Chern-Simons theory, and teaching anyon statistics.',
    w: ['Anyon', 'Topological_quantum_computer'], ax: ['0707.1889', 'quant-ph/9707021'], rel: ['braiding-diagram', 'fusion-tree', 'toric-code'],
    draw: () => { const x0 = 100, dx = 70, y0 = 80, dy = 70; const b = braid(4, [[1, 1], [1, 1]], { x0, dx, y0, dy, cols: [C.red, C.red, C.blue, C.blue] }); const H = b.H + 80; const fl = y => H - y;
      let s = Q.title(420, 'Worldlines of two anyon pairs (time upward)') + `<g transform="translate(0,${H}) scale(1,-1)">${b.s}` + Q.path(`M${x0} ${y0}C${x0} ${y0 - 45} ${x0 + dx} ${y0 - 45} ${x0 + dx} ${y0}`, C.red, 'none', 3.2) + Q.path(`M${x0 + 2 * dx} ${y0}C${x0 + 2 * dx} ${y0 - 45} ${x0 + 3 * dx} ${y0 - 45} ${x0 + 3 * dx} ${y0}`, C.blue, 'none', 3.2) + Q.path(`M${x0} ${b.H}C${x0} ${b.H + 45} ${x0 + dx} ${b.H + 45} ${x0 + dx} ${b.H}`, C.red, 'none', 3.2) + Q.path(`M${x0 + 2 * dx} ${b.H}C${x0 + 2 * dx} ${b.H + 45} ${x0 + 3 * dx} ${b.H + 45} ${x0 + 3 * dx} ${b.H}`, C.blue, 'none', 3.2) + '</g>';
      s += Q.arrow(40, H - 30, 40, 50, C.mute, 1.2) + Q.text(40, 40, 'time', { size: 10.5, c: C.mute }) + Q.text(x0 + 1.5 * dx, H - 22, 'pair creation (cups)', { size: 10.5, c: C.mute }) + Q.text(x0 + 1.5 * dx, H - b.H - 52 + 0, 'fusion back to vacuum (caps)', { size: 10.5, c: C.mute }).replace(/y="[^"]*"/, 'y="' + (H - b.H - 40) + '"') + Q.text(x0 + 3 * dx + 20, H - (y0 + dy), 'one full exchange σ₂²', { size: 10.5, a: 'start' }); return Q.svg(480, H + 10, s); } });

  V({ id: 'braiding-diagram', n: 89, cat: 'topo', dom: 'theory', form: 'diagram', name: 'Braiding diagram',
    aka: 'Also covers the anyon braiding diagram (merged).',
    what: 'Exchanging identical particles in two dimensions is described by the braid group. A braid diagram draws n strands from bottom to top; each crossing is a generator σᵢ (strand i passes over strand i + 1) or its inverse. For anyons, each braid acts as a unitary on the fusion space.',
    read: 'Read crossings bottom to top. Braids that can be deformed into each other without cutting strands are equal; the key relations are σᵢσᵢ₊₁σᵢ = σᵢ₊₁σᵢσᵢ₊₁ and σᵢσⱼ = σⱼσᵢ for |i − j| ≥ 2. For non-Abelian anyons such as Fibonacci anyons, braids are dense in the unitary group, so braiding alone is universal.',
    ex: 'The braid σ₁σ₂⁻¹σ₁σ₂ on three strands, drawn with over and under crossings.',
    used: 'Topological quantum computing, knot invariants, and Majorana braiding proposals.',
    w: ['Braid_group', 'Topological_quantum_computer'], ax: ['0707.1889'], rel: ['anyon-worldline', 'fusion-tree', 'knot-diagram'],
    draw: () => { const b = braid(3, [[0, 1], [1, -1], [0, 1], [1, 1]], { x0: 140, dx: 70, y0: 50, dy: 60, cols: [C.red, C.blue, C.teal] }); let s = Q.title(420, 'Braid σ₁ σ₂⁻¹ σ₁ σ₂ (read bottom to top)') + `<g transform="translate(0,${b.H + 50}) scale(1,-1)">${b.s}</g>`;
      ['σ₁', 'σ₂⁻¹', 'σ₁', 'σ₂'].forEach((l, k) => s += Q.text(330, b.H + 50 - (50 + k * 60 + 30), l, { size: 13, a: 'start', w: 700 })); return Q.svg(420, b.H + 60, s); } });

  V({ id: 'topological-defect', n: 122, cat: 'topo', dom: 'theory', form: 'diagram', name: 'Topological defect diagram',
    what: 'Topological codes can host defects: domain walls across which anyon types are relabeled, and twist defects where such a wall ends. In the toric or surface code, an e-m exchanging domain wall turns an e particle into an m particle as it crosses; twists at the wall ends behave like non-Abelian objects (Bombin).',
    read: 'The dashed line is the domain wall and the stars are twist defects. Carrying an anyon around a single twist returns it as the other type. Moving or braiding twists implements Clifford gates in some proposals.',
    ex: 'A schematic toric-code region with one e-m exchanging domain wall ending at two twist defects, and an anyon path that crosses the wall and changes from e to m.',
    used: 'Twist-based logical gates, lattice surgery variants, and topological phases with symmetry defects.',
    w: ['Toric_code', 'Anyon'], ax: ['1004.1838'], rel: ['toric-code', 'anyon-worldline'],
    draw: () => { let s = Q.title(440, 'Domain wall with twist defects (schematic)'); for (let i = 0; i < 8; i++) s += Q.line(40 + i * 50, 50, 40 + i * 50, 300, '#dfe4ea', 1.2); for (let j = 0; j < 6; j++) s += Q.line(40, 50 + j * 50, 390, 50 + j * 50, '#dfe4ea', 1.2);
      s += Q.line(140, 175, 300, 175, C.violet, 3, '7 5') + Q.text(220, 165, 'e ↔ m domain wall', { size: 11, c: C.violet }) + Q.text(140, 175, '★', { size: 22, c: C.amber }) + Q.text(300, 175, '★', { size: 22, c: C.amber });
      s += Q.path('M200 280 C200 230 220 200 220 175 C220 140 240 110 250 80', C.red, 'none', 2.5) + Q.circ(200, 280, 8, C.red, '#fff', 1.4) + Q.text(185, 290, 'e', { size: 13, w: 700, c: C.red, a: 'end' }) + Q.circ(250, 80, 8, C.blue, '#fff', 1.4) + Q.text(265, 75, 'm', { size: 13, w: 700, c: C.blue, a: 'start' }) + Q.text(140, 205, 'twist', { size: 10.5, c: C.amber }); return Q.svg(440, 315, s); } });

  V({ id: 'spin-network', n: 123, cat: 'topo', dom: 'theory', form: 'graph', name: 'Spin network diagram',
    what: 'A spin network (Penrose) is a graph whose edges are labeled by irreducible representations of SU(2), that is by spins j = 0, 1/2, 1, ..., and whose trivalent vertices are intertwiners. At each vertex the three spins must satisfy the triangle inequality and sum to an integer.',
    read: 'Edge labels are spins. A vertex with spins (j₁, j₂, j₃) is allowed only if |j₁ − j₂| ≤ j₃ ≤ j₁ + j₂ and j₁ + j₂ + j₃ is an integer. Evaluating a closed network gives numbers built from Wigner 6j symbols; in loop quantum gravity, spin networks label states of quantum geometry.',
    ex: 'A small closed network (a tetrahedral graph) with edge spins chosen so that every vertex satisfies the coupling rules, checked programmatically.',
    used: 'Angular momentum recoupling, loop quantum gravity, Turaev-Viro and Levin-Wen string-net models of topological order.',
    w: ['Spin_network'], rel: ['birdtrack', 'fusion-tree', 'penrose-notation'],
    draw: () => { const P = { a: [220, 60], b: [90, 270], c: [350, 270], d: [220, 190] }, E = [['a', 'b', '1/2'], ['a', 'c', '1/2'], ['b', 'c', '1'], ['a', 'd', '1'], ['b', 'd', '1/2'], ['c', 'd', '1/2']];
      const val = t => t.includes('/') ? .5 : +t; const ok = Object.keys(P).every(v => { const js = E.filter(e => e[0] === v || e[1] === v).map(e => val(e[2])); const [x, y, z] = js; return Math.abs(x - y) <= z && z <= x + y && Number.isInteger(x + y + z); });
      let s = Q.title(440, 'Spin network' + (ok ? ' (all vertices valid)' : '')); E.forEach(([a, b, j]) => s += Q.line(...P[a], ...P[b], C.violet, 2.5) + Q.rect((P[a][0] + P[b][0]) / 2 - 15, (P[a][1] + P[b][1]) / 2 - 10, 30, 20, '#fff', 'none', 0) + Q.text((P[a][0] + P[b][0]) / 2, (P[a][1] + P[b][1]) / 2, j, { size: 12, w: 700 }));
      Object.values(P).forEach(p => s += Q.circ(...p, 7, C.ink, '#fff', 1.2)); return Q.svg(440, 300, s); } });

  V({ id: 'birdtrack', n: 124, cat: 'topo', dom: 'theory', form: 'diagram', name: 'Birdtrack diagram',
    what: 'Birdtracks (Cvitanović; building on Penrose) are a diagrammatic notation for invariant tensors of Lie groups. Lines carry representation indices, and identities between group-theory tensors become identities between drawings.',
    read: 'Lines with arrows are fundamental-representation indices; curly or dashed lines are adjoint indices. The SU(N) Fierz completeness relation says a gluon (adjoint) line exchanged between two quark lines equals one half of the crossed lines minus 1/N times the parallel lines.',
    ex: 'The SU(N) completeness relation (Tᵃ)ᵢⱼ(Tᵃ)ₖₗ = ½(δᵢₗδₖⱼ − (1/N)δᵢⱼδₖₗ), with generators normalized as Tr(TᵃTᵇ) = ½δᵃᵇ.',
    used: 'Group theory computations in particle physics, color factors in QCD, and unitary designs (Weingarten calculus) in quantum information.',
    w: ['Penrose_graphical_notation'], x: [['Birdtracks (Cvitanović, online book)', 'http://birdtracks.eu']], rel: ['penrose-notation', 'spin-network'],
    draw: () => { let s = Q.title(520, 'SU(N) completeness relation as birdtracks'); const ql = (x, y1, y2) => Q.line(x, y1, x, y2, C.ink, 2.4) + Q.poly([[x, (y1 + y2) / 2 - 6], [x - 5, (y1 + y2) / 2 + 4], [x + 5, (y1 + y2) / 2 + 4]], C.ink, C.ink, 1);
      s += ql(60, 70, 190) + ql(130, 70, 190) + Q.path('M60 130' + [...Array(7)].map((_, k) => ` Q${70 + k * 10} ${k % 2 ? 140 : 120} ${70 + k * 10} 130`).join(''), C.red, 'none', 2);
      s += Q.text(170, 130, '= ½ (', { size: 18 }) + Q.path('M215 70 C215 130 275 130 275 190', C.ink, 'none', 2.4) + Q.path('M275 70 C275 130 215 130 215 190', C.ink, 'none', 2.4) + Q.text(320, 130, '− 1/N', { size: 18 }) + Q.path('M370 70 C370 110 420 110 420 70', C.ink, 'none', 2.4) + Q.path('M370 190 C370 150 420 150 420 190', C.ink, 'none', 2.4) + Q.text(450, 130, ')', { size: 22 });
      s += Q.text(95, 215, 'i ... j and k ... l lines with a gluon', { size: 10.5, c: C.mute }); return Q.svg(520, 235, s); } });

  V({ id: 'fusion-tree', n: 243, cat: 'topo', dom: 'theory', form: 'diagram', name: 'Fusion tree diagram with F-moves and R-moves',
    what: 'States of several anyons with a fixed total charge are labeled by fusion trees: binary trees whose internal edges carry intermediate fusion outcomes. Changing the order in which anyons are fused is a basis change called an F-move; exchanging two anyons that fuse directly multiplies by a phase R.',
    read: 'Leaves are the anyons and the root is the total charge. For Fibonacci anyons the rule τ × τ = 1 + τ means each internal edge can be 1 or τ; the number of allowed trees grows like the Fibonacci numbers. The F-matrix for three τ anyons with total charge τ is [[φ⁻¹, φ^{−1/2}], [φ^{−1/2}, −φ⁻¹]], with φ the golden ratio.',
    ex: 'Two fusion trees for three Fibonacci anyons, (τ × τ) × τ and τ × (τ × τ), related by the F-move whose matrix entries are evaluated numerically (φ⁻¹ ≈ 0.618, φ^{−1/2} ≈ 0.786).',
    used: 'Topological quantum computation, anyon models (modular tensor categories), and the Fibonacci and Ising anyon models.',
    w: ['Fibonacci_anyons', 'Anyon'], ax: ['0707.1889', 'cond-mat/0506438'], rel: ['braiding-diagram', 'anyon-worldline'],
    draw: () => { const phi = (1 + Math.sqrt(5)) / 2; let s = Q.title(540, 'F-move for three Fibonacci anyons'); const tree = (ox, left) => { const L = [[ox, 210], [ox + 60, 210], [ox + 120, 210]], mid = left ? [ox + 30, 160] : [ox + 90, 160], root = [ox + 60, 100]; let t = left ? Q.line(...L[0], ...mid, C.ink, 2) + Q.line(...L[1], ...mid, C.ink, 2) + Q.line(...mid, ...root, C.violet, 2.5) + Q.line(...L[2], ...root, C.ink, 2) : Q.line(...L[1], ...mid, C.ink, 2) + Q.line(...L[2], ...mid, C.ink, 2) + Q.line(...mid, ...root, C.violet, 2.5) + Q.line(...L[0], ...root, C.ink, 2); t += Q.line(...root, root[0], 60, C.ink, 2) + Q.text(root[0] + 10, 66, 'τ', { size: 13, it: true, a: 'start' }); L.forEach(p => t += Q.text(p[0], p[1] + 14, 'τ', { size: 13, it: true })); t += Q.text(mid[0] + (left ? -12 : 12), mid[1] - 18, 'a', { size: 13, it: true, c: C.violet }); return t; };
      s += tree(40, true) + Q.arrow(195, 150, 285, 150, C.amber, 2, 9) + Q.text(240, 135, 'F', { size: 15, it: true, w: 700, c: C.amber }) + tree(320, false);
      s += Q.text(270, 255, `F = [[${(1 / phi).toFixed(3)}, ${(1 / Math.sqrt(phi)).toFixed(3)}], [${(1 / Math.sqrt(phi)).toFixed(3)}, ${(-1 / phi).toFixed(3)}]]  in basis a ∈ {1, τ}`, { size: 11.5, mono: true }); return Q.svg(540, 270, s); } });

  V({ id: 'knot-diagram', n: 244, cat: 'topo', dom: 'theory', form: 'diagram', name: 'Knot and link diagram',
    what: 'A knot diagram projects a closed curve in 3D onto the plane, marking at each crossing which strand passes over. Knot invariants such as the Jones polynomial distinguish knots and are tied to quantum physics: they arise from Chern-Simons theory and from braiding of anyons.',
    read: 'Breaks in a strand show where it passes under. Diagrams related by Reidemeister moves represent the same knot. Approximating the Jones polynomial at certain roots of unity is BQP-complete (Aharonov, Jones and Landau; Freedman, Larsen and Wang).',
    ex: 'A trefoil knot drawn from the parametrization x = sin t + 2 sin 2t, y = cos t − 2 cos 2t, z = −sin 3t, rendered with over and under crossings from the z coordinate. Its Jones polynomial is t + t³ − t⁴ (or the mirror version for the other chirality).',
    used: 'Topological quantum computation, quantum algorithms for knot invariants, and topological field theory.',
    w: ['Trefoil_knot', 'Jones_polynomial'], ax: ['quant-ph/0511096'], rel: ['braiding-diagram', 'anyon-worldline'],
    draw: () => { const N = 600, pts = Q.range(0, 2 * PI, N + 1).map(t => [Math.sin(t) + 2 * Math.sin(2 * t), Math.cos(t) - 2 * Math.cos(2 * t), -Math.sin(3 * t)]); const X = p => 220 + 48 * p[0], Y = p => 160 - 48 * p[1];
      let s = Q.title(440, 'Trefoil knot') + Q.path(Q.pl(pts.map(p => [X(p), Y(p)])), C.violet, 'none', 4.5); const up = new Set();
      const inter = (a, b, c, d) => { const den = (X(b) - X(a)) * (Y(d) - Y(c)) - (Y(b) - Y(a)) * (X(d) - X(c)); if (Math.abs(den) < 1e-9) return false; const u = ((X(c) - X(a)) * (Y(d) - Y(c)) - (Y(c) - Y(a)) * (X(d) - X(c))) / den, v = ((X(c) - X(a)) * (Y(b) - Y(a)) - (Y(c) - Y(a)) * (X(b) - X(a))) / den; return u >= 0 && u <= 1 && v >= 0 && v <= 1; };
      for (let i = 0; i < N; i++) for (let j = i + 20; j < N; j++) { if (i < 20 && j > N - 20) continue; if (inter(pts[i], pts[i + 1], pts[j], pts[j + 1])) { const k = pts[i][2] > pts[j][2] ? i : j; for (let w = -9; w <= 9; w++) up.add(((k + w) % N + N) % N + (Math.abs(w) <= 4 ? 0 : 0.5)); } }
      let halo = '', top = ''; up.forEach(ii => { const i = Math.floor(ii), a = pts[i], b = pts[i + 1]; if (ii === i) halo += Q.line(X(a), Y(a), X(b), Y(b), '#ffffff', 13); top += Q.line(X(a), Y(a), X(b), Y(b), C.violet, 4.5); });
      return Q.svg(440, 345, s + halo + top + Q.text(220, 332, 'Jones polynomial (right-handed): t + t³ − t⁴', { size: 11.5 })); } });

  V({ id: 'kitaev-chain', n: 245, cat: 'topo', dom: 'theory', form: 'diagram', name: 'Kitaev chain and Majorana pairing diagram',
    what: 'In the Kitaev chain each fermion site is split into two Majorana operators, γ₂ⱼ₋₁ and γ₂ⱼ. In the trivial phase Majoranas pair up within each site; in the topological phase they pair across neighboring sites, leaving one unpaired Majorana zero mode at each end of the chain.',
    read: 'Ovals show which Majoranas are coupled. The two unpaired end modes together form one nonlocal fermion whose occupation costs zero energy, which can store a topologically protected qubit. The phases are separated by a gap closing at |μ| = 2t (with Δ = t).',
    ex: 'The two limiting cases for a 5-site chain: μ ≠ 0, t = Δ = 0 (trivial, on-site pairing) and μ = 0, t = Δ (topological, inter-site pairing with free end modes).',
    used: 'Majorana-based qubit proposals, topological superconductivity in nanowires, and teaching topological phases.',
    w: ['Kitaev_chain', 'Majorana_fermion'], ax: ['cond-mat/0010440'], rel: ['fusion-tree', 'braiding-diagram'],
    draw: () => { let s = Q.title(520, 'Majorana pairing in the Kitaev chain'); const n = 5, X = k => 60 + k * 44; const row = (y, inter, l) => { let t = Q.text(20, y - 30, l, { size: 12, w: 700, a: 'start' }); for (let j = 0; j < n; j++) t += Q.rect(X(2 * j) - 14, y - 16, 58, 32, 'none', '#c8cfd6', 1.2, 14);
        if (!inter) for (let j = 0; j < n; j++) t += Q.line(X(2 * j), y, X(2 * j + 1), y, C.blue, 4); else for (let j = 0; j < n - 1; j++) t += Q.line(X(2 * j + 1), y, X(2 * j + 2), y, C.red, 4);
        for (let k = 0; k < 2 * n; k++) { const free = inter && (k === 0 || k === 2 * n - 1); t += Q.circ(X(k), y, 8, free ? C.amber : '#fff', C.ink, 1.4); } if (inter) t += Q.text(X(0), y + 28, 'free γ₁', { size: 10.5, c: C.amber }) + Q.text(X(2 * n - 1), y + 28, 'free γ₁₀', { size: 10.5, c: C.amber }); return t; };
      s += row(90, false, 'trivial phase: pairing within each site (gray boxes)') + row(210, true, 'topological phase: pairing between sites, zero modes at the ends'); return Q.svg(520, 260, s); } });

  V({ id: 'berry-phase-loop', n: 246, cat: 'topo', dom: 'theory', form: 'geometric', name: 'Berry phase loop on the Bloch sphere',
    what: 'A spin-1/2 that adiabatically follows a magnetic field whose direction traces a closed loop acquires, besides the dynamical phase, a geometric (Berry) phase equal to minus one half of the solid angle enclosed by the loop on the sphere.',
    read: 'The shaded cap is the enclosed solid angle Ω. For a cone of half-angle θ, Ω = 2π(1 − cos θ), so the Berry phase of the aligned state is −π(1 − cos θ). The phase depends only on geometry, not on how fast the loop is traversed (as long as it is adiabatic).',
    ex: 'A loop at polar angle θ = π/3, enclosing Ω = π, so the Berry phase is −π/2.',
    used: 'Geometric quantum gates, Aharonov-Bohm and topological band theory (Berry curvature, Chern numbers), and NMR and superconducting-qubit demonstrations.',
    w: ['Geometric_phase', 'Berry_connection_and_curvature'], rel: ['hopf-fibration', 'bloch-sphere'],
    draw: () => { const th = PI / 3; const loop = Q.range(0, 2 * PI, 120).map(p => Q.sph(th, p)); return Q.bloch({ W: 380, H: 350, poles: [], paths: [{ pts: loop, c: C.red, w: 3 }], extra: P => { let s = Q.poly(loop.map(v => P(...v)).map(p => [p[0], p[1]]), '#c2452d22', 'none', 0); const t = P(...Q.sph(th, 0)), o = P(0, 0, 0); s += Q.line(o[0], o[1], t[0], t[1], C.mute, 1.2, '4 3') + Q.text(190, 335, 'Ω = 2π(1 − cos θ) = π  ⇒  Berry phase −Ω/2 = −π/2', { size: 11.5, w: 700 }); return s; }, vecs: [{ v: Q.sph(th, 1), c: C.blue, label: 'B(t)' }] }); } });

  /* ---------------- metrology and thermodynamics ---------------- */
  V({ id: 'sql-heisenberg-scaling', n: 260, cat: 'metro', dom: 'theory', form: 'plot', name: 'Standard quantum limit vs Heisenberg scaling plot',
    what: 'With N independent probes (or N uses of a probe) the phase uncertainty of a measurement scales at best as 1/√N, the standard quantum limit (shot-noise limit). Entangled probes such as GHZ or NOON states can in principle reach 1/N, the Heisenberg limit.',
    read: 'On log-log axes the two limits are straight lines with slopes −1/2 and −1. Real experiments sit between them and, with noise, usually bend back toward SQL-like scaling for large N.',
    ex: 'Δφ = 1/√N and Δφ = 1/N for N = 1 to 10⁴, with illustrative squeezed-state points 6 dB below the SQL.',
    used: 'Quantum metrology (Giovannetti, Lloyd and Maccone), atomic clocks, gravitational-wave detection with squeezed light, and magnetometry.',
    w: ['Quantum_metrology', 'Standard_quantum_limit', 'Heisenberg_limit'], ax: ['quant-ph/0412078', '1102.2318'], rel: ['qfi-plot', 'collective-bloch-squeezing', 'mach-zehnder'],
    draw: () => { const Ns = Q.range(0, 4, 100).map(x => Math.pow(10, x)); return Q.plot({ title: 'Phase uncertainty vs resources N', x: [1, 1e4], y: [1e-4, 1.2], logx: true, logy: true, xl: 'number of probes N', yl: 'Δφ', series: [{ pts: Ns.map(N => [N, 1 / Math.sqrt(N)]), c: C.blue, label: 'SQL 1/√N' }, { pts: Ns.map(N => [N, 1 / N]), c: C.red, label: 'Heisenberg 1/N' }, { pts: [10, 100, 1000, 1e4].map(N => [N, .5 / Math.sqrt(N)]), c: C.teal, w: 0, mk: 4.5, label: 'squeezed, 6 dB' }], legX: 70, legY: 230 }); } });

  V({ id: 'qfi-plot', n: 261, cat: 'metro', dom: 'theory', form: 'plot', name: 'Quantum Fisher information plot',
    what: 'The quantum Fisher information F_Q bounds how precisely a parameter can be estimated: Δθ ≥ 1/√(ν F_Q) for ν repetitions (quantum Cramér-Rao bound). Plotting F_Q, or F_Q per unit time, against interrogation time or probe number compares strategies.',
    read: 'Higher is better. Under independent dephasing at rate γ, the GHZ state has F_Q = N²t²e^{−2Nγt} while N independent qubits have F_Q = Nt²e^{−2γt}. Per unit time the optima are equal, N/(2eγ), so entanglement brings no advantage against this noise (Huelga et al. 1997).',
    ex: 'F_Q/t for N = 10 qubits, γ = 1, comparing GHZ and product strategies; both peaks reach N/(2eγ) ≈ 1.84 at different interrogation times.',
    used: 'Quantum metrology design, entanglement witnesses (F_Q > N certifies entanglement), and noisy metrology bounds.',
    w: ['Quantum_Fisher_information', 'Quantum_Cram%C3%A9r%E2%80%93Rao_bound'], ax: ['quant-ph/9707014', '1102.2318'], rel: ['sql-heisenberg-scaling', 'fidelity-decay'],
    draw: () => { const N = 10, g = 1, ts = Q.range(0, 1.2, 300); return Q.plot({ title: 'QFI per unit time under dephasing, N = 10', x: [0, 1.2], y: [0, 2.1], xl: 'interrogation time t (1/γ)', yl: 'F_Q / t', series: [{ pts: ts.map(t => [t, N * N * t * Math.exp(-2 * N * g * t)]), c: C.red, label: 'GHZ state' }, { pts: ts.map(t => [t, N * t * Math.exp(-2 * g * t)]), c: C.blue, label: 'product state' }], hl: [{ y: N / (2 * Math.E * g), label: 'N/(2eγ)' }], legX: 290, legY: 220 }); } });

  V({ id: 'thermo-majorization', n: 262, cat: 'metro', dom: 'theory', form: 'plot', name: 'Thermo-majorization (Lorenz) curves',
    what: 'In the resource theory of quantum thermodynamics, an energy-incoherent state p can be converted to q by thermal operations exactly when p thermo-majorizes q (Horodecki and Oppenheim). This is checked by drawing thermo-majorization (Lorenz) curves relative to the Gibbs state γ.',
    read: 'Sort the levels by pᵢ/γᵢ in decreasing order and plot cumulative γ (x) against cumulative p (y). The Gibbs state gives the diagonal. If the curve of p lies nowhere below the curve of q, the conversion p → q is possible. Crossing curves mean neither converts into the other.',
    ex: 'A three-level system with Gibbs distribution γ = (0.5, 0.3, 0.2), and two states p = (0.1, 0.2, 0.7) and q = (0.6, 0.3, 0.1), computed exactly. The curve of p lies above that of q, so p can be thermally converted to q.',
    used: 'Single-shot quantum thermodynamics, second laws (Brandão et al.), and resource theories more generally.',
    w: ['Majorization', 'Lorenz_curve', 'Quantum_thermodynamics'], ax: ['1111.3834', '1305.5278'], rel: ['heat-engine-cycle'],
    draw: () => { const g = [.5, .3, .2]; const curve = p => { const idx = [0, 1, 2].sort((a, b) => p[b] / g[b] - p[a] / g[a]); let x = 0, y = 0; const out = [[0, 0]]; idx.forEach(i => { x += g[i]; y += p[i]; out.push([x, y]); }); return out; };
      return Q.plot({ title: 'Thermo-majorization curves, γ = (0.5, 0.3, 0.2)', x: [0, 1], y: [0, 1.02], xl: 'cumulative Gibbs weight', yl: 'cumulative probability', W: 430, H: 380, series: [{ pts: [[0, 0], [1, 1]], c: C.mute, dash: '5 4', label: 'Gibbs state' }, { pts: curve([.1, .2, .7]), c: C.red, mk: 4, label: 'p = (0.1, 0.2, 0.7)' }, { pts: curve([.6, .3, .1]), c: C.blue, mk: 4, label: 'q = (0.6, 0.3, 0.1)' }], legX: 260, legY: 230 }); } });

  V({ id: 'heat-engine-cycle', n: 263, cat: 'metro', dom: 'theory', form: 'diagram', name: 'Quantum heat-engine cycle diagram',
    what: 'A quantum heat engine is drawn as a closed cycle in a plane of a control parameter versus a state variable. In the quantum Otto cycle for a two-level system, the level splitting is changed between ω_c and ω_h in isolation (adiabatic strokes) and the system alternately thermalizes with a hot and a cold bath at fixed splitting.',
    read: 'Horizontal strokes change the frequency at fixed populations and exchange work; vertical strokes change populations at fixed frequency and exchange heat. The enclosed area is the net work per cycle. The Otto efficiency is η = 1 − ω_c/ω_h, never above the Carnot efficiency 1 − T_c/T_h when the engine runs forward.',
    ex: 'A qubit Otto cycle with ω_c = 1, ω_h = 2, hot bath T_h = 4 and cold bath T_c = 1 (units with ħ = k_B = 1). Excited populations at equilibrium are 1/(1 + e^{ω/T}) ≈ 0.378 (hot) and 0.269 (cold), and the efficiency is 1/2.',
    used: 'Quantum thermodynamics, trapped-ion and NV-center heat-engine experiments, and refrigerator algorithms such as algorithmic cooling.',
    w: ['Quantum_heat_engines_and_refrigerators', 'Otto_cycle'], rel: ['thermo-majorization'],
    draw: () => { const wc = 1, wh = 2, Th = 4, Tc = 1, pe = (w, T) => 1 / (1 + Math.exp(w / T)); const ph = pe(wh, Th), pc = pe(wc, Tc);
      const cyc = [[wc, pc], [wh, pc], [wh, ph], [wc, ph], [wc, pc]]; return Q.plot({ title: 'Qubit Otto cycle (η = 1 − ω_c/ω_h = 0.5)', x: [.4, 2.6], y: [.24, .4], xl: 'level splitting ω', yl: 'excited-state population', series: [{ pts: cyc, c: C.violet, w: 2.6, mk: 4 }],
        extra: A => { const mid = (a, b) => [(A.X(a[0]) + A.X(b[0])) / 2, (A.Y(a[1]) + A.Y(b[1])) / 2]; const L = ['1: compress (work in)', '2: hot bath (heat in)', '3: expand (work out)', '4: cold bath (heat out)']; const off = [[0, 16], [10, 0], [0, -14], [-10, 0]]; return cyc.slice(0, 4).map((p, i) => { const m = mid(p, cyc[i + 1]); return Q.text(m[0] + off[i][0], m[1] + off[i][1], L[i], { size: 11, a: i === 1 ? 'start' : i === 3 ? 'end' : 'middle', w: 700 }); }).join(''); } }); } });

  /* ---------------- composite views ---------------- */
  const embed = (id, x, y, w, h) => { const e = QV.entries.find(v => v.id === id); const svg = e.draw(); const vb = svg.match(/viewBox="([^"]+)"/)[1]; return `<svg x="${x}" y="${y}" width="${w}" height="${h}" viewBox="${vb}">${svg.replace(/^<svg[^>]*>/, '').replace(/<\/svg>$/, '')}</svg>`; };

  V({ id: 'backend-dashboard', n: 125, cat: 'comp', dom: 'hardware', form: 'plot', name: 'Backend system snapshot (calibration dashboard)',
    what: 'A dashboard combines a device\'s coupling map, error map, coherence statistics and headline benchmarks (qubit count, quantum volume, EPLG, CLOPS) into one view, typically refreshed after each calibration cycle.',
    read: 'Scan the map for bad qubits and couplers, the histograms for overall spread, and the headline numbers for capability. Values change daily, so dashboards always carry a timestamp.',
    ex: 'A composite of four panels from this catalog (coupling map, error distribution, T1 decay and RB decay), all synthetic, arranged as a backend summary.',
    used: 'Cloud quantum platforms (backend pages), lab monitoring, and selecting devices for jobs.',
    w: ['Cloud-based_quantum_computing'], rel: ['coupling-map', 'error-map', 'calibration-heatmap', 'rb-decay'],
    draw: () => Q.svg(760, 560, Q.text(380, 18, 'Backend snapshot (synthetic data, all panels from this catalog)', { size: 14, w: 700 }) + embed('coupling-map', 0, 30, 380, 176) + embed('error-map', 380, 30, 380, 261) + embed('t1-decay', 0, 296, 380, 261) + embed('rb-decay', 380, 296, 380, 261) + Q.text(190, 240, 'qubits: 26   QV: 32 (illustrative)', { size: 12, w: 700 })) });

  V({ id: 'layout-overlay', n: 126, cat: 'comp', dom: 'computing', form: 'graph', name: 'Circuit-layout overlay on device map',
    what: 'A layout overlay draws which physical qubits a compiled circuit uses on top of the device coupling map, labeling each with its virtual (program) qubit and highlighting the couplers used for two-qubit gates and SWAP routing.',
    read: 'Labeled nodes are in use; their labels give the virtual-to-physical mapping. Thick edges carry two-qubit gates; edges marked SWAP show where the router moved data. A good layout keeps interacting qubits adjacent and avoids high-error elements.',
    ex: 'A 5-qubit GHZ-style circuit mapped onto part of the heavy-hex layout, with one SWAP needed because the device has no qubit with four neighbors.',
    used: 'Qiskit plot_circuit_layout, compiler debugging, and choosing initial layouts.',
    w: ['Superconducting_quantum_computing'], x: [['Qiskit on GitHub', 'https://github.com/Qiskit/qiskit']], rel: ['coupling-map', 'transpiled-circuit', 'heavy-hex'],
    draw: () => { const { P, E } = Q.heavyHex(); const map = { 1: 'v0', 2: 'v1', 0: 'v2', 10: 'v3', 14: 'v4' }; const used = [[1, 2], [1, 0], [1, 10], [10, 14]]; let s = Q.title(560, 'Virtual qubits placed on the device (heavy-hex)');
      E.forEach(([a, b]) => { const u = used.some(([x, y]) => (x === a && y === b) || (x === b && y === a)); s += Q.line(...P[a], ...P[b], u ? C.blue : '#d5dbe1', u ? 6 : 3); });
      s += Q.text((P[10][0] + P[14][0]) / 2 + 26, (P[10][1] + P[14][1]) / 2, 'SWAP', { size: 10.5, w: 700, c: C.red }); Object.entries(P).forEach(([q, p]) => { const v = map[q]; s += Q.circ(...p, 13, v ? C.blue : '#eef1f4', v ? C.blue : '#b8c1cc', 1.2) + Q.text(...p, v || q, { size: 9.5, w: 700, c: v ? '#fff' : C.mute }); });
      return Q.svg(560, 260, s); } });

  V({ id: 'transpiled-circuit', n: 127, cat: 'comp', dom: 'computing', form: 'diagram', name: 'Transpiled-circuit visualization',
    what: 'A transpiled circuit is the program rewritten into a device\'s native gate set and connectivity. Showing it next to the original reveals how abstract gates expand into hardware operations, and how depth and gate counts change.',
    read: 'Compare gate by gate. Here H becomes Rz(π/2)·√X·Rz(π/2) up to a global phase, and CNOT becomes a CZ conjugated by Hadamards on the target, which are then also expanded. Virtual Rz gates are free on many superconducting devices because they are implemented as frame changes.',
    ex: 'A Bell-state circuit (H, CNOT) before and after translation to the native set {Rz, √X, CZ}.',
    used: 'Qiskit and other compilers, cost analysis of algorithms, and understanding why measured circuits are deeper than written.',
    w: ['Quantum_logic_gate', 'Quantum_compiler'], rel: ['circuit-diagram', 'layout-overlay', 'weyl-chamber', 'dag-circuit'],
    draw: () => { const a = Q.circuit(2, [{ t: 'g', q: 0, s: 'H' }, { t: 'cx', c: 0, q: 1 }], { raw: true, labels: ['q₀', 'q₁'], x0: 50, y0: 60 }); const rz = 'Rz(π/2)', sx = '√X', bw = 50;
      const b = Q.circuit(2, [{ t: 'g', q: 0, s: rz, bw, col: 0 }, { t: 'g', q: 0, s: sx, col: 1 }, { t: 'g', q: 0, s: rz, bw, col: 2 }, { t: 'g', q: 1, s: rz, bw, col: 0 }, { t: 'g', q: 1, s: sx, col: 1 }, { t: 'g', q: 1, s: rz, bw, col: 2 }, { t: 'cz', c: 0, q: 1, col: 3 }, { t: 'g', q: 1, s: rz, bw, col: 4 }, { t: 'g', q: 1, s: sx, col: 5 }, { t: 'g', q: 1, s: rz, bw, col: 6 }], { raw: true, labels: ['q₀', 'q₁'], x0: 50, y0: 60, dx: 60 });
      return Q.svg(680, 300, Q.title(680, 'Bell circuit before and after transpilation') + `<g>${a.s}${Q.text(110, 30, 'original', { size: 12, w: 700 })}</g><g transform="translate(180,0)">${b.s}${Q.text(250, 30, 'native gates {Rz, √X, CZ}', { size: 12, w: 700 })}</g>` + Q.text(340, 180, 'H = e^(iπ/4) Rz(π/2) √X Rz(π/2);   CNOT = (I ⊗ H) CZ (I ⊗ H)', { size: 11.5, mono: true })); } });

  V({ id: 'dag-circuit', n: 128, cat: 'comp', dom: 'computing', form: 'graph', name: 'DAG of circuit operations',
    what: 'Compilers represent a circuit as a directed acyclic graph: one node per operation (plus input and output nodes per qubit) and an edge for each qubit wire connecting consecutive operations on that qubit. The DAG exposes true dependencies, independent of how the circuit was drawn.',
    read: 'An operation can run once all its predecessors are done. The longest path is the circuit depth. Optimization passes (gate cancellation, commutation, routing) are graph rewrites on this DAG.',
    ex: 'The DAG of the 3-qubit GHZ circuit with measurement: input nodes, H, two CNOTs, three measurements and output nodes, with edges labeled by qubit.',
    used: 'Qiskit DAGCircuit and transpiler passes, scheduling, and parallelism analysis.',
    w: ['Directed_acyclic_graph'], rel: ['circuit-diagram', 'transpiled-circuit', 'time-sliced-circuit'],
    draw: () => { const N = [{ id: 'i0', x: 50, y: 70, label: 'in q0', shape: 'sq' }, { id: 'i1', x: 50, y: 150, label: 'in q1', shape: 'sq' }, { id: 'i2', x: 50, y: 230, label: 'in q2', shape: 'sq' }, { id: 'h', x: 150, y: 70, label: 'H' }, { id: 'c1', x: 250, y: 110, label: 'CX' }, { id: 'c2', x: 350, y: 190, label: 'CX' }, { id: 'm0', x: 450, y: 70, label: 'M' }, { id: 'm1', x: 450, y: 150, label: 'M' }, { id: 'm2', x: 450, y: 230, label: 'M' }].map(n => Object.assign({ r: 20, fill: n.shape ? '#eef1f4' : '#e6edfb', ls: n.shape ? 9 : 12, lw: 700 }, n));
      const E = [['i0', 'h', 'q0'], ['h', 'c1', 'q0'], ['i1', 'c1', 'q1'], ['c1', 'c2', 'q1'], ['i2', 'c2', 'q2'], ['c1', 'm0', 'q0'], ['c2', 'm1', 'q1'], ['c2', 'm2', 'q2']]; let s = Q.title(500, 'Circuit DAG of the GHZ circuit');
      E.forEach(([a, b, l]) => { const p = N.find(n => n.id === a), q = N.find(n => n.id === b), d = Math.hypot(q.x - p.x, q.y - p.y); s += Q.arrow(p.x + (q.x - p.x) * 21 / d, p.y + (q.y - p.y) * 21 / d, q.x - (q.x - p.x) * 22 / d, q.y - (q.y - p.y) * 22 / d, C.mute, 1.5, 7) + Q.text((p.x + q.x) / 2, (p.y + q.y) / 2 - 8, l, { size: 10, c: C.mute }); });
      return Q.svg(500, 270, s + Q.graph(N, [])); } });

  V({ id: 'resource-estimation', n: 129, cat: 'comp', dom: 'computing', form: 'plot', name: 'Resource estimation chart (T-count, qubit count, depth)',
    what: 'Resource estimates translate an algorithm into the physical requirements of a fault-tolerant machine: logical qubits, T gates (or Toffolis), code distance, physical qubits and runtime. Charts plot these, often as physical qubits against runtime for different designs.',
    read: 'Points further left and lower are cheaper. Successive estimates for the same task can drop by orders of magnitude as algorithms, factories and layouts improve, so the date and assumptions of each estimate matter (error rate, cycle time, decoder speed).',
    ex: 'Published estimates for factoring 2048-bit RSA on a surface-code machine with 0.1% physical error and 1 µs cycles: Gidney and Ekerå (2019), about 20 million noisy qubits for about 8 hours, and Gidney (2025), under one million noisy qubits for under a week.',
    used: 'Cryptanalysis timelines, chemistry algorithm costing, and tools such as Azure Quantum Resource Estimator and Qualtran.',
    w: ['Shor%27s_algorithm'], ax: ['1905.09749', '2505.15917'], rel: ['magic-factory', 'spacetime-cost', 'logical-error-vs-distance'],
    draw: () => Q.plot({ title: 'RSA-2048 factoring estimates (published)', x: [1, 1000], y: [1e5, 1e8], logx: true, logy: true, xl: 'runtime (hours)', yl: 'physical qubits', series: [{ pts: [[8, 2e7], [160, 1e6]], c: C.violet, mk: 6, dash: '6 4' }], notes: [[8, 3.6e7, 'Gidney & Ekerå 2019', { w: 700 }], [160, 1.8e6, 'Gidney 2025 (upper bounds)', { w: 700 }]] }) });

  V({ id: 'spacetime-cost', n: 130, cat: 'comp', dom: 'computing', form: 'diagram', name: 'Spacetime cost diagram (QEC algorithm cost)',
    what: 'In surface-code architectures every patch occupies area on the chip for some number of code cycles, so operations are drawn as 3D blocks in a space × space × time volume. The total spacetime volume (qubits × cycles) is the main cost metric, as popularized by Litinski\'s Game of Surface Codes.',
    read: 'Footprint is qubits and height is time. Data blocks persist; factory blocks are tall and wide; lattice-surgery merges appear as short bridges. Compiling an algorithm means packing these blocks densely.',
    ex: 'A schematic block layout with a data region, a magic-state factory and routing space, extruded over several logical time steps, with one lattice-surgery operation highlighted.',
    used: 'Fault-tolerant compilation, layout optimization, and resource estimation.',
    w: ['Surface_code'], ax: ['1808.02892'], rel: ['lattice-surgery', 'resource-estimation', 'magic-factory'],
    draw: () => { const P = (x, y, z) => [130 + x * 34 - y * 22, 300 - z * 28 - y * 16 + x * 0]; const block = (x, y, z, w, d, h, c) => { const f = [[x, y, z], [x + w, y, z], [x + w, y, z + h], [x, y, z + h]].map(p => P(...p)), t = [[x, y, z + h], [x + w, y, z + h], [x + w, y + d, z + h], [x, y + d, z + h]].map(p => P(...p)), sd = [[x + w, y, z], [x + w, y + d, z], [x + w, y + d, z + h], [x + w, y, z + h]].map(p => P(...p)); return Q.poly(sd, c, '#fff', 1, 'fill-opacity="0.55"') + Q.poly(f, c, '#fff', 1, 'fill-opacity="0.8"') + Q.poly(t, c, '#fff', 1, 'fill-opacity="0.95"'); };
      let s = Q.title(520, 'Blocks in space × time (schematic)'); s += block(0, 0, 0, 4, 3, 7, C.blue) + block(5, 0, 0, 1, 3, 7, '#b8c1cc') + block(6.5, 0, 0, 4, 3, 7, C.amber) + block(4, 1, 3, 2.5, 1, 1, C.red);
      s += Q.text(P(2, 0, 0)[0], P(2, 0, 0)[1] + 16, 'data qubits', { size: 11, w: 700, c: C.blue }) + Q.text(P(8.5, 0, 0)[0], P(8.5, 0, 0)[1] + 16, 'T factory', { size: 11, w: 700, c: C.amber }) + Q.text(P(5.5, 0, 0)[0], P(5.5, 0, 0)[1] + 30, 'routing', { size: 10.5, c: C.mute }) + Q.text(P(5.2, 1, 4.3)[0], P(5.2, 1, 4.3)[1] - 8, 'lattice surgery', { size: 10.5, c: C.red, w: 700 }) + Q.arrow(30, 300, 30, 90, C.mute, 1.3) + Q.text(26, 80, 'time', { size: 10.5, c: C.mute });
      return Q.svg(520, 330, s); } });
})();
