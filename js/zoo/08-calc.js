(function () {
  const { col: C } = Q; const PI = Math.PI;
  const T = (x, y, r = 14, f = '#e6edfb', st = C.blue, l = '') => Q.circ(x, y, r, f, st, 1.6) + (l ? Q.text(x, y, l, { size: 11.5, w: 700, it: true }) : '');
  const Sq = (x, y, r = 14, f = '#fbe7e3', st = C.red, l = '') => Q.rect(x - r, y - r, 2 * r, 2 * r, f, st, 1.6, 3) + (l ? Q.text(x, y, l, { size: 11.5, w: 700, it: true }) : '');
  const leg = (x1, y1, x2, y2, w = 2) => Q.line(x1, y1, x2, y2, C.ink, w);
  const spider = (x, y, col, lab, r = 15) => Q.circ(x, y, r, col === 'g' ? C.zg : C.xr, col === 'g' ? C.zgs : C.xrs, 1.6) + (lab ? Q.text(x, y, lab, { size: 10, w: 700 }) : '');
  const hbox = (x, y, l = '') => Q.rect(x - 9, y - 9, 18, 18, '#f7e37a', '#9a7d00', 1.4, 1) + (l ? Q.text(x, y + 1, l, { size: 9 }) : '');
  Q.spider = spider;

  V({ id: 'penrose-notation', n: 36, cat: 'calc', dom: 'theory', form: 'diagram', name: 'Penrose graphical notation',
    what: 'Penrose\'s graphical notation draws each tensor as a shape with one line (leg) per index. Joining two legs means summing over that shared index (contraction). Vectors have one leg, matrices two, and higher tensors more.',
    read: 'Free legs are the indices of the result. A loop connecting a matrix to itself is a trace, and two matrices joined end to end form a matrix product. Because only connectivity matters, diagrams replace long index expressions.',
    ex: 'A vector vᵢ, a matrix M_ij, a three-index tensor T_ijk, the product (AB)_ik = Σⱼ A_ij B_jk, and the trace Tr(M).',
    used: 'Tensor networks, quantum circuits (which are tensor networks), general relativity, and representation theory.',
    w: ['Penrose_graphical_notation'], ax: ['1603.03039'], rel: ['tensor-network', 'birdtrack', 'string-diagram'],
    draw: () => { const W = 560, H = 220; let s = Q.title(W, 'Tensors as shapes with legs');
      s += leg(60, 80, 60, 125) + T(60, 80, 15, undefined, undefined, 'v') + Q.text(60, 165, 'vector vᵢ', { size: 11 });
      s += leg(140, 50, 140, 125) + T(140, 85, 15, '#e2f3f0', C.teal, 'M') + Q.text(140, 165, 'matrix M_ij', { size: 11 });
      s += leg(225, 85, 200, 125) + leg(225, 85, 250, 125) + leg(225, 85, 225, 45) + T(225, 85, 15, '#f3ecfb', C.violet, 'T') + Q.text(225, 165, 'tensor T_ijk', { size: 11 });
      s += leg(320, 85, 440, 85) + T(350, 85, 15, undefined, undefined, 'A') + T(410, 85, 15, undefined, undefined, 'B') + Q.text(380, 72, 'j', { size: 11, it: true }) + Q.text(380, 165, 'product Σⱼ A_ij B_jk', { size: 11 });
      s += Q.path('M500 70 A26 26 0 1 1 499 70', C.ink, 'none', 2) + T(500, 70, 15, '#e2f3f0', C.teal, 'M') + Q.text(500, 165, 'Tr(M)', { size: 11 });
      return Q.svg(W, H, s); } });

  V({ id: 'tensor-network', n: 37, cat: 'calc', dom: 'theory', form: 'diagram', name: 'Tensor network diagram',
    what: 'A tensor network represents a large tensor, such as a many-qubit state or a circuit amplitude, as many small tensors connected by contracted indices. The diagram is a graph whose nodes are tensors and whose edges are shared indices.',
    read: 'Open legs are physical indices. Internal edges are virtual (bond) indices with some bond dimension χ. The cost of contraction depends on the order chosen, and finding a good contraction order is itself a hard optimization problem.',
    ex: 'A small generic network of six tensors with four open legs and one loop.',
    used: 'Classical simulation of quantum circuits, condensed-matter numerics, quantum chemistry, and machine learning.',
    w: ['Tensor_network'], ax: ['1306.2164', '1603.03039'], x: [['tensornetwork.org', 'https://tensornetwork.org']], rel: ['mps-diagram', 'peps-diagram', 'penrose-notation'],
    draw: () => { const N = [[90, 90], [200, 70], [310, 100], [120, 200], [240, 190], [350, 210]]; const E = [[0, 1], [1, 2], [0, 3], [1, 4], [3, 4], [4, 5], [2, 5], [2, 4]]; let s = Q.title(440, 'A generic tensor network');
      E.forEach(([a, b]) => s += leg(...N[a], ...N[b])); [[0, 40, 60], [2, 400, 70], [3, 80, 260], [5, 400, 260]].forEach(([i, x, y]) => s += leg(...N[i], x, y)); N.forEach(([x, y], i) => s += T(x, y, 15, ['#e6edfb', '#e2f3f0', '#f3ecfb', '#fbe7e3', '#fdf0d5', '#e6edfb'][i], C.ink, String.fromCharCode(65 + i)));
      s += Q.text(220, 285, 'open legs: physical indices; internal lines: summed bond indices', { size: 11, c: C.mute }); return Q.svg(440, 300, s); } });

  V({ id: 'mps-diagram', n: 38, cat: 'calc', dom: 'theory', form: 'diagram', name: 'Matrix product state (MPS) diagram',
    what: 'A matrix product state writes an n-site state as a chain of tensors, each with one physical leg (dimension d) and up to two virtual legs (bond dimension χ). The amplitude of a configuration is a product of matrices A[s₁]A[s₂]...A[sₙ].',
    read: 'Bond dimension χ bounds the Schmidt rank across each cut, so the entanglement entropy is at most log₂ χ. That is why MPS efficiently describe 1D area-law states. Canonical forms put a diagonal matrix of Schmidt values on one bond.',
    ex: 'A six-site open-boundary MPS with physical dimension d = 2 and bond dimension χ, plus the cut where Schmidt values λ live.',
    used: 'DMRG, TEBD, simulation of shallow and 1D quantum circuits, and state preparation on hardware.',
    w: ['Matrix_product_state'], ax: ['1306.2164', 'cond-mat/0608197'], x: [['tensornetwork.org: MPS', 'https://tensornetwork.org/mps/']], rel: ['mpo-diagram', 'schmidt-diagram', 'peps-diagram', 'ttn-diagram'],
    draw: () => { const W = 520, H = 210, n = 6; let s = Q.title(W, 'Open-boundary MPS'); for (let i = 0; i < n; i++) { const x = 60 + i * 80; if (i < n - 1) s += leg(x, 90, x + 80, 90) + Q.text(x + 40, 78, 'χ', { size: 11, it: true }); s += leg(x, 90, x, 145) + Q.text(x + 10, 140, 'd', { size: 10, it: true, a: 'start' }); s += T(x, 90, 16, '#e6edfb', C.blue, 'A' + (i + 1)); s += Q.text(x, 160, 's' + (i + 1), { size: 11, it: true }); }
      s += Q.line(260, 55, 260, 175, C.red, 1.6, '5 4') + Q.text(262, 190, 'cut: Schmidt rank ≤ χ, S ≤ log₂ χ', { size: 11, c: C.red }); return Q.svg(W, H + 5, s); } });

  V({ id: 'mpo-diagram', n: 39, cat: 'calc', dom: 'theory', form: 'diagram', name: 'Matrix product operator (MPO) diagram',
    what: 'A matrix product operator is the operator analogue of an MPS: each tensor has an input and an output physical leg plus virtual legs. Local Hamiltonians, density matrices and noisy circuits can be written compactly as MPOs.',
    read: 'Up legs are outputs (kets), down legs are inputs (bras). Applying an MPO to an MPS contracts the down legs with the MPS physical legs and multiplies the bond dimensions, after which the result is usually compressed.',
    ex: 'An MPO acting on an MPS: the MPO row (squares, bond dimension D) sits above the MPS row (circles, bond dimension χ), and the result has bond dimension at most Dχ before compression.',
    used: 'DMRG with MPO Hamiltonians, mixed-state and noise simulation, and time evolution algorithms.',
    w: ['Matrix_product_state'], ax: ['1306.2164'], rel: ['mps-diagram'],
    draw: () => { const W = 500, H = 240, n = 5; let s = Q.title(W, 'MPO applied to an MPS'); for (let i = 0; i < n; i++) { const x = 70 + i * 90; if (i < n - 1) { s += leg(x, 80, x + 90, 80) + leg(x, 160, x + 90, 160) + Q.text(x + 45, 70, 'D', { size: 11, it: true }) + Q.text(x + 45, 175, 'χ', { size: 11, it: true }); } s += leg(x, 40, x, 160) + Sq(x, 80, 15, '#fbe7e3', C.red, 'W') + T(x, 160, 15, '#e6edfb', C.blue, 'A'); }
      s += Q.text(W / 2, 220, 'result: MPS with bond dimension ≤ D·χ', { size: 11.5, c: C.mute }); return Q.svg(W, H, s); } });

  V({ id: 'peps-diagram', n: 40, cat: 'calc', dom: 'theory', form: 'diagram', name: 'Projected entangled pair state (PEPS) diagram',
    what: 'A PEPS generalizes MPS to two (or more) dimensions: a grid of tensors, each with one physical leg and four virtual legs to its neighbors. It naturally encodes area-law states on lattices.',
    read: 'Grid lines are virtual bonds with dimension D, short stubs are physical legs. Exact contraction of a PEPS is #P-hard in general, so approximate boundary-MPS or corner transfer matrix methods are used.',
    ex: 'A 4 × 3 PEPS with physical legs drawn as short diagonal stubs.',
    used: '2D quantum many-body simulation, topological states (toric code has an exact PEPS), and simulating 2D circuits.',
    w: ['Tensor_network'], ax: ['cond-mat/0407066', '1306.2164'], x: [['tensornetwork.org', 'https://tensornetwork.org']], rel: ['mps-diagram', 'tensor-network'],
    draw: () => { const W = 420, H = 300; let s = Q.title(W, '4 × 3 PEPS'); const X = i => 80 + i * 90, Y = j => 70 + j * 80; for (let i = 0; i < 4; i++) for (let j = 0; j < 3; j++) { if (i < 3) s += leg(X(i), Y(j), X(i + 1), Y(j)); if (j < 2) s += leg(X(i), Y(j), X(i), Y(j + 1)); s += leg(X(i), Y(j), X(i) + 20, Y(j) + 22, 1.6); }
      for (let i = 0; i < 4; i++) for (let j = 0; j < 3; j++) s += T(X(i), Y(j), 14, '#e2f3f0', C.teal); s += Q.text(W / 2, 285, 'virtual bonds D between neighbors; diagonal stubs are physical legs', { size: 11, c: C.mute }); return Q.svg(W, H, s); } });

  V({ id: 'ttn-diagram', n: 41, cat: 'calc', dom: 'theory', form: 'diagram', name: 'Tree tensor network (TTN) diagram',
    what: 'A tree tensor network arranges tensors in a tree: physical sites at the leaves and coarse-grained tensors above them, with no loops. Contraction is efficient because trees have no cycles.',
    read: 'Each internal tensor merges two (or more) branches into one. Any cut through a single bond splits the tree into two parts, so entanglement between them is bounded by the log of that bond dimension. Ordering sites so strongly correlated ones share subtrees improves accuracy.',
    ex: 'A binary tree over eight sites with three layers of isometries and a top tensor.',
    used: 'Quantum chemistry (multi-layer MCTDH and TTNS), simulation of hierarchical states, and machine-learning models.',
    w: ['Tensor_network'], ax: ['1306.2164'], rel: ['mera-diagram', 'mps-diagram'],
    draw: () => { const W = 520, H = 280; let s = Q.title(W, 'Binary tree tensor network'); const lv = [[...Array(8).keys()].map(i => 50 + i * 60), [80, 200, 320, 440], [140, 380], [260]]; const ys = [220, 160, 100, 50];
      for (let l = 1; l < 4; l++) lv[l].forEach((x, i) => { s += leg(x, ys[l], lv[l - 1][2 * i], ys[l - 1]) + leg(x, ys[l], lv[l - 1][2 * i + 1], ys[l - 1]); });
      lv[0].forEach(x => s += leg(x, 220, x, 255)); for (let l = 1; l < 4; l++) lv[l].forEach(x => s += Q.poly([[x, ys[l] - 13], [x + 14, ys[l] + 10], [x - 14, ys[l] + 10]], '#f3ecfb', C.violet, 1.5)); lv[0].forEach(x => s += T(x, 220, 9, '#e6edfb', C.blue));
      return Q.svg(W, H, s); } });

  V({ id: 'mera-diagram', n: 42, cat: 'calc', dom: 'theory', form: 'diagram', name: 'MERA (multi-scale entanglement renormalization ansatz) diagram',
    what: 'MERA, introduced by Vidal, is a layered tensor network that alternates disentanglers (two-site unitaries) with isometries (coarse-graining maps). Each layer is one step of a real-space renormalization group.',
    read: 'Bottom legs are physical sites, and each layer halves the number of sites. Disentanglers remove short-range entanglement before coarse-graining. The causal cone of a local operator has bounded width, which makes local expectation values efficient and lets MERA capture the logarithmic entanglement of critical states.',
    ex: 'Two layers of a binary MERA over eight sites: squares are disentanglers u and triangles are isometries w.',
    used: 'Critical systems and conformal field theory, entanglement renormalization, and toy models of holography (AdS/CFT tensor networks).',
    w: ['Tensor_network'], ax: ['cond-mat/0512165', '0707.1454'], rel: ['ttn-diagram', 'area-volume-law'],
    draw: () => { const W = 520, H = 320; let s = Q.title(W, 'Binary MERA, two layers'); const x0 = [...Array(8).keys()].map(i => 50 + i * 60);
      const U = (xa, xb, y) => Q.rect(xa - 12, y - 11, xb - xa + 24, 22, '#fbe7e3', C.red, 1.5, 4) + Q.text((xa + xb) / 2, y, 'u', { size: 11, it: true, w: 700 });
      const Wt = (xa, xb, y) => { const xm = (xa + xb) / 2; return Q.poly([[xa - 10, y + 12], [xb + 10, y + 12], [xm, y - 14]], '#f3ecfb', C.violet, 1.5) + Q.text(xm, y + 3, 'w', { size: 11, it: true, w: 700 }); };
      x0.forEach(x => s += leg(x, 295, x, 205)); [[1, 2], [3, 4], [5, 6]].forEach(([a, b]) => s += U(x0[a], x0[b], 250));
      const x1 = [0, 1, 2, 3].map(i => (x0[2 * i] + x0[2 * i + 1]) / 2); x1.forEach(x => s += leg(x, 192, x, 105)); [0, 1, 2, 3].forEach(i => s += Wt(x0[2 * i], x0[2 * i + 1], 200));
      s += U(x1[1], x1[2], 150); const x2 = [(x1[0] + x1[1]) / 2, (x1[2] + x1[3]) / 2]; x2.forEach(x => s += leg(x, 95, x, 45)); [0, 1].forEach(i => s += Wt(x1[2 * i], x1[2 * i + 1], 103));
      x0.forEach(x => s += T(x, 297, 7, '#e6edfb', C.blue)); s += Q.text(505, 150, 'layer 2', { size: 10.5, c: C.mute, a: 'end' }) + Q.text(505, 230, 'layer 1', { size: 10.5, c: C.mute, a: 'end' }) + Q.text(W / 2, 30, 'squares u: disentanglers; triangles w: isometries', { size: 10.5, c: C.mute }); return Q.svg(W, H, s); } });

  V({ id: 'string-diagram', n: 43, cat: 'calc', dom: 'theory', form: 'diagram', name: 'String diagram',
    what: 'String diagrams are the graphical language of monoidal categories. Wires are systems (objects), boxes are processes (morphisms), stacking vertically is sequential composition and placing side by side is parallel composition (the tensor product).',
    read: 'Equal diagrams denote equal processes, and only connectivity matters. The interchange law (f ⊗ g) ∘ (h ⊗ k) = (f ∘ h) ⊗ (g ∘ k) is automatic: boxes can slide along their wires.',
    ex: 'Sequential composition g ∘ f, parallel composition f ⊗ g, and the interchange law shown by sliding boxes.',
    used: 'Categorical quantum mechanics, ZX-calculus, programming language semantics, and applied category theory.',
    w: ['String_diagram', 'Monoidal_category'], ax: ['quant-ph/0402130'], rel: ['cqm-diagram', 'dagger-compact', 'zx-diagram', 'penrose-notation'],
    draw: () => { const W = 520, H = 240; let s = Q.title(W, 'Sequential and parallel composition'); const bx = (x, y, l) => Q.rect(x - 22, y - 16, 44, 32, '#e6edfb', C.blue, 1.5, 4) + Q.text(x, y, l, { size: 13, it: true, w: 700 });
      s += leg(70, 205, 70, 45) + bx(70, 150, 'f') + bx(70, 90, 'g') + Q.text(70, 225, 'g ∘ f', { size: 12 });
      s += leg(170, 205, 170, 45) + leg(230, 205, 230, 45) + bx(170, 120, 'f') + bx(230, 120, 'g') + Q.text(200, 225, 'f ⊗ g', { size: 12 });
      s += leg(330, 205, 330, 45) + leg(390, 205, 390, 45) + bx(330, 150, 'f') + bx(390, 90, 'g') + Q.text(425, 125, '=', { size: 20 }) + leg(460, 205, 460, 45) + leg(500, 205, 500, 45) + bx(460, 90, 'f').replace(/x="438"/, 'x="438"') + bx(500, 150, 'g');
      s += Q.text(415, 225, 'boxes slide along wires', { size: 12 }); return Q.svg(W + 20, H, s); } });

  V({ id: 'zx-diagram', n: 44, cat: 'calc', dom: 'computing', form: 'diagram', name: 'ZX-diagram',
    what: 'ZX-diagrams are a graphical language for qubit linear maps built from green Z-spiders and red X-spiders with phases, connected by wires (Coecke and Duncan). Every quantum circuit translates directly into a ZX-diagram.',
    read: 'A green spider with phase α is |0...0⟩⟨0...0| + e^{iα}|1...1⟩⟨1...1|; a red spider is the same in the |±⟩ basis. A CNOT is a green spider on the control joined to a red spider on the target. Only connectivity matters, so diagrams can be deformed freely.',
    ex: 'The CNOT gate as a ZX-diagram, and the GHZ state as a single green spider with three outputs (up to normalization).',
    used: 'Circuit optimization (PyZX), T-count reduction, measurement-based computing, lattice surgery verification, and teaching (the book Picturing Quantum Processes).',
    w: ['ZX-calculus'], ax: ['0906.4725'], x: [['zxcalculus.com', 'https://zxcalculus.com']], rel: ['zx-rewrite', 'spider-diagram', 'zh-diagram', 'zw-diagram', 'string-diagram'],
    draw: () => { const W = 520, H = 230; let s = Q.title(W, 'ZX-diagrams');
      s += leg(40, 80, 200, 80) + leg(40, 150, 200, 150) + leg(120, 80, 120, 150) + spider(120, 80, 'g') + spider(120, 150, 'r') + Q.text(120, 200, 'CNOT (control on top)', { size: 12 }) + Q.text(32, 80, 'c', { size: 11, it: true, a: 'end' }) + Q.text(32, 150, 't', { size: 11, it: true, a: 'end' });
      s += leg(380, 115, 460, 60) + leg(380, 115, 460, 115) + leg(380, 115, 460, 170) + spider(380, 115, 'g') + Q.text(380, 200, 'GHZ state (unnormalized)', { size: 12 });
      return Q.svg(W, H, s); } });

  V({ id: 'zx-rewrite', n: 45, cat: 'calc', dom: 'computing', form: 'diagram', name: 'ZX-calculus rewrite rule diagram',
    what: 'ZX-calculus comes with rewrite rules that turn one diagram into an equal one. The core rules include spider fusion, color change by Hadamard, π-copy, the bialgebra rule and identity removal.',
    read: 'Spider fusion: two connected spiders of the same color merge into one whose phase is the sum of their phases. Color change: surrounding a spider\'s legs with Hadamard boxes flips green to red. Repeated rewriting simplifies circuits automatically.',
    ex: 'Spider fusion (green α and green β joined by a wire equal green α + β) and the Hadamard color-change rule.',
    used: 'Automated circuit simplification in PyZX and quizx, proofs of circuit identities, and teaching graphical reasoning.',
    w: ['ZX-calculus'], ax: ['0906.4725'], x: [['zxcalculus.com', 'https://zxcalculus.com']], rel: ['zx-diagram', 'spider-diagram'],
    draw: () => { const W = 540, H = 240; let s = Q.title(W, 'Two ZX rewrite rules'); const hb = (x, y) => Q.rect(x - 7, y - 7, 14, 14, '#f7e37a', '#9a7d00', 1.2, 1);
      s += leg(20, 90, 60, 90) + leg(60, 90, 130, 90) + leg(130, 90, 170, 70) + leg(130, 90, 170, 110) + spider(60, 90, 'g', 'α') + spider(130, 90, 'g', 'β') + Q.text(195, 90, '=', { size: 20 }) + leg(220, 90, 260, 90) + leg(260, 90, 300, 70) + leg(260, 90, 300, 110) + spider(260, 90, 'g', 'α+β', 19) + Q.text(160, 150, 'spider fusion', { size: 12, w: 700 });
      s += leg(370, 90, 470, 90) + leg(420, 90, 420, 45) + hb(390, 90) + hb(450, 90) + hb(420, 62) + spider(420, 90, 'r', 'α') + Q.text(490, 90, '=', { size: 20 }) + leg(505, 90, 545, 90) + leg(525, 90, 525, 50) + spider(525, 90, 'g', 'α') + Q.text(455, 150, 'color change', { size: 12, w: 700 });
      s += Q.text(W / 2, 205, 'yellow squares are Hadamard gates', { size: 11, c: C.mute }); return Q.svg(W + 20, H, s); } });

  V({ id: 'zh-diagram', n: 46, cat: 'calc', dom: 'computing', form: 'diagram', name: 'ZH-diagram',
    what: 'The ZH-calculus (Backens and Kissinger) extends ZX with H-boxes: a box with n legs and parameter a whose matrix entries are all 1 except the |1...1⟩ entry, which is a. H-boxes express multi-controlled phase gates and Boolean logic compactly.',
    read: 'Green dots are Z-spiders (phase-free in ZH). An H-box with label −1 (usually drawn unlabeled) joined to Z-spiders on three wires is exactly the CCZ gate, which in ZX would need many spiders and T phases.',
    ex: 'The CCZ (controlled-controlled-Z) gate as three Z-spiders on the wires joined to one H-box.',
    used: 'Reasoning about Toffoli-heavy and hypergraph-state circuits, path sums, and quantum Boolean oracles.',
    w: ['ZX-calculus'], ax: ['1805.02175'], rel: ['zx-diagram', 'hypergraph-state', 'zw-diagram'],
    draw: () => { const W = 420, H = 230; let s = Q.title(W, 'CCZ as a ZH-diagram'); [70, 120, 170].forEach(y => s += leg(40, y, 380, y));
      [70, 120, 170].forEach(y => s += leg(180, y, 260, 120)); [70, 120, 170].forEach(y => s += Q.circ(180, y, 7, C.zg, C.zgs, 1.4)); s += hbox(260, 120);
      s += Q.text(W / 2, 210, 'H-box (label −1 by default) joined to Z-spiders = CCZ', { size: 11.5 }); return Q.svg(W, H, s); } });

  V({ id: 'zw-diagram', n: 47, cat: 'calc', dom: 'theory', form: 'diagram', name: 'ZW-calculus diagram',
    what: 'The ZW-calculus (Hadzihasanovic, with Coecke and Kissinger) builds diagrams from two spiders tied to the two SLOCC classes of three-qubit entanglement: a white Z-type spider related to GHZ, and a black W spider related to the W state.',
    read: 'A white spider with three legs stands for a GHZ-type tensor and a black spider with three legs for the W-type tensor (|100⟩ + |010⟩ + |001⟩ in its simplest form). ZW has a complete set of rules and connects naturally to counting and fermionic computation.',
    ex: 'The two generators side by side: a GHZ-type white spider and a W-type black spider, each with three outputs.',
    used: 'Graphical reasoning about multipartite entanglement classes, completeness results for qubit diagrammatic calculi, and fermionic quantum computing.',
    w: ['ZX-calculus', 'W_state'], ax: ['1501.07082'], rel: ['zx-diagram', 'locc-slocc-classes'],
    draw: () => { const W = 440, H = 220; let s = Q.title(W, 'Generators of the ZW-calculus'); [[120, '#ffffff', 'GHZ-type (white) spider'], [320, C.ink, 'W-type (black) spider']].forEach(([x, f, l]) => { s += leg(x, 110, x - 50, 60) + leg(x, 110, x, 55) + leg(x, 110, x + 50, 60) + Q.circ(x, 110, 14, f, C.ink, 1.8) + Q.text(x, 165, l, { size: 12 }); });
      s += Q.text(320, 190, 'W form: |100⟩ + |010⟩ + |001⟩', { size: 11, c: C.mute }) + Q.text(120, 190, 'GHZ form: |000⟩ + |111⟩', { size: 11, c: C.mute }); return Q.svg(W, H + 10, s); } });

  V({ id: 'spider-diagram', n: 48, cat: 'calc', dom: 'computing', form: 'diagram', name: 'Spider diagram (Z-spider and X-spider)',
    what: 'Spiders are the basic generators of ZX-style calculi. A Z-spider with m inputs, n outputs and phase α is the map |0...0⟩⟨0...0| + e^{iα}|1...1⟩⟨1...1|. An X-spider is the same map written in the |+⟩, |−⟩ basis.',
    read: 'Legs can be bent from inputs to outputs freely. A one-legged green spider with phase 0 is |+⟩ (up to normalization), a two-legged phase-free spider is the identity wire, and a green phase spider on one wire is the phase gate Z(α).',
    ex: 'The Z- and X-spider definitions with their matrix formulas, plus special cases.',
    used: 'ZX-calculus, measurement-based quantum computing, lattice surgery descriptions, and graphical teaching.',
    w: ['ZX-calculus'], ax: ['0906.4725'], x: [['zxcalculus.com', 'https://zxcalculus.com']], rel: ['zx-diagram', 'zx-rewrite'],
    draw: () => { const W = 540, H = 250; let s = Q.title(W, 'Z and X spiders');
      [[90, 'g', '|0…0⟩⟨0…0| + e^{iα}|1…1⟩⟨1…1|'], [90, 'r', '|+…+⟩⟨+…+| + e^{iα}|−…−⟩⟨−…−|']].forEach(([x, c, f], i) => { const y = 80 + i * 100; s += leg(x - 50, y - 20, x, y) + leg(x - 50, y + 20, x, y) + leg(x, y, x + 50, y - 25) + leg(x, y, x + 50, y) + leg(x, y, x + 50, y + 25) + spider(x, y, c, 'α') + Q.text(x + 75, y, '=', { size: 18 }) + Q.text(x + 95, y, f.replace('e^{iα}', 'e^iα'), { size: 12.5, a: 'start', mono: true }); });
      return Q.svg(W, H, s); } });

  V({ id: 'cqm-diagram', n: 49, cat: 'calc', dom: 'theory', form: 'diagram', name: 'Categorical quantum mechanics diagram',
    what: 'Categorical quantum mechanics (Abramsky and Coecke) models quantum processes as morphisms in a dagger compact category and reasons with string diagrams. Protocols such as teleportation become short graphical proofs.',
    read: 'Cups are entangled states, caps are their effects (post-selected Bell measurements), and boxes are processes. Sliding a box through a cup-cap pair and straightening the wire with the snake equation shows that the input reaches the output.',
    ex: 'Post-selected teleportation as a string diagram: the input wire is bent through a cap (Bell effect) and a cup (Bell state), and the snake equation reduces it to a straight wire with the correction U.',
    used: 'Foundations, graphical proof assistants, ZX and related calculi, and semantics of quantum programming languages.',
    w: ['Categorical_quantum_mechanics'], ax: ['quant-ph/0402130'], rel: ['dagger-compact', 'choi-snake', 'string-diagram'],
    draw: () => { const W = 520, H = 260; let s = Q.title(W, 'Teleportation by yanking a wire');
      s += Q.path('M60 230 V120 A30 30 0 0 1 120 120 V150 A30 30 0 0 0 180 150 V40', C.ink, 'none', 2.2) + Q.rect(160, 70, 40, 30, '#e6edfb', C.blue, 1.5, 4) + Q.text(180, 85, 'U', { size: 13, w: 700, it: true }) + Q.rect(100, 112, 40, 26, '#fbe7e3', C.red, 1.5, 4) + Q.text(120, 125, 'U†', { size: 12, w: 700, it: true });
      s += Q.text(60, 245, 'Alice input', { size: 10.5, c: C.mute }) + Q.text(180, 30, 'Bob output', { size: 10.5, c: C.mute }) + Q.text(150, 205, 'Bell state (cup)', { size: 10.5, c: C.mute }) + Q.text(90, 85, 'Bell effect', { size: 10.5, c: C.mute });
      s += Q.text(270, 135, '=', { size: 24 }) + Q.line(360, 230, 360, 40, C.ink, 2.2) + Q.text(360, 245, 'identity', { size: 10.5, c: C.mute }); return Q.svg(W, H, s); } });

  V({ id: 'dagger-compact', n: 50, cat: 'calc', dom: 'theory', form: 'diagram', name: 'Dagger compact category diagram',
    what: 'A dagger compact category has a dagger (flipping a process upside down, the adjoint) and a compact structure (cups and caps for every system) that are compatible. Finite-dimensional Hilbert spaces with linear maps form the standard example.',
    read: 'The dagger reflects a box vertically: f becomes f†. Bending both legs of f with a cup and a cap gives its transpose, and combining transpose with dagger gives the complex conjugate. The asymmetric box shape keeps track of which operation was applied.',
    ex: 'A box f, its dagger f† (reflected), and its transpose obtained with a cup and a cap.',
    used: 'Categorical quantum mechanics (Selinger; Abramsky and Coecke), diagrammatic calculi, and quantum programming language semantics.',
    w: ['Dagger_compact_category'], ax: ['quant-ph/0402130'], rel: ['cqm-diagram', 'choi-snake', 'string-diagram'],
    draw: () => { const W = 520, H = 250; let s = Q.title(W, 'Dagger and transpose'); const bx = (x, y, l, flip) => Q.poly(flip ? [[x - 24, y - 15], [x + 24, y - 15], [x + 16, y + 15], [x - 24, y + 15]] : [[x - 24, y - 15], [x + 16, y - 15], [x + 24, y + 15], [x - 24, y + 15]], '#e6edfb', C.blue, 1.5) + Q.text(x, y, l, { size: 13, it: true, w: 700 });
      s += leg(80, 200, 80, 60) + bx(80, 130, 'f') + Q.text(80, 225, 'f', { size: 12 }) + leg(220, 200, 220, 60) + bx(220, 130, 'f†', true) + Q.text(220, 225, 'f† (vertical reflection)', { size: 12 });
      s += Q.path('M330 60 V150 A20 20 0 0 0 370 150 V110', C.ink, 'none', 2) + Q.path('M370 110 V100 A20 20 0 0 1 410 100 V200', C.ink, 'none', 2) + bx(370, 128, 'f') + Q.text(370, 225, 'transpose via cup and cap', { size: 12 }); return Q.svg(W, H, s); } });

  /* ---------------- decision diagrams ---------------- */
  const term = (x, y, l = '1') => Q.rect(x - 14, y - 12, 28, 24, '#f4f6f8', C.ink, 1.4, 3) + Q.text(x, y, l, { size: 12, w: 700 });
  const dnode = (x, y, l, f = '#e6edfb') => Q.circ(x, y, 17, f, C.blue, 1.6) + Q.text(x, y, l, { size: 12, it: true, w: 700 });
  const zero = (x, y) => Q.text(x, y, '0', { size: 12, w: 700, c: C.red });
  V({ id: 'qdd', n: 51, cat: 'dd', dom: 'computing', form: 'graph', name: 'Quantum decision diagram (QDD)',
    what: 'A quantum decision diagram stores a state vector as a directed acyclic graph with one level per qubit. Each node has two outgoing edges for the qubit values 0 and 1, edges carry complex weights, and identical sub-vectors are shared, so many structured states take far less memory than 2ⁿ amplitudes.',
    read: 'An amplitude is the product of edge weights along the path selected by the bits, ending at the terminal. Edges to the zero stub mean amplitude zero. The number of nodes, not the number of qubits, sets the cost.',
    ex: 'The Bell state (|00⟩ + |11⟩)/√2: a root for q₁ with weight 1/√2, two q₀ nodes, and paths 00 and 11 reaching the terminal with weight 1.',
    used: 'Decision-diagram simulators (the MQT DDSIM package), equivalence checking of circuits, and verification.',
    w: ['Binary_decision_diagram'], ax: ['1507.04181'], rel: ['qmdd', 'tdd'],
    draw: () => { const W = 380, H = 280; let s = Q.title(W, 'Decision diagram of (|00⟩ + |11⟩)/√2');
      s += Q.arrow(190, 30, 190, 58, C.ink, 1.4) + Q.text(200, 42, '1/√2', { size: 11, a: 'start' }) + dnode(190, 75, 'q₁');
      s += Q.line(178, 88, 110, 140, C.ink, 1.6, '5 3') + Q.line(202, 88, 270, 140, C.ink, 1.6) + Q.text(130, 108, '0', { size: 11, c: C.mute }) + Q.text(250, 108, '1', { size: 11, c: C.mute }) + dnode(110, 155, 'q₀') + dnode(270, 155, 'q₀');
      s += Q.line(100, 170, 180, 230, C.ink, 1.6, '5 3') + Q.line(122, 170, 145, 200, C.ink, 1.6) + zero(152, 210) + Q.line(258, 170, 238, 200, C.ink, 1.6, '5 3') + zero(232, 210) + Q.line(282, 170, 200, 230, C.ink, 1.6) + term(190, 242);
      s += Q.text(W / 2, 272, 'dashed: 0-edge, solid: 1-edge, red 0: zero amplitude', { size: 10.5, c: C.mute }); return Q.svg(W, H + 5, s); } });

  V({ id: 'qmdd', n: 52, cat: 'dd', dom: 'computing', form: 'graph', name: 'Quantum multiple-valued decision diagram (QMDD)',
    what: 'A QMDD (Miller and Thornton) represents a 2ⁿ × 2ⁿ matrix, such as a gate or a whole circuit, as a DAG in which each node splits its matrix into four quadrants. Edges carry weights and identical sub-matrices are shared.',
    read: 'The four edges of a node, left to right, select the quadrants 00, 01, 10 and 11 (row bit, column bit) of the current qubit. A zero stub means a zero block. Structured unitaries such as controlled gates have very compact QMDDs.',
    ex: 'CNOT with q₁ as control and q₀ as target: the root has the identity block in quadrant 00, the X block in quadrant 11 and zero blocks elsewhere; the I and X nodes each point to the terminal on their nonzero quadrants.',
    used: 'Circuit equivalence checking (MQT QCEC), synthesis, and decision-diagram simulation.',
    w: ['Binary_decision_diagram'], rel: ['qdd', 'tdd'],
    draw: () => { const W = 440, H = 280; let s = Q.title(W, 'QMDD of CNOT (control q₁)'); s += dnode(220, 70, 'q₁');
      const quad = (x, y, tgts) => tgts.map((t, k) => { const ex = x - 27 + 18 * k; if (t === 0) return Q.line(x, y + 15, ex, y + 40, C.ink, 1.4) + zero(ex, y + 50); return Q.line(x, y + 15, t[0], t[1] - 17, C.ink, 1.4); }).join('');
      s += quad(220, 70, [[120, 160], 0, 0, [320, 160]]) + dnode(120, 160, 'q₀', '#e2f3f0') + dnode(320, 160, 'q₀', '#fbe7e3') + Q.text(120, 136, 'I block', { size: 10.5, a: 'end' }).replace('120', '95') + Q.text(345, 136, 'X block', { size: 10.5, a: 'start' });
      s += quad(120, 160, [[220, 250], 0, 0, [220, 250]]) + quad(320, 160, [0, [220, 250], [220, 250], 0]) + term(220, 255);
      s += Q.text(220, 22 + 270 - 260, '', {}) + Q.text(70, 60, 'edges: quadrants 00, 01, 10, 11', { size: 10.5, c: C.mute, a: 'start' }).replace('70', '20'); return Q.svg(W, H + 5, s); } });

  V({ id: 'tdd', n: 53, cat: 'dd', dom: 'computing', form: 'graph', name: 'Tensor decision diagram (TDD)',
    what: 'Tensor decision diagrams (Hong, Ying and colleagues) apply decision-diagram compression to tensors with arbitrary index sets. Nodes are labeled by tensor indices rather than qubits, which makes contraction of tensor networks, including circuits, possible directly on the compressed form.',
    read: 'Each level branches on one index value. Shared subgraphs mean repeated sub-tensors are stored once. Contracting two TDDs over a shared index is done recursively on the diagrams.',
    ex: 'The CNOT gate viewed as a rank-4 tensor with indices (x_c, x_t, y_c, y_t): branching on the control index first splits it into an identity and an X tensor on the target indices, which share the same terminal.',
    used: 'Circuit simulation and equivalence checking by tensor contraction, and verification tools.',
    w: ['Binary_decision_diagram', 'Tensor_network'], ax: ['2009.02618'], rel: ['qdd', 'qmdd', 'tensor-network'],
    draw: () => { const W = 440, H = 290; let s = Q.title(W, 'TDD of CNOT as a tensor'); s += dnode(220, 60, 'x_c') ;
      s += Q.line(205, 72, 140, 115, C.ink, 1.5, '5 3') + Q.line(235, 72, 300, 115, C.ink, 1.5) + dnode(130, 125, 'x_t', '#e2f3f0') + dnode(310, 125, 'x_t', '#fbe7e3');
      s += Q.line(118, 138, 90, 180, C.ink, 1.5, '5 3') + Q.line(142, 138, 170, 180, C.ink, 1.5) + Q.line(298, 138, 270, 180, C.ink, 1.5, '5 3') + Q.line(322, 138, 350, 180, C.ink, 1.5) + dnode(90, 192, 'y_t', '#fff') + dnode(170, 192, 'y_t', '#fff') + dnode(270, 192, 'y_t', '#fff') + dnode(350, 192, 'y_t', '#fff');
      s += Q.text(130, 100, 'identity on t', { size: 10.5, c: C.teal, a: 'end' }).replace('130', '120') + Q.text(320, 100, 'X on t', { size: 10.5, c: C.red, a: 'start' });
      s += Q.text(W / 2, 262, 'each y_t node keeps one edge (y_t = x_t, or y_t ≠ x_t for X) to the terminal 1;', { size: 10.5, c: C.mute }) + Q.text(W / 2, 278, 'y_c = x_c is enforced by the same branching and is omitted for clarity', { size: 10.5, c: C.mute });
      [[90, 0], [170, 1], [270, 1], [350, 0]].forEach(([x, b]) => s += Q.line(x + (b ? 10 : -10), 208, x + (b ? 10 : -10), 228, C.ink, 1.4, b ? '' : '5 3') + Q.text(x + (b ? 10 : -10), 236, '1', { size: 10, w: 700 })); return Q.svg(W, H + 5, s); } });
})();
