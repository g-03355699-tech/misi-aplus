'use strict';
/* =====================================================================
   Bank soalan: Tingkatan 4 Bab 7 - Geometri Koordinat (Coordinate Geometry)
   ===================================================================== */
(function () {
  const X = '<i>x</i>';
  const Y = '<i>y</i>';
  const pt = function (x, y) { return '(' + nf(x) + ', ' + nf(y) + ')'; };
  const P = function (name, x, y) { return '<i>' + name + '</i>' + pt(x, y); };
  const HALF = fr(1, 2);

  /* Persamaan ax + by = c dalam bentuk termudah dengan pekali x positif. */
  function eqLine(a, b, c) {
    let g = gcd(gcd(a, b), c === 0 ? gcd(a, b) : c);
    if (a < 0 || (a === 0 && b < 0)) {
      g = -g;
    }
    a /= g;
    b /= g;
    c /= g;
    const tx = (Math.abs(a) === 1 ? '' : Math.abs(a)) + X;
    const ty = (Math.abs(b) === 1 ? '' : Math.abs(b)) + Y;
    return (a < 0 ? '−' : '') + tx + (b < 0 ? ' − ' : ' + ') + ty + ' = ' + nf(c);
  }
  function area3(a, b, c) {
    return Math.abs(a[0] * (b[1] - c[1]) + b[0] * (c[1] - a[1]) + c[0] * (a[1] - b[1])) / 2;
  }

  /* ------------------------- ARAS 1: ASAS ------------------------- */

  function A1() {
    let x1;
    let y1;
    let x2;
    let y2;
    let opts;
    do {
      x1 = ri(-6, 6);
      y1 = ri(-6, 6);
      x2 = x1 + 2 * nz(-4, 4);
      y2 = y1 + 2 * nz(-4, 4);
      opts = [pt((x1 + x2) / 2, (y1 + y2) / 2), pt((x2 - x1) / 2, (y2 - y1) / 2), pt(x1 + x2, y1 + y2), pt((y1 + y2) / 2, (x1 + x2) / 2)];
    } while (new Set(opts).size < 4);
    return {
      id: 'K-A1', sub: 'k-bahagi', type: 'mcq',
      q: L(`Cari titik tengah bagi tembereng garis yang menyambungkan ${P('A', x1, y1)} dan ${P('B', x2, y2)}.`,
        `Find the midpoint of the line segment joining ${P('A', x1, y1)} and ${P('B', x2, y2)}.`),
      opts: mcq(opts[0], [[opts[1], 'k-tolak'], [opts[2], 'k-lupa-bahagi'], [opts[3], 'k-tukar']]),
      sol: lines(L(`Titik tengah = (${fr(X + '<sub>1</sub> + ' + X + '<sub>2</sub>', 2)}, ${fr(Y + '<sub>1</sub> + ' + Y + '<sub>2</sub>', 2)})`,
        `Midpoint = (${fr(X + '<sub>1</sub> + ' + X + '<sub>2</sub>', 2)}, ${fr(Y + '<sub>1</sub> + ' + Y + '<sub>2</sub>', 2)})`),
        `= (${fr(nf(x1) + ' + ' + pn(x2), 2)}, ${fr(nf(y1) + ' + ' + pn(y2), 2)})`, `= <b>${opts[0]}</b>`)
    };
  }

  function A2() {
    const m = nz(-4, 4);
    const x1 = ri(-5, 5);
    const y1 = ri(-5, 5);
    const dx = ri(1, 4);
    const x2 = x1 + dx;
    const y2 = y1 + m * dx;
    return {
      id: 'K-A2', sub: 'k-garis', type: 'num', ans: m,
      q: L(`Cari kecerunan garis lurus yang melalui titik ${pt(x1, y1)} dan ${pt(x2, y2)}.`,
        `Find the gradient of the straight line passing through the points ${pt(x1, y1)} and ${pt(x2, y2)}.`),
      sol: lines(`<i>m</i> = ${fr(Y + '<sub>2</sub> − ' + Y + '<sub>1</sub>', X + '<sub>2</sub> − ' + X + '<sub>1</sub>')}`,
        `= ${fr(nf(y2) + ' − ' + pn(y1), nf(x2) + ' − ' + pn(x1))} = ${fr(nf(y2 - y1), nf(dx))} = <b>${nf(m)}</b>`)
    };
  }

  function A3() {
    const q = ri(1, 3);
    const m = nz(-4, 4);
    const p = -m * q;
    const r = ri(1, 9);
    const line = eqLine(p, q, r);
    return {
      id: 'K-A3', sub: 'k-selari', type: 'num', ans: m,
      q: L(`Garis lurus ${Y} = <i>k</i>${X} + 3 selari dengan garis lurus ${line}. Cari nilai <i>k</i>.`,
        `The straight line ${Y} = <i>k</i>${X} + 3 is parallel to the straight line ${line}. Find the value of <i>k</i>.`),
      sol: lines(L(`Susun semula ${line} dalam bentuk ${Y} = <i>m</i>${X} + <i>c</i>:`, `Rearrange ${line} into the form ${Y} = <i>m</i>${X} + <i>c</i>:`),
        `${Y} = ${nf(m)}${X} + ${fracH(r, q)}`,
        L(`Garis selari mempunyai kecerunan yang sama, maka <i>k</i> = <b>${nf(m)}</b>`, `Parallel lines have equal gradients, so <i>k</i> = <b>${nf(m)}</b>`))
    };
  }

  function A4() {
    const v = pick([[1, 2], [1, 3], [2, 3], [3, 2], [1, 4], [3, 4], [2, 1], [3, 1], [4, 1], [5, 2]]);
    const s = pick([1, -1]);
    const p = v[0];
    const q = v[1];
    const c = nz(-6, 6);
    const given = fracH(s * p, q);
    return {
      id: 'K-A4', sub: 'k-selari', type: 'num', ans: -s * q / p, ansH: fracH(-s * q, p),
      q: L(`Cari kecerunan garis lurus yang berserenjang dengan garis lurus ${Y} = ${given}${X}${sg(c)}. (Jawapan boleh ditaip sebagai pecahan, contohnya -3/2.)`,
        `Find the gradient of a straight line that is perpendicular to the straight line ${Y} = ${given}${X}${sg(c)}. (You may type the answer as a fraction, for example -3/2.)`),
      sol: lines(`<i>m</i><sub>1</sub> = ${given}`, `<i>m</i><sub>1</sub><i>m</i><sub>2</sub> = −1`,
        `<i>m</i><sub>2</sub> = −1 ÷ (${given}) = <b>${fracH(-s * q, p)}</b>`)
    };
  }

  function A5() {
    const m1 = '<i>m</i><sub>1</sub>';
    const m2 = '<i>m</i><sub>2</sub>';
    const x1 = X + '<sub>1</sub>';
    const x2 = X + '<sub>2</sub>';
    const y1 = Y + '<sub>1</sub>';
    const y2 = Y + '<sub>2</sub>';
    const pool = [
      [L('Dua garis selari', 'Two parallel lines'), `${m1} = ${m2}`],
      [L('Dua garis berserenjang', 'Two perpendicular lines'), `${m1}${m2} = −1`],
      [L('Titik tengah', 'Midpoint'), `(${fr(x1 + ' + ' + x2, 2)}, ${fr(y1 + ' + ' + y2, 2)})`],
      [L('Jarak antara dua titik', 'Distance between two points'), sqrtH(`(${x2} − ${x1})<sup>2</sup> + (${y2} − ${y1})<sup>2</sup>`)],
      [L('Kecerunan', 'Gradient'), fr(`${y2} − ${y1}`, `${x2} − ${x1}`)]
    ];
    return {
      id: 'K-A5', sub: 'k-garis', type: 'match',
      q: L('Padankan setiap perkara dengan rumus atau syaratnya.', 'Match each item with its formula or condition.'),
      pairs: shuffle(pool).slice(0, 4)
    };
  }

  function A6() {
    let a;
    let b;
    do {
      a = [nz(-6, 6), ri(-6, 6)];
      b = [ri(-6, 6), nz(-6, 6)];
    } while (area3([0, 0], a, b) === 0);
    const ans = area3([0, 0], a, b);
    return {
      id: 'K-A6', sub: 'k-luas', type: 'num', ans: ans,
      q: L(`Cari luas segi tiga dengan bucu <i>O</i>(0, 0), ${P('A', a[0], a[1])} dan ${P('B', b[0], b[1])}.`,
        `Find the area of the triangle with vertices <i>O</i>(0, 0), ${P('A', a[0], a[1])} and ${P('B', b[0], b[1])}.`),
      sol: lines(L(`Luas = ${HALF}|${X}<sub>1</sub>${Y}<sub>2</sub> − ${X}<sub>2</sub>${Y}<sub>1</sub>| (satu bucu di asalan)`,
        `Area = ${HALF}|${X}<sub>1</sub>${Y}<sub>2</sub> − ${X}<sub>2</sub>${Y}<sub>1</sub>| (one vertex at the origin)`),
        `= ${HALF}|(${nf(a[0])})(${nf(b[1])}) − (${nf(b[0])})(${nf(a[1])})|`,
        `= ${HALF}|${nf(a[0] * b[1] - b[0] * a[1])}|`,
        L(`= <b>${nf(ans)} unit<sup>2</sup></b>`, `= <b>${nf(ans)} units<sup>2</sup></b>`))
    };
  }

  /* ----------------------- ARAS 2: SEDERHANA ----------------------- */

  function S1() {
    let px;
    let py;
    let dx;
    let dy;
    let m;
    let n;
    let a;
    let b;
    let opts;
    do {
      px = ri(-3, 4);
      py = ri(-3, 4);
      dx = nz(-2, 2);
      dy = nz(-2, 2);
      const ratio = pick([[1, 2], [2, 1], [1, 3], [3, 1], [2, 3], [3, 2]]);
      m = ratio[0];
      n = ratio[1];
      a = [px - m * dx, py - m * dy];
      b = [px + n * dx, py + n * dy];
      opts = [pt(px, py), pt(a[0] + n * dx, a[1] + n * dy), pt((a[0] + b[0]) / 2, (a[1] + b[1]) / 2), pt(py, px)];
    } while (new Set(opts).size < 4);
    return {
      id: 'K-S1', sub: 'k-bahagi', type: 'mcq',
      q: L(`Titik <i>P</i> membahagi tembereng garis yang menyambungkan ${P('A', a[0], a[1])} dan ${P('B', b[0], b[1])} dengan nisbah <i>AP</i> : <i>PB</i> = ${m} : ${n}. Cari koordinat <i>P</i>.`,
        `Point <i>P</i> divides the line segment joining ${P('A', a[0], a[1])} and ${P('B', b[0], b[1])} in the ratio <i>AP</i> : <i>PB</i> = ${m} : ${n}. Find the coordinates of <i>P</i>.`),
      opts: mcq(opts[0], [[opts[1], 'k-nisbah-terbalik'], [opts[2], 'k-titik-tengah'], [opts[3], 'k-tukar']]),
      sol: lines(`<i>P</i> = (${fr('<i>n</i>' + X + '<sub>1</sub> + <i>m</i>' + X + '<sub>2</sub>', '<i>m</i> + <i>n</i>')}, ${fr('<i>n</i>' + Y + '<sub>1</sub> + <i>m</i>' + Y + '<sub>2</sub>', '<i>m</i> + <i>n</i>')})`,
        `= (${fr(n + '(' + nf(a[0]) + ') + ' + m + '(' + nf(b[0]) + ')', m + n)}, ${fr(n + '(' + nf(a[1]) + ') + ' + m + '(' + nf(b[1]) + ')', m + n)})`,
        `= <b>${opts[0]}</b>`)
    };
  }

  function S2() {
    let m;
    let x1;
    let y1;
    let k;
    let c;
    do {
      m = nz(-4, 4);
      x1 = nz(-5, 5);
      y1 = ri(-6, 6);
      k = ri(-6, 6);
      c = y1 - m * x1;
    } while (c === k);
    return {
      id: 'K-S2', sub: 'k-selari', type: 'num', ans: c,
      q: L(`Garis lurus yang selari dengan ${Y} = ${lin(m, k)} dan melalui titik ${pt(x1, y1)} ialah ${Y} = <i>m</i>${X} + <i>c</i>. Cari nilai <i>c</i>.`,
        `The straight line that is parallel to ${Y} = ${lin(m, k)} and passes through the point ${pt(x1, y1)} is ${Y} = <i>m</i>${X} + <i>c</i>. Find the value of <i>c</i>.`),
      sol: lines(L(`Garis selari: <i>m</i> = ${nf(m)}`, `Parallel lines: <i>m</i> = ${nf(m)}`),
        `${nf(y1)} = ${nf(m)}(${nf(x1)}) + <i>c</i>`, `<i>c</i> = ${nf(y1)} − ${pn(m * x1)} = <b>${nf(c)}</b>`)
    };
  }

  function S3() {
    const k = ri(2, 4);
    const s = pick([1, -1]);
    const c0 = nz(-5, 5);
    const x1 = nz(-4, 4);
    const y1 = ri(-6, 6);
    const m2 = -s * k;
    const ans = y1 - m2 * x1;
    const given = fracH(s, k);
    return {
      id: 'K-S3', sub: 'k-selari', type: 'num', ans: ans,
      q: L(`Garis lurus yang berserenjang dengan ${Y} = ${given}${X}${sg(c0)} dan melalui titik ${pt(x1, y1)} ialah ${Y} = <i>m</i>${X} + <i>c</i>. Cari nilai <i>c</i>.`,
        `The straight line that is perpendicular to ${Y} = ${given}${X}${sg(c0)} and passes through the point ${pt(x1, y1)} is ${Y} = <i>m</i>${X} + <i>c</i>. Find the value of <i>c</i>.`),
      sol: lines(`<i>m</i><sub>1</sub> = ${given} &nbsp;⟹&nbsp; <i>m</i> = −1 ÷ (${given}) = ${nf(m2)}`,
        `${nf(y1)} = ${nf(m2)}(${nf(x1)}) + <i>c</i>`, `<i>c</i> = ${nf(y1)} − ${pn(m2 * x1)} = <b>${nf(ans)}</b>`)
    };
  }

  function S4() {
    let a;
    let b;
    let c;
    do {
      a = [ri(-5, 6), ri(-5, 6)];
      b = [ri(-5, 6), ri(-5, 6)];
      c = [ri(-5, 6), ri(-5, 6)];
    } while (area3(a, b, c) < 2);
    const down = a[0] * b[1] + b[0] * c[1] + c[0] * a[1];
    const up = a[1] * b[0] + b[1] * c[0] + c[1] * a[0];
    const ans = area3(a, b, c);
    return {
      id: 'K-S4', sub: 'k-luas', type: 'num', ans: ans,
      q: L(`Cari luas segi tiga dengan bucu ${P('A', a[0], a[1])}, ${P('B', b[0], b[1])} dan ${P('C', c[0], c[1])}.`,
        `Find the area of the triangle with vertices ${P('A', a[0], a[1])}, ${P('B', b[0], b[1])} and ${P('C', c[0], c[1])}.`),
      sol: lines(L(`Luas = ${HALF}|(${X}<sub>1</sub>${Y}<sub>2</sub> + ${X}<sub>2</sub>${Y}<sub>3</sub> + ${X}<sub>3</sub>${Y}<sub>1</sub>) − (${Y}<sub>1</sub>${X}<sub>2</sub> + ${Y}<sub>2</sub>${X}<sub>3</sub> + ${Y}<sub>3</sub>${X}<sub>1</sub>)|`,
        `Area = ${HALF}|(${X}<sub>1</sub>${Y}<sub>2</sub> + ${X}<sub>2</sub>${Y}<sub>3</sub> + ${X}<sub>3</sub>${Y}<sub>1</sub>) − (${Y}<sub>1</sub>${X}<sub>2</sub> + ${Y}<sub>2</sub>${X}<sub>3</sub> + ${Y}<sub>3</sub>${X}<sub>1</sub>)|`),
        `= ${HALF}|(${nf(a[0] * b[1])}${sg(b[0] * c[1])}${sg(c[0] * a[1])}) − (${nf(a[1] * b[0])}${sg(b[1] * c[0])}${sg(c[1] * a[0])})|`,
        `= ${HALF}|${nf(down)} − ${pn(up)}| = ${HALF}|${nf(down - up)}|`,
        L(`= <b>${nf(ans)} unit<sup>2</sup></b>`, `= <b>${nf(ans)} units<sup>2</sup></b>`))
    };
  }

  function S5() {
    const a = nz(-5, 5);
    const b = nz(-5, 5);
    const r = ri(2, 6);
    const K = a * a + b * b - r * r;
    const xPart = pterms([[1, 2], [-2 * a, 1], [a * a, 0]]);
    const yPart = pterms([[1, 2], [-2 * b, 1], [b * b, 0]], 'y');
    const dist = sqrtH(xm(a) + '<sup>2</sup> + (' + lin(1, -b, 'y') + ')<sup>2</sup>');
    return {
      id: 'K-S5', sub: 'k-lokus', type: 'order',
      q: L(`Titik <i>P</i>(${X}, ${Y}) bergerak dengan keadaan jaraknya dari titik ${P('A', a, b)} sentiasa ${r} unit.<br>Susun langkah untuk mencari persamaan lokus <i>P</i>.`,
        `Point <i>P</i>(${X}, ${Y}) moves such that its distance from the point ${P('A', a, b)} is always ${r} units.<br>Arrange the steps to find the equation of the locus of <i>P</i>.`),
      steps: [
        `<i>PA</i> = ${r}`,
        `${dist} = ${r}`,
        `${xm(a)}<sup>2</sup> + (${lin(1, -b, 'y')})<sup>2</sup> = ${r * r}`,
        `${xPart} + ${yPart} = ${r * r}`,
        `${xp(2)} + ${xp(2, 'y')}${sg(-2 * a)}${X}${sg(-2 * b)}${Y}${K ? sg(K) : ''} = 0`
      ]
    };
  }

  function S6() {
    let x1;
    let y1;
    let x2;
    let y2;
    let A2;
    let B2;
    let C;
    let opts;
    do {
      x1 = ri(-4, 4);
      y1 = ri(-4, 4);
      x2 = ri(-4, 5);
      y2 = ri(-4, 5);
      A2 = 2 * (x2 - x1);
      B2 = 2 * (y2 - y1);
      C = x2 * x2 + y2 * y2 - x1 * x1 - y1 * y1;
      opts = A2 && B2 && C ? [eqLine(A2, B2, C), eqLine(B2, A2, C), eqLine(A2, -B2, C), eqLine(A2, B2, -C)] : [];
    } while (new Set(opts).size < 4);
    return {
      id: 'K-S6', sub: 'k-lokus', type: 'mcq',
      q: L(`Titik <i>P</i>(${X}, ${Y}) bergerak dengan keadaan jaraknya dari ${P('A', x1, y1)} dan ${P('B', x2, y2)} adalah sama. Cari persamaan lokus <i>P</i>.`,
        `Point <i>P</i>(${X}, ${Y}) moves such that it is equidistant from ${P('A', x1, y1)} and ${P('B', x2, y2)}. Find the equation of the locus of <i>P</i>.`),
      opts: mcq(opts[0], [[opts[1], 'k-tukar'], [opts[2], 'k-tanda'], [opts[3], 'k-tanda']]),
      sol: lines(`<i>PA</i> = <i>PB</i>`,
        `${xm(x1)}<sup>2</sup> + (${lin(1, -y1, 'y')})<sup>2</sup> = ${xm(x2)}<sup>2</sup> + (${lin(1, -y2, 'y')})<sup>2</sup>`,
        `${nf(-2 * x1)}${X}${sg(-2 * y1)}${Y}${sg(x1 * x1 + y1 * y1)} = ${nf(-2 * x2)}${X}${sg(-2 * y2)}${Y}${sg(x2 * x2 + y2 * y2)}`,
        `<b>${opts[0]}</b>`)
    };
  }

  /* ------------------------- ARAS 3: KBAT ------------------------- */

  function K1() {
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
    const kMinus = x1 === 0 ? '<i>k</i>' : '<i>k</i> − ' + pn(x1);
    return {
      id: 'K-K1', sub: 'k-garis', type: 'num', ans: k,
      q: L(`Titik ${P('A', x1, y1)}, ${P('B', b[0], b[1])} dan <i>C</i>(<i>k</i>, ${nf(y3)}) adalah segaris. Cari nilai <i>k</i>.`,
        `The points ${P('A', x1, y1)}, ${P('B', b[0], b[1])} and <i>C</i>(<i>k</i>, ${nf(y3)}) are collinear. Find the value of <i>k</i>.`),
      sol: lines.apply(null, [L('Titik segaris: kecerunan <i>AB</i> = kecerunan <i>AC</i>', 'Collinear points: gradient of <i>AB</i> = gradient of <i>AC</i>'),
        `${fr(nf(b[1]) + ' − ' + pn(y1), nf(b[0]) + ' − ' + pn(x1))} = ${fr(nf(y3) + ' − ' + pn(y1), kMinus)}`,
        `${fracH(dy, dx)} = ${fr(nf(y3 - y1), kMinus)}`]
        .concat(x1 === 0 ? [] : [`${kMinus} = ${nf(t * dx)}`])
        .concat([`<i>k</i> = <b>${nf(k)}</b>`]))
    };
  }

  function K2() {
    const b = ri(1, 4);
    const m0 = ri(2, 4);
    const a = m0 * b;
    const y1 = ri(-5, 5);
    const y2 = ri(-5, 5);
    return {
      id: 'K-K2', sub: 'k-bahagi', type: 'num', ans: m0,
      q: L(`Titik <i>P</i> terletak pada paksi-<i>y</i> dan membahagi tembereng garis yang menyambungkan ${P('A', -a, y1)} dan ${P('B', b, y2)} dengan nisbah <i>AP</i> : <i>PB</i> = <i>m</i> : 1. Cari nilai <i>m</i>.`,
        `Point <i>P</i> lies on the <i>y</i>-axis and divides the line segment joining ${P('A', -a, y1)} and ${P('B', b, y2)} in the ratio <i>AP</i> : <i>PB</i> = <i>m</i> : 1. Find the value of <i>m</i>.`),
      sol: lines(L(`<i>P</i> pada paksi-<i>y</i>, maka koordinat-<i>x</i> bagi <i>P</i> ialah 0.`, `<i>P</i> is on the <i>y</i>-axis, so the <i>x</i>-coordinate of <i>P</i> is 0.`),
        `${fr('1(' + nf(-a) + ') + <i>m</i>(' + b + ')', '<i>m</i> + 1')} = 0`,
        `${nf(-a)} + ${b === 1 ? '' : b}<i>m</i> = 0`, `<i>m</i> = <b>${m0}</b>`)
    };
  }

  function K3() {
    let a;
    let b;
    let c;
    let px;
    let py;
    let opts;
    do {
      a = nz(-4, 4);
      b = nz(-4, 4);
      c = ri(-9, 9);
      px = ri(-4, 4);
      py = ri(-4, 4);
      opts = Math.abs(a) !== Math.abs(b)
        ? [eqLine(b, -a, b * px - a * py), eqLine(a, b, a * px + b * py), eqLine(b, a, b * px + a * py), eqLine(a, -b, a * px - b * py)]
        : [];
    } while (new Set(opts).size < 4 || a * px + b * py === c);
    const given = eqLine(a, b, c);
    return {
      id: 'K-K3', sub: 'k-selari', type: 'mcq',
      q: L(`Cari persamaan garis lurus yang melalui titik ${pt(px, py)} dan berserenjang dengan garis lurus ${given}.`,
        `Find the equation of the straight line that passes through the point ${pt(px, py)} and is perpendicular to the straight line ${given}.`),
      opts: mcq(opts[0], [[opts[1], 'k-selari-serenjang'], [opts[2], 'k-tanda'], [opts[3], 'k-tukar']]),
      sol: lines(L(`Kecerunan garis diberi: <i>m</i><sub>1</sub> = ${fracH(-a, b)}`, `Gradient of the given line: <i>m</i><sub>1</sub> = ${fracH(-a, b)}`),
        L(`Kecerunan garis serenjang: <i>m</i><sub>2</sub> = ${fracH(b, a)}`, `Gradient of the perpendicular line: <i>m</i><sub>2</sub> = ${fracH(b, a)}`),
        `${Y} − ${pn(py)} = ${fracH(b, a)}(${X} − ${pn(px)})`,
        `<b>${opts[0]}</b>`)
    };
  }

  function K4() {
    const v = pick([[3, 4, 5], [4, 3, 5], [6, 8, 10], [8, 6, 10], [5, 12, 13], [12, 5, 13]]);
    const a = nz(-4, 5);
    const b = v[0] * pick([1, -1]);
    const w = v[1];
    const r = v[2];
    const ans = a + w;
    return {
      id: 'K-K4', sub: 'k-lokus', type: 'num', ans: ans,
      q: L(`Titik <i>P</i> bergerak dengan keadaan jaraknya dari titik ${P('A', a, b)} sentiasa ${r} unit. Lokus <i>P</i> memotong paksi-<i>x</i> pada dua titik.<br>Cari koordinat-<i>x</i> yang <b>lebih besar</b>.`,
        `Point <i>P</i> moves such that its distance from the point ${P('A', a, b)} is always ${r} units. The locus of <i>P</i> cuts the <i>x</i>-axis at two points.<br>Find the <b>larger</b> <i>x</i>-coordinate.`),
      sol: lines(L(`Lokus: ${xm(a)}<sup>2</sup> + (${lin(1, -b, 'y')})<sup>2</sup> = ${r * r}`, `Locus: ${xm(a)}<sup>2</sup> + (${lin(1, -b, 'y')})<sup>2</sup> = ${r * r}`),
        L(`Pada paksi-<i>x</i>, ${Y} = 0: ${xm(a)}<sup>2</sup> + ${b * b} = ${r * r}`, `On the <i>x</i>-axis, ${Y} = 0: ${xm(a)}<sup>2</sup> + ${b * b} = ${r * r}`),
        `${xm(a)}<sup>2</sup> = ${w * w} &nbsp;⟹&nbsp; ${lin(1, -a)} = ±${w}`,
        L(`${X} = ${nf(a - w)} atau ${X} = <b>${nf(ans)}</b>`, `${X} = ${nf(a - w)} or ${X} = <b>${nf(ans)}</b>`))
    };
  }

  function K5() {
    const x0 = ri(-2, 2);
    const y0 = ri(-2, 2);
    const w = ri(3, 6);
    const h = ri(2, 5);
    const s = ri(0, 3);
    const t = ri(0, 2);
    const v = [[x0, y0], [x0 + w, y0], [x0 + w + s, y0 + h], [x0 + t, y0 + h]];
    const downTerms = [0, 1, 2, 3].map(function (i) { return '(' + nf(v[i][0]) + ')(' + nf(v[(i + 1) % 4][1]) + ')'; });
    const upTerms = [0, 1, 2, 3].map(function (i) { return '(' + nf(v[i][1]) + ')(' + nf(v[(i + 1) % 4][0]) + ')'; });
    const down = [0, 1, 2, 3].reduce(function (acc, i) { return acc + v[i][0] * v[(i + 1) % 4][1]; }, 0);
    const up = [0, 1, 2, 3].reduce(function (acc, i) { return acc + v[i][1] * v[(i + 1) % 4][0]; }, 0);
    const area = Math.abs(down - up) / 2;
    const names = ['A', 'B', 'C', 'D'];
    const list = v.map(function (p, i) { return P(names[i], p[0], p[1]); }).join(', ');
    const xs = function (i) { return X + '<sub>' + i + '</sub>'; };
    const ys = function (i) { return Y + '<sub>' + i + '</sub>'; };
    return {
      id: 'K-K5', sub: 'k-luas', type: 'order',
      q: L(`Bucu sebuah sisi empat mengikut tertib ialah ${list}.<br>Susun langkah untuk mencari luas sisi empat itu.`,
        `The vertices of a quadrilateral, in order, are ${list}.<br>Arrange the steps to find the area of the quadrilateral.`),
      steps: [
        L(`Luas = ${HALF}|(${xs(1)}${ys(2)} + ${xs(2)}${ys(3)} + ${xs(3)}${ys(4)} + ${xs(4)}${ys(1)}) − (${ys(1)}${xs(2)} + ${ys(2)}${xs(3)} + ${ys(3)}${xs(4)} + ${ys(4)}${xs(1)})|`,
          `Area = ${HALF}|(${xs(1)}${ys(2)} + ${xs(2)}${ys(3)} + ${xs(3)}${ys(4)} + ${xs(4)}${ys(1)}) − (${ys(1)}${xs(2)} + ${ys(2)}${xs(3)} + ${ys(3)}${xs(4)} + ${ys(4)}${xs(1)})|`),
        `= ${HALF}|[${downTerms.join(' + ')}] − [${upTerms.join(' + ')}]|`,
        `= ${HALF}|${nf(down)} − (${nf(up)})|`,
        `= ${HALF} × ${nf(Math.abs(down - up))}`,
        L(`= ${nf(area)} unit<sup>2</sup>`, `= ${nf(area)} units<sup>2</sup>`)
      ]
    };
  }

  function K6() {
    const perp = Math.random() < 0.5;
    let a;
    let m;
    let k;
    if (perp) {
      a = ri(2, 5);
      m = nz(-3, 3);
      k = a * m;
    } else {
      m = pick([1, 2, 3, -1, -2, -3]);
      a = Math.abs(m) * ri(1, 3);
      if (a === 1) {
        a = 2;
        m = pick([1, 2, -1, -2]);
      }
      k = -a / m;
    }
    const c = ri(1, 9);
    const d = nz(-6, 6);
    const first = (a === 1 ? '' : a) + X + ' + <i>k</i>' + Y + ' = ' + c;
    return {
      id: 'K-K6', sub: 'k-selari', type: 'num', ans: k,
      q: L(`Garis lurus ${first} ${perp ? 'berserenjang' : 'selari'} dengan garis lurus ${Y} = ${lin(m, d)}. Cari nilai <i>k</i>.`,
        `The straight line ${first} is ${perp ? 'perpendicular' : 'parallel'} to the straight line ${Y} = ${lin(m, d)}. Find the value of <i>k</i>.`),
      sol: perp
        ? lines(L(`Kecerunan garis pertama = −${fr(a, '<i>k</i>')}`, `Gradient of the first line = −${fr(a, '<i>k</i>')}`),
          `(−${fr(a, '<i>k</i>')})(${nf(m)}) = −1`, `<i>k</i> = ${a} × ${pn(m)} = <b>${nf(k)}</b>`)
        : lines(L(`Kecerunan garis pertama = −${fr(a, '<i>k</i>')}`, `Gradient of the first line = −${fr(a, '<i>k</i>')}`),
          `−${fr(a, '<i>k</i>')} = ${nf(m)}`, `<i>k</i> = −${fr(a, pn(m))} = <b>${nf(k)}</b>`)
    };
  }

  registerTopic('T4B7', {
    subs: {
      'k-bahagi': L('Pembahagi tembereng garis', 'Divisor of a line segment'),
      'k-garis': L('Kecerunan dan persamaan garis lurus', 'Gradient and equation of a straight line'),
      'k-selari': L('Garis selari dan garis serenjang', 'Parallel and perpendicular lines'),
      'k-luas': L('Luas poligon', 'Area of polygons'),
      'k-lokus': L('Persamaan lokus', 'Equation of a locus')
    },
    errs: {
      'k-tolak': L('Menolak koordinat, bukan menambah, untuk titik tengah', 'Subtracted the coordinates instead of adding for the midpoint'),
      'k-lupa-bahagi': L('Lupa membahagi dengan 2', 'Forgot to divide by 2'),
      'k-tukar': L('Koordinat atau pekali x dan y tertukar', 'Swapped the x and y coordinates or coefficients'),
      'k-nisbah-terbalik': L('Nisbah m : n digunakan secara terbalik', 'Ratio m : n used the wrong way round'),
      'k-titik-tengah': L('Menggunakan titik tengah walaupun nisbah bukan 1 : 1', 'Used the midpoint although the ratio is not 1 : 1'),
      'k-tanda': L('Kesilapan tanda (+/−)', 'Sign error (+/−)'),
      'k-selari-serenjang': L('Garis selari diberi, bukan garis serenjang', 'Gave a parallel line instead of a perpendicular line')
    },
    levels: [
      [A1, A2, A3, A4, A5, A6],
      [S1, S2, S3, S4, S5, S6],
      [K1, K2, K3, K4, K5, K6]
    ]
  });
})();
