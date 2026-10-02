(function () {
  const { col: C } = Q; const PI = Math.PI, r2 = Math.SQRT1_2;
  const groverAmps = (N, marked, k) => { const th = Math.asin(1 / Math.sqrt(N)); return Array.from({ length: N }, (_, i) => i === marked ? Math.sin((2 * k + 1) * th) : Math.cos((2 * k + 1) * th) / Math.sqrt(N - 1)); };
  Q.groverAmps = groverAmps;
  const phaseWheel = (cx, cy, R) => { let s = ''; for (let k = 0; k < 48; k++) { const a = 2 * PI * k / 48, b = 2 * PI * (k + 1) / 48; s += Q.path(`M${cx} ${cy}L${Q.n2(cx + R * Math.cos(a))} ${Q.n2(cy - R * Math.sin(a))}A${R} ${R} 0 0 0 ${Q.n2(cx + R * Math.cos(b))} ${Q.n2(cy - R * Math.sin(b))}Z`, 'none', Q.hue(a + PI / 48), 0); } return s + Q.text(cx, cy + R + 11, 'phase', { size: 10, c: C.mute }) + Q.text(cx + R + 4, cy, '0', { size: 9, a: 'start', c: C.mute }) + Q.text(cx - R - 4, cy, 'π', { size: 9, a: 'end', c: C.mute }); };
  Q.phaseWheel = phaseWheel;

  V({ id: 'q-sphere', n: 7, cat: 'multi', dom: 'computing', form: 'geometric', name: 'Q-sphere',
    what: 'The Q-sphere, introduced in IBM Quantum tools, draws an n-qubit pure state by placing each computational basis state on a sphere. Latitude is set by Hamming weight: |00...0⟩ at the north pole, |11...1⟩ at the south pole, and states with k ones on the k-th latitude ring.',
    read: 'Node size (and line from the center) grows with the amplitude magnitude, and node color encodes the phase of the amplitude. It is not a Bloch sphere: positions are fixed labels, not physical directions.',
    ex: 'The 3-qubit state (|000⟩ + |011⟩ + i|101⟩ − |110⟩)/2, which has weight-0 and weight-2 components with phases 0, 0, π/2 and π.',
    used: 'IBM Quantum Composer and Qiskit (plot_state_qsphere), introductory courses, and quick inspection of small simulated states.',
    w: ['Qiskit'], x: [['Qiskit source (visualization module)', 'https://github.com/Qiskit/qiskit']], rel: ['bloch-sphere', 'phase-colored-amplitude', 'amplitude-bar-chart'],
    draw: () => { const n = 3, amps = { '000': [.5, 0], '011': [.5, 0], '101': [0, .5], '110': [-.5, 0] };
      return Q.bloch({ W: 400, H: 360, R: 135, poles: [], axes: [], meridian: false, extra: P => { let s = ''; const c0 = P(0, 0, 0);
        const byW = {}; for (let k = 0; k < 8; k++) { const b = Q.bits(k, n), w = [...b].filter(x => x === '1').length; (byW[w] = byW[w] || []).push(b); }
        Object.entries(byW).forEach(([w, list]) => { const th = PI * w / n; list.forEach((b, i) => { const ph = 2 * PI * i / list.length + .3; const v = Q.sph(th, ph), p = P(...v), a = amps[b]; if (a) { const m = Math.hypot(...a), c = Q.hue(Math.atan2(a[1], a[0]), 46); s += Q.line(c0[0], c0[1], p[0], p[1], c, 2) + Q.circ(p[0], p[1], 6 + 14 * m, c, '#fff', 1.2); } else s += Q.circ(p[0], p[1], 3, '#c8cfd6', 'none', 0); s += Q.text(p[0], p[1] + (a ? 22 + 6 * Math.hypot(...a) : 11), '|' + b + '⟩', { size: 10.5, mono: true, c: a ? C.ink : C.mute }); }); });
        return s + phaseWheel(360, 320, 18); } }); } });

  V({ id: 'multi-bloch', n: 8, cat: 'multi', dom: 'computing', form: 'geometric', name: 'Multi-qubit Bloch spheres (parallel Bloch view)',
    what: 'A row of Bloch spheres, one per qubit, each showing the reduced (single-qubit) state obtained by tracing out all the other qubits.',
    read: 'For product states every arrow reaches the surface. Entanglement shows up as shortened arrows, because the reduced state of an entangled qubit is mixed. A maximally entangled qubit has its arrow collapsed to the center, so this view cannot show correlations at all.',
    ex: 'Three qubits in the state |+⟩ ⊗ |Φ+⟩: qubit 0 points along +x, while qubits 1 and 2 form a Bell pair and their reduced states are I/2, drawn as a dot at the center.',
    used: 'Qiskit (plot_bloch_multivector), debugging small circuits, and teaching why entanglement cannot be seen locally.',
    w: ['Partial_trace', 'Bloch_sphere'], rel: ['bloch-sphere', 'q-sphere', 'schmidt-diagram'],
    draw: () => { let s = ''; const vs = [[1, 0, 0], null, null]; vs.forEach((v, i) => { s += `<g transform="translate(${i * 175},0)">` + Q.bloch({ raw: true, W: 175, H: 210, R: 68, vecs: v ? [{ v, c: C.red }] : [], pts: v ? [] : [{ v: [0, 0, 0], c: C.red, r: 5 }] }) + Q.text(87, 200, `qubit ${i}` + (v ? ': |+⟩' : ': I/2'), { size: 12, w: 700 }) + '</g>'; }); return Q.svg(525, 215, s); } });

  V({ id: 'state-city', n: 9, cat: 'multi', dom: 'computing', form: 'matrix', name: 'State city plot (cityscape)',
    what: 'A state city plot draws the real and imaginary parts of a density matrix as two 3D bar charts. Each bar sits at a (row, column) pair of basis states and its height is the matrix element.',
    read: 'Diagonal bars are populations. Off-diagonal bars are coherences, and their pattern reveals superposition and entanglement. Bars below the floor are negative values. The imaginary part of a Hermitian matrix is antisymmetric.',
    ex: 'The two-qubit state (|00⟩ + i|11⟩)/√2. The real part has 0.5 at |00⟩⟨00| and |11⟩⟨11|. The imaginary part has −0.5 at |00⟩⟨11| and +0.5 at |11⟩⟨00|.',
    used: 'Qiskit (plot_state_city), presenting state tomography results in papers, and comparing ideal and measured density matrices.',
    w: ['Density_matrix', 'Quantum_tomography'], rel: ['density-heatmap', 'hinton-diagram', 'state-tomography-plot'],
    draw: () => { const Re = [[.5, 0, 0, 0], [0, 0, 0, 0], [0, 0, 0, 0], [0, 0, 0, .5]], Im = [[0, 0, 0, -.5], [0, 0, 0, 0], [0, 0, 0, 0], [.5, 0, 0, 0]]; const L = ['00', '01', '10', '11'];
      return Q.svg(560, 300, Q.city(Re, { W: 280, H: 300, labels: L, title: 'Re ρ', sc: 44, hs: 3.2, el: 0.6 }) + `<g transform="translate(280,0)">${Q.city(Im, { W: 280, H: 300, labels: L, title: 'Im ρ', pos: C.violet, neg: C.amber, sc: 44, hs: 3.2, el: 0.6 })}</g>`); } });

  V({ id: 'hinton-diagram', n: 10, cat: 'multi', dom: 'computing', form: 'matrix', name: 'Hinton diagram',
    what: 'A Hinton diagram draws each entry of a matrix as a square whose area is proportional to its magnitude and whose color shows its sign (or phase). It was introduced by Geoffrey Hinton for neural network weights and is widely used for density matrices.',
    read: 'Big squares are big entries. In the usual convention one color is positive and the other negative. Because size encodes magnitude, small entries remain visible without a color scale.',
    ex: 'The Werner state ρ = 0.7|Ψ−⟩⟨Ψ−| + 0.3 I/4. Populations are 0.075, 0.425, 0.425, 0.075 and the coherence between |01⟩ and |10⟩ is −0.35 (red).',
    used: 'QuTiP (hinton), Qiskit (plot_state_hinton), tomography reports, and process matrices.',
    w: ['Werner_state'], x: [['QuTiP visualization guide', 'https://qutip.org/docs/latest/guide/guide-visualization.html']], rel: ['state-city', 'density-heatmap', 'werner-line'],
    draw: () => { const M = [[.075, 0, 0, 0], [0, .425, -.35, 0], [0, -.35, .425, 0], [0, 0, 0, .075]], L = ['00', '01', '10', '11'], W = 450, H = 330, ox = 90, oy = 40, c = 60; let s = Q.title(W, 'Hinton diagram of a Werner state');
      M.forEach((row, i) => row.forEach((v, j) => { s += Q.rect(ox + j * c, oy + i * c, c, c, '#f3f5f8', '#ffffff', 1); const a = Math.sqrt(Math.abs(v) / .5) * c * .92; if (a > 0) s += Q.rect(ox + j * c + (c - a) / 2, oy + i * c + (c - a) / 2, a, a, v > 0 ? C.blue : C.red, 'none', 0); }));
      L.forEach((l, i) => s += Q.text(ox - 8, oy + i * c + c / 2, '|' + l + '⟩', { size: 11, a: 'end', mono: true }) + Q.text(ox + i * c + c / 2, oy + 4 * c + 14, '⟨' + l + '|', { size: 11, mono: true }));
      s += Q.rect(ox + 4 * c + 16, oy + 20, 14, 14, C.blue, 'none', 0) + Q.text(ox + 4 * c + 36, oy + 27, 'positive', { size: 11, a: 'start' }) + Q.rect(ox + 4 * c + 16, oy + 44, 14, 14, C.red, 'none', 0) + Q.text(ox + 4 * c + 36, oy + 51, 'negative', { size: 11, a: 'start' }); return Q.svg(W, H, s); } });

  V({ id: 'paulivec', n: 11, cat: 'multi', dom: 'computing', form: 'plot', name: 'Paulivec plot (Pauli expectation bar chart)',
    what: 'Any n-qubit density matrix can be expanded as ρ = (1/2ⁿ) Σ_P ⟨P⟩ P over the 4ⁿ Pauli strings. A Paulivec plot is a bar chart of these expectation values, which together describe the state completely.',
    read: 'Each bar is between −1 and +1. Stabilizer states have exactly 2ⁿ strings with value ±1 (their stabilizer group) and all others zero. Noise shrinks the bars.',
    ex: 'The Bell state |Φ+⟩ = (|00⟩ + |11⟩)/√2. Only II, XX, ZZ (value +1) and YY (value −1) are nonzero, the four elements of its stabilizer group.',
    used: 'Qiskit (plot_state_paulivec), stabilizer verification, Pauli-based tomography and classical shadows, and observable estimation.',
    w: ['Pauli_group', 'Stabilizer_code'], rel: ['stabilizer-tableau', 'ptm-plot', 'state-tomography-plot'],
    draw: () => { const P = ['I', 'X', 'Y', 'Z'], labels = [], vals = []; P.forEach(a => P.forEach(b => { labels.push(a + b); vals.push(a === b ? (a === 'Y' ? -1 : 1) : 0); }));
      return Q.bars({ labels, values: vals, y: [-1.1, 1.1], c: (v) => v >= 0 ? C.blue : C.red, yl: '⟨P⟩', title: 'Pauli expectation values of |Φ+⟩', mono: true, ls: 10.5 }); } });

  V({ id: 'density-heatmap', n: 12, cat: 'multi', dom: 'computing', form: 'matrix', name: 'Density matrix heatmap',
    what: 'A density matrix heatmap colors each matrix element ρ_ij by value, usually showing the real part, imaginary part, or magnitude in separate panels. It is the flat (2D) alternative to a city plot.',
    read: 'Diagonal cells are populations and off-diagonal cells are coherences. A diverging colormap centered at zero makes positive and negative values easy to separate. Decoherence fades the off-diagonal corners.',
    ex: 'Real part of a partially dephased 3-qubit GHZ state with populations 0.5 on |000⟩ and |111⟩ and coherence 0.4 instead of the ideal 0.5.',
    used: 'Tomography reports, simulator outputs, and papers on GHZ and cat-state generation where off-diagonal coherence certifies entanglement.',
    w: ['Density_matrix', 'Greenberger%E2%80%93Horne%E2%80%93Zeilinger_state'], rel: ['state-city', 'hinton-diagram'],
    draw: () => { const M = Array.from({ length: 8 }, (_, i) => Array.from({ length: 8 }, (_, j) => (i === j && (i === 0 || i === 7)) ? .5 : ((i === 0 && j === 7) || (i === 7 && j === 0)) ? .4 : 0)); const L = [...Array(8).keys()].map(k => Q.bits(k, 3));
      return Q.heat({ M, vmin: -.5, vmax: .5, cm: v => Q.div(v / .5), rl: L, cl: L, mono: true, ls: 10, title: 'Re ρ for a dephased GHZ state', vals: v => v ? v.toFixed(2) : '', W: 470, H: 380 }); } });

  V({ id: 'amplitude-bar-chart', n: 13, cat: 'multi', dom: 'computing', form: 'plot', name: 'Amplitude bar chart',
    what: 'A bar chart of the state-vector amplitudes over the computational basis. When all amplitudes are real it shows signs directly, which is ideal for algorithms like Grover search.',
    read: 'Bars above zero are positive amplitudes and bars below are negative. Squared heights give measurement probabilities. A dashed line at the mean helps explain "inversion about the mean".',
    ex: 'Grover search on N = 8 items with marked item 5, after the oracle of the second iteration: the marked amplitude has been flipped to −0.884 while the other seven sit at 0.177. The dashed line is their mean.',
    used: 'Teaching amplitude amplification, debugging state preparation, and simulators that expose the state vector.',
    w: ['Grover%27s_algorithm', 'Probability_amplitude'], rel: ['probability-histogram', 'grover-iteration-plot', 'grover-geometry'],
    draw: () => { const a = groverAmps(8, 5, 1); a[5] = -a[5]; const mean = a.reduce((x, y) => x + y) / 8;
      return Q.bars({ labels: [...Array(8).keys()].map(k => Q.bits(k, 3)), values: a, y: [-1, 1], c: v => v >= 0 ? C.blue : C.red, yl: 'amplitude', mono: true, title: 'Amplitudes after the oracle (N = 8, marked 101)', hl: [{ y: mean, label: 'mean ' + mean.toFixed(3) }], vlab: v => v.toFixed(3) }); } });

  V({ id: 'probability-histogram', n: 14, cat: 'multi', dom: 'computing', form: 'plot', name: 'Probability histogram',
    what: 'A histogram of the exact outcome probabilities |⟨x|ψ⟩|² for measurement in the computational basis, computed from a state vector rather than from sampled shots.',
    read: 'Bars sum to 1. It discards phase, so different states can give identical histograms. Compare with a measurement histogram, which shows finite-shot estimates of the same distribution.',
    ex: 'Exact probabilities after two Grover iterations on N = 8 with marked item 101. The marked probability is sin²(5θ) ≈ 0.945 with sin θ = 1/√8.',
    used: 'Statevector simulators, algorithm design, and comparison against hardware counts.',
    w: ['Born_rule'], rel: ['measurement-histogram', 'amplitude-bar-chart', 'bernoulli-line'],
    draw: () => { const p = groverAmps(8, 5, 2).map(x => x * x); return Q.bars({ labels: [...Array(8).keys()].map(k => Q.bits(k, 3)), values: p, y: [0, 1.05], c: C.teal, yl: 'probability', mono: true, title: 'Ideal outcome probabilities, 2 Grover iterations', vlab: v => v.toFixed(3) }); } });

  V({ id: 'phase-colored-amplitude', n: 15, cat: 'multi', dom: 'computing', form: 'plot', name: 'Phase-colored amplitude plot',
    what: 'A bar chart where bar height is the magnitude |aₓ| of each amplitude and bar color encodes its complex phase arg(aₓ) on a color wheel. It shows complex state vectors without splitting them into real and imaginary parts.',
    read: 'Read the height for probability and the hue for phase using the color wheel. A smooth progression of colors across basis states indicates a linear phase ramp, the signature of a Fourier-transformed state.',
    ex: 'The state QFT|3⟩ on 3 qubits: all magnitudes equal 1/√8 and the phase of amplitude k is 2π·3k/8, so the colors cycle three times around the wheel across the eight bars.',
    used: 'Explaining the quantum Fourier transform and phase estimation, Quirk-style simulators, and notebooks that render complex amplitudes.',
    w: ['Quantum_Fourier_transform', 'Domain_coloring'], rel: ['q-sphere', 'phase-disk', 'circle-notation', 'qft-phase-plot'],
    draw: () => { const L = [...Array(8).keys()]; return Q.bars({ labels: L.map(k => Q.bits(k, 3)), values: L.map(() => 1 / Math.sqrt(8)), y: [0, 0.5], c: L.map(k => Q.hue(2 * PI * 3 * k / 8, 48)), yl: '|amplitude|', mono: true, title: 'QFT|3⟩: magnitude as height, phase as color', m: { r: 70 }, extra: A => phaseWheel(A.W - 34, 70, 22) }); } });

  V({ id: 'schmidt-diagram', n: 16, cat: 'multi', dom: 'theory', form: 'diagram', name: 'Schmidt-decomposition diagram',
    what: 'Every pure bipartite state can be written |ψ⟩ = Σᵢ √λᵢ |aᵢ⟩|bᵢ⟩ with orthonormal sets {|aᵢ⟩} and {|bᵢ⟩} and non-negative Schmidt coefficients λᵢ summing to 1. A Schmidt diagram pairs the local bases with links weighted by √λᵢ, often beside a bar chart of the λᵢ.',
    read: 'One nonzero λ means a product state. Equal λᵢ means maximal entanglement. The entanglement entropy is S = −Σ λᵢ log₂ λᵢ, and the number of nonzero λᵢ is the Schmidt rank.',
    ex: 'The two-qubit state with coefficient matrix M = [[0.6, 0.2], [0.3, 0.714]] (normalized). Its singular values give λ₁ ≈ 0.838 and λ₂ ≈ 0.162, so S ≈ 0.64 ebits.',
    used: 'Entanglement theory, the singular value step of MPS algorithms (DMRG, TEBD), entanglement spectrum studies, and teaching bipartite purity.',
    w: ['Schmidt_decomposition', 'Entropy_of_entanglement'], rel: ['entanglement-spectrum', 'mps-diagram', 'multi-bloch'],
    draw: () => { let a = .6, b = .2, c = .3, d = .714; const nn = Math.hypot(a, b, c, d); [a, b, c, d] = [a, b, c, d].map(x => x / nn);
      const T = a * a + b * b + c * c + d * d, D = a * d - b * c, l1 = (T + Math.sqrt(T * T - 4 * D * D)) / 2, l2 = (T - Math.sqrt(T * T - 4 * D * D)) / 2, S = -[l1, l2].reduce((t, l) => t + (l > 0 ? l * Math.log2(l) : 0), 0);
      const W = 500, H = 300; let s = Q.title(W, 'Schmidt decomposition of a two-qubit state');
      [[l1, 100], [l2, 200]].forEach(([l, y], i) => { s += Q.circ(70, y, 20, '#e6edfb', C.blue) + Q.text(70, y, `a${i + 1}`, { size: 12, it: true }) + Q.circ(250, y, 20, '#e2f3f0', C.teal) + Q.text(250, y, `b${i + 1}`, { size: 12, it: true }) + Q.line(90, y, 230, y, C.ink, 1 + 10 * Math.sqrt(l)) + Q.text(160, y - 16, `√λ${i + 1} = ${Math.sqrt(l).toFixed(3)}`, { size: 11.5 }); });
      s += Q.text(70, 250, 'system A', { size: 11, c: C.mute }) + Q.text(250, 250, 'system B', { size: 11, c: C.mute });
      const bx = 330, by = 60, bh = 180; s += Q.line(bx, by + bh, bx + 140, by + bh, C.mute, 1); [l1, l2].forEach((l, i) => s += Q.rect(bx + 15 + i * 65, by + bh - l * bh, 45, l * bh, C.violet, 'none', 0) + Q.text(bx + 37 + i * 65, by + bh - l * bh - 9, l.toFixed(3), { size: 11 }) + Q.text(bx + 37 + i * 65, by + bh + 13, `λ${i + 1}`, { size: 11, it: true }));
      s += Q.text(bx + 70, by + bh + 36, `S = ${S.toFixed(3)} ebits`, { size: 12, w: 700 }); return Q.svg(W, H, s); } });

  const circleState = () => { const a = Array.from({ length: 8 }, () => [1 / Math.sqrt(8), 0]); a[5] = [-1 / Math.sqrt(8), 0]; a[2] = [0, 1 / Math.sqrt(8)]; return a; };
  const circ1 = (cx, cy, R, amp) => { const m = Math.hypot(...amp), ph = Math.atan2(amp[1], amp[0]); return Q.circ(cx, cy, R, '#fff', C.ink, 1.2) + Q.circ(cx, cy, R * m, '#7aa0e8', 'none', 0) + Q.line(cx, cy, cx + R * Math.sin(ph), cy - R * Math.cos(ph), C.ink, 2); };

  V({ id: 'circle-notation', n: 141, cat: 'multi', dom: 'computing', form: 'diagram', name: 'Circle notation',
    aka: 'Also covers the phase wheel or clock-face amplitude display (merged).',
    what: 'Circle notation, popularized by the book Programming Quantum Computers (Johnston, Harrigan and Gimeno-Segovia), draws one circle per basis state. The filled area shows the probability and a line from the center shows the phase, like a clock hand.',
    read: 'A full disk means probability one. In this drawing the hand points up for phase 0, right for π/2 and down for π (it turns clockwise as the phase grows); check the convention of the tool you are using. Equal-size disks with different hands distinguish states that a histogram cannot.',
    ex: 'Uniform 3-qubit superposition where |010⟩ has phase π/2 and |101⟩ has phase π. All disks have the same size; only the clock hands differ.',
    used: 'Introductory programming courses, the QCEngine simulator, and explaining phase oracles and interference visually.',
    x: [['Programming Quantum Computers (O\'Reilly)', 'https://www.oreilly.com/library/view/programming-quantum-computers/9781492039679/']], rel: ['dimensional-circle-notation', 'phase-disk', 'phase-colored-amplitude'],
    draw: () => { const a = circleState(); let s = Q.title(520, 'Circle notation, 3 qubits'); a.forEach((amp, k) => { const cx = 50 + k * 60; s += circ1(cx, 90, 24, amp) + Q.text(cx, 130, '|' + Q.bits(k, 3) + '⟩', { size: 11, mono: true }); });
      s += Q.text(260, 170, 'filled area = probability, hand = phase', { size: 11.5, c: C.mute }); return Q.svg(520, 190, s); } });

  V({ id: 'dimensional-circle-notation', n: 142, cat: 'multi', dom: 'computing', form: 'diagram', name: 'Dimensional circle notation',
    what: 'Dimensional circle notation arranges the circles of circle notation on the corners of a hypercube, one axis per qubit. It was proposed (Bley, Rexigel and colleagues) to make the tensor-product structure and entanglement visible.',
    read: 'Moving along an axis flips one qubit. A single-qubit gate acts identically along every edge parallel to its axis. A product state shows the same ratio of circles along each axis, while entanglement breaks that pattern.',
    ex: 'The same 3-qubit state as the circle notation example, placed on a cube with qubit 0, 1 and 2 along the three edge directions.',
    used: 'Physics education research on teaching entanglement, and secondary school and undergraduate quantum computing curricula.',
    rel: ['circle-notation'],
    draw: () => { const a = circleState(); const W = 420, H = 330; let s = Q.title(W, 'Dimensional circle notation'); const pos = k => { const b0 = k & 1, b1 = (k >> 1) & 1, b2 = (k >> 2) & 1; return [110 + 170 * b0 + 70 * b1, 260 - 150 * b2 - 60 * b1]; };
      for (let k = 0; k < 8; k++) for (let d = 0; d < 3; d++) { const j = k ^ (1 << d); if (j > k) { const p = pos(k), q = pos(j); s += Q.line(p[0], p[1], q[0], q[1], [C.red, C.green, C.blue][d], 1.4, '4 3'); } }
      for (let k = 0; k < 8; k++) { const [x, y] = pos(k), b = Q.bits(k, 3); s += circ1(x, y, 22, a[k]) + Q.text(x, y + 33, '|' + b + '⟩', { size: 10.5, mono: true }); }
      s += Q.text(330, 300, 'red: q0, green: q1, blue: q2 axes', { size: 10.5, c: C.mute }); return Q.svg(W, H, s); } });

  V({ id: 'probability-tree', n: 144, cat: 'multi', dom: 'theory', form: 'diagram', name: 'Probability tree (sequential measurement)',
    what: 'A tree that branches once per measured qubit, labeling each edge with the conditional probability of that outcome given the outcomes above it. Leaves carry the joint probabilities.',
    read: 'Multiply along a path to get the joint probability. Branches with conditional probability 1 show perfect correlation. The tree also displays the post-measurement state at each node when needed.',
    ex: 'The state √0.5|00⟩ + √0.3|01⟩ + √0.2|11⟩ measured qubit by qubit from the left: P(first = 0) = 0.8, then P(second = 0 | first = 0) = 0.625, and P(second = 1 | first = 1) = 1.',
    used: 'Teaching the Born rule and conditional states, measurement-based feedback, and mid-circuit measurement logic.',
    w: ['Tree_diagram_(probability_theory)', 'Born_rule'], rel: ['probability-histogram', 'teleportation-protocol'],
    draw: () => { const W = 480, H = 300; let s = Q.title(W, 'Sequential measurement tree');
      const N = [{ id: 'r', x: 60, y: 150, label: '|ψ⟩', r: 18 }, { id: 'a', x: 210, y: 85, label: '0' }, { id: 'b', x: 210, y: 215, label: '1' }, { id: 'aa', x: 360, y: 50, label: '00' }, { id: 'ab', x: 360, y: 120, label: '01' }, { id: 'bb', x: 360, y: 215, label: '11' }];
      s += Q.graph(N.map(n => Object.assign({ r: 16, fill: '#eef3fb' }, n)), [['r', 'a', { label: '0.8', ly: -10 }], ['r', 'b', { label: '0.2', ly: 12 }], ['a', 'aa', { label: '0.625' }], ['a', 'ab', { label: '0.375', ly: 10 }], ['b', 'bb', { label: '1' }]]);
      [['aa', '0.5'], ['ab', '0.3'], ['bb', '0.2']].forEach(([id, p]) => { const n = N.find(x => x.id === id); s += Q.text(n.x + 28, n.y, 'P = ' + p, { size: 11.5, a: 'start', w: 700 }); });
      s += Q.text(210, 280, 'measure first qubit, then second', { size: 11, c: C.mute }); return Q.svg(W, H, s); } });
})();
