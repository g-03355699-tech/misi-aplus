'use strict';
/* =====================================================================
   Bank soalan: Tingkatan 5 Bab 3 - Pengamiran (Integration)
   ===================================================================== */
(function () {
  const X = '<i>x</i>';
  const Y = '<i>y</i>';
  const DX = ' d<i>x</i>';
  const C = ' + <i>c</i>';
  const PI = 'π';
  const FX = '<i>f</i>(<i>x</i>)';
  const INT = intH();
  const linPow = function (a, b, n) { return '(' + lin(a, b) + ')<sup>' + n + '</sup>'; };

  /* ------------------------- ARAS 1: ASAS ------------------------- */

  function A1() {
    const n = ri(2, 4);
    const m = ri(1, 4);
    const a = m * (n + 1);
    return {
      id: 'G-A1', sub: 'g-tak-tentu', type: 'mcq',
      q: L(`Cari ${INT} ${pterms([[a, n]])}${DX}.`, `Find ${INT} ${pterms([[a, n]])}${DX}.`),
      opts: mcq(pterms([[m, n + 1]]) + C, [
        [pterms([[a * n, n - 1]]) + C, 'g-beza'],
        [pterms([[a, n + 1]]) + C, 'g-lupa-bahagi'],
        [pterms([[m, n + 1]]), 'g-lupa-c']
      ]),
      sol: lines(`${INT} <i>a</i>${X}<sup><i>n</i></sup>${DX} = ${fr('<i>a</i>' + X + '<sup><i>n</i> + 1</sup>', '<i>n</i> + 1')}${C}`,
        `${INT} ${pterms([[a, n]])}${DX} = ${fr(pterms([[a, n + 1]]), n + 1)}${C}`,
        `= <b>${pterms([[m, n + 1]])}${C}</b>`)
    };
  }

  function A2() {
    const a = ri(1, 4);
    const p = ri(0, 2);
    const q = ri(p + 1, 5);
    const ans = a * (q * q - p * p);
    return {
      id: 'G-A2', sub: 'g-tentu', type: 'num', ans: ans,
      q: L(`Cari nilai ${intH(p, q)} ${2 * a}${X}${DX}.`, `Find the value of ${intH(p, q)} ${2 * a}${X}${DX}.`),
      sol: lines(`${intH(p, q)} ${2 * a}${X}${DX} = ${evalBr(pterms([[a, 2]]), p, q)}`,
        `= ${a === 1 ? '' : a}(${q})<sup>2</sup> − ${a === 1 ? '' : a}(${p})<sup>2</sup>`,
        `= ${a * q * q} − ${a * p * p} = <b>${ans}</b>`)
    };
  }

  function A3() {
    const m = ri(1, 4);
    const a = 2 * m;
    const b = nz(-6, 6);
    return {
      id: 'G-A3', sub: 'g-tak-tentu', type: 'mcq',
      q: L(`Cari ${INT} (${lin(a, b)})${DX}.`, `Find ${INT} (${lin(a, b)})${DX}.`),
      opts: mcq(poly([m, b, 0]) + C, [
        [a + C, 'g-beza'],
        [pterms([[m, 2], [b, 0]]) + C, 'g-pemalar'],
        [poly([a, b, 0]) + C, 'g-lupa-bahagi']
      ]),
      sol: lines(`${INT} (${lin(a, b)})${DX} = ${fr(a + xp(2), 2)}${sg(b)}${X}${C}`,
        `= <b>${poly([m, b, 0])}${C}</b>`)
    };
  }

  function A4() {
    const a = ri(1, 3);
    const p = ri(0, 2);
    const q = ri(p + 1, 4);
    const ans = a * (q * q * q - p * p * p);
    return {
      id: 'G-A4', sub: 'g-tentu', type: 'num', ans: ans,
      q: L(`Cari nilai ${intH(p, q)} ${3 * a}${xp(2)}${DX}.`, `Find the value of ${intH(p, q)} ${3 * a}${xp(2)}${DX}.`),
      sol: lines(`${intH(p, q)} ${3 * a}${xp(2)}${DX} = ${evalBr(pterms([[a, 3]]), p, q)}`,
        `= ${a === 1 ? '' : a}(${q})<sup>3</sup> − ${a === 1 ? '' : a}(${p})<sup>3</sup>`,
        `= ${a * q * q * q} − ${a * p * p * p} = <b>${ans}</b>`)
    };
  }

  function A5() {
    const pool = [
      [`${INT} 1${DX}`, `${X}${C}`],
      [`${INT} 2${X}${DX}`, `${xp(2)}${C}`],
      [`${INT} 3${xp(2)}${DX}`, `${xp(3)}${C}`],
      [`${INT} ${X}${DX}`, `${fr(xp(2), 2)}${C}`],
      [`${INT} 4${xp(3)}${DX}`, `${xp(4)}${C}`],
      [`${INT} 6${X}${DX}`, `3${xp(2)}${C}`],
      [`${INT} ${xp(2)}${DX}`, `${fr(xp(3), 3)}${C}`]
    ];
    return {
      id: 'G-A5', sub: 'g-tak-tentu', type: 'match',
      q: L('Padankan setiap kamiran dengan hasilnya.', 'Match each integral with its result.'),
      pairs: shuffle(pool).slice(0, 4)
    };
  }

  function A6() {
    const a = ri(0, 3);
    const b = ri(a + 1, 7);
    const m = nz(-8, 9);
    const k = ri(2, 5);
    const ans = -k * m;
    return {
      id: 'G-A6', sub: 'g-tentu', type: 'num', ans: ans,
      q: L(`Diberi ${intH(a, b)} ${FX}${DX} = ${nf(m)}. Cari nilai ${intH(b, a)} ${k}${FX}${DX}.`,
        `Given ${intH(a, b)} ${FX}${DX} = ${nf(m)}. Find the value of ${intH(b, a)} ${k}${FX}${DX}.`),
      sol: lines(`${intH(b, a)} ${k}${FX}${DX} = ${k}${intH(b, a)} ${FX}${DX}`,
        `= −${k}${intH(a, b)} ${FX}${DX}`,
        `= −${k}(${nf(m)}) = <b>${nf(ans)}</b>`)
    };
  }

  /* ----------------------- ARAS 2: SEDERHANA ----------------------- */

  function S1() {
    const a = ri(2, 4);
    const b = nz(-5, 5);
    const n = ri(2, 4);
    return {
      id: 'G-S1', sub: 'g-tak-tentu', type: 'mcq',
      q: L(`Cari ${INT} ${linPow(a, b, n)}${DX}.`, `Find ${INT} ${linPow(a, b, n)}${DX}.`),
      opts: mcq(fr(linPow(a, b, n + 1), a * (n + 1)) + C, [
        [fr(linPow(a, b, n + 1), n + 1) + C, 'g-rantai'],
        [fr(a + linPow(a, b, n + 1), n + 1) + C, 'g-rantai'],
        [n * a + (n === 2 ? '(' + lin(a, b) + ')' : linPow(a, b, n - 1)) + C, 'g-beza']
      ]),
      sol: lines(`${INT} (<i>ax</i> + <i>b</i>)<sup><i>n</i></sup>${DX} = ${fr('(<i>ax</i> + <i>b</i>)<sup><i>n</i> + 1</sup>', '<i>a</i>(<i>n</i> + 1)')}${C}`,
        `${INT} ${linPow(a, b, n)}${DX} = ${fr(linPow(a, b, n + 1), a + '(' + (n + 1) + ')')}${C}`,
        `= <b>${fr(linPow(a, b, n + 1), a * (n + 1))}${C}</b>`)
    };
  }

  function S2() {
    const m = nz(-3, 3);
    const a = 2 * m;
    const b = nz(-5, 5);
    const p = nz(-2, 3);
    const q = ri(-5, 8);
    let r;
    do {
      r = ri(-3, 4);
    } while (r === p);
    const c = q - m * p * p - b * p;
    const ans = m * r * r + b * r + c;
    return {
      id: 'G-S2', sub: 'g-pers', type: 'num', ans: ans,
      q: L(`Fungsi kecerunan suatu lengkung ialah ${DYDX} = ${lin(a, b)}. Lengkung itu melalui titik (${nf(p)}, ${nf(q)}).<br>Cari nilai ${Y} apabila ${X} = ${nf(r)}.`,
        `The gradient function of a curve is ${DYDX} = ${lin(a, b)}. The curve passes through the point (${nf(p)}, ${nf(q)}).<br>Find the value of ${Y} when ${X} = ${nf(r)}.`),
      sol: lines(`${Y} = ${INT} (${lin(a, b)})${DX} = ${poly([m, b, 0])}${C}`,
        L(`Ganti (${nf(p)}, ${nf(q)}): ${nf(q)} = ${nf(m * p * p + b * p)} + <i>c</i> &nbsp;⟹&nbsp; <i>c</i> = ${nf(c)}`,
          `Substitute (${nf(p)}, ${nf(q)}): ${nf(q)} = ${nf(m * p * p + b * p)} + <i>c</i> &nbsp;⟹&nbsp; <i>c</i> = ${nf(c)}`),
        `${Y} = ${poly([m, b, c])}`,
        L(`Apabila ${X} = ${nf(r)}: ${Y} = <b>${nf(ans)}</b>`, `When ${X} = ${nf(r)}: ${Y} = <b>${nf(ans)}</b>`))
    };
  }

  function S3() {
    const a = ri(1, 2);
    const b = ri(0, 4);
    const p = ri(0, 2);
    const q = p + ri(1, 3);
    const ans = a * (q * q * q - p * p * p) + b * (q - p);
    const curve = pterms([[3 * a, 2], [b, 0]]);
    const anti = pterms([[a, 3], [b, 1]]);
    return {
      id: 'G-S3', sub: 'g-luas', type: 'num', ans: ans,
      q: L(`Cari luas rantau yang dibatasi oleh lengkung ${Y} = ${curve}, paksi-<i>x</i>, garis ${X} = ${p} dan garis ${X} = ${q}.`,
        `Find the area of the region bounded by the curve ${Y} = ${curve}, the <i>x</i>-axis, the line ${X} = ${p} and the line ${X} = ${q}.`),
      sol: lines(L(`Luas = ${intH(p, q)} (${curve})${DX}`, `Area = ${intH(p, q)} (${curve})${DX}`),
        `= ${evalBr(anti, p, q)}`,
        `= ${nf(a * q * q * q + b * q)} − ${nf(a * p * p * p + b * p)}`,
        L(`= <b>${ans} unit<sup>2</sup></b>`, `= <b>${ans} units<sup>2</sup></b>`))
    };
  }

  function S4() {
    const a = ri(0, 3);
    const b = ri(a + 1, 7);
    const m = nz(-6, 9);
    const k = nz(-4, 5);
    const ans = m + k * (b - a);
    return {
      id: 'G-S4', sub: 'g-tentu', type: 'num', ans: ans,
      q: L(`Diberi ${intH(a, b)} ${FX}${DX} = ${nf(m)}. Cari nilai ${intH(a, b)} [${FX}${sg(k)}]${DX}.`,
        `Given ${intH(a, b)} ${FX}${DX} = ${nf(m)}. Find the value of ${intH(a, b)} [${FX}${sg(k)}]${DX}.`),
      sol: lines(`${intH(a, b)} [${FX}${sg(k)}]${DX} = ${intH(a, b)} ${FX}${DX} + ${intH(a, b)} ${pn(k)}${DX}`,
        `= ${nf(m)} + ${evalBr(nf(k) + X, a, b)}`,
        `= ${nf(m)} + ${pn(k)}(${b} − ${a}) = <b>${nf(ans)}</b>`)
    };
  }

  function S5() {
    const a = pick([2, 3, 4, 6]);
    const cube = a * a * a;
    const curve = a + X + ' − ' + xp(2);
    return {
      id: 'G-S5', sub: 'g-luas', type: 'order',
      q: L(`Susun langkah untuk mencari luas rantau yang dibatasi oleh lengkung ${Y} = ${curve} dan paksi-<i>x</i>.`,
        `Arrange the steps to find the area of the region bounded by the curve ${Y} = ${curve} and the <i>x</i>-axis.`),
      steps: [
        L(`Pintasan-<i>x</i>: ${curve} = 0, maka ${X} = 0 atau ${X} = ${a}`, `<i>x</i>-intercepts: ${curve} = 0, so ${X} = 0 or ${X} = ${a}`),
        L(`Luas = ${intH(0, a)} (${curve})${DX}`, `Area = ${intH(0, a)} (${curve})${DX}`),
        `= ${evalBr(fr(a + xp(2), 2) + ' − ' + fr(xp(3), 3), 0, a)}`,
        `= (${fracH(cube, 2)} − ${fracH(cube, 3)}) − 0`,
        L(`= ${fracH(cube, 6)} unit<sup>2</sup>`, `= ${fracH(cube, 6)} units<sup>2</sup>`)
      ]
    };
  }

  function S6() {
    const k = ri(1, 3);
    const h = pick([3, 6]);
    const vol = k * k * h * h * h / 3;
    const line = (k === 1 ? '' : k) + X;
    return {
      id: 'G-S6', sub: 'g-isipadu', type: 'mcq',
      q: L(`Rantau yang dibatasi oleh garis ${Y} = ${line}, paksi-<i>x</i> dan garis ${X} = ${h} dikisarkan melalui 360° pada paksi-<i>x</i>.<br>Cari isi padu kisaran dalam sebutan ${PI}.`,
        `The region bounded by the line ${Y} = ${line}, the <i>x</i>-axis and the line ${X} = ${h} is revolved through 360° about the <i>x</i>-axis.<br>Find the volume of revolution in terms of ${PI}.`),
      opts: mcq(nf(vol) + PI, [
        [nf(k * h * h / 2) + PI, 'g-isipadu-kuasa'],
        [nf(vol), 'g-lupa-pi'],
        [nf(k * k * h * h * h) + PI, 'g-lupa-bahagi']
      ]),
      sol: lines(`<i>V</i> = ${PI}${intH(0, h)} ${Y}<sup>2</sup>${DX} = ${PI}${intH(0, h)} ${k === 1 ? '' : k * k}${xp(2)}${DX}`,
        `= ${PI}${evalBr(fr((k === 1 ? '' : k * k) + xp(3), 3), 0, h)}`,
        `= ${PI}(${fr((k === 1 ? '' : k * k) + '(' + h + ')<sup>3</sup>', 3)} − 0) = <b>${nf(vol)}${PI}</b>`)
    };
  }

  /* ------------------------- ARAS 3: KBAT ------------------------- */

  function K1() {
    const m = pick([3, 6, 9]);
    const c = ri(0, 5);
    const ans = m * m * m / 6;
    const curve = pterms([[1, 2], [c, 0]]);
    const line = lin(m, c);
    return {
      id: 'G-K1', sub: 'g-luas', type: 'num', ans: ans,
      q: L(`Cari luas rantau yang dibatasi oleh lengkung ${Y} = ${curve} dan garis lurus ${Y} = ${line}.`,
        `Find the area of the region bounded by the curve ${Y} = ${curve} and the straight line ${Y} = ${line}.`),
      sol: lines(L(`Titik persilangan: ${curve} = ${line} &nbsp;⟹&nbsp; ${X} = 0 atau ${X} = ${m}`,
        `Points of intersection: ${curve} = ${line} &nbsp;⟹&nbsp; ${X} = 0 or ${X} = ${m}`),
        L(`Luas = ${intH(0, m)} [(${line}) − (${curve})]${DX} = ${intH(0, m)} (${m}${X} − ${xp(2)})${DX}`,
          `Area = ${intH(0, m)} [(${line}) − (${curve})]${DX} = ${intH(0, m)} (${m}${X} − ${xp(2)})${DX}`),
        `= ${evalBr(fr(m + xp(2), 2) + ' − ' + fr(xp(3), 3), 0, m)}`,
        `= ${fracH(m * m * m, 2)} − ${fracH(m * m * m, 3)}`,
        L(`= <b>${nf(ans)} unit<sup>2</sup></b>`, `= <b>${nf(ans)} units<sup>2</sup></b>`))
    };
  }

  function K2() {
    const p = pick([1, 2, 3, 6]);
    const k = 6 / p;
    const q = ri(-5, 8);
    const ans = q + 3 * p;
    return {
      id: 'G-K2', sub: 'g-pers', type: 'num', ans: ans,
      q: L(`Fungsi kecerunan suatu lengkung ialah <i>k</i>${X} − 6, dengan keadaan <i>k</i> ialah pemalar. Lengkung itu mempunyai titik pusingan (${p}, ${nf(q)}).<br>Cari pintasan-<i>y</i> lengkung itu.`,
        `The gradient function of a curve is <i>k</i>${X} − 6, where <i>k</i> is a constant. The curve has a turning point at (${p}, ${nf(q)}).<br>Find the <i>y</i>-intercept of the curve.`),
      sol: lines(L(`Pada titik pusingan, ${DYDX} = 0: <i>k</i>(${p}) − 6 = 0 &nbsp;⟹&nbsp; <i>k</i> = ${k}`,
        `At the turning point, ${DYDX} = 0: <i>k</i>(${p}) − 6 = 0 &nbsp;⟹&nbsp; <i>k</i> = ${k}`),
        `${Y} = ${INT} (${lin(k, -6)})${DX} = ${fracH(k, 2) === '1' ? '' : fracH(k, 2)}${xp(2)} − 6${X}${C}`,
        L(`Ganti (${p}, ${nf(q)}): ${nf(q)} = ${nf(3 * p)} − ${6 * p} + <i>c</i>`, `Substitute (${p}, ${nf(q)}): ${nf(q)} = ${nf(3 * p)} − ${6 * p} + <i>c</i>`),
        L(`<i>c</i> = <b>${nf(ans)}</b>, iaitu pintasan-<i>y</i>.`, `<i>c</i> = <b>${nf(ans)}</b>, which is the <i>y</i>-intercept.`))
    };
  }

  function K3() {
    const c = ri(1, 3);
    const w = pick([2, 3, 4]);
    const d = c + w;
    const curve = pterms([[1, 2], [c, 0]]);
    return {
      id: 'G-K3', sub: 'g-isipadu', type: 'mcq',
      q: L(`Rantau yang dibatasi oleh lengkung ${Y} = ${curve}, paksi-<i>y</i> dan garis ${Y} = ${d} dikisarkan melalui 360° pada paksi-<i>y</i>.<br>Cari isi padu kisaran dalam sebutan ${PI}.`,
        `The region bounded by the curve ${Y} = ${curve}, the <i>y</i>-axis and the line ${Y} = ${d} is revolved through 360° about the <i>y</i>-axis.<br>Find the volume of revolution in terms of ${PI}.`),
      opts: mcq(fracH(w * w, 2) + PI, [
        [fracH(w * w * w, 3) + PI, 'g-isipadu-kuasa'],
        [fracH(w * w, 2), 'g-lupa-pi'],
        [fracH(d * d - c * c, 2) + PI, 'g-paksi']
      ]),
      sol: lines(`${xp(2)} = ${Y} − ${c}`,
        `<i>V</i> = ${PI}${intH(c, d)} ${xp(2)} d${Y} = ${PI}${intH(c, d)} (${Y} − ${c}) d${Y}`,
        `= ${PI}${evalBr(fr(Y + '<sup>2</sup>', 2) + ' − ' + (c === 1 ? '' : c) + Y, c, d)}`,
        `= ${PI}[(${fracH(d * d, 2)} − ${c * d}) − (${fracH(c * c, 2)} − ${c * c})]`,
        `= <b>${fracH(w * w, 2)}${PI}</b>`)
    };
  }

  function K4() {
    const a = ri(1, 6);
    const k0 = ri(2, 6);
    const N = k0 * k0 + a * k0;
    return {
      id: 'G-K4', sub: 'g-tentu', type: 'num', ans: k0,
      q: L(`Diberi ${intH(0, '<i>k</i>')} (${lin(2, a)})${DX} = ${N}, dengan keadaan <i>k</i> > 0. Cari nilai <i>k</i>.`,
        `Given ${intH(0, '<i>k</i>')} (${lin(2, a)})${DX} = ${N}, where <i>k</i> > 0. Find the value of <i>k</i>.`),
      sol: lines(`${evalBr(poly([1, a, 0]), 0, '<i>k</i>')} = ${N}`,
        `${poly([1, a, -N], 'k')} = 0`,
        `(<i>k</i> − ${k0})(<i>k</i> + ${k0 + a}) = 0`,
        L(`<i>k</i> > 0, maka <i>k</i> = <b>${k0}</b>`, `<i>k</i> > 0, so <i>k</i> = <b>${k0}</b>`))
    };
  }

  function K5() {
    let g;
    do {
      g = nz(-4, 6);
    } while (g === 3);
    const q = nz(-5, 6);
    const c1 = g - 3;
    const c2 = q - 1 - c1;
    return {
      id: 'G-K5', sub: 'g-pers', type: 'order',
      q: L(`Diberi ${D2YDX2} = 6${X}. Kecerunan lengkung pada ${X} = 1 ialah ${nf(g)} dan lengkung itu melalui titik (1, ${nf(q)}).<br>Susun langkah untuk mencari persamaan lengkung.`,
        `Given ${D2YDX2} = 6${X}. The gradient of the curve at ${X} = 1 is ${nf(g)} and the curve passes through the point (1, ${nf(q)}).<br>Arrange the steps to find the equation of the curve.`),
      steps: [
        `${DYDX} = ${INT} 6${X}${DX} = 3${xp(2)} + <i>c</i><sub>1</sub>`,
        L(`Apabila ${X} = 1, ${DYDX} = ${nf(g)}: 3 + <i>c</i><sub>1</sub> = ${nf(g)}, maka <i>c</i><sub>1</sub> = ${nf(c1)}`,
          `When ${X} = 1, ${DYDX} = ${nf(g)}: 3 + <i>c</i><sub>1</sub> = ${nf(g)}, so <i>c</i><sub>1</sub> = ${nf(c1)}`),
        `${Y} = ${INT} (${pterms([[3, 2], [c1, 0]])})${DX} = ${pterms([[1, 3], [c1, 1]])} + <i>c</i><sub>2</sub>`,
        L(`Ganti (1, ${nf(q)}): ${nf(1 + c1)} + <i>c</i><sub>2</sub> = ${nf(q)}, maka <i>c</i><sub>2</sub> = ${nf(c2)}`,
          `Substitute (1, ${nf(q)}): ${nf(1 + c1)} + <i>c</i><sub>2</sub> = ${nf(q)}, so <i>c</i><sub>2</sub> = ${nf(c2)}`),
        `${Y} = ${pterms([[1, 3], [c1, 1], [c2, 0]])}${c2 === 0 ? ' + 0' : ''}`
      ]
    };
  }

  function K6() {
    const v = pick([[2, 4], [3, 6], [4, 8], [6, 12]]);
    const a = v[0];
    const b = v[1];
    const below = a * a * a;                                   // semua nilai dalam perenam
    const above = 2 * b * b * b - 3 * a * b * b + a * a * a;
    const net = 2 * b * b * b - 3 * a * b * b;
    const curve = poly([1, -a, 0]);
    const anti = fr(xp(3), 3) + ' − ' + fr(a + xp(2), 2);
    return {
      id: 'G-K6', sub: 'g-luas', type: 'mcq',
      q: L(`Cari jumlah luas rantau yang dibatasi oleh lengkung ${Y} = ${curve}, paksi-<i>x</i>, garis ${X} = 0 dan garis ${X} = ${b}.`,
        `Find the total area of the regions bounded by the curve ${Y} = ${curve}, the <i>x</i>-axis, the line ${X} = 0 and the line ${X} = ${b}.`),
      opts: mcq(fracH(below + above, 6), [
        [fracH(net, 6), 'g-bawah-paksi'],
        [fracH(above, 6), 'g-separuh'],
        [fracH(below, 6), 'g-separuh']
      ]),
      sol: lines(L(`Lengkung memotong paksi-<i>x</i> pada ${X} = 0 dan ${X} = ${a}; ia berada di bawah paksi-<i>x</i> bagi 0 &lt; ${X} &lt; ${a}.`,
        `The curve cuts the <i>x</i>-axis at ${X} = 0 and ${X} = ${a}; it lies below the <i>x</i>-axis for 0 &lt; ${X} &lt; ${a}.`),
        L(`Luas<sub>1</sub> = |${evalBr(anti, 0, a)}| = |−${fracH(below, 6)}| = ${fracH(below, 6)}`,
          `Area<sub>1</sub> = |${evalBr(anti, 0, a)}| = |−${fracH(below, 6)}| = ${fracH(below, 6)}`),
        L(`Luas<sub>2</sub> = ${evalBr(anti, a, b)} = ${fracH(above, 6)}`, `Area<sub>2</sub> = ${evalBr(anti, a, b)} = ${fracH(above, 6)}`),
        L(`Jumlah luas = <b>${fracH(below + above, 6)} unit<sup>2</sup></b>`, `Total area = <b>${fracH(below + above, 6)} units<sup>2</sup></b>`))
    };
  }

  registerTopic('T5B3', {
    subs: {
      'g-tak-tentu': L('Kamiran tak tentu', 'Indefinite integrals'),
      'g-tentu': L('Kamiran tentu', 'Definite integrals'),
      'g-pers': L('Persamaan lengkung daripada fungsi kecerunan', 'Equation of a curve from its gradient function'),
      'g-luas': L('Luas rantau', 'Area of a region'),
      'g-isipadu': L('Isi padu kisaran', 'Volume of revolution')
    },
    errs: {
      'g-beza': L('Membeza, bukan mengamir', 'Differentiated instead of integrating'),
      'g-lupa-bahagi': L('Lupa membahagi dengan kuasa baharu', 'Forgot to divide by the new power'),
      'g-lupa-c': L('Lupa pemalar pengamiran + c', 'Forgot the constant of integration + c'),
      'g-pemalar': L('Sebutan pemalar tidak dikamir', 'Constant term not integrated'),
      'g-rantai': L('Tidak membahagi dengan pekali x di dalam kurungan', 'Did not divide by the coefficient of x inside the bracket'),
      'g-isipadu-kuasa': L('Kuasa dalam rumus isi padu kisaran salah', 'Wrong power in the volume of revolution formula'),
      'g-lupa-pi': L('Lupa π dalam isi padu kisaran', 'Forgot π in the volume of revolution'),
      'g-paksi': L('Kisaran pada paksi yang salah atau ungkapan tidak ditukar', 'Revolved about the wrong axis or expression not rearranged'),
      'g-bawah-paksi': L('Rantau di bawah paksi-x tidak diasingkan, jadi luas saling membatal', 'Region below the x-axis not separated, so areas cancel out'),
      'g-separuh': L('Hanya sebahagian rantau dikira', 'Only part of the region was calculated')
    },
    levels: [
      [A1, A2, A3, A4, A5, A6],
      [S1, S2, S3, S4, S5, S6],
      [K1, K2, K3, K4, K5, K6]
    ]
  });
})();
