(function () {
  const { col: C } = Q; const PI = Math.PI, h2 = Q.h2, lg = Math.log2;
  const box = (x, y, w, h, l, c = C.blue, sub) => Q.rect(x - w / 2, y - h / 2, w, h, c + '1f', c, 1.5, 6) + Q.text(x, y - (sub ? 6 : 0), l, { size: 12, w: 700 }) + (sub ? Q.text(x, y + 10, sub, { size: 10, c: C.mute }) : '');
  Q.box = box;

  V({ id: 'entropy-venn', n: 167, cat: 'entropy', dom: 'theory', form: 'diagram', name: 'Quantum information (entropy Venn) diagram',
    what: 'Information diagrams draw the entropies of systems as overlapping regions, as in classical information theory: S(A|B) and S(B|A) in the side lobes and the mutual information I(A : B) in the overlap. For quantum states, the conditional entropy S(A|B) = S(AB) − S(B) can be negative.',
    read: 'For a maximally entangled pair, S(A) = S(B) = 1 and S(AB) = 0, so the side lobes are −1 and the overlap is 2 bits, twice the classical maximum. A negative conditional entropy means entanglement is available, and operationally it equals the rate of entanglement gained in state merging (Horodecki, Oppenheim and Winter).',
    ex: 'Side by side: a perfectly correlated classical bit pair (lobes 0, overlap 1) and a Bell pair (lobes −1, overlap 2).',
    used: 'Quantum Shannon theory teaching, state merging, quantum secret sharing, and information-theoretic analyses of black holes and many-body systems (Cerf and Adami popularized this picture).',
    w: ['Conditional_quantum_entropy', 'Quantum_mutual_information'], ax: ['quant-ph/9512022', 'quant-ph/0505062'], rel: ['entropy-cone', 'mutual-info-heatmap', 'protocol-family-tree'],
    draw: () => { const W = 520, H = 250; let s = ''; const V2 = (ox, t, a, m, b) => Q.circ(ox - 40, 125, 75, '#2f5bd322', C.blue, 1.6) + Q.circ(ox + 40, 125, 75, '#c2452d22', C.red, 1.6) + Q.text(ox - 75, 128, a, { size: 18, w: 700 }) + Q.text(ox, 128, m, { size: 18, w: 700 }) + Q.text(ox + 75, 128, b, { size: 18, w: 700 }) + Q.text(ox, 22, t, { size: 12.5, w: 700 }) + Q.text(ox - 60, 215, 'A', { size: 12, c: C.blue }) + Q.text(ox + 60, 215, 'B', { size: 12, c: C.red });
      s += V2(130, 'classical correlated bits', '0', '1', '0') + V2(390, 'Bell pair |Φ+⟩', '−1', '2', '−1') + Q.text(260, 240, 'side lobes S(A|B), S(B|A); overlap I(A:B); units of bits', { size: 11, c: C.mute }); return Q.svg(W, H, s); } });

  V({ id: 'entropy-cone', n: 168, cat: 'entropy', dom: 'theory', form: 'geometric', name: 'Entropy cone and holographic entropy cone',
    what: 'For n parties, the vectors of entropies of all subsets of systems form a convex cone. Its known faces are inequalities such as subadditivity S(AB) ≤ S(A) + S(B), Araki-Lieb S(AB) ≥ |S(A) − S(B)| and strong subadditivity. States with holographic duals satisfy extra inequalities, such as monogamy of mutual information, and form a smaller holographic entropy cone.',
    read: 'For two parties the cone is cut out exactly by subadditivity and the Araki-Lieb inequality. Fixing S(A) = 1 gives a band in the (S(B), S(AB)) plane. Points on the lower edge (S(AB) = |S(A) − S(B)|) include pure global states.',
    ex: 'The two-party slice with S(A) = 1 bit: allowed (S(B), S(AB)) pairs lie between |1 − S(B)| and 1 + S(B). Marked points: a Bell pair (1, 0), a product of maximally mixed qubits (1, 2), and a pure product state |0⟩ on B with A maximally mixed (0, 1).',
    used: 'Quantum Shannon theory, the search for new entropy inequalities, and holography (Bao et al., Hayden, Headrick and Maloney).',
    w: ['Strong_subadditivity_of_quantum_entropy', 'Von_Neumann_entropy'], ax: ['1505.07839', '1107.2940'], rel: ['entropy-venn', 'page-curve'],
    draw: () => Q.plot({ title: 'Two-party entropy region at S(A) = 1', x: [0, 3], y: [0, 4], xl: 'S(B) (bits)', yl: 'S(AB) (bits)', W: 440, H: 360, series: [{ pts: Q.range(0, 3, 61).map(b => [b, 1 + b]), c: C.blue, label: 'subadditivity' }, { pts: Q.range(0, 3, 61).map(b => [b, Math.abs(1 - b)]), c: C.red, label: 'Araki-Lieb' }], legX: 60, legY: 40,
      extra: A => Q.poly([[0, 1], [3, 4], [3, 2], [1, 0]].map(p => [A.X(p[0]), A.Y(p[1])]), '#7a4cc222', 'none', 0) + [[1, 0, 'Bell pair'], [1, 2, 'I/2 ⊗ I/2'], [0, 1, 'I/2 ⊗ |0⟩⟨0|']].map(([x, y, l]) => Q.circ(A.X(x), A.Y(y), 5, C.ink) + Q.text(A.X(x) + 8, A.Y(y) - 10, l, { size: 11, a: 'start' })).join('') }) });

  V({ id: 'page-curve', n: 169, cat: 'entropy', dom: 'theory', form: 'plot', name: 'Page curve',
    what: 'Page computed the average entanglement entropy of a subsystem when the global pure state is random. As the subsystem grows, the entropy rises almost linearly and then falls once the subsystem is more than half of the whole. Read as a function of time for evaporating black holes, this is the Page curve.',
    read: 'The average entropy is just below the maximum min(k, N − k), with a deficit of about 0.72 bits at the midpoint. The turnover at half the system is the "Page time". A curve that keeps rising instead signals information loss.',
    ex: 'Exact average entropy for N = 12 qubits from Page\'s formula S = Σ_{j=n+1}^{mn} 1/j − (m − 1)/(2n) (m ≤ n are the two Hilbert-space dimensions), converted to bits and compared with min(k, 12 − k).',
    used: 'Black hole information paradox, typicality and thermalization, random circuits and quantum chaos.',
    w: ['Page_curve', 'Black_hole_information_paradox'], ax: ['gr-qc/9305007', 'hep-th/9306083'], rel: ['area-volume-law', 'entanglement-growth', 'entropy-cone'],
    draw: () => { const N = 12, page = k => { let m = Math.pow(2, Math.min(k, N - k)), n = Math.pow(2, Math.max(k, N - k)); let s = 0; for (let j = n + 1; j <= m * n; j++) s += 1 / j; return (s - (m - 1) / (2 * n)) / Math.LN2; }; const ks = [...Array(N + 1).keys()];
      return Q.plot({ title: 'Average entanglement of random 12-qubit states', x: [0, 12], y: [0, 6.5], xl: 'subsystem size k (qubits)', yl: 'entropy (bits)', xt: [0, 2, 4, 6, 8, 10, 12], series: [{ pts: ks.map(k => [k, Math.min(k, N - k)]), c: C.mute, dash: '6 4', label: 'min(k, N − k)' }, { pts: ks.map(k => [k, page(k)]), c: C.red, mk: 3.5, label: 'Page average' }], legX: 300, legY: 250 }); } });

  V({ id: 'area-volume-law', n: 170, cat: 'entropy', dom: 'theory', form: 'plot', name: 'Area law versus volume law entanglement plot',
    what: 'The entanglement entropy S(ℓ) of a block of ℓ sites, plotted against ℓ, distinguishes classes of many-body states. Ground states of gapped local Hamiltonians obey an area law (S bounded in 1D), critical 1D ground states grow logarithmically, and typical or highly excited states obey a volume law.',
    read: 'A flat curve means an area law and an efficient MPS description. A logarithmic curve with prefactor c/3 identifies the central charge c of a conformal field theory. A linear rise up to half the system means volume-law entanglement, which is hard for tensor networks.',
    ex: 'Curves for a ring of L = 64 sites: area law (constant 1 bit, illustrative), the Calabrese-Cardy formula S = (c/3) log₂[(L/π) sin(πℓ/L)] for c = 1/2 (critical Ising) and c = 1 (free boson), and the volume-law envelope min(ℓ, L − ℓ) for random states.',
    used: 'Tensor-network complexity, conformal field theory, many-body localization, measurement-induced transitions, and quantum simulation benchmarks.',
    w: ['Area_law', 'Entropy_of_entanglement'], ax: ['0808.3773', 'hep-th/0405152'], rel: ['page-curve', 'mipt-diagram', 'mps-diagram', 'entanglement-spectrum'],
    draw: () => { const L = 64, ls = Q.range(1, 63, 63); const cc = c => ls.map(l => [l, c / 3 * lg(L / PI * Math.sin(PI * l / L)) + .5]);
      return Q.plot({ title: 'Entanglement scaling on a ring of 64 sites', x: [0, 64], y: [0, 8], xl: 'block size ℓ', yl: 'S(ℓ) (bits)', series: [{ pts: ls.map(l => [l, Math.min(l, L - l)]), c: C.red, label: 'volume law (to 32)' }, { pts: cc(1), c: C.violet, label: 'critical, c = 1' }, { pts: cc(.5), c: C.blue, label: 'critical, c = 1/2' }, { pts: ls.map(l => [l, 1]), c: C.teal, label: 'area law' }], legX: 290, legY: 40 }); } });

  V({ id: 'capacity-plot', n: 171, cat: 'entropy', dom: 'theory', form: 'plot', name: 'Channel capacity versus noise plot',
    what: 'Capacities give the best possible communication rates through a noisy channel. Plotting several capacities (classical C, quantum Q, private P, entanglement-assisted C_E) against a noise parameter compares what a channel can do.',
    read: 'Higher is better. For the erasure channel with erasure probability ε all capacities are known exactly: C = 1 − ε, C_E = 2(1 − ε), and Q = P = max(0, 1 − 2ε), since the channel is degradable. For the depolarizing channel the classical capacity is known (King), but the quantum capacity is not; the hashing bound is only a lower bound.',
    ex: 'Exact erasure-channel capacities and, for the qubit depolarizing channel ρ → (1 − p)ρ + p I/2, the classical capacity 1 − h(p/2) (King\'s formula 1 − h((1 − λ)/2) with shrinking factor λ = 1 − p), and the hashing lower bound 1 − h(q) − q log₂3 with Pauli error rate q = 3p/4.',
    used: 'Quantum Shannon theory, comparing quantum memories and links, and setting targets for error correction and networking.',
    w: ['Quantum_capacity', 'Quantum_channel'], ax: ['1106.1445'], rel: ['rate-region', 'protocol-family-tree', 'holevo-plot'],
    draw: () => { const es = Q.range(0, 1, 101); const ps = Q.range(0, 1, 201);
      return Q.plot({ title: 'Capacities of erasure and depolarizing channels', x: [0, 1], y: [0, 2.05], xl: 'noise (ε for erasure, p for depolarizing)', yl: 'bits or qubits per use', series: [{ pts: es.map(e => [e, 2 * (1 - e)]), c: C.violet, label: 'C_E erasure' }, { pts: es.map(e => [e, 1 - e]), c: C.blue, label: 'C erasure' }, { pts: es.map(e => [e, Math.max(0, 1 - 2 * e)]), c: C.red, label: 'Q = P erasure' }, { pts: ps.map(p => [p, 1 - h2(p / 2)]), c: C.blue, dash: '6 4', label: 'C depolarizing' }, { pts: ps.map(p => { const q = 3 * p / 4; return [p, Math.max(0, 1 - h2(q) - q * lg(3))]; }), c: C.red, dash: '6 4', label: 'hashing bound' }] }); } });

  V({ id: 'rate-region', n: 172, cat: 'entropy', dom: 'theory', form: 'geometric', name: 'Capacity and rate region plot',
    what: 'When several senders share a channel, or one sender trades off several resources, the achievable rates form a region rather than a single number. For the classical-quantum multiple access channel (Winter) the region is a pentagon bounded by conditional Holevo quantities.',
    read: 'Any point inside is achievable. Corner points are reached by successive decoding: decode one sender first and use that knowledge to decode the other. The diagonal face is the sum-rate limit I(X₁X₂; B).',
    ex: 'A pentagon with illustrative values I(X₁; B|X₂) = 0.8, I(X₂; B|X₁) = 0.7 and I(X₁X₂; B) = 1.1 bits, which gives corners (0.8, 0.3) and (0.4, 0.7).',
    used: 'Network quantum Shannon theory, multi-user communication, and trade-off capacity regions (for example classical plus quantum communication with entanglement).',
    w: ['Multiple_access_channel'], ax: ['quant-ph/9807019'], rel: ['capacity-plot'],
    draw: () => Q.plot({ title: 'Classical-quantum multiple access region', x: [0, 1], y: [0, 1], xl: 'R₁ (bits/use)', yl: 'R₂ (bits/use)', W: 420, H: 380, series: [{ pts: [[0, 0], [.8, 0], [.8, .3], [.4, .7], [0, .7], [0, 0]], c: C.blue, fill: true }], notes: [[.3, .3, 'achievable', { w: 700, c: C.blue }], [.84, .32, 'R₁ = I(X₁;B|X₂)', { a: 'start', size: 10 }], [.62, .55, 'R₁+R₂ = I(X₁X₂;B)', { a: 'start', size: 10 }]] }) });

  V({ id: 'protocol-family-tree', n: 173, cat: 'entropy', dom: 'theory', form: 'diagram', name: 'Family-of-protocols tree (mother and father protocols)',
    what: 'Devetak, Harrow and Winter showed that many quantum Shannon theory protocols descend from two parents. The mother protocol (fully quantum Slepian-Wolf or state merging style) and the father protocol (entanglement-assisted quantum communication) yield children when combined with teleportation and superdense coding.',
    read: 'Arrows mean "derived by combining with unit protocols". Leaves are named coding theorems such as hashing (entanglement distillation), the LSD theorem (quantum capacity) and the BSST theorem (entanglement-assisted classical capacity).',
    ex: 'A simplified tree: mother → entanglement distillation and state merging; father → entanglement-assisted classical communication and quantum communication; with teleportation and superdense coding linking the parents to noisy teleportation and noisy superdense coding.',
    used: 'Organizing quantum Shannon theory (Wilde\'s textbook), resource calculus, and teaching the relationships between coding theorems.',
    w: ['Quantum_information'], ax: ['quant-ph/0308044', '1106.1445'], rel: ['resource-inequality', 'capacity-plot', 'entropy-venn'],
    draw: () => { const W = 560, H = 320; let s = Q.title(W, 'Family of quantum protocols (simplified)'); const b = (x, y, l, c, sub) => s += box(x, y, 122, sub ? 40 : 30, l, c, sub);
      b(150, 70, 'Mother', C.red, 'state merging (FQSW)'); b(390, 70, 'Father', C.violet, 'EA quantum comm.');
      b(70, 175, 'Distillation', C.teal, 'hashing'); b(206, 175, 'Noisy TP', C.teal); b(345, 175, 'Noisy SD', C.teal); b(485, 175, 'EA classical', C.teal, 'BSST');
      b(390, 270, 'Quantum comm.', C.blue, 'LSD theorem'); b(150, 270, 'State merging', C.blue, 'S(A|B) rate');
      [[150, 90, 70, 155], [150, 90, 206, 160], [150, 90, 150, 250], [390, 90, 345, 160], [390, 90, 485, 155], [390, 90, 390, 250]].forEach(([a, b1, c, d]) => s += Q.arrow(a, b1, c, d, C.mute, 1.3, 6));
      s += Q.text(270, 66, '+ TP / SD', { size: 10.5, c: C.mute }); return Q.svg(W, H, s); } });

  V({ id: 'resource-inequality', n: 174, cat: 'entropy', dom: 'theory', form: 'diagram', name: 'Resource-inequality diagram',
    what: 'Resource inequalities write protocols as conversions between units of resources: [c → c] (a classical bit sent), [q → q] (a qubit sent) and [qq] (an ebit shared). A ≥ B means resources A can simulate B asymptotically.',
    read: 'Teleportation is 2[c → c] + [qq] ≥ [q → q]. Superdense coding is [q → q] + [qq] ≥ 2[c → c]. Chaining inequalities composes protocols, and the diagram shows the arrows of conversion between resource units.',
    ex: 'The two unit protocols drawn as resource conversions, with icons for classical bits, qubits and ebits.',
    used: 'Quantum Shannon theory (Devetak, Harrow and Winter), protocol design, and accounting of resources in networks.',
    w: ['Quantum_teleportation', 'Superdense_coding'], ax: ['quant-ph/0308044'], rel: ['protocol-family-tree', 'teleportation-protocol'],
    draw: () => { const W = 520, H = 250; let s = Q.title(W, 'Unit resource inequalities'); const cb = (x, y) => Q.rect(x - 11, y - 11, 22, 22, '#fff', C.ink, 1.4, 3) + Q.text(x, y, 'c', { size: 12, w: 700 }); const qb = (x, y) => Q.circ(x, y, 11, '#e6edfb', C.blue, 1.4) + Q.text(x, y, 'q', { size: 12, w: 700, c: C.blue }); const eb = (x, y) => Q.circ(x - 10, y, 7, C.red, C.red) + Q.circ(x + 10, y, 7, C.red, C.red) + Q.path(`M${x - 10} ${y}Q${x} ${y - 14} ${x + 10} ${y}`, C.red, 'none', 1.6, 'stroke-dasharray="3 2"');
      s += Q.text(20, 75, 'Teleportation', { size: 12, w: 700, a: 'start' }) + cb(160, 75) + cb(190, 75) + Q.text(220, 75, '+', { size: 16 }) + eb(255, 75) + Q.text(300, 75, '≥', { size: 20, w: 700 }) + qb(340, 75) + Q.text(375, 75, '2[c→c] + [qq] ≥ [q→q]', { size: 11, a: 'start', mono: true });
      s += Q.text(20, 160, 'Superdense coding', { size: 12, w: 700, a: 'start' }) + qb(175, 160) + Q.text(205, 160, '+', { size: 16 }) + eb(240, 160) + Q.text(285, 160, '≥', { size: 20, w: 700 }) + cb(320, 160) + cb(350, 160) + Q.text(375, 160, '[q→q] + [qq] ≥ 2[c→c]', { size: 11, a: 'start', mono: true });
      s += Q.text(W / 2, 225, 'square: classical bit sent, blue circle: qubit sent, red pair: shared ebit', { size: 11, c: C.mute }); return Q.svg(W, H, s); } });

  V({ id: 'teleportation-protocol', n: 175, cat: 'entropy', dom: 'theory', form: 'diagram', name: 'Alice-Bob protocol diagram (teleportation)',
    what: 'Protocol diagrams lay out the parties in separate lanes with time running downward, and show shared entanglement, local operations, measurements and classical messages. They make clear who does what and what must travel between labs.',
    read: 'Wavy or dashed links are entanglement, solid arrows between lanes are classical messages, and boxes are local operations. In teleportation Alice measures her two qubits in the Bell basis and sends two bits (m₁, m₂); Bob applies X^{m₂} Z^{m₁} and ends up with |ψ⟩.',
    ex: 'Standard quantum teleportation of an unknown qubit |ψ⟩ using one shared Bell pair and two classical bits.',
    used: 'Teaching protocols (teleportation, superdense coding, entanglement swapping, state merging), network architecture documents, and security proofs.',
    w: ['Quantum_teleportation'], rel: ['resource-inequality', 'repeater-chain', 'circuit-diagram'],
    draw: () => { const W = 480, H = 360; let s = Q.title(W, 'Quantum teleportation'); s += Q.text(130, 40, 'Alice', { size: 13, w: 700, c: C.blue }) + Q.text(350, 40, 'Bob', { size: 13, w: 700, c: C.red }) + Q.line(130, 52, 130, 340, C.grid, 2) + Q.line(350, 52, 350, 340, C.grid, 2);
      s += Q.circ(90, 80, 13, '#fff', C.ink, 1.5) + Q.text(90, 80, 'ψ', { size: 12, it: true }) + Q.text(60, 80, 'input', { size: 10.5, a: 'end', c: C.mute });
      s += Q.circ(240, 90, 6, C.ink) + Q.text(240, 74, 'Bell pair source', { size: 10.5, c: C.mute }) + Q.path('M240 90 Q190 110 135 125', C.red, 'none', 1.8, 'stroke-dasharray="5 3"') + Q.path('M240 90 Q290 110 345 125', C.red, 'none', 1.8, 'stroke-dasharray="5 3"') + Q.circ(135, 125, 6, C.red) + Q.circ(345, 125, 6, C.red);
      s += Q.line(90, 93, 110, 175, C.ink, 1.2) + box(130, 190, 120, 40, 'Bell measurement', C.blue) + Q.arrow(190, 205, 345, 265, C.ink, 1.8, 9) + Q.text(270, 222, '2 bits (m₁, m₂)', { size: 11.5, rot: 21 });
      s += box(350, 290, 130, 36, 'apply X^m₂ Z^m₁', C.red) + Q.circ(350, 335, 12, '#fff', C.ink, 1.5) + Q.text(350, 335, 'ψ', { size: 12, it: true }) + Q.text(380, 335, 'output', { size: 10.5, a: 'start', c: C.mute }); return Q.svg(W, H, s); } });

  V({ id: 'stinespring-dilation', n: 176, cat: 'entropy', dom: 'theory', form: 'diagram', name: 'Stinespring dilation diagram',
    what: 'Stinespring\'s theorem says every quantum channel N can be realized by attaching an environment in a fixed state, applying a joint unitary (or isometry), and discarding the environment: N(ρ) = Tr_E[U(ρ ⊗ |0⟩⟨0|_E)U†].',
    read: 'The ground symbol on the environment wire means "trace out". Keeping the environment output instead gives the complementary channel, which is central to quantum capacity and privacy. Kraus operators are Kᵢ = ⟨i|_E U |0⟩_E.',
    ex: 'A circuit-style dilation of a single-qubit channel with an environment qubit; for amplitude damping, U is a partial swap with K₀ = [[1, 0], [0, √(1 − γ)]] and K₁ = [[0, √γ], [0, 0]].',
    used: 'Proofs in quantum Shannon theory, defining complementary channels and degradability, open-system modeling, and simulating noise with ancillas.',
    w: ['Stinespring_dilation_theorem', 'Quantum_channel'], rel: ['kraus-plot', 'naimark-dilation', 'channel-ellipsoid'],
    draw: () => { const W = 460, H = 220; let s = Q.title(W, 'Stinespring dilation of a channel N');
      s += Q.line(40, 80, 400, 80, C.ink, 1.6) + Q.line(40, 150, 300, 150, C.ink, 1.6) + Q.text(32, 80, 'ρ', { size: 14, a: 'end', it: true }) + Q.text(32, 150, '|0⟩_E', { size: 12, a: 'end' }) + Q.text(410, 80, 'N(ρ)', { size: 13, a: 'start', it: true });
      s += Q.rect(170, 55, 80, 120, '#f3ecfb', C.violet, 1.6, 6) + Q.text(210, 115, 'U', { size: 18, w: 700, it: true });
      s += Q.line(300, 135, 300, 165, C.ink, 2) + Q.line(306, 140, 306, 160, C.ink, 2) + Q.line(312, 145, 312, 155, C.ink, 2) + Q.text(330, 150, 'trace out E', { size: 11, a: 'start', c: C.mute });
      s += Q.text(W / 2, 200, 'N(ρ) = Tr_E[ U (ρ ⊗ |0⟩⟨0|) U† ]', { size: 12.5, mono: true }); return Q.svg(W, H, s); } });

  V({ id: 'holevo-plot', n: 178, cat: 'entropy', dom: 'theory', form: 'plot', name: 'Holevo bound and ensemble diagram',
    what: 'If Alice encodes a classical message into an ensemble of quantum states {pᵢ, ρᵢ}, the information Bob can extract by any measurement (the accessible information) is at most the Holevo quantity χ = S(Σ pᵢρᵢ) − Σ pᵢS(ρᵢ).',
    read: 'The gap between χ and the accessible information shows how much is lost because nonorthogonal states cannot be perfectly distinguished. Both reach 1 bit when the two states are orthogonal.',
    ex: 'Two equiprobable pure qubit states separated by Bloch angle θ. Exactly, χ = h((1 + cos(θ/2))/2), and the accessible information, achieved here by the Helstrom measurement, is 1 − h((1 − sin(θ/2))/2).',
    used: 'Classical capacity of quantum channels (HSW theorem), quantum cryptography bounds, and quantum random access codes.',
    w: ['Holevo%27s_theorem'], ax: ['1106.1445'], rel: ['capacity-plot', 'helstrom-geometry'],
    draw: () => { const ts = Q.range(0, PI, 120); return Q.plot({ title: 'Two pure states at Bloch angle θ', x: [0, PI], y: [0, 1.05], xl: 'Bloch angle θ between the two states', yl: 'bits', xt: [0, PI / 4, PI / 2, 3 * PI / 4, PI], xlab: v => ({ 0: '0', [PI / 4]: 'π/4', [PI / 2]: 'π/2', [3 * PI / 4]: '3π/4', [PI]: 'π' })[v] || Q.fmt(v), series: [{ pts: ts.map(t => [t, h2((1 + Math.cos(t / 2)) / 2)]), c: C.violet, label: 'Holevo χ' }, { pts: ts.map(t => [t, 1 - h2((1 - Math.sin(t / 2)) / 2)]), c: C.teal, label: 'accessible info' }], legX: 70, legY: 40 }); } });

  V({ id: 'qkd-key-rate', n: 179, cat: 'entropy', dom: 'hardware', form: 'plot', name: 'QKD key rate versus distance plot',
    what: 'A log plot of secret key rate (bits per channel use or per second) against fiber distance for quantum key distribution protocols. Fiber loss makes the transmittance fall exponentially, so key rates fall too.',
    read: 'The straight part of each curve on a log scale is set by loss. A sharp cutoff appears where detector dark counts push the error rate above the protocol threshold. The PLOB bound −log₂(1 − η) is the fundamental limit for any point-to-point protocol without repeaters.',
    ex: 'An ideal single-photon BB84 model with 0.2 dB/km fiber, 10% detector efficiency, dark-count probability 10⁻⁶ and 1% misalignment error, using R = (1/2)Q[1 − 2h(e)], compared with the PLOB bound for the same fiber.',
    used: 'QKD system design, comparing protocols (BB84, decoy-state, MDI, twin-field), and motivating quantum repeaters.',
    w: ['Quantum_key_distribution', 'BB84'], ax: ['1510.08863', 'quant-ph/0405140'], rel: ['qkd-bb84-table', 'repeater-chain', 'capacity-plot'],
    draw: () => { const Ls = Q.range(0, 300, 301), R = L => { const eta = Math.pow(10, -.02 * L), et = .1 * eta, Y0 = 1e-6, Qr = et + Y0, e = (.5 * Y0 + .01 * et) / Qr; return Math.max(0, .5 * Qr * (1 - 2 * h2(e))); };
      const pts = Ls.map(L => [L, R(L)]).filter(p => p[1] > 1e-9); return Q.plot({ title: 'Secret key rate in optical fiber', x: [0, 300], y: [1e-9, 1], logy: true, xl: 'distance (km)', yl: 'key bits per pulse', series: [{ pts: Ls.map(L => [L, -lg(1 - Math.pow(10, -.02 * L) + 1e-300)]).filter(p => p[1] > 1e-9), c: C.ink, dash: '6 4', label: 'PLOB bound' }, { pts, c: C.red, label: 'single-photon BB84' }], legX: 280, legY: 40 }); } });

  V({ id: 'qkd-bb84-table', n: 180, cat: 'entropy', dom: 'theory', form: 'diagram', name: 'BB84 basis and sifting table',
    what: 'A table that walks through the BB84 protocol round by round: Alice\'s random bit and basis, the photon polarization sent, Bob\'s random basis and result, and whether the round survives sifting.',
    read: 'Rounds where Alice and Bob chose the same basis are kept (about half). In mismatched rounds Bob\'s result is random and is discarded. A sample of kept rounds is then compared publicly to estimate the error rate, which reveals eavesdropping.',
    ex: 'Ten illustrative rounds with + (rectilinear) and × (diagonal) bases. Kept rounds are highlighted and give the sifted key.',
    used: 'Teaching QKD, security proof intuition, and lab exercises with polarization-encoded photons.',
    w: ['BB84'], rel: ['qkd-key-rate', 'poincare-sphere'],
    draw: () => { const A = [0, 1, 1, 0, 1, 0, 0, 1, 1, 0], AB = '+×+×××++×+', BB = '++×××+×++×'; const pol = (b, x) => x === '+' ? (b ? '|' : '—') : (b ? '\\' : '/');
      const rows = [['Alice bit', A.map(String)], ['Alice basis', [...AB]], ['sent', A.map((b, i) => pol(b, AB[i]))], ['Bob basis', [...BB]], ['Bob result', A.map((b, i) => AB[i] === BB[i] ? String(b) : '?')], ['keep?', A.map((b, i) => AB[i] === BB[i] ? 'yes' : '')]];
      const W = 540, H = 250; let s = Q.title(W, 'BB84: preparation, measurement and sifting'); rows.forEach(([l, r], i) => { s += Q.text(105, 50 + i * 32, l, { size: 11.5, a: 'end', w: 700 }); r.forEach((v, j) => { const keep = AB[j] === BB[j]; s += Q.rect(115 + j * 40, 34 + i * 32, 38, 30, keep ? '#d7efe9' : '#f4f6f8', '#fff', 1) + Q.text(134 + j * 40, 50 + i * 32, v === '—' ? '–' : v, { size: 13, mono: true }); }); });
      s += Q.text(W / 2, 238, 'sifted key from kept columns: ' + A.filter((b, i) => AB[i] === BB[i]).join(''), { size: 12, w: 700 }); return Q.svg(W, H, s.replace(/–/g, '-')); } });

  V({ id: 'repeater-chain', n: 181, cat: 'entropy', dom: 'hardware', form: 'diagram', name: 'Quantum network and repeater chain diagram',
    what: 'A repeater chain diagram shows end nodes, intermediate repeater nodes, the elementary entangled links between neighbors, and the entanglement swapping (and optionally purification) steps that join short links into one long-distance link.',
    read: 'Bottom rows are early in time. Each swap consumes two adjacent links and produces one longer link, so a chain of 2ⁿ segments needs n nesting levels. Arrows for classical messages show where waiting for heralding signals costs time.',
    ex: 'Four segments between Alice and Bob through three repeaters, with two levels of entanglement swapping building an A-B Bell pair.',
    used: 'Quantum internet architecture (Kimble; Wehner, Elkouss and Hanson), repeater protocol comparison, and network simulation tools.',
    w: ['Quantum_repeater', 'Entanglement_swapping', 'Quantum_network'], ax: ['0806.4195', '1102.4305'], rel: ['teleportation-protocol', 'qkd-key-rate', 'fusion-diagram'],
    draw: () => { const W = 520, H = 260, xs = [50, 155, 260, 365, 470], ys = [210, 140, 70]; let s = Q.title(W, 'Nested entanglement swapping'); const link = (a, b, y) => Q.path(`M${xs[a]} ${y}Q${(xs[a] + xs[b]) / 2} ${y - 24 - 6 * (b - a)} ${xs[b]} ${y}`, C.red, 'none', 2, 'stroke-dasharray="5 3"');
      xs.forEach((x, i) => s += Q.line(x, 50, x, 225, C.grid, 1) + Q.text(x, 245, ['Alice', 'R1', 'R2', 'R3', 'Bob'][i], { size: 12, w: 700 }));
      [[0, 1], [1, 2], [2, 3], [3, 4]].forEach(([a, b]) => s += link(a, b, ys[0])); [[0, 2], [2, 4]].forEach(([a, b]) => s += link(a, b, ys[1])); s += link(0, 4, ys[2]);
      [[1, ys[0]], [3, ys[0]], [2, ys[1]]].forEach(([i, y]) => s += Q.rect(xs[i] - 12, y - 30, 24, 18, '#fff', C.violet, 1.4, 3) + Q.text(xs[i], y - 21, 'BSM', { size: 8.5, w: 700, c: C.violet }));
      xs.forEach(x => ys.forEach(y => s += Q.circ(x, y, 4, '#fff', C.ink, 1.2)));
      s += Q.text(495, 210, 'level 0', { size: 10, c: C.mute, a: 'start' }).replace('495', '478') + Q.text(478, 140, 'level 1', { size: 10, c: C.mute, a: 'start' }) + Q.text(478, 70, 'level 2', { size: 10, c: C.mute, a: 'start' }); return Q.svg(W + 20, H, s); } });
})();
