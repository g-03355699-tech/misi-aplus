'use strict';
/* =====================================================================
   Bank soalan: Tingkatan 4 Bab 2 - Fungsi Kuadratik (Quadratic Functions)
   ===================================================================== */
(function () {
  const X = '<i>x</i>';
  const FX = '<i>f</i>(<i>x</i>)';
  const AL = '<i>α</i>';
  const BE = '<i>β</i>';
  const DISC = '<i>b</i><sup>2</sup> − 4<i>ac</i>';

  /* Dua punca integer berbeza, bukan sifar, dengan hasil tambah bukan sifar. */
  function twoRoots() {
    let p;
    let q;
    do {
      p = nz(-6, 6);
      q = nz(-5, 7);
    } while (p >= q || p + q === 0);
    return { p: p, q: q };
  }
  /* Bentuk verteks a(x + h)² + k sebagai HTML. */
  function vertexForm(a, h, k) {
    const lead = a === 1 ? '' : a === -1 ? '−' : nf(a);
    return lead + xm(-h) + '<sup>2</sup>' + (k ? sg(k) : '');
  }

  /* ------------------------- ARAS 1: ASAS ------------------------- */

  function A1() {
    const r = twoRoots();
    const eq = poly([1, -(r.p + r.q), r.p * r.q]);
    return {
      id: 'Q-A1', sub: 'q-punca', type: 'num', ans: r.q,
      q: L(`Selesaikan ${eq} = 0.<br>Nyatakan punca yang <b>lebih besar</b>.`,
        `Solve ${eq} = 0.<br>State the <b>larger</b> root.`),
      sol: lines(`${xm(r.p)}${xm(r.q)} = 0`,
        L(`${X} = ${nf(r.p)} &nbsp;atau&nbsp; ${X} = ${nf(r.q)}`, `${X} = ${nf(r.p)} &nbsp;or&nbsp; ${X} = ${nf(r.q)}`),
        L(`Punca yang lebih besar ialah <b>${nf(r.q)}</b>.`, `The larger root is <b>${nf(r.q)}</b>.`))
    };
  }

  function A2() {
    let a;
    let b;
    let c;
    do {
      a = ri(1, 3);
      b = nz(-9, 9);
      c = nz(-9, 9);
    } while (Math.abs(b) === Math.abs(c));
    const eq = poly([a, b, c]);
    return {
      id: 'Q-A2', sub: 'q-hts', type: 'mcq',
      q: L(`Diberi ${AL} dan ${BE} ialah punca bagi persamaan ${eq} = 0. Cari nilai ${AL} + ${BE}.`,
        `Given that ${AL} and ${BE} are the roots of the equation ${eq} = 0. Find the value of ${AL} + ${BE}.`),
      opts: mcq(fracH(-b, a), [
        [fracH(b, a), 'q-tanda'],
        [fracH(c, a), 'q-htp-hdp'],
        [fracH(-c, a), 'q-htp-hdp']
      ]),
      sol: lines(L(`Hasil tambah punca = −${fr('<i>b</i>', '<i>a</i>')}`, `Sum of roots = −${fr('<i>b</i>', '<i>a</i>')}`),
        `${AL} + ${BE} = −${fr(pn(b), a)} = <b>${fracH(-b, a)}</b>`)
    };
  }

  function A3() {
    const a = ri(1, 4);
    const b = nz(-7, 7);
    const c = nz(-6, 6);
    const ans = b * b - 4 * a * c;
    return {
      id: 'Q-A3', sub: 'q-pembezalayan', type: 'num', ans: ans,
      q: L(`Cari nilai pembezalayan, ${DISC}, bagi persamaan<br>${poly([a, b, c])} = 0`,
        `Find the value of the discriminant, ${DISC}, of the equation<br>${poly([a, b, c])} = 0`),
      sol: lines(`<i>a</i> = ${a}, <i>b</i> = ${nf(b)}, <i>c</i> = ${nf(c)}`,
        `${DISC} = (${nf(b)})<sup>2</sup> − 4(${a})(${nf(c)}) = ${b * b}${sg(-4 * a * c)} = <b>${nf(ans)}</b>`)
    };
  }

  function A4() {
    let h;
    let k;
    do {
      h = nz(-6, 6);
      k = nz(-9, 9);
    } while (Math.abs(h) === Math.abs(k));
    const a = pick([1, 2, 3, -1, -2]);
    const pt = function (x, y) { return '(' + nf(x) + ', ' + nf(y) + ')'; };
    return {
      id: 'Q-A4', sub: 'q-verteks', type: 'mcq',
      q: L(`Nyatakan koordinat titik ${a > 0 ? 'minimum' : 'maksimum'} bagi graf<br>${FX} = ${vertexForm(a, -h, k)}`,
        `State the coordinates of the ${a > 0 ? 'minimum' : 'maximum'} point of the graph<br>${FX} = ${vertexForm(a, -h, k)}`),
      opts: mcq(pt(h, k), [
        [pt(-h, k), 'q-tanda-h'],
        [pt(k, h), 'q-tukar'],
        [pt(h, -k), 'q-tanda']
      ]),
      sol: lines(L(`Bentuk verteks: ${FX} = <i>a</i>(${X} − <i>h</i>)<sup>2</sup> + <i>k</i> mempunyai verteks (<i>h</i>, <i>k</i>).`,
        `Vertex form: ${FX} = <i>a</i>(${X} − <i>h</i>)<sup>2</sup> + <i>k</i> has vertex (<i>h</i>, <i>k</i>).`),
        `${xm(h)} = 0 &nbsp;⟹&nbsp; ${X} = ${nf(h)}`,
        L(`Titik ${a > 0 ? 'minimum' : 'maksimum'}: <b>${pt(h, k)}</b>`, `${a > 0 ? 'Minimum' : 'Maximum'} point: <b>${pt(h, k)}</b>`))
    };
  }

  function A5() {
    const pool = [
      [`${DISC} > 0`, L('Dua punca nyata yang berbeza', 'Two different real roots')],
      [`${DISC} = 0`, L('Dua punca nyata yang sama', 'Two equal real roots')],
      [`${DISC} &lt; 0`, L('Tiada punca nyata', 'No real roots')],
      ['<i>a</i> > 0', L('Graf berbentuk ∪ dengan titik minimum', '∪-shaped graph with a minimum point')],
      ['<i>a</i> &lt; 0', L('Graf berbentuk ∩ dengan titik maksimum', '∩-shaped graph with a maximum point')]
    ];
    return {
      id: 'Q-A5', sub: 'q-pembezalayan', type: 'match',
      q: L(`Bagi ${FX} = <i>ax</i><sup>2</sup> + <i>bx</i> + <i>c</i>, padankan setiap syarat dengan maksudnya.`,
        `For ${FX} = <i>ax</i><sup>2</sup> + <i>bx</i> + <i>c</i>, match each condition with its meaning.`),
      pairs: shuffle(pool).slice(0, 4)
    };
  }

  function A6() {
    const r = twoRoots();
    const ans = -(r.p + r.q);
    return {
      id: 'Q-A6', sub: 'q-hts', type: 'num', ans: ans,
      q: L(`Persamaan kuadratik yang mempunyai punca ${nf(r.p)} dan ${nf(r.q)} ditulis sebagai ${xp(2)} + <i>b</i>${X} + <i>c</i> = 0.<br>Cari nilai <i>b</i>.`,
        `The quadratic equation with roots ${nf(r.p)} and ${nf(r.q)} is written as ${xp(2)} + <i>b</i>${X} + <i>c</i> = 0.<br>Find the value of <i>b</i>.`),
      sol: lines(L(`Hasil tambah punca = ${nf(r.p)} + ${pn(r.q)} = ${nf(r.p + r.q)}`, `Sum of roots = ${nf(r.p)} + ${pn(r.q)} = ${nf(r.p + r.q)}`),
        L(`Hasil darab punca = ${nf(r.p * r.q)}`, `Product of roots = ${nf(r.p * r.q)}`),
        `${xp(2)} − (${nf(r.p + r.q)})${X} + (${nf(r.p * r.q)}) = 0`,
        `<i>b</i> = <b>${nf(ans)}</b>`)
    };
  }

  /* ----------------------- ARAS 2: SEDERHANA ----------------------- */

  function S1() {
    const s = ri(1, 3);
    const t = ri(1, 5);
    const a = s * s;
    const c = t * t;
    const ans = 2 * s * t;
    const eq = (a === 1 ? '' : a) + xp(2) + ' + <i>k</i>' + X + ' + ' + c;
    return {
      id: 'Q-S1', sub: 'q-pembezalayan', type: 'num', ans: ans,
      q: L(`Persamaan ${eq} = 0 mempunyai dua punca nyata yang sama.<br>Cari nilai <i>k</i> yang positif.`,
        `The equation ${eq} = 0 has two equal real roots.<br>Find the positive value of <i>k</i>.`),
      sol: lines(`${DISC} = 0`, `<i>k</i><sup>2</sup> − 4(${a})(${c}) = 0`, `<i>k</i><sup>2</sup> = ${4 * a * c}`,
        L(`<i>k</i> > 0, maka <i>k</i> = <b>${ans}</b>`, `<i>k</i> > 0, so <i>k</i> = <b>${ans}</b>`))
    };
  }

  function S2() {
    const h = nz(-5, 5);
    const c = nz(-8, 8);
    return {
      id: 'Q-S2', sub: 'q-verteks', type: 'mcq',
      q: L(`Ungkapkan ${poly([1, 2 * h, c])} dalam bentuk (${X} + <i>p</i>)<sup>2</sup> + <i>q</i>.`,
        `Express ${poly([1, 2 * h, c])} in the form (${X} + <i>p</i>)<sup>2</sup> + <i>q</i>.`),
      opts: mcq(vertexForm(1, h, c - h * h), [
        [vertexForm(1, 2 * h, c - 4 * h * h), 'q-tak-bahagi-2'],
        [vertexForm(1, h, c + h * h), 'q-tanda'],
        [vertexForm(1, h, c), 'q-lupa-tolak']
      ]),
      sol: lines(`${poly([1, 2 * h, c])} = ${poly([1, 2 * h, 0])} + (${nf(h)})<sup>2</sup> − (${nf(h)})<sup>2</sup>${sg(c)}`,
        `= ${xm(-h)}<sup>2</sup> − ${h * h}${sg(c)}`,
        `= <b>${vertexForm(1, h, c - h * h)}</b>`)
    };
  }

  function S3() {
    const h = nz(-4, 4);
    const c = ri(-6, 8);
    const isMin = Math.random() < 0.5;
    const expr = isMin ? poly([1, 2 * h, c]) : poly([-1, 2 * h, c]);
    const ans = isMin ? c - h * h : c + h * h;
    return {
      id: 'Q-S3', sub: 'q-verteks', type: 'num', ans: ans,
      q: L(`Cari nilai ${isMin ? 'minimum' : 'maksimum'} bagi ${FX} = ${expr}.`,
        `Find the ${isMin ? 'minimum' : 'maximum'} value of ${FX} = ${expr}.`),
      sol: isMin
        ? lines(`${FX} = ${xm(-h)}<sup>2</sup> − ${h * h}${sg(c)}`, `= ${vertexForm(1, h, ans)}`,
          L(`Nilai minimum = <b>${nf(ans)}</b>`, `Minimum value = <b>${nf(ans)}</b>`))
        : lines(`${FX} = −(${poly([1, -2 * h, 0])})${sg(c)}`, `= −[${xm(h)}<sup>2</sup> − ${h * h}]${sg(c)}`,
          `= ${vertexForm(-1, -h, ans)}`,
          L(`Nilai maksimum = <b>${nf(ans)}</b>`, `Maximum value = <b>${nf(ans)}</b>`))
    };
  }

  function S4() {
    const r = twoRoots();
    const less = Math.random() < 0.5;
    const expr = poly([1, -(r.p + r.q), r.p * r.q]);
    const inside = function (p, q) { return nf(p) + ' &lt; ' + X + ' &lt; ' + nf(q); };
    const outside = function (p, q) {
      return L(X + ' &lt; ' + nf(p) + ' atau ' + X + ' > ' + nf(q), X + ' &lt; ' + nf(p) + ' or ' + X + ' > ' + nf(q));
    };
    const right = less ? inside(r.p, r.q) : outside(r.p, r.q);
    const wrongRegion = less ? outside(r.p, r.q) : inside(r.p, r.q);
    return {
      id: 'Q-S4', sub: 'q-ketaksamaan', type: 'mcq',
      q: L(`Cari julat nilai ${X} bagi ${expr} ${less ? '&lt;' : '>'} 0.`,
        `Find the range of values of ${X} for ${expr} ${less ? '&lt;' : '>'} 0.`),
      opts: mcq(right, [
        [wrongRegion, 'q-rantau'],
        [inside(-r.q, -r.p), 'q-tanda-punca'],
        [outside(-r.q, -r.p), 'q-tanda-punca']
      ]),
      sol: lines(`${xm(r.p)}${xm(r.q)} ${less ? '&lt;' : '>'} 0`,
        L(`Punca: ${X} = ${nf(r.p)} dan ${X} = ${nf(r.q)}. Graf berbentuk ∪.`, `Roots: ${X} = ${nf(r.p)} and ${X} = ${nf(r.q)}. The graph is ∪-shaped.`),
        less
          ? L('Graf berada di bawah paksi-<i>x</i> di antara dua punca.', 'The graph is below the <i>x</i>-axis between the two roots.')
          : L('Graf berada di atas paksi-<i>x</i> di luar dua punca.', 'The graph is above the <i>x</i>-axis outside the two roots.'),
        L(`<b>${typeof right === 'string' ? right : right.bm}</b>`, `<b>${typeof right === 'string' ? right : right.en}</b>`))
    };
  }

  function S5() {
    const h = nz(-4, 4);
    const D = pick([2, 3, 5, 6, 7]);
    const c = h * h - D;
    return {
      id: 'Q-S5', sub: 'q-punca', type: 'order',
      q: L(`Susun langkah untuk menyelesaikan ${poly([1, 2 * h, c])} = 0 dengan kaedah penyempurnaan kuasa dua.`,
        `Arrange the steps to solve ${poly([1, 2 * h, c])} = 0 by completing the square.`),
      steps: [
        `${poly([1, 2 * h, 0])} = ${nf(-c)}`,
        `${poly([1, 2 * h, 0])} + ${h * h} = ${nf(-c)} + ${h * h}`,
        `${xm(-h)}<sup>2</sup> = ${D}`,
        `${lin(1, h)} = ±${sqrtH(D)}`,
        `${X} = ${nf(-h)} ± ${sqrtH(D)}`
      ]
    };
  }

  function S6() {
    let S;
    let P;
    do {
      S = nz(-6, 7);
      P = nz(-6, 8);
    } while (S * S - 4 * P < 0);
    const ans = S * S - 2 * P;
    return {
      id: 'Q-S6', sub: 'q-hts', type: 'num', ans: ans,
      q: L(`Diberi ${AL} dan ${BE} ialah punca bagi ${poly([1, -S, P])} = 0.<br>Cari nilai ${AL}<sup>2</sup> + ${BE}<sup>2</sup>.`,
        `Given that ${AL} and ${BE} are the roots of ${poly([1, -S, P])} = 0.<br>Find the value of ${AL}<sup>2</sup> + ${BE}<sup>2</sup>.`),
      sol: lines(`${AL} + ${BE} = ${nf(S)}, &nbsp;${AL}${BE} = ${nf(P)}`,
        `${AL}<sup>2</sup> + ${BE}<sup>2</sup> = (${AL} + ${BE})<sup>2</sup> − 2${AL}${BE}`,
        `= (${nf(S)})<sup>2</sup> − 2(${nf(P)}) = <b>${nf(ans)}</b>`)
    };
  }

  /* ------------------------- ARAS 3: KBAT ------------------------- */

  function K1() {
    const m = nz(-5, 6);
    const ans = 2 * m * m;
    const eq = xp(2) + sg(-3 * m) + X + ' + <i>c</i>';
    return {
      id: 'Q-K1', sub: 'q-hts', type: 'num', ans: ans,
      q: L(`Satu daripada punca persamaan ${eq} = 0 ialah dua kali punca yang satu lagi.<br>Cari nilai <i>c</i>.`,
        `One of the roots of the equation ${eq} = 0 is twice the other root.<br>Find the value of <i>c</i>.`),
      sol: lines(L(`Katakan punca ialah ${AL} dan 2${AL}.`, `Let the roots be ${AL} and 2${AL}.`),
        L(`Hasil tambah punca: ${AL} + 2${AL} = ${nf(3 * m)} &nbsp;⟹&nbsp; ${AL} = ${nf(m)}`,
          `Sum of roots: ${AL} + 2${AL} = ${nf(3 * m)} &nbsp;⟹&nbsp; ${AL} = ${nf(m)}`),
        L(`Hasil darab punca: <i>c</i> = ${AL}(2${AL}) = 2(${nf(m)})<sup>2</sup> = <b>${ans}</b>`,
          `Product of roots: <i>c</i> = ${AL}(2${AL}) = 2(${nf(m)})<sup>2</sup> = <b>${ans}</b>`))
    };
  }

  function K2() {
    const h = nz(-5, 5);
    const b = 2 * h;
    const eq = xp(2) + sg(b) + X + ' + <i>k</i>';
    return {
      id: 'Q-K2', sub: 'q-pembezalayan', type: 'mcq',
      q: L(`Persamaan ${eq} = 0 mempunyai dua punca nyata yang berbeza. Cari julat nilai <i>k</i>.`,
        `The equation ${eq} = 0 has two different real roots. Find the range of values of <i>k</i>.`),
      opts: mcq(`<i>k</i> &lt; ${h * h}`, [
        [`<i>k</i> > ${h * h}`, 'q-arah'],
        [`<i>k</i> &lt; ${2 * h * h}`, 'q-kira'],
        [`<i>k</i> = ${h * h}`, 'q-jenis-punca']
      ]),
      sol: lines(`${DISC} > 0`, `(${nf(b)})<sup>2</sup> − 4(1)(<i>k</i>) > 0`, `${b * b} − 4<i>k</i> > 0`,
        `4<i>k</i> &lt; ${b * b}`, `<b><i>k</i> &lt; ${h * h}</b>`)
    };
  }

  function K3() {
    const m = ri(1, 4);
    const c = pick([0, 1, 2, 3, 5, 10]);
    const ans = 5 * m * m + c;
    const expr = '−5<i>t</i><sup>2</sup> + ' + 10 * m + '<i>t</i>' + (c ? ' + ' + c : '');
    return {
      id: 'Q-K3', sub: 'q-verteks', type: 'num', ans: ans,
      q: L(`Ketinggian, <i>h</i> meter, sebiji bola <i>t</i> saat selepas dilontar diberi oleh <i>h</i> = ${expr}.<br>Cari ketinggian maksimum, dalam m, yang dicapai oleh bola itu.`,
        `The height, <i>h</i> metres, of a ball <i>t</i> seconds after it is thrown is given by <i>h</i> = ${expr}.<br>Find the maximum height, in m, reached by the ball.`),
      sol: lines(`<i>h</i> = −5(<i>t</i><sup>2</sup> − ${2 * m}<i>t</i>)${c ? ' + ' + c : ''}`,
        `= −5[(<i>t</i> − ${m})<sup>2</sup> − ${m * m}]${c ? ' + ' + c : ''}`,
        `= −5(<i>t</i> − ${m})<sup>2</sup> + ${ans}`,
        L(`Ketinggian maksimum = <b>${ans} m</b> (ketika <i>t</i> = ${m})`, `Maximum height = <b>${ans} m</b> (when <i>t</i> = ${m})`))
    };
  }

  function K4() {
    const m = pick([1, 2, 3, -1, -2]);
    const e = nz(-3, 3);
    const b = m + 2 * e;
    const c = nz(-5, 6);
    const ans = c - e * e;
    const line = lin(m, 0) + ' + <i>k</i>';
    return {
      id: 'Q-K4', sub: 'q-pembezalayan', type: 'num', ans: ans,
      q: L(`Garis lurus <i>y</i> = ${line} ialah tangen kepada lengkung <i>y</i> = ${poly([1, b, c])}.<br>Cari nilai <i>k</i>.`,
        `The straight line <i>y</i> = ${line} is a tangent to the curve <i>y</i> = ${poly([1, b, c])}.<br>Find the value of <i>k</i>.`),
      sol: lines(`${poly([1, b, c])} = ${line}`,
        `${poly([1, b - m, 0])} + (${nf(c)} − <i>k</i>) = 0`,
        L(`Tangen: ${DISC} = 0`, `Tangent: ${DISC} = 0`),
        `(${nf(b - m)})<sup>2</sup> − 4(${nf(c)} − <i>k</i>) = 0 &nbsp;⟹&nbsp; ${nf(c)} − <i>k</i> = ${e * e}`,
        `<i>k</i> = <b>${nf(ans)}</b>`)
    };
  }

  function K5() {
    const a = pick([2, 3, -2]);
    const h = nz(-3, 3);
    const c = nz(-6, 9);
    const k = c - a * h * h;
    return {
      id: 'Q-K5', sub: 'q-verteks', type: 'order',
      q: L(`Susun langkah untuk mengungkapkan ${FX} = ${poly([a, 2 * a * h, c])} dalam bentuk verteks.`,
        `Arrange the steps to express ${FX} = ${poly([a, 2 * a * h, c])} in vertex form.`),
      steps: [
        `${FX} = ${nf(a)}[${poly([1, 2 * h, 0])}]${sg(c)}`,
        `= ${nf(a)}[${poly([1, 2 * h, 0])} + ${h * h} − ${h * h}]${sg(c)}`,
        `= ${nf(a)}[${xm(-h)}<sup>2</sup> − ${h * h}]${sg(c)}`,
        `= ${nf(a)}${xm(-h)}<sup>2</sup>${sg(-a * h * h)}${sg(c)}`,
        `= ${vertexForm(a, h, k)}${k ? '' : ' + 0'}`
      ]
    };
  }

  function K6() {
    const m = ri(1, 5);
    const eq = xp(2) + ' + <i>p</i>' + X + ' + ' + m * m;
    return {
      id: 'Q-K6', sub: 'q-ketaksamaan', type: 'mcq',
      q: L(`Diberi ${eq} > 0 bagi semua nilai ${X}. Cari julat nilai <i>p</i>.`,
        `Given that ${eq} > 0 for all values of ${X}. Find the range of values of <i>p</i>.`),
      opts: mcq(`−${2 * m} &lt; <i>p</i> &lt; ${2 * m}`, [
        [L(`<i>p</i> &lt; −${2 * m} atau <i>p</i> > ${2 * m}`, `<i>p</i> &lt; −${2 * m} or <i>p</i> > ${2 * m}`), 'q-rantau'],
        [`−${m} &lt; <i>p</i> &lt; ${m}`, 'q-kira'],
        [`<i>p</i> &lt; ${2 * m}`, 'q-separuh']
      ]),
      sol: lines(L('Graf sentiasa di atas paksi-<i>x</i>, maka tiada punca nyata:', 'The graph is always above the <i>x</i>-axis, so there are no real roots:'),
        `${DISC} &lt; 0`, `<i>p</i><sup>2</sup> − 4(1)(${m * m}) &lt; 0`, `<i>p</i><sup>2</sup> &lt; ${4 * m * m}`,
        `<b>−${2 * m} &lt; <i>p</i> &lt; ${2 * m}</b>`)
    };
  }

  registerTopic('T4B2', {
    subs: {
      'q-punca': L('Penyelesaian persamaan kuadratik', 'Solving quadratic equations'),
      'q-hts': L('Hasil tambah dan hasil darab punca', 'Sum and product of roots'),
      'q-pembezalayan': L('Jenis punca dan pembezalayan', 'Types of roots and the discriminant'),
      'q-verteks': L('Bentuk verteks, nilai maksimum dan minimum', 'Vertex form, maximum and minimum values'),
      'q-ketaksamaan': L('Ketaksamaan kuadratik', 'Quadratic inequalities')
    },
    errs: {
      'q-tanda': L('Kesilapan tanda (+/−)', 'Sign error (+/−)'),
      'q-htp-hdp': L('Keliru hasil tambah punca (−b/a) dengan hasil darab punca (c/a)', 'Confused the sum of roots (−b/a) with the product of roots (c/a)'),
      'q-tanda-h': L('Tanda h dalam bentuk verteks salah: (x − h) memberi x = h', 'Wrong sign of h in vertex form: (x − h) gives x = h'),
      'q-tukar': L('Koordinat x dan y verteks tertukar', 'Swapped the x and y coordinates of the vertex'),
      'q-tak-bahagi-2': L('Pekali x tidak dibahagi 2 semasa penyempurnaan kuasa dua', 'Coefficient of x not halved when completing the square'),
      'q-lupa-tolak': L('Lupa menolak (b/2)² selepas penyempurnaan kuasa dua', 'Forgot to subtract (b/2)² after completing the square'),
      'q-rantau': L('Rantau ketaksamaan terbalik (di antara punca lawan di luar punca)', 'Wrong region of the inequality (between the roots versus outside the roots)'),
      'q-tanda-punca': L('Tanda punca salah semasa pemfaktoran', 'Wrong signs of the roots when factorising'),
      'q-arah': L('Arah ketaksamaan terbalik', 'Inequality sign reversed'),
      'q-kira': L('Kesilapan pengiraan', 'Calculation slip'),
      'q-jenis-punca': L('Syarat jenis punca salah (sama lawan berbeza)', 'Wrong condition for the type of roots (equal versus different)'),
      'q-separuh': L('Hanya satu had julat diberi', 'Only one bound of the range given')
    },
    levels: [
      [A1, A2, A3, A4, A5, A6],
      [S1, S2, S3, S4, S5, S6],
      [K1, K2, K3, K4, K5, K6]
    ]
  });
})();
