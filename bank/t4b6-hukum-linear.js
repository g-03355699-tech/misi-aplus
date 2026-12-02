'use strict';
/* =====================================================================
   Bank soalan: Tingkatan 4 Bab 6 - Hukum Linear (Linear Law)
   Soalan menguji penukaran kepada bentuk linear dan tafsiran kecerunan serta pintasan;
   melukis graf tidak diuji.
   ===================================================================== */
(function () {
  const X = '<i>x</i>';
  const Y = '<i>y</i>';
  const a = '<i>a</i>';
  const b = '<i>b</i>';
  const n = '<i>n</i>';
  const BX = '<i>X</i>';
  const BY = '<i>Y</i>';
  const LG = function (arg) { return lg(10, arg); };
  const pt = function (x, y) { return '(' + nf(x) + ', ' + nf(y) + ')'; };
  const against = function (yAxis, xAxis) {
    return L(`${yAxis} melawan ${xAxis}`, `${yAxis} against ${xAxis}`);
  };

  /* Garis lurus Y = mX + c melalui dua titik integer. */
  function twoPoints() {
    const m = nz(-3, 4);
    const c = nz(-5, 6);
    const x1 = ri(1, 3);
    const x2 = x1 + ri(2, 4);
    return { m: m, c: c, x1: x1, y1: m * x1 + c, x2: x2, y2: m * x2 + c };
  }
  function gradientLine(v) {
    return `${fr(nf(v.y2) + ' − ' + pn(v.y1), v.x2 + ' − ' + v.x1)} = ${nf(v.m)}`;
  }

  /* Hubungan tak linear dan bentuk linearnya. */
  const FORMS = [
    { rel: `${Y} = ${a}${xp(2)} + ${b}${X}`, linear: `${fr(Y, X)} = ${a}${X} + ${b}`, yAxis: fr(Y, X), xAxis: X, grad: a, icpt: b },
    { rel: `${Y} = ${fr(a, X)} + ${b}`, linear: `${Y} = ${a}(${fr(1, X)}) + ${b}`, yAxis: Y, xAxis: fr(1, X), grad: a, icpt: b },
    { rel: `${Y} = ${a}${X} + ${fr(b, X)}`, linear: `${X}${Y} = ${a}${xp(2)} + ${b}`, yAxis: X + Y, xAxis: xp(2), grad: a, icpt: b },
    { rel: `${Y} = ${a}${sqrtH(X)} + ${fr(b, sqrtH(X))}`, linear: `${Y}${sqrtH(X)} = ${a}${X} + ${b}`, yAxis: Y + sqrtH(X), xAxis: X, grad: a, icpt: b }
  ];

  /* ------------------------- ARAS 1: ASAS ------------------------- */

  function A1() {
    const idx = ri(0, 3);
    const f = FORMS[idx];
    const choice = function (g) { return `${BY} = ${g.yAxis}, &nbsp;${BX} = ${g.xAxis}`; };
    const wrong = [
      `${BY} = ${Y}, &nbsp;${BX} = ${xp(2)}`,
      `${BY} = ${Y}, &nbsp;${BX} = ${X}`,
      `${BY} = ${fr(Y, xp(2))}, &nbsp;${BX} = ${fr(1, X)}`,
      `${BY} = ${LG(Y)}, &nbsp;${BX} = ${X}`
    ].filter(function (w) { return w !== choice(f); }).slice(0, 3);
    return {
      id: 'H-A1', sub: 'h-tukar', type: 'mcq',
      q: L(`Hubungan ${f.rel} hendak ditukar kepada bentuk linear ${BY} = <i>m</i>${BX} + <i>c</i>. Pilih ${BY} dan ${BX} yang betul.`,
        `The relation ${f.rel} is to be converted to the linear form ${BY} = <i>m</i>${BX} + <i>c</i>. Choose the correct ${BY} and ${BX}.`),
      opts: mcq(choice(f), wrong.map(function (w) { return [w, 'h-bentuk']; })),
      sol: lines(L(`Susun semula supaya sebelah kanan berbentuk <i>m</i>${BX} + <i>c</i> dengan <i>m</i> dan <i>c</i> pemalar:`,
        `Rearrange so that the right-hand side has the form <i>m</i>${BX} + <i>c</i> with constants <i>m</i> and <i>c</i>:`),
        f.linear, `<b>${choice(f)}</b>`)
    };
  }

  function A2() {
    const v = twoPoints();
    return {
      id: 'H-A2', sub: 'h-linear', type: 'num', ans: v.m,
      q: L(`Garis lurus penyuaian terbaik melalui titik ${pt(v.x1, v.y1)} dan ${pt(v.x2, v.y2)}. Cari kecerunan garis itu.`,
        `A line of best fit passes through the points ${pt(v.x1, v.y1)} and ${pt(v.x2, v.y2)}. Find the gradient of the line.`),
      sol: lines(L(`Kecerunan = ${gradientLine(v).replace(' = ' + nf(v.m), '')}`, `Gradient = ${gradientLine(v).replace(' = ' + nf(v.m), '')}`),
        `= <b>${nf(v.m)}</b>`)
    };
  }

  function A3() {
    const v = twoPoints();
    return {
      id: 'H-A3', sub: 'h-linear', type: 'num', ans: v.c,
      q: L(`Garis lurus ${BY} = <i>m</i>${BX} + <i>c</i> melalui titik ${pt(v.x1, v.y1)} dan ${pt(v.x2, v.y2)}. Cari nilai <i>c</i> (pintasan-${BY}).`,
        `The straight line ${BY} = <i>m</i>${BX} + <i>c</i> passes through the points ${pt(v.x1, v.y1)} and ${pt(v.x2, v.y2)}. Find the value of <i>c</i> (the ${BY}-intercept).`),
      sol: lines(`<i>m</i> = ${gradientLine(v)}`,
        `${nf(v.y1)} = ${nf(v.m)}(${v.x1}) + <i>c</i>`, `<i>c</i> = ${nf(v.y1)} − ${pn(v.m * v.x1)} = <b>${nf(v.c)}</b>`)
    };
  }

  function A4() {
    const f = pick(FORMS);
    const askGrad = Math.random() < 0.5;
    const right = askGrad ? f.grad : f.icpt;
    const wrong = askGrad ? f.icpt : f.grad;
    const what = against(f.yAxis, f.xAxis);
    return {
      id: 'H-A4', sub: 'h-nilai', type: 'mcq',
      q: L(`Bagi hubungan ${f.rel}, graf ${what.bm} ialah satu garis lurus. ${askGrad ? 'Kecerunan' : 'Pintasan pada paksi mencancang'} garis itu mewakili pemalar yang mana?`,
        `For the relation ${f.rel}, the graph of ${what.en} is a straight line. Which constant is represented by the ${askGrad ? 'gradient' : 'intercept on the vertical axis'} of the line?`),
      opts: mcq(right, [[wrong, 'h-m-c'], [a + b, 'h-bentuk'], [fr(a, b), 'h-bentuk']]),
      sol: lines(L('Bentuk linear:', 'Linear form:'), f.linear,
        L(`Kecerunan = ${f.grad}, pintasan = ${f.icpt}. Jawapan: <b>${right}</b>`, `Gradient = ${f.grad}, intercept = ${f.icpt}. Answer: <b>${right}</b>`))
    };
  }

  function A5() {
    const pool = [
      [`${Y} = ${a}${xp(2)} + ${b}${X}`, `${fr(Y, X)} = ${a}${X} + ${b}`],
      [`${Y} = ${a}${X} + ${fr(b, X)}`, `${X}${Y} = ${a}${xp(2)} + ${b}`],
      [`${Y} = ${a}${b}<sup>${X}</sup>`, `${LG(Y)} = (${LG(b)})${X} + ${LG(a)}`],
      [`${Y} = ${a}${X}<sup>${n}</sup>`, `${LG(Y)} = ${n} ${LG(X)} + ${LG(a)}`],
      [`${Y} = ${fr(a, X)} + ${b}`, `${Y} = ${a}(${fr(1, X)}) + ${b}`]
    ];
    return {
      id: 'H-A5', sub: 'h-tukar', type: 'match',
      q: L('Padankan setiap hubungan tak linear dengan bentuk linearnya.', 'Match each non-linear relation with its linear form.'),
      pairs: shuffle(pool).slice(0, 4)
    };
  }

  function A6() {
    const m = nz(-3, 4);
    const c = nz(-6, 8);
    const k = ri(2, 9);
    const ans = m * k + c;
    return {
      id: 'H-A6', sub: 'h-linear', type: 'num', ans: ans,
      q: L(`Garis lurus penyuaian terbaik bagi graf ${BY} melawan ${BX} mempunyai kecerunan ${nf(m)} dan pintasan-${BY} ${nf(c)}. Cari nilai ${BY} apabila ${BX} = ${k}.`,
        `The line of best fit of the graph of ${BY} against ${BX} has a gradient of ${nf(m)} and a ${BY}-intercept of ${nf(c)}. Find the value of ${BY} when ${BX} = ${k}.`),
      sol: lines(`${BY} = ${lin(m, c, 'X')}`, `${BY} = ${nf(m)}(${k})${sg(c)} = <b>${nf(ans)}</b>`)
    };
  }

  /* ----------------------- ARAS 2: SEDERHANA ----------------------- */

  function S1() {
    const v = twoPoints();
    return {
      id: 'H-S1', sub: 'h-nilai', type: 'num', ans: v.m,
      q: L(`Pemboleh ubah ${X} dan ${Y} dihubungkan oleh ${Y} = ${a}${xp(2)} + ${b}${X}. Graf ${fr(Y, X)} melawan ${X} ialah garis lurus yang melalui titik ${pt(v.x1, v.y1)} dan ${pt(v.x2, v.y2)}.<br>Cari nilai ${a}.`,
        `The variables ${X} and ${Y} are related by ${Y} = ${a}${xp(2)} + ${b}${X}. The graph of ${fr(Y, X)} against ${X} is a straight line passing through the points ${pt(v.x1, v.y1)} and ${pt(v.x2, v.y2)}.<br>Find the value of ${a}.`),
      sol: lines(`${fr(Y, X)} = ${a}${X} + ${b}`,
        L(`${a} = kecerunan = ${gradientLine(v)}`, `${a} = gradient = ${gradientLine(v)}`), `${a} = <b>${nf(v.m)}</b>`)
    };
  }

  function S2() {
    const v = twoPoints();
    return {
      id: 'H-S2', sub: 'h-nilai', type: 'num', ans: v.c,
      q: L(`Pemboleh ubah ${X} dan ${Y} dihubungkan oleh ${Y} = ${a}${xp(2)} + ${b}${X}. Graf ${fr(Y, X)} melawan ${X} ialah garis lurus yang melalui titik ${pt(v.x1, v.y1)} dan ${pt(v.x2, v.y2)}.<br>Cari nilai ${b}.`,
        `The variables ${X} and ${Y} are related by ${Y} = ${a}${xp(2)} + ${b}${X}. The graph of ${fr(Y, X)} against ${X} is a straight line passing through the points ${pt(v.x1, v.y1)} and ${pt(v.x2, v.y2)}.<br>Find the value of ${b}.`),
      sol: lines(`${fr(Y, X)} = ${a}${X} + ${b}`,
        L(`Kecerunan = ${gradientLine(v)}`, `Gradient = ${gradientLine(v)}`),
        L(`${b} = pintasan: ${nf(v.y1)} = ${nf(v.m)}(${v.x1}) + ${b}`, `${b} = intercept: ${nf(v.y1)} = ${nf(v.m)}(${v.x1}) + ${b}`),
        `${b} = <b>${nf(v.c)}</b>`)
    };
  }

  function S3() {
    let c;
    let bv;
    do {
      c = ri(1, 3);
      bv = pick([[2, '0.3010'], [3, '0.4771'], [4, '0.6021'], [5, '0.6990']]);
    } while (c === bv[0]);
    const aVal = Math.pow(10, c);
    return {
      id: 'H-S3', sub: 'h-log', type: 'mcq',
      q: L(`Pemboleh ubah ${X} dan ${Y} dihubungkan oleh ${Y} = ${a}${b}<sup>${X}</sup>. Graf ${LG(Y)} melawan ${X} ialah garis lurus dengan kecerunan ${bv[1]} dan pintasan-${BY} ${c}.<br>Cari nilai ${a}.`,
        `The variables ${X} and ${Y} are related by ${Y} = ${a}${b}<sup>${X}</sup>. The graph of ${LG(Y)} against ${X} is a straight line with a gradient of ${bv[1]} and a ${BY}-intercept of ${c}.<br>Find the value of ${a}.`),
      opts: mcq(String(aVal), [
        [String(c), 'h-log-antilog'],
        [String(bv[0]), 'h-m-c'],
        [nf(1 / aVal), 'h-log-antilog']
      ]),
      sol: lines(`${LG(Y)} = (${LG(b)})${X} + ${LG(a)}`,
        L(`Pintasan-${BY}: ${LG(a)} = ${c}`, `${BY}-intercept: ${LG(a)} = ${c}`),
        `${a} = 10<sup>${c}</sup> = <b>${aVal}</b>`)
    };
  }

  function S4() {
    const k = pick([2, 4, 5]);
    const m = k * nz(-3, 4);
    const c = nz(-5, 6);
    const p1 = pick([1, 2]);
    const p2 = p1 + pick([1, 2]);
    const y1 = m * p1 + c;
    const y2 = m * p2 + c;
    const ans = m / k + c;
    return {
      id: 'H-S4', sub: 'h-tukar', type: 'num', ans: ans,
      q: L(`Pemboleh ubah ${X} dan ${Y} dihubungkan oleh ${Y} = ${fr(a, X)} + ${b}. Graf ${Y} melawan ${fr(1, X)} ialah garis lurus yang melalui titik ${pt(p1, y1)} dan ${pt(p2, y2)}.<br>Cari nilai ${Y} apabila ${X} = ${k}.`,
        `The variables ${X} and ${Y} are related by ${Y} = ${fr(a, X)} + ${b}. The graph of ${Y} against ${fr(1, X)} is a straight line passing through the points ${pt(p1, y1)} and ${pt(p2, y2)}.<br>Find the value of ${Y} when ${X} = ${k}.`),
      sol: lines(L(`${a} = kecerunan = ${fr(nf(y2) + ' − ' + pn(y1), p2 + ' − ' + p1)} = ${nf(m)}`, `${a} = gradient = ${fr(nf(y2) + ' − ' + pn(y1), p2 + ' − ' + p1)} = ${nf(m)}`),
        L(`${b} = pintasan = ${nf(y1)} − ${pn(m * p1)} = ${nf(c)}`, `${b} = intercept = ${nf(y1)} − ${pn(m * p1)} = ${nf(c)}`),
        L(`Apabila ${X} = ${k}: ${Y} = ${fr(nf(m), k)}${sg(c)} = <b>${nf(ans)}</b>`, `When ${X} = ${k}: ${Y} = ${fr(nf(m), k)}${sg(c)} = <b>${nf(ans)}</b>`))
    };
  }

  function S5() {
    const power = Math.random() < 0.5;
    const rel = power ? `${Y} = ${a}${X}<sup>${n}</sup>` : `${Y} = ${a}${b}<sup>${X}</sup>`;
    const steps = power
      ? [
        `${LG(Y)} = ${LG('(' + a + X + '<sup>' + n + '</sup>)')}`,
        `${LG(Y)} = ${LG(a)} + ${LG(X + '<sup>' + n + '</sup>')}`,
        `${LG(Y)} = ${LG(a)} + ${n} ${LG(X)}`,
        `${LG(Y)} = ${n} ${LG(X)} + ${LG(a)}`,
        L(`${BY} = ${LG(Y)}, ${BX} = ${LG(X)}, kecerunan = ${n}, pintasan = ${LG(a)}`, `${BY} = ${LG(Y)}, ${BX} = ${LG(X)}, gradient = ${n}, intercept = ${LG(a)}`)
      ]
      : [
        `${LG(Y)} = ${LG('(' + a + b + '<sup>' + X + '</sup>)')}`,
        `${LG(Y)} = ${LG(a)} + ${LG(b + '<sup>' + X + '</sup>')}`,
        `${LG(Y)} = ${LG(a)} + ${X} ${LG(b)}`,
        `${LG(Y)} = (${LG(b)})${X} + ${LG(a)}`,
        L(`${BY} = ${LG(Y)}, ${BX} = ${X}, kecerunan = ${LG(b)}, pintasan = ${LG(a)}`, `${BY} = ${LG(Y)}, ${BX} = ${X}, gradient = ${LG(b)}, intercept = ${LG(a)}`)
      ];
    return {
      id: 'H-S5', sub: 'h-log', type: 'order',
      q: L(`Susun langkah untuk menukarkan ${rel} kepada bentuk linear.`, `Arrange the steps to convert ${rel} to linear form.`),
      steps: steps
    };
  }

  function S6() {
    const m = nz(-3, 4);
    const c = nz(-6, 8);
    const x1 = pick([1, 4, 9]);
    const y1 = m * x1 + c;
    return {
      id: 'H-S6', sub: 'h-nilai', type: 'num', ans: c,
      q: L(`Pemboleh ubah ${X} dan ${Y} dihubungkan oleh ${Y} = ${a}${X} + ${fr(b, X)}. Graf ${X}${Y} melawan ${xp(2)} ialah garis lurus dengan kecerunan ${nf(m)} yang melalui titik ${pt(x1, y1)}.<br>Cari nilai ${b}.`,
        `The variables ${X} and ${Y} are related by ${Y} = ${a}${X} + ${fr(b, X)}. The graph of ${X}${Y} against ${xp(2)} is a straight line with a gradient of ${nf(m)} passing through the point ${pt(x1, y1)}.<br>Find the value of ${b}.`),
      sol: lines(`${X}${Y} = ${a}${xp(2)} + ${b}`,
        L(`${a} = kecerunan = ${nf(m)}, dan ${b} = pintasan pada paksi mencancang`, `${a} = gradient = ${nf(m)}, and ${b} = intercept on the vertical axis`),
        `${nf(y1)} = ${nf(m)}(${x1}) + ${b}`, `${b} = <b>${nf(c)}</b>`)
    };
  }

  /* ------------------------- ARAS 3: KBAT ------------------------- */

  /* Garis log y melawan log x (atau x) dengan kecerunan m dan pintasan c integer. */
  function logLine() {
    const m = pick([2, 3, -1, -2, 4]);
    const c = ri(1, 3);
    const x1 = ri(0, 1);
    const x2 = x1 + ri(1, 2);
    return { m: m, c: c, x1: x1, y1: m * x1 + c, x2: x2, y2: m * x2 + c };
  }

  function K1() {
    const v = logLine();
    return {
      id: 'H-K1', sub: 'h-log', type: 'num', ans: v.m,
      q: L(`Pemboleh ubah ${X} dan ${Y} dihubungkan oleh ${Y} = ${a}${X}<sup>${n}</sup>. Graf ${LG(Y)} melawan ${LG(X)} ialah garis lurus yang melalui titik ${pt(v.x1, v.y1)} dan ${pt(v.x2, v.y2)}.<br>Cari nilai ${n}.`,
        `The variables ${X} and ${Y} are related by ${Y} = ${a}${X}<sup>${n}</sup>. The graph of ${LG(Y)} against ${LG(X)} is a straight line passing through the points ${pt(v.x1, v.y1)} and ${pt(v.x2, v.y2)}.<br>Find the value of ${n}.`),
      sol: lines(`${LG(Y)} = ${n} ${LG(X)} + ${LG(a)}`,
        L(`${n} = kecerunan = ${gradientLine(v)}`, `${n} = gradient = ${gradientLine(v)}`), `${n} = <b>${nf(v.m)}</b>`)
    };
  }

  function K2() {
    const v = logLine();
    const ans = Math.pow(10, v.c);
    return {
      id: 'H-K2', sub: 'h-log', type: 'num', ans: ans,
      q: L(`Pemboleh ubah ${X} dan ${Y} dihubungkan oleh ${Y} = ${a}${X}<sup>${n}</sup>. Graf ${LG(Y)} melawan ${LG(X)} ialah garis lurus yang melalui titik ${pt(v.x1, v.y1)} dan ${pt(v.x2, v.y2)}.<br>Cari nilai ${a}.`,
        `The variables ${X} and ${Y} are related by ${Y} = ${a}${X}<sup>${n}</sup>. The graph of ${LG(Y)} against ${LG(X)} is a straight line passing through the points ${pt(v.x1, v.y1)} and ${pt(v.x2, v.y2)}.<br>Find the value of ${a}.`),
      sol: lines(`${LG(Y)} = ${n} ${LG(X)} + ${LG(a)}`,
        L(`Kecerunan = ${gradientLine(v)}`, `Gradient = ${gradientLine(v)}`),
        L(`Pintasan: ${nf(v.y1)} = ${nf(v.m)}(${v.x1}) + ${LG(a)} &nbsp;⟹&nbsp; ${LG(a)} = ${v.c}`, `Intercept: ${nf(v.y1)} = ${nf(v.m)}(${v.x1}) + ${LG(a)} &nbsp;⟹&nbsp; ${LG(a)} = ${v.c}`),
        `${a} = 10<sup>${v.c}</sup> = <b>${ans}</b>`)
    };
  }

  function K3() {
    const p = '<i>p</i>';
    const q = '<i>q</i>';
    const first = Math.random() < 0.5;
    const rel = first ? `${Y} = ${fr(p + X, X + ' + ' + q)}` : `${Y} = ${fr(p, X + ' + ' + q)}`;
    const linear = first ? `${fr(1, Y)} = ${fr(q, p)}(${fr(1, X)}) + ${fr(1, p)}` : `${fr(1, Y)} = ${fr(1, p)}${X} + ${fr(q, p)}`;
    const plot = first ? against(fr(1, Y), fr(1, X)) : against(fr(1, Y), X);
    const g = first ? fr(q, p) : fr(1, p);
    const c = first ? fr(1, p) : fr(q, p);
    const opt = function (gr, ic) { return L(`kecerunan = ${gr}, pintasan = ${ic}`, `gradient = ${gr}, intercept = ${ic}`); };
    return {
      id: 'H-K3', sub: 'h-tukar', type: 'mcq',
      q: L(`Pemboleh ubah ${X} dan ${Y} dihubungkan oleh ${rel}. Graf ${plot.bm} ialah garis lurus. Nyatakan kecerunan dan pintasan pada paksi mencancang dalam sebutan ${p} dan ${q}.`,
        `The variables ${X} and ${Y} are related by ${rel}. The graph of ${plot.en} is a straight line. State the gradient and the intercept on the vertical axis in terms of ${p} and ${q}.`),
      opts: mcq(opt(g, c), [
        [opt(c, g), 'h-m-c'],
        [opt(first ? fr(p, q) : p, first ? p : fr(p, q)), 'h-salingan'],
        [opt(first ? q : fr(1, q), first ? fr(1, q) : p), 'h-bentuk']
      ]),
      sol: lines(L('Ambil salingan kedua-dua belah:', 'Take the reciprocal of both sides:'),
        first ? `${fr(1, Y)} = ${fr(X + ' + ' + q, p + X)} = ${fr(1, p)} + ${fr(q, p + X)}` : `${fr(1, Y)} = ${fr(X + ' + ' + q, p)}`,
        linear, L(`<b>kecerunan = ${g}, pintasan = ${c}</b>`, `<b>gradient = ${g}, intercept = ${c}</b>`))
    };
  }

  function K4() {
    const m = ri(1, 4);
    const c = nz(-4, 6);
    const k = ri(2, 6);
    const ans = k * (m * k + c);
    return {
      id: 'H-K4', sub: 'h-app', type: 'num', ans: ans,
      q: L(`Dalam satu eksperimen, ${X} dan ${Y} dihubungkan oleh ${Y} = ${a}${xp(2)} + ${b}${X}. Garis lurus penyuaian terbaik bagi graf ${fr(Y, X)} melawan ${X} mempunyai kecerunan ${m} dan pintasan ${nf(c)} pada paksi mencancang.<br>Cari nilai ${Y} apabila ${X} = ${k}.`,
        `In an experiment, ${X} and ${Y} are related by ${Y} = ${a}${xp(2)} + ${b}${X}. The line of best fit of the graph of ${fr(Y, X)} against ${X} has a gradient of ${m} and an intercept of ${nf(c)} on the vertical axis.<br>Find the value of ${Y} when ${X} = ${k}.`),
      sol: lines(`${fr(Y, X)} = ${lin(m, c)}`,
        L(`Apabila ${X} = ${k}: ${fr(Y, k)} = ${m}(${k})${sg(c)} = ${nf(m * k + c)}`, `When ${X} = ${k}: ${fr(Y, k)} = ${m}(${k})${sg(c)} = ${nf(m * k + c)}`),
        `${Y} = ${k} × ${pn(m * k + c)} = <b>${nf(ans)}</b>`)
    };
  }

  function K5() {
    const v = twoPoints();
    return {
      id: 'H-K5', sub: 'h-nilai', type: 'order',
      q: L(`Pemboleh ubah ${X} dan ${Y} dihubungkan oleh ${Y} = ${a}${xp(2)} + ${b}${X}. Garis lurus penyuaian terbaik bagi graf ${fr(Y, X)} melawan ${X} melalui titik ${pt(v.x1, v.y1)} dan ${pt(v.x2, v.y2)}.<br>Susun langkah untuk mencari persamaan yang menghubungkan ${X} dan ${Y}.`,
        `The variables ${X} and ${Y} are related by ${Y} = ${a}${xp(2)} + ${b}${X}. The line of best fit of the graph of ${fr(Y, X)} against ${X} passes through the points ${pt(v.x1, v.y1)} and ${pt(v.x2, v.y2)}.<br>Arrange the steps to find the equation relating ${X} and ${Y}.`),
      steps: [
        L(`Bentuk linear: ${fr(Y, X)} = ${a}${X} + ${b}`, `Linear form: ${fr(Y, X)} = ${a}${X} + ${b}`),
        L(`Kecerunan = ${gradientLine(v)}, maka ${a} = ${nf(v.m)}`, `Gradient = ${gradientLine(v)}, so ${a} = ${nf(v.m)}`),
        L(`Ganti ${pt(v.x1, v.y1)}: ${nf(v.y1)} = ${nf(v.m)}(${v.x1}) + ${b}`, `Substitute ${pt(v.x1, v.y1)}: ${nf(v.y1)} = ${nf(v.m)}(${v.x1}) + ${b}`),
        `${b} = ${nf(v.c)}`,
        `${Y} = ${poly([v.m, v.c, 0])}`
      ]
    };
  }

  function K6() {
    const c = ri(1, 2);
    const bv = pick([[2, '0.3010'], [3, '0.4771'], [4, '0.6021'], [5, '0.6990']]);
    return {
      id: 'H-K6', sub: 'h-log', type: 'mcq',
      q: L(`Pemboleh ubah ${X} dan ${Y} dihubungkan oleh ${Y} = ${a}${b}<sup>${X}</sup>. Graf ${LG(Y)} melawan ${X} ialah garis lurus dengan kecerunan ${bv[1]} dan pintasan ${c} pada paksi mencancang.<br>Cari nilai ${b}, betul kepada integer terdekat.`,
        `The variables ${X} and ${Y} are related by ${Y} = ${a}${b}<sup>${X}</sup>. The graph of ${LG(Y)} against ${X} is a straight line with a gradient of ${bv[1]} and an intercept of ${c} on the vertical axis.<br>Find the value of ${b}, correct to the nearest integer.`),
      opts: mcq(String(bv[0]), [
        [bv[1], 'h-log-antilog'],
        [String(Math.pow(10, c)), 'h-m-c'],
        [nf(Number(bv[1]) * 10), 'h-log-antilog']
      ]),
      sol: lines(`${LG(Y)} = (${LG(b)})${X} + ${LG(a)}`,
        L(`Kecerunan: ${LG(b)} = ${bv[1]}`, `Gradient: ${LG(b)} = ${bv[1]}`),
        `${b} = 10<sup>${bv[1]}</sup> ≈ <b>${bv[0]}</b>`)
    };
  }

  registerTopic('T4B6', {
    subs: {
      'h-linear': L('Garis lurus penyuaian terbaik: kecerunan dan pintasan', 'Line of best fit: gradient and intercept'),
      'h-tukar': L('Menukar hubungan tak linear kepada bentuk linear', 'Converting non-linear relations to linear form'),
      'h-nilai': L('Mencari pemalar daripada kecerunan dan pintasan', 'Finding constants from the gradient and intercept'),
      'h-log': L('Hubungan yang melibatkan logaritma', 'Relations involving logarithms'),
      'h-app': L('Penyelesaian masalah hukum linear', 'Problem solving with the linear law')
    },
    errs: {
      'h-bentuk': L('Bentuk linear Y = mX + c tidak dikenal pasti dengan betul', 'Linear form Y = mX + c not identified correctly'),
      'h-m-c': L('Kecerunan dan pintasan tertukar', 'Gradient and intercept swapped'),
      'h-log-antilog': L('Nilai logaritma tidak ditukar semula dengan betul (antilog)', 'Logarithm value not converted back correctly (antilog)'),
      'h-salingan': L('Salingan tidak diambil dengan betul', 'Reciprocal not taken correctly')
    },
    levels: [
      [A1, A2, A3, A4, A5, A6],
      [S1, S2, S3, S4, S5, S6],
      [K1, K2, K3, K4, K5, K6]
    ]
  });
})();
