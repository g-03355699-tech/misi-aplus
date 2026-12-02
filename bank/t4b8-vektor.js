'use strict';
/* =====================================================================
   Bank soalan: Tingkatan 4 Bab 8 - Vektor (Vectors)
   ===================================================================== */
(function () {
  const va = bv('a');
  const vb = bv('b');
  const vc = bv('c');
  const vp = bv('p');
  const vq = bv('q');
  const OA = vecName('OA');
  const OB = vecName('OB');
  const OC = vecName('OC');
  const AB = vecName('AB');
  const BC = vecName('BC');
  const mag = function (inner) { return '|' + inner + '|'; };
  const pt = function (x, y) { return '(' + nf(x) + ', ' + nf(y) + ')'; };
  const cv = function (x, y) { return colv(nf(x), nf(y)); };

  /* Komponen (x, y) daripada tigaan Pythagoras dengan tanda rawak. */
  function triple() {
    const v = pick([[3, 4, 5], [6, 8, 10], [5, 12, 13], [8, 15, 17], [9, 12, 15]]);
    const swap = Math.random() < 0.5;
    return {
      x: (swap ? v[1] : v[0]) * pick([1, -1]),
      y: (swap ? v[0] : v[1]) * pick([1, -1]),
      m: v[2]
    };
  }

  /* ------------------------- ARAS 1: ASAS ------------------------- */

  function A1() {
    const t = triple();
    return {
      id: 'V-A1', sub: 'v-asas', type: 'num', ans: t.m,
      q: L(`Diberi ${va} = ${ij(t.x, t.y)}. Cari ${mag(va)}.`, `Given ${va} = ${ij(t.x, t.y)}. Find ${mag(va)}.`),
      sol: lines(`${mag(va)} = ${sqrtH('(' + nf(t.x) + ')<sup>2</sup> + (' + nf(t.y) + ')<sup>2</sup>')}`,
        `= ${sqrtH(t.x * t.x + ' + ' + t.y * t.y)} = ${sqrtH(t.m * t.m)} = <b>${t.m}</b>`)
    };
  }

  function A2() {
    let a;
    let b;
    let opts;
    do {
      a = [nz(-6, 7), nz(-6, 7)];
      b = [nz(-6, 7), nz(-6, 7)];
      opts = [cv(a[0] + b[0], a[1] + b[1]), cv(a[0] - b[0], a[1] - b[1]), cv(a[0] * b[0], a[1] * b[1]), cv(a[1] + b[1], a[0] + b[0])];
    } while (new Set(opts).size < 4);
    return {
      id: 'V-A2', sub: 'v-operasi', type: 'mcq',
      q: L(`Diberi ${va} = ${cv(a[0], a[1])} dan ${vb} = ${cv(b[0], b[1])}. Cari ${va} + ${vb}.`,
        `Given ${va} = ${cv(a[0], a[1])} and ${vb} = ${cv(b[0], b[1])}. Find ${va} + ${vb}.`),
      opts: mcq(opts[0], [[opts[1], 'v-tolak'], [opts[2], 'v-darab'], [opts[3], 'v-tukar']]),
      sol: lines(`${va} + ${vb} = ${colv(nf(a[0]) + ' + ' + pn(b[0]), nf(a[1]) + ' + ' + pn(b[1]))}`, `= <b>${opts[0]}</b>`)
    };
  }

  function A3() {
    const a = [nz(-5, 6), nz(-5, 6)];
    const b = [nz(-5, 6), nz(-5, 6)];
    const p = ri(2, 3);
    const ans = p * a[0] - b[0];
    return {
      id: 'V-A3', sub: 'v-operasi', type: 'num', ans: ans,
      q: L(`Diberi ${va} = ${cv(a[0], a[1])} dan ${vb} = ${cv(b[0], b[1])}. Jika ${p}${va} − ${vb} = ${colv('<i>h</i>', '<i>k</i>')}, cari nilai <i>h</i>.`,
        `Given ${va} = ${cv(a[0], a[1])} and ${vb} = ${cv(b[0], b[1])}. If ${p}${va} − ${vb} = ${colv('<i>h</i>', '<i>k</i>')}, find the value of <i>h</i>.`),
      sol: lines(`${p}${va} − ${vb} = ${p}${cv(a[0], a[1])} − ${cv(b[0], b[1])}`,
        `= ${cv(p * a[0], p * a[1])} − ${cv(b[0], b[1])} = ${cv(p * a[0] - b[0], p * a[1] - b[1])}`,
        `<i>h</i> = <b>${nf(ans)}</b>`)
    };
  }

  function A4() {
    let a;
    let b;
    let opts;
    do {
      a = [ri(-6, 6), ri(-6, 6)];
      b = [ri(-6, 6), ri(-6, 6)];
      opts = [cv(b[0] - a[0], b[1] - a[1]), cv(a[0] - b[0], a[1] - b[1]), cv(a[0] + b[0], a[1] + b[1]), cv(b[1] - a[1], b[0] - a[0])];
    } while (new Set(opts).size < 4);
    return {
      id: 'V-A4', sub: 'v-kedudukan', type: 'mcq',
      q: L(`Diberi titik <i>A</i>${pt(a[0], a[1])} dan <i>B</i>${pt(b[0], b[1])}. Cari ${AB}.`,
        `Given the points <i>A</i>${pt(a[0], a[1])} and <i>B</i>${pt(b[0], b[1])}. Find ${AB}.`),
      opts: mcq(opts[0], [[opts[1], 'v-arah'], [opts[2], 'v-tambah'], [opts[3], 'v-tukar']]),
      sol: lines(`${AB} = ${OB} − ${OA}`, `= ${cv(b[0], b[1])} − ${cv(a[0], a[1])}`, `= <b>${opts[0]}</b>`)
    };
  }

  function A5() {
    const pool = [
      [mag('<i>x</i>' + bv('i') + ' + <i>y</i>' + bv('j')), sqrtH('<i>x</i><sup>2</sup> + <i>y</i><sup>2</sup>')],
      [AB, `${OB} − ${OA}`],
      [L(`Vektor unit pada arah ${va}`, `Unit vector in the direction of ${va}`), fr(va, mag(va))],
      [L(`${va} selari dengan ${vb}`, `${va} is parallel to ${vb}`), `${va} = <i>k</i>${vb}`],
      [vecName('BA'), `−${AB}`],
      [L('Magnitud vektor unit', 'Magnitude of a unit vector'), '1']
    ];
    return {
      id: 'V-A5', sub: 'v-asas', type: 'match',
      q: L('Padankan setiap perkara dengan ungkapan yang setara.', 'Match each item with its equivalent expression.'),
      pairs: shuffle(pool).slice(0, 4)
    };
  }

  function A6() {
    const p = ri(1, 4);
    const q = nz(-5, 5);
    const t = pick([2, 3, -2]);
    return {
      id: 'V-A6', sub: 'v-selari', type: 'num', ans: q,
      q: L(`Vektor ${va} = ${colv(p, '<i>k</i>')} selari dengan vektor ${vb} = ${cv(p * t, q * t)}. Cari nilai <i>k</i>.`,
        `The vector ${va} = ${colv(p, '<i>k</i>')} is parallel to the vector ${vb} = ${cv(p * t, q * t)}. Find the value of <i>k</i>.`),
      sol: lines(`${vb} = <i>λ</i>${va}: &nbsp;${cv(p * t, q * t)} = <i>λ</i>${colv(p, '<i>k</i>')}`,
        `${nf(p * t)} = ${p === 1 ? '' : p}<i>λ</i> &nbsp;⟹&nbsp; <i>λ</i> = ${nf(t)}`,
        `${nf(q * t)} = ${nf(t)}<i>k</i> &nbsp;⟹&nbsp; <i>k</i> = <b>${nf(q)}</b>`)
    };
  }

  /* ----------------------- ARAS 2: SEDERHANA ----------------------- */

  function S1() {
    const t = triple();
    const v = '(' + ij(t.x, t.y) + ')';
    return {
      id: 'V-S1', sub: 'v-asas', type: 'mcq',
      q: L(`Cari vektor unit pada arah ${va} = ${ij(t.x, t.y)}.`, `Find the unit vector in the direction of ${va} = ${ij(t.x, t.y)}.`),
      opts: mcq(fr(1, t.m) + v, [
        [t.m + v, 'v-unit-darab'],
        [fr(1, Math.abs(t.x) + Math.abs(t.y)) + v, 'v-magnitud'],
        [fr(1, t.m * t.m) + v, 'v-magnitud']
      ]),
      sol: lines(`${mag(va)} = ${sqrtH('(' + nf(t.x) + ')<sup>2</sup> + (' + nf(t.y) + ')<sup>2</sup>')} = ${t.m}`,
        L(`Vektor unit = ${fr(va, mag(va))} = <b>${fr(1, t.m)}${v}</b>`, `Unit vector = ${fr(va, mag(va))} = <b>${fr(1, t.m)}${v}</b>`))
    };
  }

  function S2() {
    const t = triple();
    const a = [ri(-5, 5), ri(-5, 5)];
    const b = [a[0] + t.x, a[1] + t.y];
    return {
      id: 'V-S2', sub: 'v-kedudukan', type: 'num', ans: t.m,
      q: L(`Diberi titik <i>A</i>${pt(a[0], a[1])} dan <i>B</i>${pt(b[0], b[1])}. Cari ${mag(AB)}.`,
        `Given the points <i>A</i>${pt(a[0], a[1])} and <i>B</i>${pt(b[0], b[1])}. Find ${mag(AB)}.`),
      sol: lines(`${AB} = ${OB} − ${OA} = ${cv(b[0], b[1])} − ${cv(a[0], a[1])} = ${cv(t.x, t.y)}`,
        `${mag(AB)} = ${sqrtH('(' + nf(t.x) + ')<sup>2</sup> + (' + nf(t.y) + ')<sup>2</sup>')} = <b>${t.m}</b>`)
    };
  }

  function S3() {
    const m = ri(2, 4);
    const n = nz(-5, 5);
    const t = pick([2, 3, -2]);
    return {
      id: 'V-S3', sub: 'v-selari', type: 'num', ans: n,
      q: L(`Diberi ${vp} = ${m}${va} + <i>k</i>${vb} dan ${vq} = ${vcomb([[m * t, 'a'], [n * t, 'b']])}, dengan keadaan ${va} dan ${vb} ialah vektor bukan sifar yang tidak selari.<br>Jika ${vp} selari dengan ${vq}, cari nilai <i>k</i>.`,
        `Given ${vp} = ${m}${va} + <i>k</i>${vb} and ${vq} = ${vcomb([[m * t, 'a'], [n * t, 'b']])}, where ${va} and ${vb} are non-zero and non-parallel vectors.<br>If ${vp} is parallel to ${vq}, find the value of <i>k</i>.`),
      sol: lines(`${vp} = <i>λ</i>${vq}`,
        `${m}${va} + <i>k</i>${vb} = <i>λ</i>(${vcomb([[m * t, 'a'], [n * t, 'b']])})`,
        L(`Banding pekali ${va}: ${m} = ${nf(m * t)}<i>λ</i> &nbsp;⟹&nbsp; <i>λ</i> = ${fracH(1, t)}`,
          `Compare coefficients of ${va}: ${m} = ${nf(m * t)}<i>λ</i> &nbsp;⟹&nbsp; <i>λ</i> = ${fracH(1, t)}`),
        L(`Banding pekali ${vb}: <i>k</i> = ${nf(n * t)} × ${pn(1 / t) === nf(1 / t) ? fracH(1, t) : '(' + fracH(1, t) + ')'} = <b>${nf(n)}</b>`,
          `Compare coefficients of ${vb}: <i>k</i> = ${nf(n * t)} × ${pn(1 / t) === nf(1 / t) ? fracH(1, t) : '(' + fracH(1, t) + ')'} = <b>${nf(n)}</b>`))
    };
  }

  function S4() {
    const ratio = pick([[1, 2], [2, 1], [1, 3], [3, 1], [2, 3], [3, 2]]);
    const m = ratio[0];
    const n = ratio[1];
    const s = m + n;
    const OP = vecName('OP');
    const AP = vecName('AP');
    return {
      id: 'V-S4', sub: 'v-operasi', type: 'mcq',
      q: L(`Diberi ${OA} = ${va} dan ${OB} = ${vb}. Titik <i>P</i> terletak pada <i>AB</i> dengan keadaan <i>AP</i> : <i>PB</i> = ${m} : ${n}. Ungkapkan ${OP} dalam sebutan ${va} dan ${vb}.`,
        `Given ${OA} = ${va} and ${OB} = ${vb}. Point <i>P</i> lies on <i>AB</i> such that <i>AP</i> : <i>PB</i> = ${m} : ${n}. Express ${OP} in terms of ${va} and ${vb}.`),
      opts: mcq(fcomb([[n, s, 'a'], [m, s, 'b']]), [
        [fcomb([[m, s, 'a'], [n, s, 'b']]), 'v-nisbah'],
        [fcomb([[1, 1, 'a'], [m, s, 'b']]), 'v-separa'],
        [fcomb([[-m, s, 'a'], [m, s, 'b']]), 'v-separa']
      ]),
      sol: lines(`${AB} = ${OB} − ${OA} = ${vb} − ${va}`,
        `${AP} = ${fr(m, s)}${AB} = ${fr(m, s)}(${vb} − ${va})`,
        `${OP} = ${OA} + ${AP} = ${va} + ${fr(m, s)}(${vb} − ${va})`,
        `= <b>${fcomb([[n, s, 'a'], [m, s, 'b']])}</b>`)
    };
  }

  function S5() {
    const t = triple();
    const a = [ri(-5, 5), ri(-5, 5)];
    const b = [a[0] + t.x, a[1] + t.y];
    return {
      id: 'V-S5', sub: 'v-kedudukan', type: 'order',
      q: L(`Diberi titik <i>A</i>${pt(a[0], a[1])} dan <i>B</i>${pt(b[0], b[1])}.<br>Susun langkah untuk mencari vektor unit pada arah ${AB}.`,
        `Given the points <i>A</i>${pt(a[0], a[1])} and <i>B</i>${pt(b[0], b[1])}.<br>Arrange the steps to find the unit vector in the direction of ${AB}.`),
      steps: [
        `${OA} = ${cv(a[0], a[1])}, &nbsp;${OB} = ${cv(b[0], b[1])}`,
        `${AB} = ${OB} − ${OA}`,
        `${AB} = ${cv(t.x, t.y)}`,
        `${mag(AB)} = ${sqrtH('(' + nf(t.x) + ')<sup>2</sup> + (' + nf(t.y) + ')<sup>2</sup>')} = ${t.m}`,
        L(`Vektor unit = ${fr(1, t.m)}${cv(t.x, t.y)}`, `Unit vector = ${fr(1, t.m)}${cv(t.x, t.y)}`)
      ]
    };
  }

  function S6() {
    const t = triple();
    let v1;
    do {
      v1 = [nz(-6, 6), nz(-6, 6)];
    } while (v1[0] === t.x || v1[1] === t.y);
    const v2 = [t.x - v1[0], t.y - v1[1]];
    return {
      id: 'V-S6', sub: 'v-app', type: 'num', ans: t.m,
      q: L(`Sebuah bot bergerak dengan halaju (${ij(v1[0], v1[1])}) m s<sup>−1</sup> di sebatang sungai. Arus sungai mengalir dengan halaju (${ij(v2[0], v2[1])}) m s<sup>−1</sup>.<br>Cari laju paduan bot itu, dalam m s<sup>−1</sup>.`,
        `A boat moves with a velocity of (${ij(v1[0], v1[1])}) m s<sup>−1</sup> on a river. The river current flows with a velocity of (${ij(v2[0], v2[1])}) m s<sup>−1</sup>.<br>Find the resultant speed of the boat, in m s<sup>−1</sup>.`),
      sol: lines(L(`Halaju paduan = (${ij(v1[0], v1[1])}) + (${ij(v2[0], v2[1])}) = ${ij(t.x, t.y)}`,
        `Resultant velocity = (${ij(v1[0], v1[1])}) + (${ij(v2[0], v2[1])}) = ${ij(t.x, t.y)}`),
        L(`Laju paduan = ${sqrtH('(' + nf(t.x) + ')<sup>2</sup> + (' + nf(t.y) + ')<sup>2</sup>')} = <b>${t.m} m s<sup>−1</sup></b>`,
          `Resultant speed = ${sqrtH('(' + nf(t.x) + ')<sup>2</sup> + (' + nf(t.y) + ')<sup>2</sup>')} = <b>${t.m} m s<sup>−1</sup></b>`))
    };
  }

  /* ------------------------- ARAS 3: KBAT ------------------------- */

  function K1() {
    let a;
    let b;
    let det;
    do {
      a = [nz(-3, 4), nz(-3, 4)];
      b = [nz(-3, 4), nz(-3, 4)];
      det = a[0] * b[1] - a[1] * b[0];
    } while (det === 0);
    const h0 = nz(-3, 4);
    const k0 = nz(-3, 4);
    const c = [h0 * a[0] + k0 * b[0], h0 * a[1] + k0 * b[1]];
    const row = function (i) {
      return (a[i] === 1 ? '' : a[i] === -1 ? '−' : nf(a[i])) + '<i>h</i>' + (b[i] < 0 ? ' − ' : ' + ') + (Math.abs(b[i]) === 1 ? '' : Math.abs(b[i])) + '<i>k</i> = ' + nf(c[i]);
    };
    return {
      id: 'V-K1', sub: 'v-operasi', type: 'num', ans: h0,
      q: L(`Diberi ${va} = ${cv(a[0], a[1])}, ${vb} = ${cv(b[0], b[1])} dan ${vc} = ${cv(c[0], c[1])}. Jika ${vc} = <i>h</i>${va} + <i>k</i>${vb}, cari nilai <i>h</i>.`,
        `Given ${va} = ${cv(a[0], a[1])}, ${vb} = ${cv(b[0], b[1])} and ${vc} = ${cv(c[0], c[1])}. If ${vc} = <i>h</i>${va} + <i>k</i>${vb}, find the value of <i>h</i>.`),
      sol: lines(`${row(0)} &nbsp;…(1)`, `${row(1)} &nbsp;…(2)`,
        `(1) × ${pn(b[1])} − (2) × ${pn(b[0])}: &nbsp;${nf(det)}<i>h</i> = ${nf(c[0] * b[1] - c[1] * b[0])}`,
        `<i>h</i> = <b>${nf(h0)}</b>`)
    };
  }

  function K2() {
    const x1 = ri(-4, 4);
    const y1 = ri(-4, 4);
    const dx = nz(-2, 3);
    const dy = nz(-3, 3);
    const s = pick([1, 2]);
    let t;
    do {
      t = nz(-2, 4);
    } while (t === s);
    const b = [x1 + s * dx, y1 + s * dy];
    const y3 = y1 + t * dy;
    const k = x1 + t * dx;
    const AC = vecName('AC');
    return {
      id: 'V-K2', sub: 'v-selari', type: 'num', ans: k,
      q: L(`Diberi ${OA} = ${cv(x1, y1)}, ${OB} = ${cv(b[0], b[1])} dan ${OC} = ${colv('<i>k</i>', nf(y3))}. Jika <i>A</i>, <i>B</i> dan <i>C</i> segaris, cari nilai <i>k</i>.`,
        `Given ${OA} = ${cv(x1, y1)}, ${OB} = ${cv(b[0], b[1])} and ${OC} = ${colv('<i>k</i>', nf(y3))}. If <i>A</i>, <i>B</i> and <i>C</i> are collinear, find the value of <i>k</i>.`),
      sol: lines(`${AB} = ${cv(s * dx, s * dy)}, &nbsp;${AC} = ${colv('<i>k</i> − ' + pn(x1), nf(t * dy))}`,
        `${AC} = <i>λ</i>${AB}: &nbsp;${nf(t * dy)} = ${s * dy === 1 ? '' : s * dy === -1 ? '−' : nf(s * dy)}<i>λ</i> &nbsp;⟹&nbsp; <i>λ</i> = ${fracH(t, s)}`,
        `<i>k</i> − ${pn(x1)} = ${fracH(t, s)} × ${pn(s * dx)} = ${nf(t * dx)}`,
        `<i>k</i> = <b>${nf(k)}</b>`)
    };
  }

  function K3() {
    const n = pick([3, 4, 5]);
    const DE = vecName('DE');
    const OD = vecName('OD');
    const OE = vecName('OE');
    const AD = vecName('AD');
    const right = fcomb([[-(n - 1), n, 'a'], [n - 2, 2 * n, 'b']]);
    return {
      id: 'V-K3', sub: 'v-kedudukan', type: 'mcq',
      q: L(`Dalam segi tiga <i>OAB</i>, ${OA} = ${va} dan ${OB} = ${vb}. <i>D</i> ialah titik pada <i>AB</i> dengan keadaan <i>AD</i> = ${fr(1, n)}<i>AB</i>, dan <i>E</i> ialah titik tengah <i>OB</i>.<br>Ungkapkan ${DE} dalam sebutan ${va} dan ${vb}.`,
        `In triangle <i>OAB</i>, ${OA} = ${va} and ${OB} = ${vb}. <i>D</i> is a point on <i>AB</i> such that <i>AD</i> = ${fr(1, n)}<i>AB</i>, and <i>E</i> is the midpoint of <i>OB</i>.<br>Express ${DE} in terms of ${va} and ${vb}.`),
      opts: mcq(right, [
        [fcomb([[n - 1, n, 'a'], [-(n - 2), 2 * n, 'b']]), 'v-arah'],
        [fcomb([[n - 1, n, 'a'], [n + 2, 2 * n, 'b']]), 'v-tambah'],
        [fcomb([[-1, n, 'a'], [-(n - 2), 2 * n, 'b']]), 'v-nisbah']
      ]),
      sol: lines(`${OD} = ${OA} + ${AD} = ${va} + ${fr(1, n)}(${vb} − ${va}) = ${fcomb([[n - 1, n, 'a'], [1, n, 'b']])}`,
        `${OE} = ${fr(1, 2)}${vb}`,
        `${DE} = ${OE} − ${OD} = ${fr(1, 2)}${vb} − (${fcomb([[n - 1, n, 'a'], [1, n, 'b']])})`,
        `= <b>${right}</b>`)
    };
  }

  function K4() {
    const v = pick([[3, 4, 5], [4, 3, 5], [6, 8, 10], [8, 6, 10], [5, 12, 13], [12, 5, 13], [8, 15, 17], [15, 8, 17]]);
    const x = v[0] * pick([1, -1]);
    return {
      id: 'V-K4', sub: 'v-asas', type: 'num', ans: v[1],
      q: L(`Diberi ${vp} = ${x === 1 ? '' : nf(x)}${bv('i')} + <i>k</i>${bv('j')} dan ${mag(vp)} = ${v[2]}, dengan keadaan <i>k</i> > 0. Cari nilai <i>k</i>.`,
        `Given ${vp} = ${x === 1 ? '' : nf(x)}${bv('i')} + <i>k</i>${bv('j')} and ${mag(vp)} = ${v[2]}, where <i>k</i> > 0. Find the value of <i>k</i>.`),
      sol: lines(`${sqrtH('(' + nf(x) + ')<sup>2</sup> + <i>k</i><sup>2</sup>')} = ${v[2]}`,
        `${x * x} + <i>k</i><sup>2</sup> = ${v[2] * v[2]}`, `<i>k</i><sup>2</sup> = ${v[1] * v[1]}`,
        L(`<i>k</i> > 0, maka <i>k</i> = <b>${v[1]}</b>`, `<i>k</i> > 0, so <i>k</i> = <b>${v[1]}</b>`))
    };
  }

  function K5() {
    const a = [ri(-4, 4), ri(-4, 4)];
    const d = [nz(-2, 3), nz(-3, 3)];
    const s = pick([1, 2]);
    const lam = pick([2, 3]);
    const b = [a[0] + s * d[0], a[1] + s * d[1]];
    const c = [b[0] + lam * s * d[0], b[1] + lam * s * d[1]];
    return {
      id: 'V-K5', sub: 'v-selari', type: 'order',
      q: L(`Diberi ${OA} = ${cv(a[0], a[1])}, ${OB} = ${cv(b[0], b[1])} dan ${OC} = ${cv(c[0], c[1])}.<br>Susun langkah untuk menunjukkan bahawa <i>A</i>, <i>B</i> dan <i>C</i> segaris.`,
        `Given ${OA} = ${cv(a[0], a[1])}, ${OB} = ${cv(b[0], b[1])} and ${OC} = ${cv(c[0], c[1])}.<br>Arrange the steps to show that <i>A</i>, <i>B</i> and <i>C</i> are collinear.`),
      steps: [
        `${AB} = ${OB} − ${OA} = ${cv(s * d[0], s * d[1])}`,
        `${BC} = ${OC} − ${OB} = ${cv(lam * s * d[0], lam * s * d[1])}`,
        `${BC} = ${lam}${cv(s * d[0], s * d[1])} = ${lam}${AB}`,
        L(`${AB} selari dengan ${BC}, dan <i>B</i> ialah titik sepunya`, `${AB} is parallel to ${BC}, and <i>B</i> is a common point`),
        L('Maka <i>A</i>, <i>B</i> dan <i>C</i> segaris', 'Therefore <i>A</i>, <i>B</i> and <i>C</i> are collinear')
      ]
    };
  }

  function K6() {
    const t = triple();
    const v = [nz(-4, 4), nz(-4, 4)];
    const time = ri(2, 4);
    const r0 = [t.x - time * v[0], t.y - time * v[1]];
    return {
      id: 'V-K6', sub: 'v-app', type: 'num', ans: t.m,
      q: L(`Sebuah zarah bermula dari titik dengan vektor kedudukan ${cv(r0[0], r0[1])} m dan bergerak dengan halaju malar ${cv(v[0], v[1])} m s<sup>−1</sup>.<br>Cari jarak zarah itu dari asalan <i>O</i>, dalam m, selepas ${time} saat.`,
        `A particle starts from the point with position vector ${cv(r0[0], r0[1])} m and moves with a constant velocity of ${cv(v[0], v[1])} m s<sup>−1</sup>.<br>Find the distance of the particle from the origin <i>O</i>, in m, after ${time} seconds.`),
      sol: lines(L(`Vektor kedudukan selepas ${time} s = ${cv(r0[0], r0[1])} + ${time}${cv(v[0], v[1])} = ${cv(t.x, t.y)}`,
        `Position vector after ${time} s = ${cv(r0[0], r0[1])} + ${time}${cv(v[0], v[1])} = ${cv(t.x, t.y)}`),
        L(`Jarak dari <i>O</i> = ${sqrtH('(' + nf(t.x) + ')<sup>2</sup> + (' + nf(t.y) + ')<sup>2</sup>')} = <b>${t.m} m</b>`,
          `Distance from <i>O</i> = ${sqrtH('(' + nf(t.x) + ')<sup>2</sup> + (' + nf(t.y) + ')<sup>2</sup>')} = <b>${t.m} m</b>`))
    };
  }

  registerTopic('T4B8', {
    subs: {
      'v-asas': L('Magnitud dan vektor unit', 'Magnitude and unit vectors'),
      'v-operasi': L('Penambahan, penolakan dan pendaraban skalar', 'Addition, subtraction and scalar multiplication'),
      'v-selari': L('Vektor selari dan titik segaris', 'Parallel vectors and collinear points'),
      'v-kedudukan': L('Vektor kedudukan', 'Position vectors'),
      'v-app': L('Penyelesaian masalah vektor', 'Problem solving with vectors')
    },
    errs: {
      'v-tolak': L('Menolak, bukan menambah, vektor', 'Subtracted instead of adding the vectors'),
      'v-darab': L('Mendarab komponen sepadan', 'Multiplied the corresponding components'),
      'v-tukar': L('Komponen atas dan bawah tertukar', 'Top and bottom components swapped'),
      'v-arah': L('Arah vektor terbalik (contohnya OA − OB, bukan OB − OA)', 'Vector direction reversed (for example OA − OB instead of OB − OA)'),
      'v-tambah': L('Menambah vektor kedudukan, bukan menolak', 'Added the position vectors instead of subtracting'),
      'v-unit-darab': L('Mendarab dengan magnitud, bukan membahagi', 'Multiplied by the magnitude instead of dividing'),
      'v-magnitud': L('Magnitud dikira dengan salah', 'Magnitude calculated wrongly'),
      'v-nisbah': L('Nisbah pembahagian digunakan secara terbalik', 'Division ratio used the wrong way round'),
      'v-separa': L('Hukum segi tiga tidak lengkap (sebahagian laluan tertinggal)', 'Triangle law incomplete (part of the path left out)')
    },
    levels: [
      [A1, A2, A3, A4, A5, A6],
      [S1, S2, S3, S4, S5, S6],
      [K1, K2, K3, K4, K5, K6]
    ]
  });
})();
