'use strict';
/* =====================================================================
   Bank soalan: Tingkatan 5 Bab 2 - Pembezaan (Differentiation)
   Setiap penjana menghasilkan soalan dengan nombor rawak.
   ===================================================================== */
(function () {
  const X = '<i>x</i>';
  const Y = '<i>y</i>';
  const PI = 'π';

  function limH(word, a) {
    return '<span class="lim"><span>' + word + '</span><span>' + X + ' → ' + nf(a) + '</span></span>';
  }
  /* (ax + b) berkuasa n */
  function linPow(a, b, n) {
    return '(' + lin(a, b) + ')' + (n === 1 ? '' : '<sup>' + n + '</sup>');
  }
  /* ------------------------- ARAS 1: ASAS ------------------------- */

  function A1() {
    const a = ri(2, 6);
    const n = ri(3, 5);
    const b = nz(-7, 7);
    const c = ri(1, 9);
    return {
      id: 'D-A1', sub: 'beza-asas', type: 'mcq',
      q: L(`Diberi ${Y} = ${pterms([[a, n], [b, 1], [c, 0]])}, cari ${DYDX}.`,
        `Given ${Y} = ${pterms([[a, n], [b, 1], [c, 0]])}, find ${DYDX}.`),
      opts: mcq(pterms([[a * n, n - 1], [b, 0]]), [
        [pterms([[a * n, n], [b, 0]]), 'kuasa-tak-tolak'],
        [pterms([[a, n - 1], [b, 0]]), 'lupa-darab-kuasa'],
        [pterms([[a * n, n - 1], [b + c, 0]]), 'pemalar']
      ]),
      sol: lines(
        L(`Guna ${fr('d', 'd' + X)}(${'<i>a</i>'}${X}<sup><i>n</i></sup>) = <i>an</i>${X}<sup><i>n</i> − 1</sup>; pembezaan pemalar ialah 0.`,
          `Use ${fr('d', 'd' + X)}(${'<i>a</i>'}${X}<sup><i>n</i></sup>) = <i>an</i>${X}<sup><i>n</i> − 1</sup>; the derivative of a constant is 0.`),
        `${DYDX} = ${n}(${a})${xp(n - 1)}${sg(b)} + 0`,
        `${DYDX} = <b>${pterms([[a * n, n - 1], [b, 0]])}</b>`)
    };
  }

  function A2() {
    const a = ri(1, 6);
    const b = ri(1, 9);
    const top = poly([1, b - a, -a * b]);
    const bottom = lin(1, -a);
    const ans = a + b;
    const expr = fr(top, bottom);
    return {
      id: 'D-A2', sub: 'had', type: 'num', ans: ans,
      q: L(`Cari nilai bagi<br>${limH('had', a)} ${expr}`,
        `Find the value of<br>${limH('lim', a)} ${expr}`),
      sol: L(
        lines(
          `${limH('had', a)} ${expr} = ${limH('had', a)} ${fr(xm(a) + xm(-b), bottom)}`,
          `= ${limH('had', a)} ${xm(-b)}`,
          `= ${a} + ${b} = <b>${ans}</b>`),
        lines(
          `${limH('lim', a)} ${expr} = ${limH('lim', a)} ${fr(xm(a) + xm(-b), bottom)}`,
          `= ${limH('lim', a)} ${xm(-b)}`,
          `= ${a} + ${b} = <b>${ans}</b>`))
    };
  }

  function A3() {
    const a = ri(2, 5);
    const b = nz(-8, 8);
    const k = nz(-3, 4);
    const ans = 2 * a * k + b;
    return {
      id: 'D-A3', sub: 'beza-asas', type: 'num', ans: ans,
      q: L(`Diberi ${Y} = ${poly([a, b, 0])}, cari nilai ${DYDX} apabila ${X} = ${nf(k)}.`,
        `Given ${Y} = ${poly([a, b, 0])}, find the value of ${DYDX} when ${X} = ${nf(k)}.`),
      sol: lines(
        `${DYDX} = ${lin(2 * a, b)}`,
        L(`Apabila ${X} = ${nf(k)}:`, `When ${X} = ${nf(k)}:`),
        `${DYDX} = ${2 * a}(${nf(k)})${sg(b)} = <b>${nf(ans)}</b>`)
    };
  }

  function A4() {
    const a = ri(2, 6);
    const n = ri(2, 4);
    return {
      id: 'D-A4', sub: 'beza-asas', type: 'mcq',
      q: L(`Diberi ${Y} = ${fr(a, xp(n))}, cari ${DYDX}.`,
        `Given ${Y} = ${fr(a, xp(n))}, find ${DYDX}.`),
      opts: mcq('−' + fr(a * n, xp(n + 1)), [
        [fr(a * n, xp(n + 1)), 'tanda'],
        ['−' + fr(a * n, xp(n - 1)), 'indeks-negatif'],
        [fr(a, n + xp(n - 1)), 'indeks-negatif']
      ]),
      sol: lines(
        `${Y} = ${a}${xp(-n)}`,
        `${DYDX} = (−${n})(${a})${xp(-n - 1)} = ${nf(-a * n)}${xp(-n - 1)}`,
        `${DYDX} = <b>−${fr(a * n, xp(n + 1))}</b>`)
    };
  }

  function A5() {
    const pool = [
      [`${Y} = ${xp(3)}`, `3${xp(2)}`],
      [`${Y} = 3${X}`, '3'],
      [`${Y} = ${fr(1, X)}`, '−' + fr(1, xp(2))],
      [`${Y} = ${xp(2)} + 5`, `2${X}`],
      [`${Y} = 2${xp(3)}`, `6${xp(2)}`],
      [`${Y} = ${sqrtH(X)}`, fr(1, '2' + sqrtH(X))],
      [`${Y} = ${xp(4)}`, `4${xp(3)}`],
      [`${Y} = 7`, '0']
    ];
    return {
      id: 'D-A5', sub: 'beza-asas', type: 'match',
      q: L(`Padankan setiap fungsi dengan ${DYDX} yang betul.`,
        `Match each function with its correct ${DYDX}.`),
      pairs: shuffle(pool).slice(0, 4)
    };
  }

  function A6() {
    const a = ri(1, 4);
    const b = nz(-6, 6);
    const k = ri(1, 4);
    const ans = 6 * a * k + 2 * b;
    return {
      id: 'D-A6', sub: 'beza-kedua', type: 'num', ans: ans,
      q: L(`Diberi ${Y} = ${poly([a, b, 0, 0])}, cari nilai ${D2YDX2} apabila ${X} = ${k}.`,
        `Given ${Y} = ${poly([a, b, 0, 0])}, find the value of ${D2YDX2} when ${X} = ${k}.`),
      sol: lines(
        `${DYDX} = ${poly([3 * a, 2 * b, 0])}`,
        `${D2YDX2} = ${lin(6 * a, 2 * b)}`,
        L(`Apabila ${X} = ${k}: ${D2YDX2} = ${6 * a}(${k})${sg(2 * b)} = <b>${nf(ans)}</b>`,
          `When ${X} = ${k}: ${D2YDX2} = ${6 * a}(${k})${sg(2 * b)} = <b>${nf(ans)}</b>`))
    };
  }

  /* ----------------------- ARAS 2: SEDERHANA ----------------------- */

  function S1() {
    const n = ri(3, 6);
    const b = nz(-6, 6);
    let a;
    do {
      a = ri(2, 5);
    } while (a === n);
    return {
      id: 'D-S1', sub: 'beza-rantai', type: 'mcq',
      q: L(`Diberi ${Y} = ${linPow(a, b, n)}, cari ${DYDX}.`,
        `Given ${Y} = ${linPow(a, b, n)}, find ${DYDX}.`),
      opts: mcq(n * a + linPow(a, b, n - 1), [
        [n + linPow(a, b, n - 1), 'rantai-dalam'],
        [n * a + linPow(a, b, n), 'kuasa-tak-tolak'],
        [a + linPow(a, b, n - 1), 'lupa-darab-kuasa']
      ]),
      sol: lines(
        L(`Petua rantai: katakan <i>u</i> = ${lin(a, b)}, maka ${Y} = <i>u</i><sup>${n}</sup>.`,
          `Chain rule: let <i>u</i> = ${lin(a, b)}, so ${Y} = <i>u</i><sup>${n}</sup>.`),
        `${fr('d' + Y, 'd<i>u</i>')} = ${n}<i>u</i><sup>${n - 1}</sup>, &nbsp;${fr('d<i>u</i>', 'd' + X)} = ${a}`,
        `${DYDX} = ${n}${linPow(a, b, n - 1)} × ${a} = <b>${n * a}${linPow(a, b, n - 1)}</b>`)
    };
  }

  function S2() {
    const a = ri(2, 5);
    const b = nz(-6, 6);
    return {
      id: 'D-S2', sub: 'beza-rantai', type: 'mcq',
      q: L(`Diberi ${Y} = ${xp(2)}(${lin(a, b)}), cari ${DYDX}.`,
        `Given ${Y} = ${xp(2)}(${lin(a, b)}), find ${DYDX}.`),
      opts: mcq(poly([3 * a, 2 * b, 0]), [
        [poly([2 * a, 0]), 'hasil-darab'],
        [poly([a, 2 * b, 0]), 'hasil-darab'],
        [poly([2 * a + 1, 2 * b, 0]), 'rantai-dalam']
      ]),
      sol: lines(
        L(`Petua hasil darab: <i>u</i> = ${xp(2)}, <i>v</i> = ${lin(a, b)}`,
          `Product rule: <i>u</i> = ${xp(2)}, <i>v</i> = ${lin(a, b)}`),
        `${DYDX} = <i>u</i>${fr('d<i>v</i>', 'd' + X)} + <i>v</i>${fr('d<i>u</i>', 'd' + X)}`,
        `${DYDX} = ${xp(2)}(${a}) + (${lin(a, b)})(2${X})`,
        `${DYDX} = <b>${poly([3 * a, 2 * b, 0])}</b>`)
    };
  }

  function S3() {
    let a;
    let b;
    let c;
    let t;
    let m;
    do {
      a = ri(1, 4);
      c = nz(-4, 4);
      t = pick([1, -1, 2, -2]);
      m = nz(-5, 5);
      b = a * c - m * t * t;
    } while (b === 0 || Math.abs(b) > 20);
    const k = t - c;
    const yExpr = fr(lin(a, b), lin(1, c));
    return {
      id: 'D-S3', sub: 'beza-rantai', type: 'num', ans: m,
      q: L(`Diberi ${Y} = ${yExpr}, cari nilai ${DYDX} apabila ${X} = ${nf(k)}.`,
        `Given ${Y} = ${yExpr}, find the value of ${DYDX} when ${X} = ${nf(k)}.`),
      sol: lines(
        L(`Petua hasil bahagi: <i>u</i> = ${lin(a, b)}, <i>v</i> = ${lin(1, c)}`,
          `Quotient rule: <i>u</i> = ${lin(a, b)}, <i>v</i> = ${lin(1, c)}`),
        `${DYDX} = ${fr(`(${lin(1, c)})(${a}) − (${lin(a, b)})(1)`, `(${lin(1, c)})<sup>2</sup>`)} = ${fr(nf(a * c - b), `(${lin(1, c)})<sup>2</sup>`)}`,
        L(`Apabila ${X} = ${nf(k)}: ${DYDX} = ${fr(nf(a * c - b), `(${nf(t)})<sup>2</sup>`)} = <b>${nf(m)}</b>`,
          `When ${X} = ${nf(k)}: ${DYDX} = ${fr(nf(a * c - b), `(${nf(t)})<sup>2</sup>`)} = <b>${nf(m)}</b>`))
    };
  }

  function S4() {
    let a;
    let b;
    let k;
    let m;
    do {
      a = pick([1, 2, 3, -1, -2]);
      b = ri(-5, 5);
      k = pick([1, 2, 3, -1, -2]);
      m = 2 * a * k + b;
    } while (m === 0);
    const c0 = ri(-6, 6);
    const y0 = a * k * k + b * k + c0;
    const ans = y0 - m * k;
    return {
      id: 'D-S4', sub: 'tangen', type: 'num', ans: ans,
      q: L(`Persamaan tangen kepada lengkung ${Y} = ${poly([a, b, c0])} pada titik ${X} = ${nf(k)} ialah ${Y} = <i>mx</i> + <i>c</i>.<br>Cari nilai <i>c</i>.`,
        `The equation of the tangent to the curve ${Y} = ${poly([a, b, c0])} at the point where ${X} = ${nf(k)} is ${Y} = <i>mx</i> + <i>c</i>.<br>Find the value of <i>c</i>.`),
      sol: lines(
        `${DYDX} = ${lin(2 * a, b)}`,
        L(`Apabila ${X} = ${nf(k)}: <i>m</i> = ${nf(m)}, ${Y} = ${nf(y0)}`,
          `When ${X} = ${nf(k)}: <i>m</i> = ${nf(m)}, ${Y} = ${nf(y0)}`),
        `${Y} − ${pn(y0)} = ${nf(m)}(${X} − ${pn(k)})`,
        `${Y} = ${lin(m, ans)} &nbsp;⟹&nbsp; <i>c</i> = <b>${nf(ans)}</b>`)
    };
  }

  function S5() {
    let m;
    let n;
    do {
      m = ri(-3, 3);
      n = ri(-2, 4);
    } while (m >= n);
    const c = ri(-5, 5);
    const curve = poly([2, -3 * (m + n), 6 * m * n, c]);
    return {
      id: 'D-S5', sub: 'pusingan', type: 'num', ans: n,
      q: L(`Cari koordinat-<i>x</i> bagi titik minimum lengkung<br>${Y} = ${curve}`,
        `Find the <i>x</i>-coordinate of the minimum point of the curve<br>${Y} = ${curve}`),
      sol: lines(
        `${DYDX} = ${poly([6, -6 * (m + n), 6 * m * n])} = 6${xm(m)}${xm(n)}`,
        L(`Pada titik pusingan, ${DYDX} = 0: ${X} = ${nf(m)} atau ${X} = ${nf(n)}`,
          `At a turning point, ${DYDX} = 0: ${X} = ${nf(m)} or ${X} = ${nf(n)}`),
        `${D2YDX2} = ${lin(12, -6 * (m + n))}`,
        L(`Apabila ${X} = ${nf(n)}: ${D2YDX2} = ${nf(6 * (n - m))} > 0, maka titik minimum.`,
          `When ${X} = ${nf(n)}: ${D2YDX2} = ${nf(6 * (n - m))} > 0, so it is a minimum point.`),
        `${X} = <b>${nf(n)}</b>`)
    };
  }

  function S6() {
    const p = ri(1, 3);
    const c = ri(1, 9);
    const ymax = 2 * p * p * p + c;
    return {
      id: 'D-S6', sub: 'pusingan', type: 'order',
      q: L(`Susun langkah untuk mencari titik maksimum bagi lengkung<br>${Y} = ${pterms([[1, 3], [-3 * p * p, 1], [c, 0]])}`,
        `Arrange the steps to find the maximum point of the curve<br>${Y} = ${pterms([[1, 3], [-3 * p * p, 1], [c, 0]])}`),
      steps: [
        `${DYDX} = 3${xp(2)} − ${3 * p * p}`,
        L(`Pada titik pusingan: 3${xp(2)} − ${3 * p * p} = 0`,
          `At a turning point: 3${xp(2)} − ${3 * p * p} = 0`),
        L(`${X} = ${p} atau ${X} = −${p}`, `${X} = ${p} or ${X} = −${p}`),
        `${D2YDX2} = 6${X}`,
        L(`Apabila ${X} = −${p}: ${D2YDX2} = −${6 * p} &lt; 0, maka maksimum`,
          `When ${X} = −${p}: ${D2YDX2} = −${6 * p} &lt; 0, so it is a maximum`),
        L(`${Y} = ${ymax}, titik maksimum ialah (−${p}, ${ymax})`,
          `${Y} = ${ymax}, the maximum point is (−${p}, ${ymax})`)
      ]
    };
  }

  /* ------------------------- ARAS 3: KBAT ------------------------- */

  function K1() {
    const r = ri(3, 9);
    const v = ri(3, 6);
    return {
      id: 'D-K1', sub: 'kadar', type: 'mcq',
      q: L(`Jejari sebuah bulatan bertambah dengan kadar ${v} cm s<sup>−1</sup>.<br>Cari kadar perubahan luas bulatan itu, dalam cm<sup>2</sup> s<sup>−1</sup>, pada ketika jejarinya ialah ${r} cm.`,
        `The radius of a circle increases at a rate of ${v} cm s<sup>−1</sup>.<br>Find the rate of change of the area of the circle, in cm<sup>2</sup> s<sup>−1</sup>, at the instant its radius is ${r} cm.`),
      opts: mcq(2 * r * v + PI, [
        [r * r * v + PI, 'tidak-beza'],
        [2 * r + PI, 'lupa-kadar'],
        [r * v + PI, 'lupa-darab-kuasa']
      ]),
      sol: lines(
        `<i>A</i> = ${PI}<i>r</i><sup>2</sup> &nbsp;⟹&nbsp; ${fr('d<i>A</i>', 'd<i>r</i>')} = 2${PI}<i>r</i>`,
        `${fr('d<i>A</i>', 'd<i>t</i>')} = ${fr('d<i>A</i>', 'd<i>r</i>')} × ${fr('d<i>r</i>', 'd<i>t</i>')}`,
        `${fr('d<i>A</i>', 'd<i>t</i>')} = 2${PI}(${r}) × ${v} = <b>${2 * r * v}${PI}</b>`)
    };
  }

  function K2() {
    const a = ri(2, 4);
    const b = ri(1, 5);
    const k = ri(2, 5);
    const dx = pick([0.01, 0.02, 0.03, -0.01, -0.02]);
    const g = 2 * a * k + b;
    const ans = Math.round(g * dx * 10000) / 10000;
    const xNew = Math.round((k + dx) * 100) / 100;
    return {
      id: 'D-K2', sub: 'kadar', type: 'num', ans: ans, tol: 0.002,
      q: L(`Diberi ${Y} = ${poly([a, b, 0])}. Dengan menggunakan pembezaan, cari perubahan kecil hampir bagi ${Y} apabila ${X} berubah daripada ${k} kepada ${xNew}.`,
        `Given ${Y} = ${poly([a, b, 0])}. Using differentiation, find the approximate small change in ${Y} when ${X} changes from ${k} to ${xNew}.`),
      sol: lines(
        `δ${X} = ${xNew} − ${k} = ${nf(dx)}`,
        L(`${DYDX} = ${lin(2 * a, b)}; apabila ${X} = ${k}, ${DYDX} = ${g}`,
          `${DYDX} = ${lin(2 * a, b)}; when ${X} = ${k}, ${DYDX} = ${g}`),
        `δ${Y} ≈ ${DYDX} × δ${X} = ${g} × ${pn(dx)} = <b>${nf(ans)}</b>`)
    };
  }

  function K3() {
    const len = pick([20, 24, 32, 40, 48, 60, 80]);
    const ans = len * len / 8;
    return {
      id: 'D-K3', sub: 'pusingan', type: 'num', ans: ans,
      q: L(`Pagar sepanjang ${len} m digunakan untuk memagar tiga sisi sebuah kawasan berbentuk segi empat tepat. Sisi keempat ialah dinding sedia ada.<br>Cari luas maksimum, dalam m<sup>2</sup>, kawasan itu.`,
        `A fence of length ${len} m is used to enclose three sides of a rectangular region. The fourth side is an existing wall.<br>Find the maximum area, in m<sup>2</sup>, of the region.`),
      sol: lines(
        L(`Katakan lebar = ${X} m, maka panjang = (${len} − 2${X}) m.`,
          `Let the width be ${X} m, so the length is (${len} − 2${X}) m.`),
        `<i>A</i> = ${X}(${len} − 2${X}) = ${len}${X} − 2${xp(2)}`,
        `${fr('d<i>A</i>', 'd' + X)} = ${len} − 4${X} = 0 &nbsp;⟹&nbsp; ${X} = ${len / 4}`,
        L(`${fr('d<sup>2</sup><i>A</i>', 'd' + X + '<sup>2</sup>')} = −4 &lt; 0, maka maksimum.`,
          `${fr('d<sup>2</sup><i>A</i>', 'd' + X + '<sup>2</sup>')} = −4 &lt; 0, so it is a maximum.`),
        `<i>A</i> = ${len / 4}(${len} − ${len / 2}) = <b>${ans}</b>`)
    };
  }

  function K4() {
    const p = nz(-4, 4);
    const t = pick([2, 3, 4, -1, -2]);
    const g = 2 * p * (1 - t);
    const q = -2 * p * t;
    return {
      id: 'D-K4', sub: 'pusingan', type: 'num', ans: q,
      q: L(`Lengkung ${Y} = <i>p</i>${xp(2)} + <i>q</i>${X} mempunyai kecerunan ${nf(g)} pada ${X} = 1 dan titik pusingan pada ${X} = ${nf(t)}.<br>Cari nilai <i>q</i>.`,
        `The curve ${Y} = <i>p</i>${xp(2)} + <i>q</i>${X} has a gradient of ${nf(g)} at ${X} = 1 and a turning point at ${X} = ${nf(t)}.<br>Find the value of <i>q</i>.`),
      sol: lines(
        `${DYDX} = 2<i>p</i>${X} + <i>q</i>`,
        `${X} = 1: &nbsp;2<i>p</i> + <i>q</i> = ${nf(g)} &nbsp;…(1)`,
        `${X} = ${nf(t)}: &nbsp;${nf(2 * t)}<i>p</i> + <i>q</i> = 0 &nbsp;…(2)`,
        `(1) − (2): &nbsp;${nf(2 - 2 * t)}<i>p</i> = ${nf(g)} &nbsp;⟹&nbsp; <i>p</i> = ${nf(p)}`,
        `<i>q</i> = ${nf(g)} − 2(${nf(p)}) = <b>${nf(q)}</b>`)
    };
  }

  function K5() {
    const r = ri(2, 5);
    const m = pick([2, 3, 5]);
    const rate = 4 * r * r * m;
    const dVdt = fr('d<i>V</i>', 'd<i>t</i>');
    const dVdr = fr('d<i>V</i>', 'd<i>r</i>');
    const drdt = fr('d<i>r</i>', 'd<i>t</i>');
    return {
      id: 'D-K5', sub: 'kadar', type: 'order',
      q: L(`Isi padu sebuah belon berbentuk sfera bertambah dengan kadar ${rate}${PI} cm<sup>3</sup> s<sup>−1</sup>.<br>Susun langkah untuk mencari kadar perubahan jejari pada ketika jejarinya ialah ${r} cm.`,
        `The volume of a spherical balloon increases at a rate of ${rate}${PI} cm<sup>3</sup> s<sup>−1</sup>.<br>Arrange the steps to find the rate of change of the radius at the instant its radius is ${r} cm.`),
      steps: [
        `<i>V</i> = ${fr(4, 3)}${PI}<i>r</i><sup>3</sup>`,
        `${dVdr} = 4${PI}<i>r</i><sup>2</sup>`,
        `${dVdt} = ${dVdr} × ${drdt}`,
        `${rate}${PI} = 4${PI}(${r})<sup>2</sup> × ${drdt}`,
        `${drdt} = ${fr(rate + PI, 4 * r * r + PI)} = ${m} cm s<sup>−1</sup>`
      ]
    };
  }

  function K6() {
    const k = ri(2, 7);
    return {
      id: 'D-K6', sub: 'pusingan', type: 'mcq',
      q: L(`Diberi ${Y} = ${X} + ${fr(k * k, X)} dengan keadaan ${X} > 0.<br>Cari nilai minimum bagi ${Y}.`,
        `Given ${Y} = ${X} + ${fr(k * k, X)} where ${X} > 0.<br>Find the minimum value of ${Y}.`),
      opts: mcq(nf(2 * k), [
        [nf(k), 'x-vs-y'],
        [nf(-2 * k), 'syarat'],
        [nf(k * k + 1), 'tidak-beza']
      ]),
      sol: lines(
        `${DYDX} = 1 − ${fr(k * k, xp(2))} = 0 &nbsp;⟹&nbsp; ${xp(2)} = ${k * k}`,
        L(`${X} > 0, maka ${X} = ${k}`, `${X} > 0, so ${X} = ${k}`),
        L(`${D2YDX2} = ${fr(2 * k * k, xp(3))} > 0, maka minimum.`,
          `${D2YDX2} = ${fr(2 * k * k, xp(3))} > 0, so it is a minimum.`),
        `${Y} = ${k} + ${fr(k * k, k)} = <b>${2 * k}</b>`)
    };
  }

  registerTopic('T5B2', {
    subs: {
      'had': L('Had dan hubungannya dengan pembezaan', 'Limits and their relation to differentiation'),
      'beza-asas': L('Pembezaan peringkat pertama (rumus asas)', 'First derivative (basic rule)'),
      'beza-rantai': L('Petua rantai, hasil darab dan hasil bahagi', 'Chain, product and quotient rules'),
      'beza-kedua': L('Pembezaan peringkat kedua', 'Second derivative'),
      'tangen': L('Tangen dan normal', 'Tangent and normal'),
      'pusingan': L('Titik pusingan, maksimum dan minimum', 'Turning points, maximum and minimum'),
      'kadar': L('Kadar perubahan dan perubahan kecil', 'Rates of change and small changes')
    },
    errs: {
      'kuasa-tak-tolak': L('Kuasa tidak dikurangkan 1 selepas membeza', 'Power not reduced by 1 after differentiating'),
      'lupa-darab-kuasa': L('Lupa mendarab dengan kuasa', 'Forgot to multiply by the power'),
      'pemalar': L('Pemalar tidak dijadikan sifar', 'Constant not differentiated to zero'),
      'tanda': L('Kesilapan tanda (+/−)', 'Sign error (+/−)'),
      'indeks-negatif': L('Indeks negatif tidak diurus dengan betul', 'Negative index handled wrongly'),
      'rantai-dalam': L('Lupa mendarab dengan pembezaan fungsi di dalam kurungan', 'Forgot to multiply by the derivative of the inner function'),
      'hasil-darab': L('Petua hasil darab tidak digunakan dengan betul', 'Product rule applied wrongly'),
      'tidak-beza': L('Menggantikan nilai tanpa membeza', 'Substituted values without differentiating'),
      'lupa-kadar': L('Lupa mendarab dengan kadar perubahan yang diberi', 'Forgot to multiply by the given rate of change'),
      'x-vs-y': L('Memberi nilai x, bukan nilai y yang diminta', 'Gave the x value instead of the requested y value'),
      'syarat': L('Mengabaikan syarat yang diberi dalam soalan', 'Ignored the condition given in the question')
    },
    levels: [
      [A1, A2, A3, A4, A5, A6],
      [S1, S2, S3, S4, S5, S6],
      [K1, K2, K3, K4, K5, K6]
    ]
  });
})();
