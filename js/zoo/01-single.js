(function () {
  const { col: C } = Q; const PI = Math.PI;
  /* sphere-surface field: colour the visible hemisphere of a unit sphere by f(x,y,z) */
  function sphereField(f, o = {}) {
    const W = o.W || 320, H = o.H || 300, R = o.R || 110, cx = o.cx || W / 2, cy = o.cy || H / 2 + 8, N = o.n || 46;
    const P = Q.proj(o.az ?? -0.6, o.el ?? 0.45, 1, 0, 0);
    // invert projection: screen (u,v) on front hemisphere -> world (x,y,z)
    const ca = Math.cos(o.az ?? -0.6), sa = Math.sin(o.az ?? -0.6), ce = Math.cos(o.el ?? 0.45), se = Math.sin(o.el ?? 0.45);
    let vals = [], cells = [];
    for (let i = 0; i < N; i++) for (let j = 0; j < N; j++) {
      const u = -1 + 2 * (j + .5) / N, v = 1 - 2 * (i + .5) / N; if (u * u + v * v > 1) continue;
      const d = Math.sqrt(1 - u * u - v * v); // depth toward viewer
      const yr = u, zc = v; // sy = -(z ce - xr se) => v = z ce - xr se ; d = xr ce + z se
      const z = zc * ce + d * se, xr = d * ce - zc * se;
      const x = xr * ca + yr * sa, y = -xr * sa + yr * ca;
      const val = f(x, y, z); vals.push(val); cells.push([u, v, val]);
    }
    const lo = o.sym ? -Math.max(...vals.map(Math.abs)) : Math.min(...vals), hi = o.sym ? -lo : Math.max(...vals);
    const cm = o.sym ? (t => Q.div(t / hi)) : (t => Q.vir((t - lo) / (hi - lo || 1)));
    let s = ''; const cs = 2 * R / N;
    cells.forEach(([u, v, val]) => s += `<rect x="${Q.n2(cx + u * R - cs / 2)}" y="${Q.n2(cy - v * R - cs / 2)}" width="${Q.n2(cs + .6)}" height="${Q.n2(cs + .6)}" fill="${cm(val)}"/>`);
    s += Q.circ(cx, cy, R, 'none', C.mute, 1.2);
    const P2 = Q.proj(o.az ?? -0.6, o.el ?? 0.45, R, cx, cy);
    let eq = []; for (let k = 0; k <= 90; k++) { const t = 2 * PI * k / 90, p = P2(Math.cos(t), Math.sin(t), 0); if (p[2] > 0) eq.push(p); else if (eq.length) { s += Q.path(Q.pl(eq), '#ffffff', 'none', 1, 'opacity="0.6"'); eq = []; } }
    if (eq.length) s += Q.path(Q.pl(eq), '#ffffff', 'none', 1, 'opacity="0.6"');
    const np = P2(0, 0, 1); s += Q.text(np[0], np[1] - 12, 'z', { size: 12, it: true });
    return { s, lo, hi, cm };
  }
  Q.sphereField = sphereField;
  /* spin-j helpers: Dicke basis index k = j+m, k=0..2j */
  const binom = (n, k) => Q.fact(n) / (Q.fact(k) * Q.fact(n - k));
  Q.spinCohAmp = (N, th, ph) => { // <theta,phi| j,m> conj amplitudes, |j,j> at north pole
    const out = []; for (let k = 0; k <= N; k++) { const a = Math.sqrt(binom(N, k)) * Math.pow(Math.cos(th / 2), k) * Math.pow(Math.sin(th / 2), N - k); out.push([a * Math.cos((N - k) * ph), a * Math.sin((N - k) * ph)]); } return out; };
  Q.spinQ = (N, psi) => (x, y, z) => { const th = Math.acos(Math.max(-1, Math.min(1, z))), ph = Math.atan2(y, x); const c = Q.spinCohAmp(N, th, ph); let s = [0, 0]; for (let k = 0; k <= N; k++) s = Q.cx.add(s, Q.cx.mul(Q.cx.conj(c[k]), psi[k])); return Q.cx.abs2(s); };
  /* Wigner 3j symbol via Racah formula */
  function w3j(j1, j2, j3, m1, m2, m3) {
    if (Math.abs(m1 + m2 + m3) > 1e-9) return 0; const F = Q.fact;
    const t1 = j1 + j2 - j3, t2 = j1 - j2 + j3, t3 = -j1 + j2 + j3; if (t1 < 0 || t2 < 0 || t3 < 0) return 0;
    const tri = F(t1) * F(t2) * F(t3) / F(j1 + j2 + j3 + 1);
    const pre = Math.pow(-1, j1 - j2 - m3) * Math.sqrt(tri * F(j1 + m1) * F(j1 - m1) * F(j2 + m2) * F(j2 - m2) * F(j3 + m3) * F(j3 - m3));
    let sum = 0; for (let t = 0; t < 60; t++) { const d = [t, j3 - j2 + t + m1, j3 - j1 + t - m2, j1 + j2 - j3 - t, j1 - t - m1, j2 - t + m2]; if (d.some(v => v < 0)) continue; sum += Math.pow(-1, t) / d.reduce((a, v) => a * F(v), 1); }
    return pre * sum;
  }
  Q.w3j = w3j;
  const legP = (k, x) => { let p0 = 1, p1 = x; if (k === 0) return 1; for (let n = 1; n < k; n++) { const p2 = ((2 * n + 1) * x * p1 - n * p0) / (n + 1); p0 = p1; p1 = p2; } return p1; };
  Q.legP = legP;

  V({ id: 'bloch-sphere', n: 1, cat: 'single', dom: 'theory', form: 'geometric', name: 'Bloch sphere',
    what: 'Every pure qubit state can be written as cos(θ/2)|0⟩ + e^{iφ} sin(θ/2)|1⟩ up to a global phase, so it is fixed by two angles. The Bloch sphere places that state at polar angle θ and azimuth φ on a unit sphere, with |0⟩ at the north pole and |1⟩ at the south pole.',
    read: 'Antipodal points are orthogonal states. Single-qubit unitaries are rotations of the sphere, so a gate sequence becomes a path on the surface. The equator holds the equal superpositions, with |+⟩ on the +x axis and |+i⟩ on the +y axis.',
    ex: 'Three states drawn as arrows: |0⟩, |+⟩ = (|0⟩+|1⟩)/√2 and the state with θ = π/3, φ = π/4. The amber arc is the path traced by an Rx rotation acting on |0⟩.',
    used: 'Teaching single-qubit gates, NMR and ESR spin physics, pulse design, tomography reports, and simulators such as Qiskit (plot_bloch_vector), QuTiP (Bloch class) and Quirk.',
    w: ['Bloch_sphere'], x: [['QuTiP Bloch sphere guide', 'https://qutip.org/docs/latest/guide/guide-bloch.html']], rel: ['bloch-vector', 'bloch-ball', 'poincare-sphere', 'q-sphere'],
    draw: () => Q.bloch({ W: 380, H: 350, vecs: [{ v: [0, 0, 1], c: C.blue }, { v: [1, 0, 0], c: C.teal, label: '|+⟩', dy: 10 }, { v: Q.sph(PI / 3, PI / 4), c: C.red, label: 'θ=π/3, φ=π/4' }],
      paths: [{ pts: Q.range(0, PI * 0.75, 40).map(t => [0, -Math.sin(t), Math.cos(t)]), c: C.amber, w: 2.5 }] }) });

  V({ id: 'bloch-vector', n: 2, cat: 'single', dom: 'theory', form: 'geometric', name: 'Bloch vector',
    what: 'Any qubit density matrix can be written ρ = (I + r·σ)/2, where σ = (X, Y, Z) and r = (⟨X⟩, ⟨Y⟩, ⟨Z⟩) is the Bloch vector. Plotting r as components, or as an arrow, is the coordinate form of the Bloch sphere picture.',
    read: 'Each component is an expectation value between -1 and +1. The length |r| is 1 for pure states and less than 1 for mixed states; purity is Tr ρ² = (1 + |r|²)/2.',
    ex: 'Components of the Bloch vector of a qubit prepared at θ = π/3, φ = π/4 and then partially dephased so that ⟨X⟩ and ⟨Y⟩ shrink by 0.7. The bars show ⟨X⟩, ⟨Y⟩, ⟨Z⟩ and the vector length.',
    used: 'State tomography summaries, Bloch-equation simulations in NMR, dephasing and relaxation studies, and the plot_bloch_vector style functions in common SDKs.',
    w: ['Bloch_sphere', 'Density_matrix'], rel: ['bloch-sphere', 'bloch-ball', 'state-evolution-timeline'],
    draw: () => { const r = Q.sph(PI / 3, PI / 4); const v = [r[0] * .7, r[1] * .7, r[2]]; const L = Math.hypot(...v);
      return Q.bars({ labels: ['⟨X⟩', '⟨Y⟩', '⟨Z⟩', '|r|'], values: [...v, L], y: [-1, 1.05], c: [C.red, C.green, C.blue, C.ink], yl: 'value', vlab: v => v.toFixed(3), title: 'Bloch vector components (dephased state)', hl: [{ y: 1, label: 'pure-state length' }] }); } });

  V({ id: 'poincare-sphere', n: 3, cat: 'single', dom: 'hardware', form: 'geometric', name: 'Poincaré sphere',
    what: 'The Poincaré sphere represents the polarization of light using the normalized Stokes parameters (S1, S2, S3). A photonic polarization qubit is a two-level system, so this sphere is the optical analogue of the Bloch sphere.',
    read: 'Horizontal and vertical linear polarization sit at ±S1, diagonal and antidiagonal at ±S2, and right and left circular at ±S3 (the sign convention for circular light varies between textbooks). Wave plates act as rotations about axes in the equatorial plane.',
    ex: 'The six standard polarization states labeled on the S1, S2, S3 axes, with an elliptical polarization state marked in red.',
    used: 'Photonic quantum key distribution, polarization-encoded qubits, fiber polarization compensation, and classical optics.',
    w: ['Stokes_parameters', 'Polarization_(waves)'], rel: ['bloch-sphere', 'qkd-bb84-table'],
    draw: () => Q.bloch({ W: 380, H: 350, axes: [['S1', [1, 0, 0]], ['S2', [0, 1, 0]], ['S3', [0, 0, 1]]], poles: [],
      pts: [{ v: [1, 0, 0], c: C.blue, label: 'H' }, { v: [-1, 0, 0], c: C.blue, label: 'V' }, { v: [0, 1, 0], c: C.teal, label: 'D' }, { v: [0, -1, 0], c: C.teal, label: 'A' }, { v: [0, 0, 1], c: C.violet, label: 'R' }, { v: [0, 0, -1], c: C.violet, label: 'L' }],
      vecs: [{ v: Q.sph(PI / 3.2, PI / 5), c: C.red, label: 'elliptical' }] }) });

  V({ id: 'bernoulli-line', n: 4, cat: 'single', dom: 'theory', form: 'geometric', name: 'Bernoulli line',
    what: 'A classical bit with P(1) = p is a Bernoulli distribution, and all such distributions form a line segment from p = 0 to p = 1. For a qubit, the states that are diagonal in the computational basis lie exactly on this segment, which is the vertical diameter (z axis) of the Bloch ball. The name is informal; textbooks often call it the probability simplex of one bit.',
    read: 'The segment is the classical part of qubit state space. Moving off the line toward the surface adds coherence (off-diagonal terms) that has no classical counterpart. Measuring in the Z basis maps every qubit state onto this line via p = (1 - z)/2.',
    ex: 'The one-bit probability simplex drawn beside the Bloch ball cross section. Several qubit states project horizontally onto the same point of the line, showing that Z-basis statistics forget the phase.',
    used: 'Explaining the classical limit of a qubit, decoherence to diagonal states, and the link between quantum states and probability simplices in quantum Shannon theory.',
    w: ['Bernoulli_distribution', 'Bloch_sphere'], rel: ['bloch-ball', 'probability-histogram'],
    draw: () => { const W = 460, H = 320, cx = 150, cy = 165, R = 120; let s = Q.title(W, 'Diagonal states form the one-bit simplex');
      s += Q.circ(cx, cy, R, '#eef3fb', C.mute, 1.2) + Q.line(cx, cy - R, cx, cy + R, C.ink, 4) + Q.text(cx - 8, cy - R - 10, '|0⟩ (p = 0)', { size: 11, a: 'end' }) + Q.text(cx - 8, cy + R + 12, '|1⟩ (p = 1)', { size: 11, a: 'end' });
      [[0.9, 0.4], [-0.6, 0.4], [0.75, -0.66], [0, -0.5]].forEach(([x, z], i) => { const px = cx + R * x, py = cy - R * z; s += Q.circ(px, py, 5, Q.PAL[i], '#fff', 1) + Q.line(px, py, cx, py, Q.PAL[i], 1.2, '4 3') + Q.circ(cx, py, 3.5, Q.PAL[i], Q.PAL[i]); });
      const X0 = 340, y0 = 45, y1 = 285; s += Q.line(X0, y0, X0, y1, C.ink, 4); [0, .25, .5, .75, 1].forEach(p => s += Q.line(X0 - 6, y0 + p * (y1 - y0), X0 + 6, y0 + p * (y1 - y0), C.ink, 1.5) + Q.text(X0 + 14, y0 + p * (y1 - y0), 'p = ' + p, { size: 11, a: 'start' }));
      s += Q.text(X0, y0 - 14, 'Bernoulli(p)', { size: 12, w: 700 }) + Q.text(cx, H - 10, 'xz cross-section of the Bloch ball', { size: 11, c: C.mute }); return Q.svg(W, H, s); } });

  V({ id: 'pauli-axes', n: 5, cat: 'single', dom: 'theory', form: 'geometric', name: 'Pauli axes diagram',
    what: 'The eigenstates of the three Pauli operators sit at the six points ±x, ±y, ±z of the Bloch sphere. Joined together they form an octahedron, and these six states are exactly the single-qubit stabilizer states.',
    read: 'Each axis is a measurement basis: X basis {|+⟩, |-⟩}, Y basis {|+i⟩, |-i⟩}, Z basis {|0⟩, |1⟩}. A π rotation about an axis is that Pauli gate, and Clifford gates permute the six vertices.',
    ex: 'The stabilizer octahedron inscribed in the Bloch sphere with each vertex labeled by its Pauli eigenstate.',
    used: 'Teaching measurement bases, the single-qubit Clifford group, tomography with Pauli measurements, and stabilizer formalism.',
    w: ['Pauli_matrices', 'Clifford_gates'], rel: ['stabilizer-polytope', 'bloch-sphere', 'mub-diagram'],
    draw: () => { const V6 = [[1, 0, 0], [-1, 0, 0], [0, 1, 0], [0, -1, 0], [0, 0, 1], [0, 0, -1]], L = ['|+⟩', '|−⟩', '|+i⟩', '|−i⟩', '|0⟩', '|1⟩'];
      return Q.bloch({ W: 380, H: 350, poles: [], extra: P => { let s = ''; for (let a = 0; a < 6; a++) for (let b = a + 1; b < 6; b++) if (Math.abs(V6[a].reduce((t, v, k) => t + v * V6[b][k], 0)) < .1) { const p = P(...V6[a]), q = P(...V6[b]); s += Q.line(p[0], p[1], q[0], q[1], C.violet, 1.3); }
        V6.forEach((v, i) => { const p = P(...v); s += Q.circ(p[0], p[1], 5, i < 2 ? C.red : i < 4 ? C.green : C.blue, '#fff', 1) + Q.text(p[0] + 12, p[1] - 9, L[i], { size: 12, a: 'start', w: 700 }); }); return s; } }); } });

  V({ id: 'phase-disk', n: 6, cat: 'single', dom: 'computing', form: 'geometric', name: 'Phase disk',
    what: 'A phase disk shows a complex amplitude or a relative phase as a point or needle in the unit disk. For one qubit it is the Bloch sphere seen from above the north pole: the angle is the relative phase φ and the radius is the coherence |⟨X⟩ + i⟨Y⟩|.',
    read: 'The angle of the needle is the phase in radians. Global phase is invisible; only phases relative to a reference amplitude are meaningful. A shrinking radius means loss of coherence.',
    ex: 'The relative phase of a|0⟩ + e^{iφ}b|1⟩ after applying S (φ = π/2), T (φ = π/4) and Z (φ = π) to |+⟩, plus a partially dephased state with shorter radius.',
    used: 'Explaining phase gates, phase kickback, and the phase estimation idea; similar disks appear in Quirk and in textbook amplitude diagrams.',
    w: ['Phase_(waves)', 'Quantum_logic_gate'], rel: ['circle-notation', 'phase-colored-amplitude'],
    draw: () => { const W = 360, H = 330, cx = 180, cy = 175, R = 125; let s = Q.title(W, 'Relative phase in the unit disk');
      s += Q.circ(cx, cy, R, '#f7f9fc', C.mute, 1.2) + Q.circ(cx, cy, R / 2, 'none', C.grid, 1) + Q.line(cx - R, cy, cx + R, cy, C.grid) + Q.line(cx, cy - R, cx, cy + R, C.grid);
      for (let k = 0; k < 36; k++) { const t = 2 * PI * k / 36; s += Q.line(cx + R * Math.cos(t), cy - R * Math.sin(t), cx + (R + 6) * Math.cos(t), cy - (R + 6) * Math.sin(t), Q.hue(t), 3); }
      [['|+⟩', 0, 1], ['T|+⟩', PI / 4, 1], ['S|+⟩', PI / 2, 1], ['Z|+⟩', PI, 1], ['dephased', -PI / 3, .55]].forEach(([l, t, r], i) => { s += Q.arrow(cx, cy, cx + R * r * Math.cos(t), cy - R * r * Math.sin(t), Q.hue(t, 42), 2.4, 9) + Q.text(cx + (R * r + 22) * Math.cos(t), cy - (R * r + 14) * Math.sin(t), l, { size: 11.5, w: 700 }); });
      s += Q.text(cx + R + 12, cy + 14, 'φ = 0', { size: 10, c: C.mute, a: 'start' }); return Q.svg(W, H, s); } });

  V({ id: 'bloch-ball', n: 131, cat: 'single', dom: 'theory', form: 'geometric', name: 'Bloch ball',
    what: 'The Bloch ball extends the sphere to its interior so that mixed states are included. A density matrix with Bloch vector r lies at distance |r| from the center; the center is the maximally mixed state I/2.',
    read: 'Pure states live on the surface and mixed states inside. Convex mixtures of states are straight-line combinations of points. Depolarizing noise pulls every vector radially toward the center.',
    ex: 'A pure state on the surface, the same state after depolarizing noise with strength 0.4 and 0.8 (vectors shortened to 0.6 and 0.2), and the maximally mixed state at the center.',
    used: 'Decoherence and noise teaching, convexity arguments, and visual reports of tomography where reconstructed states are slightly mixed.',
    w: ['Bloch_sphere', 'Density_matrix'], rel: ['bloch-sphere', 'channel-ellipsoid', 'bernoulli-line'],
    draw: () => { const d = Q.sph(PI / 4, PI / 6); return Q.bloch({ W: 380, H: 350, ball: true, vecs: [{ v: d, c: C.blue, label: 'pure, |r| = 1' }, { v: d.map(x => x * .6), c: C.amber, label: '|r| = 0.6', dx: 14, dy: 10 }, { v: d.map(x => x * .2), c: C.red }], pts: [{ v: [0, 0, 0], c: C.ink, r: 4, label: 'I/2' }] }); } });

  V({ id: 'channel-ellipsoid', n: 132, cat: 'single', dom: 'theory', form: 'geometric', name: 'Channel ellipsoid',
    what: 'Every qubit channel acts on Bloch vectors as an affine map r → Mr + t. The image of the whole Bloch ball is therefore an ellipsoid, and its shape summarizes the channel at a glance.',
    read: 'Semi-axis lengths are the contraction factors along each direction, and the offset t shows non-unital behavior. Dephasing squeezes the equator but keeps the poles, while amplitude damping shrinks and shifts the ball toward |0⟩.',
    ex: 'Left: phase damping with coherence factor λ = 0.5 maps the ball to (0.5x, 0.5y, z). Right: amplitude damping with γ = 0.5 maps it to (√0.5 x, √0.5 y, 0.5 + 0.5 z), touching the north pole.',
    used: 'Classifying qubit channels, explaining complete positivity constraints (the Fujiwara and Algoet conditions), and teaching T1 and T2 processes.',
    w: ['Quantum_channel', 'Amplitude_damping_channel'], rel: ['bloch-ball', 'ptm-plot', 'kraus-plot'],
    draw: () => { const W = 520, H = 300; let s = '';
      const panel = (ox, map, title) => { const P = Q.proj(-0.7, 0.3, 105, ox, 160); let t = Q.circ(ox, 160, 105, '#f7f9fc', C.grid, 1);
        const ring = (f, c, w, dash) => Q.path(Q.pl(Q.range(0, 2 * PI, 90).map(u => P(...map(f(u))))), c, 'none', w, dash ? `stroke-dasharray="${dash}"` : '');
        for (let k = -2; k <= 2; k++) { const z = k / 2.5, r = Math.sqrt(1 - z * z); t += ring(u => [r * Math.cos(u), r * Math.sin(u), z], C.blue, 1.2); }
        for (let k = 0; k < 4; k++) { const a = k * PI / 4; t += ring(u => [Math.sin(u) * Math.cos(a), Math.sin(u) * Math.sin(a), Math.cos(u)], C.blue, 0.8, '3 3'); }
        const np = P(0, 0, 1), sp = P(0, 0, -1); t += Q.circ(np[0], np[1], 3, C.ink) + Q.text(np[0] + 10, np[1] - 6, '|0⟩', { size: 11, a: 'start', c: C.mute }) + Q.text(sp[0] + 10, sp[1] + 8, '|1⟩', { size: 11, a: 'start', c: C.mute });
        return t + Q.text(ox, 28, title, { size: 12.5, w: 700 }); };
      s += panel(130, ([x, y, z]) => [.5 * x, .5 * y, z], 'Phase damping, λ = 0.5');
      s += panel(390, ([x, y, z]) => [Math.SQRT1_2 * x, Math.SQRT1_2 * y, .5 + .5 * z], 'Amplitude damping, γ = 0.5');
      return Q.svg(W, H, s); } });

  V({ id: 'riemann-sphere', n: 133, cat: 'single', dom: 'theory', form: 'geometric', name: 'Riemann sphere (stereographic projection)',
    what: 'A pure qubit state α|0⟩ + β|1⟩ is determined by the single complex number w = β/α, which can be any point of the extended complex plane. Stereographic projection identifies that plane with the Bloch sphere, so the Bloch sphere is also the Riemann sphere.',
    read: 'Project from the south pole: |0⟩ (w = 0) maps to the origin, |1⟩ (w = ∞) is the projection point itself, and the equator maps to the unit circle |w| = 1. Unitary gates act as Möbius transformations of w.',
    ex: 'A ray from the south pole through the Bloch point of |ψ⟩ = cos(θ/2)|0⟩ + e^{iφ} sin(θ/2)|1⟩ hits the plane at w = e^{iφ} tan(θ/2). Here θ = π/3, so |w| = tan(π/6) ≈ 0.577.',
    used: 'Majorana stellar representation, geometric quantization, Möbius action of SU(2), and coherent-state theory.',
    w: ['Riemann_sphere', 'Stereographic_projection'], rel: ['majorana-stellar', 'hopf-fibration', 'bloch-sphere'],
    draw: () => { const W = 460, H = 340, P = Q.proj(-0.55, 0.32, 95, 230, 150); let s = '';
      const pl = [[-2.2, -2.2, 0], [2.2, -2.2, 0], [2.2, 2.2, 0], [-2.2, 2.2, 0]].map(v => P(...v)); s += Q.poly(pl, '#eef3fb', C.grid, 1);
      s += Q.circ(230, 150, 95, '#ffffffb0', C.mute, 1.2); s += Q.path(Q.pl(Q.range(0, 2 * PI, 90).map(t => P(Math.cos(t), Math.sin(t), 0))), C.teal, 'none', 1.6);
      const th = PI / 3, ph = PI / 4, b = Q.sph(th, ph), w = Math.tan(th / 2), wp = [w * Math.cos(ph), w * Math.sin(ph), 0], S = P(0, 0, -1), Bp = P(...b), Wp = P(...wp);
      // extend line from S through b to plane point (we draw S->B->W)
      s += Q.line(S[0], S[1], Bp[0], Bp[1], C.amber, 1.6, '5 3');
      const o = P(0, 0, 0); s += Q.line(o[0], o[1], Wp[0], Wp[1], C.grid, 1);
      s += Q.circ(S[0], S[1], 4.5, C.ink) + Q.text(S[0] + 10, S[1] + 12, 'projection point |1⟩', { size: 11, a: 'start' });
      const N = P(0, 0, 1); s += Q.circ(N[0], N[1], 4, C.blue) + Q.text(N[0] + 10, N[1] - 6, '|0⟩, w = 0 above origin', { size: 11, a: 'start' });
      s += Q.circ(Bp[0], Bp[1], 5, C.red, '#fff') + Q.text(Bp[0] + 8, Bp[1] - 10, '|ψ⟩', { size: 12, w: 700, c: C.red, a: 'start' });
      s += Q.circ(Wp[0], Wp[1], 5, C.violet, '#fff') + Q.text(Wp[0] + 8, Wp[1] + 12, 'w = e^{iπ/4} tan(π/6)', { size: 11, c: C.violet, a: 'start' });
      s += Q.text(70, 300, 'unit circle |w| = 1 is the equator', { size: 11, c: C.teal, a: 'start' }); return Q.svg(W, H, s); } });

  V({ id: 'hopf-fibration', n: 134, cat: 'single', dom: 'theory', form: 'geometric', name: 'Hopf fibration diagram',
    what: 'Normalized qubit vectors (including global phase) form the 3-sphere S³. Forgetting the global phase maps S³ onto the Bloch sphere S², and each point of S² has a whole circle of vectors above it. This bundle of circles is the Hopf fibration.',
    read: 'Each colored loop is the set of state vectors e^{iχ}|ψ⟩ for one physical state |ψ⟩, drawn in 3D by stereographic projection of S³. Any two fibers are linked exactly once, which encodes the topology behind geometric (Berry) phases.',
    ex: 'Fibers above eight points on the latitude θ = π/2 and eight on θ = π/4, computed from (z1, z2) = e^{iχ}(cos θ/2, e^{iφ} sin θ/2) and projected from S³ to R³ and then to the page.',
    used: 'Geometric phase, Berry phase, the geometry of entanglement for two qubits (Mosseri and Dandoloff), and mathematical physics teaching.',
    w: ['Hopf_fibration', 'Geometric_phase'], ax: ['quant-ph/0108137'], rel: ['riemann-sphere', 'berry-phase-loop'],
    draw: () => { const W = 440, H = 340, P = Q.proj(-0.4, 0.5, 62, 220, 175); let s = Q.title(W, 'Hopf fibers projected to 3D'); const lines = [];
      [[PI / 2, 8], [PI / 4, 8]].forEach(([th, n], li) => { for (let k = 0; k < n; k++) { const ph = 2 * PI * k / n; const pts = Q.range(0, 2 * PI, 160).map(ch => { const x1 = Math.cos(th / 2) * Math.cos(ch), x2 = Math.cos(th / 2) * Math.sin(ch), x3 = Math.sin(th / 2) * Math.cos(ch + ph), x4 = Math.sin(th / 2) * Math.sin(ch + ph); const d = 1 - x4; const q = d < 0.03 ? null : [x1 / d, x2 / d, x3 / d]; return q && Math.hypot(...q) < 6 ? P(...q) : null; }); let seg = []; pts.forEach(p => { if (p) seg.push(p); else { if (seg.length > 1) lines.push([seg, Q.hue(ph, li ? 40 : 52)]); seg = []; } }); if (seg.length > 1) lines.push([seg, Q.hue(ph, li ? 40 : 52)]); } });
      lines.forEach(([pts, c]) => s += Q.path(Q.pl(pts), c, 'none', 2)); return Q.svg(W, H, s); } });

  V({ id: 'majorana-stellar', n: 135, cat: 'single', dom: 'theory', form: 'geometric', name: 'Majorana stellar representation',
    what: 'A pure state of a spin j (equivalently, a symmetric state of 2j qubits) can be represented uniquely, up to phase, by 2j points on the sphere called Majorana stars. They are the roots of a polynomial built from the state amplitudes, mapped to the sphere by stereographic projection.',
    read: 'Rotating the spin rotates the constellation rigidly. Spin-coherent states have all stars at one point. Highly symmetric constellations (equator polygon, tetrahedron) indicate states that point nowhere on average, such as GHZ-like and anticoherent states.',
    ex: 'Three spin-3/2 states: a coherent state |3/2, 3/2⟩ (three coincident stars at the north pole), the Dicke state |3/2, 1/2⟩ (two stars north, one south), and the GHZ-like state (|3/2, 3/2⟩ + |3/2, −3/2⟩)/√2 (three stars on the equator forming an equilateral triangle).',
    used: 'Classifying symmetric multiqubit entanglement, anticoherent and "Queens of quantum" states, Bose-Einstein condensate spinor states, and metrology with spin systems.',
    w: ['Bloch_sphere', 'Spin_(physics)'], rel: ['riemann-sphere', 'dicke-ladder', 'spin-husimi'],
    draw: () => { const W = 540, H = 250; let s = '';
      const panel = (ox, stars, title) => { let t = Q.bloch({ raw: true, W: 180, H: 230, R: 70, az: -0.7, el: 0.28, poles: [], axes: [['z', [0, 0, 1]]], extra: P => stars.map(([v, k]) => { const p = P(...v); return Q.circ(p[0], p[1], 6, C.amber, C.ink, 1.2) + (k > 1 ? Q.text(p[0] + 14, p[1] - 4, '×' + k, { size: 11, w: 700 }) : ''); }).join('') }); return `<g transform="translate(${ox},10)">${t}${Q.text(90, 225, title, { size: 11.5, w: 700 })}</g>`; };
      s += panel(0, [[[0, 0, 1], 3]], 'coherent |3/2, 3/2⟩');
      s += panel(180, [[[0, 0, 1], 2], [[0, 0, -1], 1]], 'Dicke |3/2, 1/2⟩');
      s += panel(360, [0, 1, 2].map(k => [[Math.cos(2 * PI * k / 3 + PI / 6), Math.sin(2 * PI * k / 3 + PI / 6), 0], 1]), 'GHZ-like spin 3/2');
      return Q.svg(W, H, s); } });

  V({ id: 'spherical-wigner', n: 136, cat: 'single', dom: 'theory', form: 'geometric', name: 'Spherical Wigner function',
    what: 'For a spin j, the Wigner function can be defined on the sphere (Agarwal; Dowling, Agarwal and Schleich) by expanding the density matrix in multipole operators T_kq and replacing each by the spherical harmonic Y_kq. It is real, normalized over the sphere, and can be negative.',
    read: 'Red regions are positive and blue regions are negative. Negativity is a sign of nonclassicality, just as for oscillator Wigner functions. For a Dicke state the function is symmetric about the z axis and shows rings.',
    ex: 'W(θ) for the Dicke state |j = 3, m = 0⟩ (six spin-1/2 particles with three excited), computed exactly from W = Σ_k ρ_k0 Y_k0 with ρ_k0 = (−1)^{j−m} √(2k+1) (j j k; m −m 0). The equatorial band is positive and is flanked by negative rings.',
    used: 'Characterizing nonclassical states of atomic ensembles, Dicke and twin-Fock states in BECs, and phase-space methods for spin systems.',
    w: ['Wigner_quasiprobability_distribution'], ax: ['1011.2978'], rel: ['spin-husimi', 'collective-bloch-squeezing', 'wigner-function'],
    draw: () => { const j = 3, m = 0; const rk = []; for (let k = 0; k <= 2 * j; k++) rk.push(Math.pow(-1, j - m) * Math.sqrt(2 * k + 1) * Q.w3j(j, j, k, m, -m, 0));
      const f = (x, y, z) => rk.reduce((a, r, k) => a + r * Math.sqrt((2 * k + 1) / (4 * PI)) * legP(k, z), 0);
      const F = sphereField(f, { sym: true, W: 300, H: 290, el: 0.3 }); const W = 460, H = 300; let s = Q.title(W, 'Spherical Wigner function of |3, 0⟩') + `<g transform="translate(10,0)">${F.s}</g>` + Q.cbar(340, 70, 14, 170, F.cm, F.lo, F.hi, 'W');
      return Q.svg(W, H, s); } });

  V({ id: 'spin-husimi', n: 137, cat: 'single', dom: 'theory', form: 'geometric', name: 'Spin-coherent-state Husimi Q on the sphere',
    what: 'The spin Husimi function is Q(θ, φ) = |⟨θ, φ|ψ⟩|², the overlap of the state with a spin-coherent state pointing in direction (θ, φ). It is a smooth, everywhere non-negative distribution on the sphere.',
    read: 'Bright regions show where the collective spin points. A coherent state gives a single round blob of angular width about 1/√j; superpositions such as spin GHZ states give two separated blobs.',
    ex: 'Q(θ, φ) for the spin-cat state (|j, j⟩ + |j, −j⟩)/√2 with 2j = 10, viewed from the side, computed from the Dicke-basis overlaps.',
    used: 'Visualizing BEC and atomic ensemble states, spin squeezing experiments, quantum chaos in kicked tops, and Rydberg array collective states.',
    w: ['Husimi_Q_representation', 'Spin_squeezing'], ax: ['1011.2978'], rel: ['spherical-wigner', 'collective-bloch-squeezing', 'husimi-q'],
    draw: () => { const N = 10; const psi = Array.from({ length: N + 1 }, (_, k) => [k === 0 || k === N ? Math.SQRT1_2 : 0, 0]);
      const F = sphereField(Q.spinQ(N, psi), { W: 300, H: 290, el: 0.3, az: -0.6 }); let s = Q.title(460, 'Husimi Q of a spin-cat state, 2j = 10') + `<g transform="translate(10,0)">${F.s}</g>` + Q.cbar(340, 70, 14, 170, F.cm, F.lo, F.hi, 'Q'); return Q.svg(460, 300, s); } });

  V({ id: 'collective-bloch-squeezing', n: 138, cat: 'single', dom: 'hardware', form: 'geometric', name: 'Collective Bloch sphere for spin squeezing',
    what: 'An ensemble of N two-level atoms behaves like one large spin of length N/2. Its quasi-probability on the collective Bloch sphere shows the mean spin direction and the shape of the quantum noise around it.',
    read: 'A coherent spin state is a round disk of noise. One-axis twisting (H = χJz²) shears the disk into an ellipse, reducing noise in one direction below the standard quantum limit at the cost of the other; continued twisting bends it into a banana shape.',
    ex: 'Husimi Q of N = 20 spins initially along +x after one-axis twisting e^{−iχt Jz²} with twisting strength μ = 2χt = 0.12, computed exactly in the Dicke basis. The round coherent-state disk on the equator has been sheared into a tilted ellipse.',
    used: 'Atomic clocks and atom interferometers beyond the standard quantum limit, cavity-QED squeezing experiments, and Kitagawa and Ueda style squeezing analysis.',
    w: ['Spin_squeezing'], ax: ['1011.2978'], rel: ['spin-husimi', 'sql-heisenberg-scaling', 'squeezing-ellipse'],
    draw: () => { const N = 20, j = N / 2, mu = 0.12; const c0 = Q.spinCohAmp(N, PI / 2, 0); const psi = c0.map((a, k) => { const m = k - j; return Q.cx.mul(Q.cx.conj(a), Q.cx.exp(-mu * m * m / 2)); });
      const F = sphereField(Q.spinQ(N, psi), { W: 300, H: 290, el: 0.15, az: -0.05, n: 56 }); let s = Q.title(460, 'One-axis-twisted spin state, N = 20') + `<g transform="translate(10,0)">${F.s}</g>` + Q.cbar(340, 70, 14, 170, F.cm, F.lo, F.hi, 'Q'); return Q.svg(460, 300, s); } });

  V({ id: 'dicke-ladder', n: 139, cat: 'single', dom: 'theory', form: 'diagram', name: 'Dicke-state ladder diagram',
    what: 'The symmetric states of N qubits are the Dicke states |j = N/2, m⟩, one for each number of excitations. A ladder diagram stacks them by m and shows how the collective raising operator J₊ moves between rungs.',
    read: 'Each rung is a state with N/2 + m excitations. Arrow labels are matrix elements ⟨m+1|J₊|m⟩ = √(j(j+1) − m(m+1)), largest near the middle, which is the origin of superradiance.',
    ex: 'The ladder for N = 4 (j = 2) with the five Dicke states, their excitation counts and the J₊ matrix elements 2, √6, √6, 2.',
    used: 'Superradiance, symmetric-subspace simulations, Dicke-state preparation in ion traps and photonics, and spin-ensemble metrology.',
    w: ['Superradiance', 'Spin_(physics)'], rel: ['majorana-stellar', 'energy-level-diagram'],
    draw: () => { const W = 440, H = 320; let s = Q.title(W, 'Dicke ladder for N = 4 (j = 2)'); const ms = [-2, -1, 0, 1, 2];
      ms.forEach((m, i) => { const y = 280 - i * 56; s += Q.line(110, y, 250, y, C.ink, 3) + Q.text(100, y, `|2, ${m}⟩`, { size: 12.5, a: 'end' }) + Q.text(262, y, `${m + 2} excited`, { size: 11, a: 'start', c: C.mute });
        if (i < 4) { const v = Math.sqrt(6 - m * (m + 1)); s += Q.arrow(180, y - 4, 180, y - 52, C.blue, 1.8) + Q.text(192, y - 28, `J₊: ${Number.isInteger(v) ? v : '√' + Math.round(v * v)}`, { size: 11.5, a: 'start', c: C.blue }); } });
      s += Q.text(370, 280, '|0000⟩', { size: 11, mono: true }) + Q.text(370, 56, '|1111⟩', { size: 11, mono: true }) + Q.text(370, 168, 'sum of 6 terms', { size: 11, c: C.mute }); return Q.svg(W, H, s); } });

  V({ id: 'qutrit-slices', n: 140, cat: 'single', dom: 'theory', form: 'geometric', name: 'Qutrit state-space cross-sections',
    what: 'A qutrit density matrix has eight real parameters, written ρ = I/3 + (1/2) Σ rᵢ λᵢ with the Gell-Mann matrices λᵢ. The full set is not a ball, so it is studied through two-dimensional slices through the maximally mixed state.',
    read: 'Each panel shows which (a, b) give a positive semidefinite ρ for ρ = I/3 + (a λᵢ + b λⱼ)/2. The diagonal slice (λ3, λ8) is the triangle of classical probability distributions on three outcomes, while slices mixing off-diagonal directions have curved boundaries.',
    ex: 'Two slices computed numerically by checking all principal minors at each grid point: the (λ3, λ8) triangle with vertices |0⟩, |1⟩, |2⟩, and the (λ1, λ4) slice, whose eigenvalues 1/3 and 1/3 ± √(a² + b²)/2 make it a disk of radius 2/3. Neither slice looks like a ball cross-section of the same size, which shows that qutrit state space is not a ball.',
    used: 'Geometry of quantum states (Bengtsson and Zyczkowski), qutrit tomography, qudit quantum computing, and contextuality studies with qutrits.',
    w: ['Gell-Mann_matrices', 'Qutrit'], rel: ['bloch-ball', 'separable-convex-set'],
    draw: () => { const r3 = Math.sqrt(3);
      const L = { 4: (a) => [[0, 0, a], [0, 0, 0], [a, 0, 0]], 1: (a) => [[0, a, 0], [a, 0, 0], [0, 0, 0]], 3: (a) => [[a, 0, 0], [0, -a, 0], [0, 0, 0]], 8: (a) => [[a / r3, 0, 0], [0, a / r3, 0], [0, 0, -2 * a / r3]] };
      const psd = (M) => { const m = (i, j) => M[i][j]; if (m(0, 0) < -1e-9 || m(1, 1) < -1e-9 || m(2, 2) < -1e-9) return false; const p = (i, j) => m(i, i) * m(j, j) - m(i, j) * m(j, i); if (p(0, 1) < -1e-9 || p(0, 2) < -1e-9 || p(1, 2) < -1e-9) return false; const d = m(0, 0) * (m(1, 1) * m(2, 2) - m(1, 2) * m(2, 1)) - m(0, 1) * (m(1, 0) * m(2, 2) - m(1, 2) * m(2, 0)) + m(0, 2) * (m(1, 0) * m(2, 1) - m(1, 1) * m(2, 0)); return d > -1e-9; };
      const rho = (i, j, a, b) => { const A = L[i](a), B = L[j](b); return [0, 1, 2].map(r => [0, 1, 2].map(c => (r === c ? 1 / 3 : 0) + (A[r][c] + B[r][c]) / 2)); };
      const W = 520, H = 290; let s = ''; const N = 70;
      [[1, 3, 8, 'slice (λ3, λ8): probability triangle', C.blue], [2, 1, 4, 'slice (λ1, λ4): a disk', C.teal]].forEach(([pi, i, j, t, c], k) => { const ox = 20 + k * 260, oy = 40, S = 220, ext = 1.4; s += Q.text(ox + S / 2, 24, t, { size: 12, w: 700 });
        for (let u = 0; u < N; u++) for (let v = 0; v < N; v++) { const a = -ext + 2 * ext * (u + .5) / N, b = ext - 2 * ext * (v + .5) / N; if (psd(rho(i, j, a, b))) s += Q.rect(ox + u * S / N, oy + v * S / N, S / N + .5, S / N + .5, c, 'none', 0, 0, 'opacity="0.75"'); }
        s += Q.rect(ox, oy, S, S, 'none', C.mute, 1) + Q.line(ox + S / 2, oy, ox + S / 2, oy + S, C.grid, 1) + Q.line(ox, oy + S / 2, ox + S, oy + S / 2, C.grid, 1) + Q.text(ox + S / 2, oy + S + 14, 'a (coefficient of λ' + i + ')', { size: 11 }) + Q.text(ox - 8, oy + S / 2, 'b', { size: 11, it: true });
        if (k === 0) { const X = a => ox + (a + ext) / (2 * ext) * S, Y = b => oy + (ext - b) / (2 * ext) * S;
          const v0 = [1, 1 / r3], v1 = [-1, 1 / r3], v2 = [0, -2 / r3]; [[v0, '|0⟩'], [v1, '|1⟩'], [v2, '|2⟩']].forEach(([p, l]) => s += Q.circ(X(p[0]), Y(p[1]), 4, C.ink) + Q.text(X(p[0]) + (p[0] > 0 ? 14 : p[0] < 0 ? -14 : 0), Y(p[1]) + (p[1] < 0 ? 12 : -10), l, { size: 11.5, w: 700 })); } });
      return Q.svg(W, H, s); } });
})();
