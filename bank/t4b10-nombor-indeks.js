'use strict';
/* =====================================================================
   Bank soalan: Tingkatan 4 Bab 10 - Nombor Indeks (Index Numbers)
   ===================================================================== */
(function () {
  const I = '<i>I</i>';
  const IBAR = '<span style="text-decoration:overline"><i>I</i></span>';
  const W = '<i>w</i>';
  const Q0 = '<i>Q</i><sub>0</sub>';
  const Q1 = '<i>Q</i><sub>1</sub>';
  const SUM = 'Σ';
  const ITEMS = [L('Beras', 'Rice'), L('Gula', 'Sugar'), L('Tepung', 'Flour'), L('Minyak', 'Oil'), L('Telur', 'Eggs')];
  const d2 = function (x) { return (Math.round(x * 100) / 100).toFixed(2); };
  const r2 = function (x) { return Math.round(x * 100) / 100; };
  const rm = function (x) { return 'RM' + d2(x); };
  const INDICES = [80, 90, 105, 110, 115, 120, 125, 130, 140, 150];

  /* Jadual indeks harga dan pemberat. */
  function tableOf(lang, names, indices, weights) {
    const head = lang === 'bm' ? ['Bahan', 'Indeks harga', 'Pemberat'] : ['Item', 'Price index', 'Weightage'];
    let h = '<table class="tbl"><tr><th>' + head[0] + '</th><th>' + head[1] + '</th><th>' + head[2] + '</th></tr>';
    names.forEach(function (n, i) {
      h += '<tr><td>' + n[lang] + '</td><td>' + indices[i] + '</td><td>' + weights[i] + '</td></tr>';
    });
    return h + '</table>';
  }
  function composite(indices, weights) {
    const top = indices.reduce(function (acc, v, i) { return acc + v * weights[i]; }, 0);
    const bottom = weights.reduce(function (a, b) { return a + b; }, 0);
    return { top: top, bottom: bottom, value: top / bottom };
  }
  /* Set indeks dan pemberat yang memberi indeks gubahan integer. */
  function niceSet(count) {
    let idx;
    let wts;
    let c;
    do {
      idx = shuffle(INDICES).slice(0, count);
      wts = idx.map(function () { return ri(1, 5); });
      c = composite(idx, wts);
    } while (c.top % c.bottom !== 0);
    return { idx: idx, wts: wts, c: c, names: shuffle(ITEMS).slice(0, count) };
  }
  const sumText = function (s) {
    return s.idx.map(function (v, i) { return v + '(' + s.wts[i] + ')'; }).join(' + ');
  };

  /* ------------------------- ARAS 1: ASAS ------------------------- */

  function A1() {
    const p0 = pick([20, 25, 40, 50, 80]);
    const idx = pick(INDICES);
    const p1 = p0 * idx / 100;
    return {
      id: 'NI-A1', sub: 'ni-indeks', type: 'num', ans: idx,
      q: L(`Harga sebuah barang ialah ${rm(p0)} pada tahun 2020 dan ${rm(p1)} pada tahun 2024. Cari indeks harga barang itu pada tahun 2024 berasaskan tahun 2020.`,
        `The price of an item was ${rm(p0)} in the year 2020 and ${rm(p1)} in the year 2024. Find the price index of the item in the year 2024 based on the year 2020.`),
      sol: lines(`${I} = ${fr(Q1, Q0)} × 100`, `= ${fr(d2(p1), d2(p0))} × 100 = <b>${idx}</b>`)
    };
  }

  function A2() {
    const p0 = pick([20, 25, 40, 50, 80]);
    const idx = pick(INDICES);
    const p1 = p0 * idx / 100;
    return {
      id: 'NI-A2', sub: 'ni-indeks', type: 'num', ans: p1,
      q: L(`Indeks harga sebuah barang pada tahun 2024 berasaskan tahun 2020 ialah ${idx}. Harga barang itu pada tahun 2020 ialah ${rm(p0)}. Cari harganya, dalam RM, pada tahun 2024.`,
        `The price index of an item in the year 2024 based on the year 2020 is ${idx}. The price of the item in the year 2020 was ${rm(p0)}. Find its price, in RM, in the year 2024.`),
      sol: lines(`${fr(Q1, d2(p0))} × 100 = ${idx}`, `${Q1} = ${fr(idx + ' × ' + d2(p0), 100)} = <b>${rm(p1)}</b>`)
    };
  }

  function A3() {
    const p0 = pick([20, 25, 40, 50, 80]);
    const idx = pick(INDICES);
    const p1 = p0 * idx / 100;
    return {
      id: 'NI-A3', sub: 'ni-indeks', type: 'num', ans: p0,
      q: L(`Indeks harga sebuah barang pada tahun 2024 berasaskan tahun 2020 ialah ${idx}. Harga barang itu pada tahun 2024 ialah ${rm(p1)}. Cari harganya, dalam RM, pada tahun 2020.`,
        `The price index of an item in the year 2024 based on the year 2020 is ${idx}. The price of the item in the year 2024 was ${rm(p1)}. Find its price, in RM, in the year 2020.`),
      sol: lines(`${fr(d2(p1), Q0)} × 100 = ${idx}`, `${Q0} = ${fr(d2(p1) + ' × 100', idx)} = <b>${rm(p0)}</b>`)
    };
  }

  function A4() {
    const idx = pick([85, 90, 110, 115, 125, 140]);
    const change = Math.abs(idx - 100);
    const up = idx > 100;
    return {
      id: 'NI-A4', sub: 'ni-indeks', type: 'mcq',
      q: L(`Indeks harga sebuah barang pada tahun 2024 berasaskan tahun 2020 ialah ${idx}. Pernyataan manakah yang betul?`,
        `The price index of an item in the year 2024 based on the year 2020 is ${idx}. Which statement is correct?`),
      opts: mcq(L(`Harga ${up ? 'meningkat' : 'menurun'} sebanyak ${change}% dari 2020 ke 2024`, `The price ${up ? 'increased' : 'decreased'} by ${change}% from 2020 to 2024`), [
        [L(`Harga ${up ? 'menurun' : 'meningkat'} sebanyak ${change}% dari 2020 ke 2024`, `The price ${up ? 'decreased' : 'increased'} by ${change}% from 2020 to 2024`), 'ni-tafsir'],
        [L(`Harga meningkat sebanyak ${idx}% dari 2020 ke 2024`, `The price increased by ${idx}% from 2020 to 2024`), 'ni-tafsir'],
        [L(`Harga pada tahun 2024 ialah RM${idx}`, `The price in the year 2024 is RM${idx}`), 'ni-tafsir']
      ]),
      sol: lines(L('Indeks tahun asas ialah 100.', 'The index of the base year is 100.'),
        L(`Perubahan = ${idx} − 100 = ${nf(idx - 100)}, iaitu ${up ? 'peningkatan' : 'penurunan'} ${change}%.`, `Change = ${idx} − 100 = ${nf(idx - 100)}, that is a ${change}% ${up ? 'increase' : 'decrease'}.`))
    };
  }

  function A5() {
    const pool = [
      [L('Nombor indeks', 'Index number'), `${fr(Q1, Q0)} × 100`],
      [L('Indeks gubahan', 'Composite index'), fr(SUM + I + W, SUM + W)],
      [L('Indeks pada tahun asas', 'Index in the base year'), '100'],
      [Q0, L('Kuantiti pada masa asas', 'Quantity at the base time')],
      [Q1, L('Kuantiti pada masa tertentu', 'Quantity at a specific time')],
      [W, L('Pemberat', 'Weightage')]
    ];
    return {
      id: 'NI-A5', sub: 'ni-gubahan', type: 'match',
      q: L('Padankan setiap perkara dengan rumus, nilai atau maksudnya.', 'Match each item with its formula, value or meaning.'),
      pairs: shuffle(pool).slice(0, 4)
    };
  }

  function A6() {
    const s = niceSet(3);
    return {
      id: 'NI-A6', sub: 'ni-gubahan', type: 'num', ans: s.c.value,
      q: L(`Jadual menunjukkan indeks harga dan pemberat bagi tiga bahan.${tableOf('bm', s.names, s.idx, s.wts)}Cari indeks gubahan.`,
        `The table shows the price indices and weightages of three items.${tableOf('en', s.names, s.idx, s.wts)}Find the composite index.`),
      sol: lines(`${IBAR} = ${fr(SUM + I + W, SUM + W)}`,
        `= ${fr(sumText(s), s.wts.join(' + '))}`, `= ${fr(s.c.top, s.c.bottom)} = <b>${s.c.value}</b>`)
    };
  }

  /* ----------------------- ARAS 2: SEDERHANA ----------------------- */

  function S1() {
    const s = niceSet(4);
    return {
      id: 'NI-S1', sub: 'ni-gubahan', type: 'num', ans: s.c.value,
      q: L(`Jadual menunjukkan indeks harga pada tahun 2024 berasaskan tahun 2020 dan pemberat bagi empat bahan.${tableOf('bm', s.names, s.idx, s.wts)}Cari indeks gubahan pada tahun 2024 berasaskan tahun 2020.`,
        `The table shows the price indices in the year 2024 based on the year 2020 and the weightages of four items.${tableOf('en', s.names, s.idx, s.wts)}Find the composite index in the year 2024 based on the year 2020.`),
      sol: lines(`${IBAR} = ${fr(sumText(s), s.wts.join(' + '))}`, `= ${fr(s.c.top, s.c.bottom)} = <b>${s.c.value}</b>`)
    };
  }

  function S2() {
    const s = niceSet(3);
    const hide = ri(0, 2);
    const shown = s.idx.map(function (v, i) { return i === hide ? '<i>x</i>' : v; });
    const rest = s.c.top - s.idx[hide] * s.wts[hide];
    return {
      id: 'NI-S2', sub: 'ni-gubahan', type: 'num', ans: s.idx[hide],
      q: L(`Jadual menunjukkan indeks harga dan pemberat bagi tiga bahan.${tableOf('bm', s.names, shown, s.wts)}Indeks gubahan ialah ${s.c.value}. Cari nilai <i>x</i>.`,
        `The table shows the price indices and weightages of three items.${tableOf('en', s.names, shown, s.wts)}The composite index is ${s.c.value}. Find the value of <i>x</i>.`),
      sol: lines(`${fr(rest + ' + ' + (s.wts[hide] === 1 ? '' : s.wts[hide]) + '<i>x</i>', s.c.bottom)} = ${s.c.value}`,
        `${rest} + ${s.wts[hide] === 1 ? '' : s.wts[hide]}<i>x</i> = ${s.c.value * s.c.bottom}`,
        `<i>x</i> = <b>${s.idx[hide]}</b>`)
    };
  }

  function S3() {
    let i1;
    let i2;
    let vals;
    do {
      i1 = pick([80, 110, 120, 125, 140, 150]);
      i2 = pick([80, 110, 120, 125, 140, 150]);
      vals = [i1 * i2 / 100, i1 + i2 - 100, r2(i2 / i1 * 100), i1 + i2].map(nf);
    } while (new Set(vals).size < 4);
    return {
      id: 'NI-S3', sub: 'ni-berantai', type: 'mcq',
      q: L(`Indeks harga sebuah barang pada tahun 2022 berasaskan tahun 2020 ialah ${i1}, dan pada tahun 2024 berasaskan tahun 2022 ialah ${i2}. Cari indeks harga pada tahun 2024 berasaskan tahun 2020.`,
        `The price index of an item in the year 2022 based on the year 2020 is ${i1}, and in the year 2024 based on the year 2022 is ${i2}. Find the price index in the year 2024 based on the year 2020.`),
      opts: mcq(vals[0], [[vals[1], 'ni-tambah'], [vals[2], 'ni-bahagi'], [vals[3], 'ni-tambah']]),
      sol: lines(`${I}<sub>24/20</sub> = ${fr(I + '<sub>22/20</sub> × ' + I + '<sub>24/22</sub>', 100)}`,
        `= ${fr(i1 + ' × ' + i2, 100)} = <b>${vals[0]}</b>`)
    };
  }

  function S4() {
    const cost = pick([200, 400, 500, 800, 1200, 2000]);
    const idx = pick([105, 110, 115, 120, 125, 130, 140]);
    const ans = cost * idx / 100;
    return {
      id: 'NI-S4', sub: 'ni-app', type: 'num', ans: ans,
      q: L(`Indeks gubahan bagi kos pengeluaran sejenis kuih pada tahun 2024 berasaskan tahun 2020 ialah ${idx}. Kos pengeluaran pada tahun 2020 ialah RM${cost}. Cari kos pengeluaran, dalam RM, pada tahun 2024.`,
        `The composite index for the production cost of a type of cake in the year 2024 based on the year 2020 is ${idx}. The production cost in the year 2020 was RM${cost}. Find the production cost, in RM, in the year 2024.`),
      sol: lines(`${fr(Q1, cost)} × 100 = ${idx}`, `${Q1} = ${fr(idx + ' × ' + cost, 100)} = <b>RM${nf(ans)}</b>`)
    };
  }

  function S5() {
    const s = niceSet(3);
    return {
      id: 'NI-S5', sub: 'ni-gubahan', type: 'order',
      q: L(`Jadual menunjukkan indeks harga dan pemberat bagi tiga bahan.${tableOf('bm', s.names, s.idx, s.wts)}Susun langkah untuk mencari indeks gubahan.`,
        `The table shows the price indices and weightages of three items.${tableOf('en', s.names, s.idx, s.wts)}Arrange the steps to find the composite index.`),
      steps: [
        `${SUM}${I}${W} = ${sumText(s)}`,
        `${SUM}${I}${W} = ${s.c.top}`,
        `${SUM}${W} = ${s.wts.join(' + ')} = ${s.c.bottom}`,
        `${IBAR} = ${fr(SUM + I + W, SUM + W)} = ${fr(s.c.top, s.c.bottom)}`,
        `${IBAR} = ${s.c.value}`
      ]
    };
  }

  function S6() {
    let i1;
    let i2;
    let i3;
    let w1;
    let w3;
    let m;
    let c;
    do {
      const idx = shuffle(INDICES).slice(0, 3);
      i1 = idx[0];
      i2 = idx[1];
      i3 = idx[2];
      w1 = ri(1, 4);
      w3 = ri(1, 4);
      m = ri(2, 6);
      c = composite([i1, i2, i3], [w1, m, w3]);
    } while (c.top % c.bottom !== 0 || c.value === i2);
    const names = shuffle(ITEMS).slice(0, 3);
    const known = i1 * w1 + i3 * w3;
    return {
      id: 'NI-S6', sub: 'ni-gubahan', type: 'num', ans: m,
      q: L(`Jadual menunjukkan indeks harga dan pemberat bagi tiga bahan.${tableOf('bm', names, [i1, i2, i3], [w1, '<i>m</i>', w3])}Indeks gubahan ialah ${c.value}. Cari nilai <i>m</i>.`,
        `The table shows the price indices and weightages of three items.${tableOf('en', names, [i1, i2, i3], [w1, '<i>m</i>', w3])}The composite index is ${c.value}. Find the value of <i>m</i>.`),
      sol: lines(`${fr(known + ' + ' + i2 + '<i>m</i>', (w1 + w3) + ' + <i>m</i>')} = ${c.value}`,
        `${known} + ${i2}<i>m</i> = ${c.value * (w1 + w3)} + ${c.value}<i>m</i>`,
        `${nf(i2 - c.value)}<i>m</i> = ${nf(c.value * (w1 + w3) - known)}`,
        `<i>m</i> = <b>${m}</b>`)
    };
  }

  /* ------------------------- ARAS 3: KBAT ------------------------- */

  function K1() {
    const i1 = pick([110, 120, 125, 130, 140, 150]);
    const r = pick([10, 20, 25, 30]);
    const up = Math.random() < 0.7;
    const ans = i1 * (100 + (up ? r : -r)) / 100;
    return {
      id: 'NI-K1', sub: 'ni-berantai', type: 'num', ans: ans,
      q: L(`Indeks gubahan bagi kos membuat sebuah perabot pada tahun 2022 berasaskan tahun 2020 ialah ${i1}. Kos itu dijangka ${up ? 'meningkat' : 'menurun'} sebanyak ${r}% dari tahun 2022 ke tahun 2024.<br>Cari indeks gubahan yang dijangka pada tahun 2024 berasaskan tahun 2020.`,
        `The composite index for the cost of making a piece of furniture in the year 2022 based on the year 2020 is ${i1}. The cost is expected to ${up ? 'increase' : 'decrease'} by ${r}% from the year 2022 to the year 2024.<br>Find the expected composite index in the year 2024 based on the year 2020.`),
      sol: lines(L(`Indeks 2024 berasaskan 2022 = 100 ${up ? '+' : '−'} ${r} = ${100 + (up ? r : -r)}`, `Index for 2024 based on 2022 = 100 ${up ? '+' : '−'} ${r} = ${100 + (up ? r : -r)}`),
        `${IBAR}<sub>24/20</sub> = ${fr(i1 + ' × ' + (100 + (up ? r : -r)), 100)} = <b>${nf(ans)}</b>`)
    };
  }

  function K2() {
    const v = pick([[120, 125, 40], [110, 120, 50], [125, 140, 80], [150, 120, 20], [140, 150, 30], [125, 80, 60], [120, 150, 25]]);
    const p0 = v[2];
    const p2 = p0 * v[0] * v[1] / 10000;
    return {
      id: 'NI-K2', sub: 'ni-berantai', type: 'num', ans: p0,
      q: L(`Indeks harga sebuah barang pada tahun 2022 berasaskan tahun 2020 ialah ${v[0]}, dan pada tahun 2024 berasaskan tahun 2022 ialah ${v[1]}. Harga barang itu pada tahun 2024 ialah ${rm(p2)}.<br>Cari harganya, dalam RM, pada tahun 2020.`,
        `The price index of an item in the year 2022 based on the year 2020 is ${v[0]}, and in the year 2024 based on the year 2022 is ${v[1]}. The price of the item in the year 2024 was ${rm(p2)}.<br>Find its price, in RM, in the year 2020.`),
      sol: lines(`${I}<sub>24/20</sub> = ${fr(v[0] + ' × ' + v[1], 100)} = ${nf(v[0] * v[1] / 100)}`,
        `${fr(d2(p2), Q0)} × 100 = ${nf(v[0] * v[1] / 100)}`,
        `${Q0} = ${fr(d2(p2) + ' × 100', nf(v[0] * v[1] / 100))} = <b>${rm(p0)}</b>`)
    };
  }

  function K3() {
    let s;
    let vals;
    do {
      s = niceSet(3);
      const mean = (s.idx[0] + s.idx[1] + s.idx[2]) / 3;
      const reversed = composite(s.idx, s.wts.slice().reverse()).value;
      vals = [s.c.value, mean, reversed, s.c.top / 100].map(function (x) { return nf(r2(x)); });
    } while (new Set(vals).size < 4);
    const ratio = s.wts.join(' : ');
    const list = s.names.map(function (n, i) { return [n, s.idx[i]]; });
    return {
      id: 'NI-K3', sub: 'ni-gubahan', type: 'mcq',
      q: L(`Indeks harga bagi ${list.map(function (x) { return x[0].bm.toLowerCase() + ' (' + x[1] + ')'; }).join(', ')} digunakan dalam satu resipi dengan nisbah pemberat ${ratio} mengikut tertib itu. Cari indeks gubahan.`,
        `The price indices of ${list.map(function (x) { return x[0].en.toLowerCase() + ' (' + x[1] + ')'; }).join(', ')} are used in a recipe with weightages in the ratio ${ratio} in that order. Find the composite index.`),
      opts: mcq(vals[0], [[vals[1], 'ni-tanpa-pemberat'], [vals[2], 'ni-padan'], [vals[3], 'ni-jumlah-pemberat']]),
      sol: lines(`${IBAR} = ${fr(sumText(s), s.wts.join(' + '))}`, `= ${fr(s.c.top, s.c.bottom)} = <b>${vals[0]}</b>`)
    };
  }

  /* Indeks gubahan dengan satu indeks tidak diketahui, kemudian harga dicari. */
  function unknownIndex() {
    let s;
    do {
      s = niceSet(3);
    } while (s.idx[0] === 100);
    const p0 = pick([20, 40, 50, 80]);
    return { s: s, p0: p0, p1: p0 * s.idx[0] / 100, rest: s.c.top - s.idx[0] * s.wts[0] };
  }

  function K4() {
    const v = unknownIndex();
    const s = v.s;
    const shown = ['<i>x</i>', s.idx[1], s.idx[2]];
    return {
      id: 'NI-K4', sub: 'ni-app', type: 'num', ans: v.p1,
      q: L(`Jadual menunjukkan indeks harga pada tahun 2024 berasaskan tahun 2020 dan pemberat bagi tiga bahan.${tableOf('bm', s.names, shown, s.wts)}Indeks gubahan ialah ${s.c.value}. Harga ${s.names[0].bm.toLowerCase()} pada tahun 2020 ialah ${rm(v.p0)}. Cari harganya, dalam RM, pada tahun 2024.`,
        `The table shows the price indices in the year 2024 based on the year 2020 and the weightages of three items.${tableOf('en', s.names, shown, s.wts)}The composite index is ${s.c.value}. The price of ${s.names[0].en.toLowerCase()} in the year 2020 was ${rm(v.p0)}. Find its price, in RM, in the year 2024.`),
      sol: lines(`${fr((s.wts[0] === 1 ? '' : s.wts[0]) + '<i>x</i> + ' + v.rest, s.c.bottom)} = ${s.c.value}`,
        `<i>x</i> = ${s.idx[0]}`,
        `${fr(Q1, d2(v.p0))} × 100 = ${s.idx[0]}`,
        `${Q1} = <b>${rm(v.p1)}</b>`)
    };
  }

  function K5() {
    const v = unknownIndex();
    const s = v.s;
    const shown = ['<i>x</i>', s.idx[1], s.idx[2]];
    const w0 = s.wts[0] === 1 ? '' : s.wts[0];
    return {
      id: 'NI-K5', sub: 'ni-app', type: 'order',
      q: L(`Jadual menunjukkan indeks harga pada tahun 2024 berasaskan tahun 2020 dan pemberat bagi tiga bahan.${tableOf('bm', s.names, shown, s.wts)}Indeks gubahan ialah ${s.c.value}, dan harga ${s.names[0].bm.toLowerCase()} pada tahun 2020 ialah ${rm(v.p0)}.<br>Susun langkah untuk mencari harga ${s.names[0].bm.toLowerCase()} pada tahun 2024.`,
        `The table shows the price indices in the year 2024 based on the year 2020 and the weightages of three items.${tableOf('en', s.names, shown, s.wts)}The composite index is ${s.c.value}, and the price of ${s.names[0].en.toLowerCase()} in the year 2020 was ${rm(v.p0)}.<br>Arrange the steps to find the price of ${s.names[0].en.toLowerCase()} in the year 2024.`),
      steps: [
        `${fr(w0 + '<i>x</i> + ' + v.rest, s.c.bottom)} = ${s.c.value}`,
        `${w0}<i>x</i> + ${v.rest} = ${s.c.value * s.c.bottom}`,
        `<i>x</i> = ${s.idx[0]}`,
        `${fr(Q1, d2(v.p0))} × 100 = ${s.idx[0]}`,
        `${Q1} = ${rm(v.p1)}`
      ]
    };
  }

  function K6() {
    const v = pick([[150, 120, 125], [132, 110, 120], [140, 112, 125], [156, 120, 130], [180, 150, 120], [168, 140, 120], [100, 80, 125], [165, 110, 150]]);
    return {
      id: 'NI-K6', sub: 'ni-berantai', type: 'num', ans: v[2],
      q: L(`Indeks harga sebuah barang pada tahun 2024 berasaskan tahun 2020 ialah ${v[0]}, dan pada tahun 2024 berasaskan tahun 2022 ialah ${v[1]}. Cari indeks harga pada tahun 2022 berasaskan tahun 2020.`,
        `The price index of an item in the year 2024 based on the year 2020 is ${v[0]}, and in the year 2024 based on the year 2022 is ${v[1]}. Find the price index in the year 2022 based on the year 2020.`),
      sol: lines(`${I}<sub>24/20</sub> = ${fr(I + '<sub>22/20</sub> × ' + I + '<sub>24/22</sub>', 100)}`,
        `${v[0]} = ${fr(I + '<sub>22/20</sub> × ' + v[1], 100)}`,
        `${I}<sub>22/20</sub> = ${fr(v[0] + ' × 100', v[1])} = <b>${v[2]}</b>`)
    };
  }

  registerTopic('T4B10', {
    subs: {
      'ni-indeks': L('Nombor indeks dan indeks harga', 'Index numbers and price indices'),
      'ni-gubahan': L('Indeks gubahan', 'Composite index'),
      'ni-berantai': L('Indeks merentas beberapa tahun asas', 'Indices across different base years'),
      'ni-app': L('Penyelesaian masalah nombor indeks', 'Problem solving with index numbers')
    },
    errs: {
      'ni-tafsir': L('Tafsiran nombor indeks salah (indeks dibandingkan dengan 100)', 'Index number interpreted wrongly (the index is compared with 100)'),
      'ni-tambah': L('Indeks ditambah, bukan didarab dan dibahagi 100', 'Indices added instead of multiplied and divided by 100'),
      'ni-bahagi': L('Indeks dibahagi, bukan didarab', 'Indices divided instead of multiplied'),
      'ni-tanpa-pemberat': L('Pemberat diabaikan (purata biasa digunakan)', 'Weightages ignored (a simple average was used)'),
      'ni-padan': L('Pemberat dipadankan dengan bahan yang salah', 'Weightages matched to the wrong items'),
      'ni-jumlah-pemberat': L('Tidak membahagi dengan jumlah pemberat', 'Did not divide by the sum of the weightages')
    },
    levels: [
      [A1, A2, A3, A4, A5, A6],
      [S1, S2, S3, S4, S5, S6],
      [K1, K2, K3, K4, K5, K6]
    ]
  });
})();
