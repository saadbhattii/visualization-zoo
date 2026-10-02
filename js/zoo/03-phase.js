(function () {
  const { col: C } = Q; const PI = Math.PI;
  V({ id: 'wigner-function', n: 17, cat: 'phase', dom: 'theory', form: 'plot', name: 'Wigner function plot',
    what: 'The Wigner function W(x, p) is a real quasi-probability distribution on phase space that contains the full quantum state. Its marginals give the true position and momentum distributions, but unlike a probability density it can take negative values.',
    read: 'Red is positive and blue is negative. Negative regions are a strong signature of nonclassicality and are needed for quantum computational advantage in many models. The function integrates to 1 over phase space.',
    ex: 'The single-photon Fock state |1⟩, with W(α) = (2/π) e^{−2|α|²} L₁(4|α|²) and α = x + ip. It is negative near the origin, where W(0) = −2/π.',
    used: 'Quantum optics, circuit-QED and cavity experiments (Wigner tomography), bosonic codes, and theory of nonclassicality.',
    w: ['Wigner_quasiprobability_distribution'], x: [['QuTiP Wigner functions', 'https://qutip.org/docs/latest/guide/guide-visualization.html']], rel: ['husimi-q', 'cat-wigner', 'wigner-negativity', 'discrete-wigner'],
    draw: () => Q.field({ f: Q.W.fock(1), xr: [-2.5, 2.5], yr: [-2.5, 2.5], sym: true, xl: 'x = Re α', yl: 'p = Im α', title: 'Wigner function of the Fock state |1⟩', cblab: 'W', W: 440, H: 380 }) });

  V({ id: 'husimi-q', n: 18, cat: 'phase', dom: 'theory', form: 'plot', name: 'Husimi Q function plot',
    what: 'The Husimi function Q(α) = ⟨α|ρ|α⟩/π is the overlap of the state with coherent states. It is a Gaussian-smoothed version of the Wigner function and is always non-negative.',
    read: 'Peaks show where the state lives in phase space. Because of the smoothing, interference fringes that are obvious in the Wigner function are strongly suppressed, which is why Q is good for locating states but poor at showing nonclassicality.',
    ex: 'Q(α) for the even cat state with β = 2, computed from Q = |⟨α|ψ⟩|²/π. The two blobs at α = ±2 are visible, while the fringes in the middle are almost washed out.',
    used: 'Heterodyne detection (it is the measured distribution of ideal heterodyne), circuit-QED readout, bosonic codes, and quantum chaos.',
    w: ['Husimi_Q_representation'], rel: ['wigner-function', 'glauber-p', 'cat-wigner', 'spin-husimi'],
    draw: () => Q.field({ f: Q.husimiCat(2, 1), xr: [-4, 4], yr: [-3, 3], xl: 'x = Re α', yl: 'p = Im α', title: 'Husimi Q of an even cat state, β = 2', cblab: 'Q', W: 460, H: 360 }) });

  V({ id: 'glauber-p', n: 19, cat: 'phase', dom: 'theory', form: 'plot', name: 'Glauber-Sudarshan P function plot',
    what: 'The P function writes a state as a mixture of coherent states, ρ = ∫ P(α) |α⟩⟨α| d²α. If P is a genuine probability density the state is called classical; for many quantum states it is negative or more singular than a delta function.',
    read: 'P, W and Q form a family that differ by Gaussian smoothing: Q is W smoothed once more and W is P smoothed. For a thermal state with mean photon number n̄ they are Gaussians of variance n̄, n̄ + 1/2 and n̄ + 1 (per |α|²).',
    ex: 'Radial cuts through P, W and Q for a thermal state with n̄ = 1. A coherent state has P equal to a delta function at its amplitude, and Fock states have P built from derivatives of delta functions, so only the thermal case gives a smooth curve.',
    used: 'Defining nonclassical light, photodetection theory, laser and thermal light, and the optical equivalence theorem.',
    w: ['Glauber%E2%80%93Sudarshan_P_representation', 'Nonclassical_light'], rel: ['wigner-function', 'husimi-q', 'photon-number-distribution'],
    draw: () => { const nb = 1, g = v => r => Math.exp(-r * r / v) / (PI * v); return Q.plot({ title: 'Thermal state n̄ = 1: P, W and Q (radial cut)', x: [-4, 4], y: [0, 0.35], xl: 'Re α (Im α = 0)', yl: 'density', series: [{ pts: Q.range(-4, 4, 200).map(r => [r, g(nb)(r)]), c: C.violet, label: 'P (variance n̄)' }, { pts: Q.range(-4, 4, 200).map(r => [r, g(nb + .5)(r)]), c: C.red, label: 'W (n̄ + 1/2)' }, { pts: Q.range(-4, 4, 200).map(r => [r, g(nb + 1)(r)]), c: C.blue, label: 'Q (n̄ + 1)' }] }); } });

  V({ id: 'phase-space-portrait', n: 20, cat: 'phase', dom: 'theory', form: 'plot', name: 'Phase-space portrait',
    what: 'A phase-space portrait plots trajectories (x(t), p(t)) of a system, here the mean amplitude of an oscillator mode. Quantum versions often add uncertainty blobs along the path.',
    read: 'Rotation is free evolution at frequency ω. Inward spiraling is energy loss. For a coherent state in a damped cavity, the blob stays the same size (a coherent state stays coherent) while its center spirals toward vacuum.',
    ex: 'A coherent state starting at α₀ = 3 in a cavity with loss rate κ = 0.25ω, so α(t) = α₀ e^{−iωt − κt/2}. Circles mark the vacuum-sized noise disk at several times.',
    used: 'Cavity and circuit-QED dynamics, classical and quantum oscillators, laser physics, and bosonic code decay studies.',
    w: ['Phase_portrait', 'Coherent_state'], rel: ['coherent-state-diagram', 'wigner-function'],
    draw: () => { const k = .25, pts = Q.range(0, 14, 400).map(t => [3 * Math.exp(-k * t / 2) * Math.cos(t), -3 * Math.exp(-k * t / 2) * Math.sin(t)]);
      return Q.plot({ title: 'Damped coherent state, κ = 0.25ω', x: [-3.6, 3.6], y: [-3.6, 3.6], xl: 'Re α', yl: 'Im α', W: 420, H: 400, series: [{ pts, c: C.blue }], extra: A => { let s = ''; [0, 2, 4, 6, 8, 10].forEach(t => { const x = 3 * Math.exp(-k * t / 2) * Math.cos(t), y = -3 * Math.exp(-k * t / 2) * Math.sin(t); s += Q.circ(A.X(x), A.Y(y), (A.X(.5) - A.X(0)), '#c2452d22', C.red, 1.2) + Q.text(A.X(x) + 2, A.Y(y), 't=' + t, { size: 9.5 }); }); return s; } }); } });

  V({ id: 'quadrature-distribution', n: 21, cat: 'phase', dom: 'hardware', form: 'plot', name: 'Quadrature distribution plot',
    what: 'A quadrature distribution is the probability density of a field quadrature such as x or p, which is what a balanced homodyne detector measures. It equals a marginal of the Wigner function.',
    read: 'Peaks show likely quadrature values. Interference fringes in one quadrature, absent in the other, reveal coherence between distinct components such as the two halves of a cat state. Sets of quadrature distributions at many phases allow Wigner tomography.',
    ex: 'Marginals of the even cat state with β = 2, obtained by numerically integrating its Wigner function. P(x) has two peaks at x = ±2, while P(p) shows fringes with period π/(2β) ≈ 0.785 due to cat interference.',
    used: 'Optical homodyne tomography, continuous-variable QKD, squeezed light experiments, and microwave cat-state characterization.',
    w: ['Optical_homodyne_detection', 'Quantum_tomography'], rel: ['cat-wigner', 'wigner-function'],
    draw: () => { const W = Q.W.cat(2, 1), xs = Q.range(-4, 4, 161), dp = 8 / 400; const Px = xs.map(x => { let s = 0; for (let k = 0; k < 400; k++) s += W(x, -4 + (k + .5) * dp) * dp; return [x, s]; }); const Pp = xs.map(p => { let s = 0; for (let k = 0; k < 400; k++) s += W(-4 + (k + .5) * dp, p) * dp; return [p, s]; });
      return Q.plot({ title: 'Quadrature marginals of an even cat, β = 2', x: [-4, 4], y: [0, 1.7], xl: 'quadrature value (units of α)', yl: 'probability density', series: [{ pts: Px, c: C.blue, label: 'P(x), x = Re α', fill: true }, { pts: Pp, c: C.red, label: 'P(p), p = Im α', fill: true }] }); } });

  V({ id: 'squeezing-ellipse', n: 22, cat: 'phase', dom: 'theory', form: 'geometric', name: 'Squeezing ellipse',
    aka: 'Also covers the Gaussian covariance ellipse and symplectic-eigenvalue view (merged).',
    what: 'Gaussian states are fully described by a mean vector and a covariance matrix σ. Drawing the contour of the Wigner function (or the covariance ellipse) shows the noise in every quadrature direction at once.',
    read: 'Vacuum and coherent states are circles of the minimum allowed size. Squeezed states are ellipses with one axis below vacuum noise and the other above. The uncertainty principle is the condition that the symplectic eigenvalues of σ are at least 1/2 (with vacuum variance 1/2); for a single mode the area of the ellipse cannot shrink below the vacuum disk.',
    ex: 'Noise contours (one standard deviation) in quadrature units q, p with vacuum variance 1/2: vacuum at the origin, a coherent state, and two displaced squeezed states with r = 0.8, one squeezed in q and one squeezed in p. Each squeezed ellipse has semi-axes e^{±r}/√2, so its area equals that of the vacuum disk.',
    used: 'Squeezed light for gravitational-wave detectors, continuous-variable quantum information (Weedbrook et al.), Gaussian boson sampling, and covariance-matrix formalism.',
    w: ['Squeezed_coherent_state', 'Squeezed_states_of_light'], ax: ['1110.4344'], rel: ['coherent-state-diagram', 'collective-bloch-squeezing', 'quadrature-distribution'],
    draw: () => { const e = (cx, cy, a, b, rot, c) => Q.path(Q.pl(Q.range(0, 2 * PI, 80).map(t => [cx + a * Math.cos(t) * Math.cos(rot) - b * Math.sin(t) * Math.sin(rot), cy + a * Math.cos(t) * Math.sin(rot) + b * Math.sin(t) * Math.cos(rot)])) + 'Z', c, c + '33', 2);
      const s0 = Math.SQRT1_2, r = .8; return Q.plot({ title: 'Noise ellipses of Gaussian states', x: [-4, 4], y: [-4, 4], xl: 'q', yl: 'p', W: 420, H: 410, series: [], extra: A => { const k = A.X(1) - A.X(0); let s = '';
        const E = (q, p, a, b, rot, c, l) => { const cx = A.X(q), cy = A.Y(p); return e(cx, cy, a * k, b * k, -rot, c) + Q.text(cx, cy - b * k - 10, l, { size: 11, c, w: 700 }); };
        s += E(0, 0, s0, s0, 0, C.ink, 'vacuum') + E(2.5, 2, s0, s0, 0, C.blue, 'coherent') + E(-2.4, 1.6, s0 * Math.exp(r), s0 * Math.exp(-r), PI / 2, C.red, 'squeezed q') + E(0, -2.6, s0 * Math.exp(r), s0 * Math.exp(-r), 0, C.teal, 'squeezed p');
        return s; } }); } });

  V({ id: 'coherent-state-diagram', n: 23, cat: 'phase', dom: 'theory', form: 'geometric', name: 'Coherent state phase-space diagram',
    what: 'The "ball on a stick" picture of a coherent state |α⟩: an arrow from the origin to the complex amplitude α with a disk of vacuum-sized noise at its tip.',
    read: 'The arrow length is |α| = √n̄ and its angle is the optical phase. The disk radius sets the uncertainty. Seen from the origin, the disk subtends a phase uncertainty Δφ ≈ 1/(2|α|) and spans a number uncertainty Δn = |α|.',
    ex: 'A coherent state with |α| = 3 and phase θ = 35°, giving n̄ = 9, Δn = 3 and Δφ ≈ 0.17 rad. The wedge shows the phase spread.',
    used: 'Explaining laser light, phase noise, number-phase uncertainty, and why large coherent states behave classically.',
    w: ['Coherent_state'], rel: ['phase-space-portrait', 'squeezing-ellipse', 'pegg-barnett'],
    draw: () => { const a = 3, th = 35 * PI / 180; return Q.plot({ title: 'Coherent state |α⟩ with |α| = 3, θ = 35°', x: [-1, 4], y: [-1, 3.5], xl: 'Re α', yl: 'Im α', W: 430, H: 380, series: [], extra: A => { const k = A.X(1) - A.X(0), X0 = A.X(0), Y0 = A.Y(0), ex = A.X(a * Math.cos(th)), ey = A.Y(a * Math.sin(th)); const dphi = Math.asin(.5 / a);
        let s = Q.path(`M${X0} ${Y0}L${Q.n2(X0 + (a + .8) * k * Math.cos(th - dphi))} ${Q.n2(Y0 - (a + .8) * k * Math.sin(th - dphi))}L${Q.n2(X0 + (a + .8) * k * Math.cos(th + dphi))} ${Q.n2(Y0 - (a + .8) * k * Math.sin(th + dphi))}Z`, 'none', '#c98a1233', 0);
        s += Q.arrow(X0, Y0, ex, ey, C.ink, 2) + Q.circ(ex, ey, .5 * k, '#2f5bd333', C.blue, 1.8) + Q.path(`M${X0 + 40} ${Y0}A40 40 0 0 0 ${Q.n2(X0 + 40 * Math.cos(th))} ${Q.n2(Y0 - 40 * Math.sin(th))}`, C.mute, 'none', 1.2) + Q.text(X0 + 52, Y0 - 12, 'θ', { size: 13, it: true });
        s += Q.text(ex + 45, ey - 30, 'noise disk, radius 1/2', { size: 11, c: C.blue }) + Q.text(A.X(1.4), A.Y(1.4), '|α| = √n̄', { size: 11.5, rot: -35 }) + Q.text(A.X(3.4), A.Y(3.2), 'Δφ ≈ 1/(2|α|)', { size: 11, c: C.amber }); return s; } }); } });

  V({ id: 'cat-wigner', n: 24, cat: 'phase', dom: 'theory', form: 'plot', name: 'Cat state Wigner plot',
    what: 'A cat state is a superposition of two coherent states, |β⟩ ± |−β⟩. Its Wigner function has two Gaussian peaks plus an interference pattern between them that oscillates between positive and negative values.',
    read: 'The fringes along the p axis prove that the state is a coherent superposition rather than a mixture: a mixture would show only the two blobs. Fringe spacing shrinks as the cat grows, and fringe contrast decays quickly with photon loss.',
    ex: 'The even cat state with β = 2, computed exactly from W = N²(2/π)[e^{−2|α−β|²} + e^{−2|α+β|²} + 2e^{−2|α|²} cos(4βp)].',
    used: 'Cat qubits and bosonic error correction, Schrödinger cat experiments in cavities, circuit QED and trapped ions, and decoherence studies.',
    w: ['Cat_state', 'Wigner_quasiprobability_distribution'], rel: ['wigner-function', 'husimi-q', 'gkp-wigner', 'quadrature-distribution'],
    draw: () => Q.field({ f: Q.W.cat(2, 1), xr: [-3.5, 3.5], yr: [-2.5, 2.5], sym: true, n: 80, xl: 'x = Re α', yl: 'p = Im α', title: 'Wigner function of an even cat, β = 2', cblab: 'W', W: 470, H: 360 }) });

  V({ id: 'gkp-wigner', n: 25, cat: 'phase', dom: 'theory', form: 'plot', name: 'GKP state Wigner plot',
    what: 'Gottesman-Kitaev-Preskill (GKP) states encode a qubit in an oscillator using grids in phase space. The ideal logical |0⟩ is a comb of position eigenstates at q = 2n√π, and its Wigner function is a lattice of peaks.',
    read: 'For ideal |0_L⟩ the peaks sit at q = k√π and p = s√π/2 with sign (−1)^{ks}, so columns with odd k alternate in sign. Physical (finite-energy) states replace each peak by a small Gaussian and add an overall Gaussian envelope.',
    ex: 'A schematic finite-energy GKP |0_L⟩ built from the exact peak positions and signs above, with peak width 0.2 and envelope width Δ = 0.3 (illustrative values, not fitted to an experiment).',
    used: 'Bosonic quantum error correction in circuit QED and trapped ions, photonic GKP proposals, and continuous-variable fault tolerance.',
    w: ['Gottesman%E2%80%93Kitaev%E2%80%93Preskill_code'], x: [['Error Correction Zoo: GKP code', 'https://errorcorrectionzoo.org/c/gkp']], ax: ['quant-ph/0008040'], rel: ['cat-wigner', 'wigner-function'],
    draw: () => { const sp = Math.sqrt(PI), sg = .2, D = .3; const f = (q, p) => { let s = 0; for (let k = -6; k <= 6; k++) for (let t = -10; t <= 10; t++) { const q0 = k * sp, p0 = t * sp / 2; const d2 = (q - q0) ** 2 + (p - p0) ** 2; if (d2 > 1) continue; s += ((k * t) % 2 ? -1 : 1) * Math.exp(-d2 / (2 * sg * sg)); } return s * Math.exp(-D * D * (q * q + p * p)); };
      return Q.field({ f, xr: [-5, 5], yr: [-4, 4], sym: true, n: 110, xl: 'q', yl: 'p', title: 'Schematic GKP |0⟩ Wigner function', cblab: 'W (arb.)', W: 470, H: 380 }); } });

  V({ id: 'discrete-wigner', n: 145, cat: 'phase', dom: 'theory', form: 'matrix', name: 'Discrete Wigner function',
    what: 'For a d-level system the discrete Wigner function assigns a real number to each point of a d × d grid, so that summing along any line in the grid gives the probabilities of a measurement in an associated basis. Wootters introduced it; Gross showed that for odd d the states with non-negative W are essentially stabilizer states.',
    read: 'Each cell is a phase-space point (q, p). Stabilizer states such as |0⟩ have W equal to 1/d on a line and zero elsewhere. Negative cells are a resource ("magic") for computational speed-up beyond Clifford operations.',
    ex: 'Qutrit (d = 3) Wigner functions computed with W(q, p) = (1/3) Σ_y ω^{py} ρ_{q+2y, q−2y} (indices mod 3, 2 is the inverse of 2 mod 3). Left: |0⟩, uniform 1/3 on the line q = 0. Right: the strange state (|1⟩ − |2⟩)/√2, with W(0, 0) = −1/3 and 1/6 elsewhere.',
    used: 'Magic state theory, classical simulation of quantum circuits with positive Wigner functions, and qudit quantum computing.',
    w: ['Wigner_quasiprobability_distribution'], ax: ['quant-ph/0602001', 'quant-ph/0401155'], rel: ['wigner-negativity', 'wootters-striation', 'stabilizer-polytope'],
    draw: () => { const d = 3, om = t => Q.cx.exp(2 * PI * t / d), inv2 = 2;
      const Wd = (rho) => { const out = []; for (let p = d - 1; p >= 0; p--) { const row = []; for (let q = 0; q < d; q++) { let s = [0, 0]; for (let y = 0; y < d; y++) { const i = ((q + inv2 * y) % d + d) % d, j = ((q - inv2 * y) % d + d * 3) % d; s = Q.cx.add(s, Q.cx.mul(om(p * y), rho[i][j])); } row.push(s[0] / d); } out.push(row); } return out; };
      const z = () => [0, 1, 2].map(() => [0, 1, 2].map(() => [0, 0])); const r0 = z(); r0[0][0] = [1, 0]; const rs = z(); rs[1][1] = [.5, 0]; rs[2][2] = [.5, 0]; rs[1][2] = [-.5, 0]; rs[2][1] = [-.5, 0];
      const panel = (M, ox, t) => { let s = Q.text(ox + 90, 28, t, { size: 12, w: 700 }); M.forEach((row, i) => row.forEach((v, j) => { s += Q.rect(ox + j * 60, 45 + i * 60, 60, 60, Q.div(v / .34), '#fff', 2) + Q.text(ox + j * 60 + 30, 75 + i * 60, (Math.abs(v) < 1e-9 ? '0' : (v > 0 ? '' : '−') + ({ 0.333: '1/3', 0.167: '1/6' }[Math.abs(v).toFixed(3)] || Math.abs(v).toFixed(3))), { size: 12 }); })); [0, 1, 2].forEach(k => s += Q.text(ox + k * 60 + 30, 240, 'q=' + k, { size: 10.5, c: C.mute }) + Q.text(ox - 6, 75 + (2 - k) * 60, 'p=' + k, { size: 10.5, a: 'end', c: C.mute })); return s; };
      return Q.svg(500, 255, panel(Wd(r0), 50, 'qutrit |0⟩') + panel(Wd(rs), 290, 'strange state (|1⟩ − |2⟩)/√2')); } });

  V({ id: 'wigner-negativity', n: 146, cat: 'phase', dom: 'theory', form: 'plot', name: 'Wigner negativity and mana plots',
    what: 'Negativity measures how much of a Wigner function lies below zero, usually as δ = ∫|W| − 1 for continuous variables or as mana M = log Σ|W| for discrete systems. Plotting these quantities against a parameter shows how nonclassicality or magic grows or decays.',
    read: 'Zero means a non-negative Wigner function, which for Gaussian and stabilizer states coincides with efficient classical simulability. Larger values indicate a stronger resource and require more effort to simulate classically.',
    ex: 'Wigner negativity volume δ of even and odd cat states as a function of β, computed by integrating |W| numerically on a fine grid. The two curves merge for large β, where the parity of the cat no longer changes the size of its fringes. The odd cat is negative even at small β because it tends to the Fock state |1⟩, whose δ ≈ 0.43.',
    used: 'Resource theories of magic and non-Gaussianity (Veitch et al.), benchmarking bosonic state preparation, and classical simulation thresholds.',
    w: ['Wigner_quasiprobability_distribution', 'Magic_state_distillation'], ax: ['1307.7171'], rel: ['discrete-wigner', 'cat-wigner', 'stabilizer-polytope'],
    draw: () => { const neg = (f) => { const L = 6, N = 160, h = 2 * L / N; let s = 0; for (let i = 0; i < N; i++) for (let j = 0; j < N; j++) s += Math.abs(f(-L + (i + .5) * h, -L + (j + .5) * h)) * h * h; return s - 1; };
      const bs = Q.range(0.05, 2.5, 26); return Q.plot({ title: 'Negativity volume of cat states', x: [0, 2.5], y: [0, 0.7], xl: 'cat amplitude β', yl: 'δ = ∫|W| − 1', series: [{ pts: bs.map(b => [b, neg(Q.W.cat(b, 1))]), c: C.blue, label: 'even cat', mk: 2.5 }, { pts: bs.map(b => [b, neg(Q.W.cat(b, -1))]), c: C.red, label: 'odd cat', mk: 2.5 }], legX: 290, legY: 240 }); } });

  V({ id: 'kirkwood-dirac', n: 147, cat: 'phase', dom: 'theory', form: 'matrix', name: 'Kirkwood-Dirac quasiprobability plot',
    what: 'Given two bases {|a⟩} and {|b⟩}, the Kirkwood-Dirac distribution is Q(a, b) = ⟨b|a⟩⟨a|ρ|b⟩. It sums to 1 and has the correct marginals, but its entries can be negative or even complex.',
    read: 'Plot the real and imaginary parts as small heatmaps. Negative or non-real entries are called KD nonclassicality and are linked to weak-value anomalies, contextuality and quantum advantage in metrology.',
    ex: 'Q(a, b) for a qubit with A = Z basis and B = X basis, for the state cos(θ/2)|0⟩ + e^{iφ} sin(θ/2)|1⟩ with θ = 2π/3 and φ = 3π/4. Values are computed exactly; one real entry is negative.',
    used: 'Weak measurements, quantum thermodynamics (work statistics), metrology, and foundations of quantum theory.',
    w: ['Kirkwood%E2%80%93Dirac_distribution', 'Weak_measurement'], rel: ['wigner-function', 'discrete-wigner'],
    draw: () => { const th = 2 * PI / 3, ph = 3 * PI / 4; const psi = [[Math.cos(th / 2), 0], Q.cx.sc(Q.cx.exp(ph), Math.sin(th / 2))]; const s2 = Math.SQRT1_2; const A = [[[1, 0], [0, 0]], [[0, 0], [1, 0]]], B = [[[s2, 0], [s2, 0]], [[s2, 0], [-s2, 0]]];
      const ip = (u, v) => Q.cx.add(Q.cx.mul(Q.cx.conj(u[0]), v[0]), Q.cx.mul(Q.cx.conj(u[1]), v[1]));
      const Qm = A.map(a => B.map(b => Q.cx.mul(Q.cx.mul(ip(b, a), ip(a, psi)), ip(psi, b))));
      const panel = (k, ox, t) => { let s = Q.text(ox + 70, 28, t, { size: 12, w: 700 }); Qm.forEach((row, i) => row.forEach((v, j) => { s += Q.rect(ox + j * 70, 45 + i * 70, 70, 70, Q.div(v[k] / .6), '#fff', 2) + Q.text(ox + j * 70 + 35, 80 + i * 70, v[k].toFixed(3), { size: 12 }); })); ['|0⟩', '|1⟩'].forEach((l, i) => s += Q.text(ox - 8, 80 + i * 70, 'a=' + l, { size: 11, a: 'end' })); ['|+⟩', '|−⟩'].forEach((l, j) => s += Q.text(ox + j * 70 + 35, 200, 'b=' + l, { size: 11 })); return s; };
      return Q.svg(440, 215, panel(0, 60, 'Re Q(a, b)') + panel(1, 270, 'Im Q(a, b)')); } });

  V({ id: 'wootters-striation', n: 148, cat: 'phase', dom: 'theory', form: 'diagram', name: 'Wootters striation diagram',
    what: 'For prime dimension d, the d × d discrete phase space can be divided into d + 1 striations, each a family of d parallel lines. Each striation corresponds to one of d + 1 mutually unbiased bases, and each line to one basis vector.',
    read: 'Colors mark the d lines in one striation. Probabilities of the associated measurement are obtained by summing the discrete Wigner function along each line. Lines from different striations meet in exactly one point.',
    ex: 'The four striations of the 3 × 3 phase space: lines q = c, p = c, p = q + c and p = 2q + c (mod 3), matching the four MUBs of a qutrit.',
    used: 'Constructing mutually unbiased bases, discrete Wigner functions, quantum tomography design, and finite-field geometry in quantum information.',
    w: ['Mutually_unbiased_bases'], ax: ['quant-ph/0401155'], rel: ['discrete-wigner', 'mub-diagram'],
    draw: () => { const cols = [C.blue, C.red, C.teal]; let s = Q.title(560, 'Four striations of the 3 × 3 phase space'); const fam = [['q = c', (q, p) => q], ['p = c', (q, p) => p], ['p = q + c', (q, p) => ((p - q) % 3 + 3) % 3], ['p = 2q + c', (q, p) => ((p - 2 * q) % 3 + 6) % 3]];
      fam.forEach(([l, f], k) => { const ox = 20 + k * 135; for (let q = 0; q < 3; q++) for (let p = 0; p < 3; p++) s += Q.rect(ox + q * 38, 40 + (2 - p) * 38, 38, 38, cols[f(q, p)], '#fff', 2, 0, 'fill-opacity="0.8"') + Q.text(ox + q * 38 + 19, 59 + (2 - p) * 38, 'c=' + f(q, p), { size: 9.5, c: '#fff', w: 700 }); s += Q.text(ox + 57, 172, l, { size: 12, w: 700 }); });
      s += Q.text(280, 196, 'axes: q to the right, p upward, all arithmetic mod 3', { size: 11, c: C.mute }); return Q.svg(560, 210, s); } });

  V({ id: 'photon-number-distribution', n: 149, cat: 'phase', dom: 'hardware', form: 'plot', name: 'Photon-number (Fock) distribution histogram',
    what: 'A bar chart of P(n), the probability of finding n photons (or excitations) in a mode. It is what photon-number-resolving detectors or number-selective qubit spectroscopy measure.',
    read: 'Coherent light gives a Poisson distribution (variance = mean). Thermal light gives a geometric Bose-Einstein distribution (super-Poissonian). Fock states give a single bar, the most sub-Poissonian case.',
    ex: 'Three states with mean photon number 4: coherent (Poisson), thermal (P(n) = n̄ⁿ/(n̄+1)^{n+1}), and the Fock state |4⟩.',
    used: 'Quantum optics, circuit QED photon-number splitting, bosonic codes, and Gaussian boson sampling validation.',
    w: ['Fock_state', 'Poisson_distribution'], rel: ['g2-plot', 'glauber-p', 'coherent-state-diagram'],
    draw: () => { const nb = 4, L = [...Array(13).keys()]; const pois = L.map(n => Math.exp(-nb) * Math.pow(nb, n) / Q.fact(n)), th = L.map(n => Math.pow(nb, n) / Math.pow(nb + 1, n + 1)), fk = L.map(n => n === 4 ? 1 : 0);
      return Q.bars({ labels: L.map(String), groups: [{ vals: pois, c: C.blue, label: 'coherent' }, { vals: th, c: C.amber, label: 'thermal' }, { vals: fk, c: C.red, label: 'Fock |4⟩' }], y: [0, 1.05], yl: 'P(n)', xl: 'photon number n', title: 'Photon statistics at mean n̄ = 4' }); } });

  V({ id: 'pegg-barnett', n: 150, cat: 'phase', dom: 'theory', form: 'plot', name: 'Pegg-Barnett phase distribution plot',
    what: 'Quantum optics has no simple Hermitian phase operator, but the Pegg-Barnett formalism defines one in a truncated space and yields a phase probability density P(θ) = (1/2π)|Σₙ cₙ e^{−inθ}|² in the large-space limit.',
    read: 'A narrow peak means a well-defined phase. For coherent states the width shrinks roughly like 1/(2|α|), the number-phase trade-off. Fock states give a flat distribution: a definite number means a completely random phase.',
    ex: 'P(θ) for coherent states with |α| = 1 and |α| = 3 (both with phase 0), and for a Fock state, computed from the Fock amplitudes.',
    used: 'Number-phase uncertainty, phase estimation in optics, and comparison of phase-measurement schemes.',
    w: ['Optical_phase_space'], rel: ['coherent-state-diagram', 'photon-number-distribution'],
    draw: () => { const P = (a) => th => { let re = 0, im = 0; for (let n = 0; n < 40; n++) { const c = Math.exp(-a * a / 2) * Math.pow(a, n) / Math.sqrt(Q.fact(n)); re += c * Math.cos(n * th); im -= c * Math.sin(n * th); } return (re * re + im * im) / (2 * PI); }; const ths = Q.range(-PI, PI, 300);
      return Q.plot({ title: 'Pegg-Barnett phase distributions', x: [-PI, PI], y: [0, 2.5], xl: 'phase θ (rad)', yl: 'P(θ)', xt: [-3, -2, -1, 0, 1, 2, 3], series: [{ pts: ths.map(t => [t, P(1)(t)]), c: C.blue, label: '|α| = 1' }, { pts: ths.map(t => [t, P(3)(t)]), c: C.red, label: '|α| = 3' }, { pts: ths.map(t => [t, 1 / (2 * PI)]), c: C.teal, dash: '6 4', label: 'Fock state' }] }); } });

  V({ id: 'g2-plot', n: 152, cat: 'phase', dom: 'hardware', form: 'plot', name: 'Second-order correlation g2(τ) plot',
    what: 'The second-order coherence g⁽²⁾(τ) = ⟨a†(t)a†(t+τ)a(t+τ)a(t)⟩/⟨a†a⟩² measures how photon detection events are correlated in time, typically with a Hanbury Brown-Twiss setup.',
    read: 'g⁽²⁾(0) = 1 for coherent light, 2 for thermal light (bunching), and below 1 for nonclassical light (antibunching). An ideal single-photon source has g⁽²⁾(0) = 0, which is the standard test of single-photon purity.',
    ex: 'Model curves with coherence time τc = 1: a single emitter, g⁽²⁾ = 1 − e^{−|τ|/τc}; coherent light, g⁽²⁾ = 1; and chaotic light, g⁽²⁾ = 1 + e^{−2|τ|/τc}.',
    used: 'Characterizing single-photon sources (quantum dots, color centers), photonic QKD, and quantum optics labs.',
    w: ['Degree_of_coherence', 'Hanbury_Brown_and_Twiss_effect', 'Photon_antibunching'], rel: ['photon-number-distribution', 'hom-dip'],
    draw: () => { const ts = Q.range(-5, 5, 300); return Q.plot({ title: 'Photon correlations g⁽²⁾(τ)', x: [-5, 5], y: [0, 2.2], xl: 'delay τ / τc', yl: 'g⁽²⁾(τ)', series: [{ pts: ts.map(t => [t, 1 - Math.exp(-Math.abs(t))]), c: C.blue, label: 'single emitter' }, { pts: ts.map(t => [t, 1]), c: C.ink, dash: '6 4', label: 'coherent' }, { pts: ts.map(t => [t, 1 + Math.exp(-2 * Math.abs(t))]), c: C.amber, label: 'thermal' }], legX: 300, legY: 210 }); } });
})();
