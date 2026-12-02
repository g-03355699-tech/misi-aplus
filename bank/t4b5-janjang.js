'use strict';
/* =====================================================================
   Bank soalan: Tingkatan 4 Bab 5 - Janjang (Progressions)
   Setiap penjana menghasilkan soalan dengan nombor rawak.
   ===================================================================== */
(function () {
  const Tn = function (n) { return '<i>T</i><sub>' + n + '</sub>'; };
  const Sn = function (n) { return '<i>S</i><sub>' + n + '</sub>'; };
  const SINF = '<i>S</i><sub>∞</sub>';
  const A = '<i>a</i>';
  const D = '<i>d</i>';
  const R = '<i>r</i>';
  const N = '<i>n</i>';

  /* ------------------------- ARAS 1: ASAS ------------------------- */

  function A1() {
    const a = ri(-9, 12);
    const d = pick([-5, -4, -3, -2, 2, 3, 4, 5, 6, 7]);
    const n = ri(8, 20);
    const ans = a + (n - 1) * d;
    const s = seq(a, a + d, a + 2 * d);
    return {
      id: 'J-A1', sub: 'ap-tn', type: 'num', ans: ans,
      q: L(`Cari sebutan ke-${n} bagi janjang aritmetik<br>${s}`,
        `Find the ${ordEn(n)} term of the arithmetic progression<br>${s}`),
      sol: lines(
        `${A} = ${nf(a)}, ${D} = ${nf(a + d)} − ${pn(a)} = ${nf(d)}`,
        `${Tn('n')} = ${A} + (${N} − 1)${D}`,
        `${Tn(n)} = ${nf(a)} + (${n} − 1)(${nf(d)}) = <b>${nf(ans)}</b>`)
    };
  }

  function A2() {
    const a = ri(2, 9);
    const d = ri(2, 6);
    const n = pick([10, 12, 15, 20]);
    const ans = n / 2 * (2 * a + (n - 1) * d);
    const s = seq(a, a + d, a + 2 * d);
    return {
      id: 'J-A2', sub: 'ap-sn', type: 'mcq',
      q: L(`Cari hasil tambah ${n} sebutan pertama bagi janjang aritmetik<br>${s}`,
        `Find the sum of the first ${n} terms of the arithmetic progression<br>${s}`),
      opts: mcq(nf(ans), [
        [nf(a + (n - 1) * d), 'tn-sn'],
        [nf(n / 2 * (2 * a + n * d)), 'n-1'],
        [nf(n / 2 * (a + (n - 1) * d)), 'rumus-sn']
      ]),
      sol: lines(
        `${A} = ${a}, ${D} = ${d}`,
        `${Sn('n')} = ${fr(N, 2)}[2${A} + (${N} − 1)${D}]`,
        `${Sn(n)} = ${fr(n, 2)}[2(${a}) + (${n} − 1)(${d})] = <b>${nf(ans)}</b>`)
    };
  }

  function A3() {
    const a = pick([2, 3, 4, 5]);
    const r = pick([2, 3, -2]);
    const n = ri(5, 7);
    const ans = a * Math.pow(r, n - 1);
    const s = seq(a, a * r, a * r * r);
    return {
      id: 'J-A3', sub: 'gp-tn', type: 'num', ans: ans,
      q: L(`Cari sebutan ke-${n} bagi janjang geometri<br>${s}`,
        `Find the ${ordEn(n)} term of the geometric progression<br>${s}`),
      sol: lines(
        `${A} = ${a}, ${R} = ${fr(nf(a * r), a)} = ${nf(r)}`,
        `${Tn('n')} = ${A}${R}<sup>${N} − 1</sup>`,
        `${Tn(n)} = ${a}${pn(r) === nf(r) ? '(' + r + ')' : pn(r)}<sup>${n - 1}</sup> = <b>${nf(ans)}</b>`)
    };
  }

  function A4() {
    const k = pick([2, 3, 4]);
    const first = ri(1, 3) * k * k * k;
    const second = first / k;
    const third = second / k;
    return {
      id: 'J-A4', sub: 'gp-tn', type: 'mcq',
      q: L(`Cari nisbah sepunya bagi janjang geometri<br>${seq(first, second, third)}`,
        `Find the common ratio of the geometric progression<br>${seq(first, second, third)}`),
      opts: mcq(fr(1, k), [
        [nf(k), 'nisbah-songsang'],
        [nf(second - first), 'beza-nisbah'],
        [fr(1, k * k), 'kira']
      ]),
      sol: lines(
        `${R} = ${fr(Tn(2), Tn(1))} = ${fr(second, first)} = <b>${fr(1, k)}</b>`,
        L('Nisbah sepunya ialah sebutan <b>bahagi</b> sebutan sebelumnya, bukan tolak.',
          'The common ratio is a term <b>divided by</b> the previous term, not subtracted.'))
    };
  }

  function A5() {
    const pool = [
      [L('Sebutan ke-<i>n</i> janjang aritmetik', '<i>n</i>th term of an arithmetic progression'),
        `${A} + (${N} − 1)${D}`],
      [L('Hasil tambah <i>n</i> sebutan janjang aritmetik', 'Sum of <i>n</i> terms of an arithmetic progression'),
        `${fr(N, 2)}[2${A} + (${N} − 1)${D}]`],
      [L('Sebutan ke-<i>n</i> janjang geometri', '<i>n</i>th term of a geometric progression'),
        `${A}${R}<sup>${N} − 1</sup>`],
      [L('Hasil tambah <i>n</i> sebutan janjang geometri', 'Sum of <i>n</i> terms of a geometric progression'),
        fr(`${A}(${R}<sup>${N}</sup> − 1)`, `${R} − 1`)],
      [L('Hasil tambah ketakterhinggaan janjang geometri', 'Sum to infinity of a geometric progression'),
        fr(A, `1 − ${R}`)]
    ];
    return {
      id: 'J-A5', sub: 'jj-rumus', type: 'match',
      q: L('Padankan setiap kuantiti dengan rumusnya.', 'Match each quantity with its formula.'),
      pairs: shuffle(pool).slice(0, 4)
    };
  }

  function A6() {
    const ratio = pick([[1, 2], [1, 3], [1, 4], [1, 5], [2, 3], [3, 4]]);
    const rn = ratio[0];
    const rd = ratio[1];
    const a = (rd - rn) * ri(2, 9);
    const ans = a * rd / (rd - rn);
    return {
      id: 'J-A6', sub: 'gp-inf', type: 'num', ans: ans,
      q: L(`Suatu janjang geometri mempunyai sebutan pertama ${a} dan nisbah sepunya ${fr(rn, rd)}.<br>Cari hasil tambah ketakterhinggaan janjang itu.`,
        `A geometric progression has first term ${a} and common ratio ${fr(rn, rd)}.<br>Find the sum to infinity of the progression.`),
      sol: lines(
        `${SINF} = ${fr(A, `1 − ${R}`)}`,
        `${SINF} = ${fr(a, `1 − ${fr(rn, rd)}`)} = ${fr(a, fr(rd - rn, rd))} = <b>${nf(ans)}</b>`)
    };
  }

  /* ----------------------- ARAS 2: SEDERHANA ----------------------- */

  function S1() {
    const a = ri(-8, 10);
    const d = nz(-5, 6);
    const p = ri(2, 4);
    const q = ri(6, 10);
    const tp = a + (p - 1) * d;
    const tq = a + (q - 1) * d;
    return {
      id: 'J-S1', sub: 'ap-tn', type: 'num', ans: a,
      q: L(`Dalam suatu janjang aritmetik, sebutan ke-${p} ialah ${nf(tp)} dan sebutan ke-${q} ialah ${nf(tq)}.<br>Cari sebutan pertama.`,
        `In an arithmetic progression, the ${ordEn(p)} term is ${nf(tp)} and the ${ordEn(q)} term is ${nf(tq)}.<br>Find the first term.`),
      sol: lines(
        `${Tn(q)} − ${Tn(p)} = (${q} − ${p})${D}`,
        `${nf(tq)} − ${pn(tp)} = ${q - p}${D} &nbsp;⟹&nbsp; ${D} = ${nf(d)}`,
        `${A} = ${Tn(p)} − (${p} − 1)${D} = ${nf(tp)} − ${p - 1}(${nf(d)}) = <b>${nf(a)}</b>`)
    };
  }

  function S2() {
    const a = ri(2, 15);
    const d = pick([3, 4, 5, 6, 7, -3, -4, -5]);
    const n = ri(12, 30);
    const last = a + (n - 1) * d;
    const s = seq(a, a + d, a + 2 * d);
    return {
      id: 'J-S2', sub: 'ap-tn', type: 'num', ans: n,
      q: L(`Sebutan ke berapakah yang bernilai ${nf(last)} dalam janjang aritmetik<br>${s}`,
        `Which term of the arithmetic progression has the value ${nf(last)}?<br>${s}`),
      sol: lines(
        `${A} = ${a}, ${D} = ${nf(d)}`,
        `${a} + (${N} − 1)(${nf(d)}) = ${nf(last)}`,
        `${N} − 1 = ${fr(nf(last - a), nf(d))} = ${n - 1}`,
        `${N} = <b>${n}</b>`)
    };
  }

  function S3() {
    let p;
    let q;
    let k;
    let ans;
    const sk = function (m) { return p * m * m + q * m; };
    do {
      p = ri(1, 4);
      q = nz(-5, 6);
      k = ri(4, 9);
      ans = sk(k) - sk(k - 1);
    } while (new Set([ans, sk(k), sk(k + 1) - sk(k), 2 * p * k + q]).size < 4);
    return {
      id: 'J-S3', sub: 'ap-sn', type: 'mcq',
      q: L(`Hasil tambah ${N} sebutan pertama suatu janjang aritmetik diberi oleh ${Sn('n')} = ${poly([p, q, 0], 'n')}.<br>Cari sebutan ke-${k}.`,
        `The sum of the first ${N} terms of an arithmetic progression is given by ${Sn('n')} = ${poly([p, q, 0], 'n')}.<br>Find the ${ordEn(k)} term.`),
      opts: mcq(nf(ans), [
        [nf(sk(k)), 'tn-sn'],
        [nf(sk(k + 1) - sk(k)), 'indeks-sebutan'],
        [nf(2 * p * k + q), 'kira']
      ]),
      sol: lines(
        `${Tn('n')} = ${Sn('n')} − ${Sn('n − 1')}`,
        `${Sn(k)} = ${nf(sk(k))}, &nbsp;${Sn(k - 1)} = ${nf(sk(k - 1))}`,
        `${Tn(k)} = ${nf(sk(k))} − ${pn(sk(k - 1))} = <b>${nf(ans)}</b>`)
    };
  }

  function S4() {
    const r = pick([2, 3, -2, -3]);
    const a = pick([1, 2, 3, 4, 5, -2]);
    const t2 = a * r;
    const t5 = a * Math.pow(r, 4);
    return {
      id: 'J-S4', sub: 'gp-tn', type: 'num', ans: r,
      q: L(`Dalam suatu janjang geometri, sebutan ke-2 ialah ${nf(t2)} dan sebutan ke-5 ialah ${nf(t5)}.<br>Cari nisbah sepunya.`,
        `In a geometric progression, the 2nd term is ${nf(t2)} and the 5th term is ${nf(t5)}.<br>Find the common ratio.`),
      sol: lines(
        `${A}${R} = ${nf(t2)}, &nbsp;${A}${R}<sup>4</sup> = ${nf(t5)}`,
        `${fr(`${A}${R}<sup>4</sup>`, `${A}${R}`)} = ${fr(nf(t5), nf(t2))} &nbsp;⟹&nbsp; ${R}<sup>3</sup> = ${nf(r * r * r)}`,
        `${R} = <b>${nf(r)}</b>`)
    };
  }

  function S5() {
    const block = pick([12, 15, 18, 21, 24, 27, 36, 45, 48, 54, 57, 63, 72, 81]);
    const g = gcd(block, 99);
    const dec = '0.' + block + block + block + '…';
    return {
      id: 'J-S5', sub: 'gp-inf', type: 'order',
      q: L(`Susun langkah untuk menukarkan perpuluhan berulang ${dec} kepada pecahan termudah.`,
        `Arrange the steps to convert the recurring decimal ${dec} into a fraction in its simplest form.`),
      steps: [
        `${dec} = 0.${block} + 0.00${block} + 0.0000${block} + …`,
        `${A} = 0.${block}, &nbsp;${R} = 0.01`,
        `${SINF} = ${fr(A, `1 − ${R}`)} = ${fr('0.' + block, '1 − 0.01')}`,
        `= ${fr('0.' + block, '0.99')} = ${fr(block, 99)}`,
        `= ${fr(block / g, 99 / g)}`
      ]
    };
  }

  function S6() {
    const a = pick([2, 3, 4, 5]);
    const r = 3;
    const n = ri(4, 6);
    const ans = a * (Math.pow(r, n) - 1) / (r - 1);
    const s = seq(a, a * r, a * r * r);
    return {
      id: 'J-S6', sub: 'gp-sn', type: 'mcq',
      q: L(`Cari hasil tambah ${n} sebutan pertama bagi janjang geometri<br>${s}`,
        `Find the sum of the first ${n} terms of the geometric progression<br>${s}`),
      opts: mcq(nf(ans), [
        [nf(a * Math.pow(r, n - 1)), 'tn-sn'],
        [nf(a * (Math.pow(r, n - 1) - 1) / (r - 1)), 'n-1'],
        [nf(a * (Math.pow(r, n) - 1)), 'rumus-sn']
      ]),
      sol: lines(
        `${A} = ${a}, ${R} = ${r}`,
        `${Sn('n')} = ${fr(`${A}(${R}<sup>${N}</sup> − 1)`, `${R} − 1`)}`,
        `${Sn(n)} = ${fr(`${a}(${r}<sup>${n}</sup> − 1)`, `${r} − 1`)} = <b>${nf(ans)}</b>`)
    };
  }

  /* ------------------------- ARAS 3: KBAT ------------------------- */

  function K1() {
    const a = pick([20, 30, 40, 50]);
    const d = pick([5, 10]);
    const n = ri(8, 15);
    const total = n * (2 * a + (n - 1) * d) / 2;
    const c = 2 * a + (n - 1) * d;
    return {
      id: 'J-K1', sub: 'jj-app', type: 'num', ans: n,
      q: L(`Aiman menyimpan RM${a} pada bulan pertama. Pada setiap bulan berikutnya, dia menyimpan RM${d} lebih daripada bulan sebelumnya.<br>Selepas berapa bulankah jumlah simpanannya menjadi RM${total}?`,
        `Aiman saves RM${a} in the first month. In each following month, he saves RM${d} more than in the previous month.<br>After how many months will his total savings be RM${total}?`),
      sol: lines(
        L(`Janjang aritmetik: ${A} = ${a}, ${D} = ${d}, ${Sn('n')} = ${total}`,
          `Arithmetic progression: ${A} = ${a}, ${D} = ${d}, ${Sn('n')} = ${total}`),
        `${fr(N, 2)}[2(${a}) + (${N} − 1)(${d})] = ${total}`,
        `${poly([d, 2 * a - d, -2 * total], 'n')} = 0`,
        `(${N} − ${n})(${poly([d, c], 'n')}) = 0`,
        L(`${N} > 0, maka ${N} = <b>${n}</b>`, `${N} > 0, so ${N} = <b>${n}</b>`))
    };
  }

  function K2() {
    const ratio = pick([[1, 2], [2, 3], [3, 4], [3, 5]]);
    const rn = ratio[0];
    const rd = ratio[1];
    const h = (rd - rn) * pick([4, 5, 6, 8, 10]);
    const down = h * rd / (rd - rn);
    const up = h * rn / (rd - rn);
    const ans = down + up;
    const rH = fr(rn, rd);
    return {
      id: 'J-K2', sub: 'jj-app', type: 'mcq',
      q: L(`Sebiji bola dijatuhkan dari ketinggian ${h} m. Selepas setiap hentakan pada lantai, bola itu melantun setinggi ${rH} daripada ketinggian sebelumnya.<br>Cari jumlah jarak mencancang, dalam m, yang dilalui oleh bola itu sehingga ia berhenti.`,
        `A ball is dropped from a height of ${h} m. After each bounce on the floor, the ball rises to ${rH} of its previous height.<br>Find the total vertical distance, in m, travelled by the ball until it stops.`),
      opts: mcq(nf(ans), [
        [nf(down), 'lantun'],
        [nf(2 * down), 'lantun'],
        [nf(up), 'lantun']
      ]),
      sol: lines(
        L(`Jarak turun: ${h} + ${h}(${rH}) + ${h}(${rH})<sup>2</sup> + … = ${fr(h, `1 − ${rH}`)} = ${nf(down)}`,
          `Distance going down: ${h} + ${h}(${rH}) + ${h}(${rH})<sup>2</sup> + … = ${fr(h, `1 − ${rH}`)} = ${nf(down)}`),
        L(`Jarak naik: ${h}(${rH}) + ${h}(${rH})<sup>2</sup> + … = ${fr(`${h}(${rH})`, `1 − ${rH}`)} = ${nf(up)}`,
          `Distance going up: ${h}(${rH}) + ${h}(${rH})<sup>2</sup> + … = ${fr(`${h}(${rH})`, `1 − ${rH}`)} = ${nf(up)}`),
        L(`Jumlah jarak = ${nf(down)} + ${nf(up)} = <b>${nf(ans)} m</b>`,
          `Total distance = ${nf(down)} + ${nf(up)} = <b>${nf(ans)} m</b>`))
    };
  }

  function K3() {
    let k;
    let p;
    let q;
    let s;
    do {
      k = ri(2, 9);
      p = ri(-5, 5);
      q = ri(-5, 5);
      s = 2 * q - p - k;
    } while (k + q - p === 0 || Math.abs(s) > 12);
    const t1 = lin(1, p);
    const t2 = lin(2, q);
    const t3 = lin(4, s);
    return {
      id: 'J-K3', sub: 'ap-tn', type: 'num', ans: k,
      q: L(`Tiga sebutan berturutan suatu janjang aritmetik ialah<br>${t1}, &nbsp;${t2} &nbsp;dan&nbsp; ${t3}.<br>Cari nilai <i>x</i>.`,
        `Three consecutive terms of an arithmetic progression are<br>${t1}, &nbsp;${t2} &nbsp;and&nbsp; ${t3}.<br>Find the value of <i>x</i>.`),
      sol: lines(
        L('Beza sepunya adalah sama:', 'The common difference is the same:'),
        `(${t2}) − (${t1}) = (${t3}) − (${t2})`,
        `${lin(1, q - p)} = ${lin(2, s - q)}`,
        `<i>x</i> = <b>${nf(k)}</b>`)
    };
  }

  function K4() {
    const a = pick([2, 3, 5]);
    const limit = pick([1000, 2000, 5000, 10000]);
    let n = 1;
    while (a * (Math.pow(2, n) - 1) <= limit) {
      n++;
    }
    const bound = limit / a + 1;
    const lg = Math.log(bound) / Math.log(2);
    return {
      id: 'J-K4', sub: 'gp-sn', type: 'num', ans: n,
      q: L(`Diberi janjang geometri ${seq(a, 2 * a, 4 * a)}<br>Cari nilai ${N} yang terkecil supaya hasil tambah ${N} sebutan pertama melebihi ${limit}.`,
        `Given the geometric progression ${seq(a, 2 * a, 4 * a)}<br>Find the smallest value of ${N} such that the sum of the first ${N} terms exceeds ${limit}.`),
      sol: lines(
        `${A} = ${a}, ${R} = 2`,
        `${fr(`${a}(2<sup>${N}</sup> − 1)`, '2 − 1')} > ${limit}`,
        `2<sup>${N}</sup> > ${nf(bound)}`,
        `${N} > ${fr(`log<sub>10</sub> ${nf(bound)}`, 'log<sub>10</sub> 2')} = ${lg.toFixed(2)}`,
        `${N} = <b>${n}</b>`)
    };
  }

  function K5() {
    const a = pick([2, 3, 4, 5, 6]);
    const r = pick([2, 3]);
    const t2 = a * r;
    const t5 = a * Math.pow(r, 4);
    const s6 = a * (Math.pow(r, 6) - 1) / (r - 1);
    return {
      id: 'J-K5', sub: 'gp-sn', type: 'order',
      q: L(`Sebutan ke-2 dan sebutan ke-5 suatu janjang geometri masing-masing ialah ${t2} dan ${t5}.<br>Susun langkah untuk mencari hasil tambah 6 sebutan pertama.`,
        `The 2nd term and the 5th term of a geometric progression are ${t2} and ${t5} respectively.<br>Arrange the steps to find the sum of the first 6 terms.`),
      steps: [
        `${A}${R} = ${t2}, &nbsp;${A}${R}<sup>4</sup> = ${t5}`,
        `${R}<sup>3</sup> = ${fr(t5, t2)} = ${r * r * r}`,
        `${R} = ${r}`,
        `${A} = ${fr(t2, r)} = ${a}`,
        `${Sn(6)} = ${fr(`${a}(${r}<sup>6</sup> − 1)`, `${r} − 1`)} = ${s6}`
      ]
    };
  }

  function K6() {
    const k = ri(2, 6);
    return {
      id: 'J-K6', sub: 'gp-inf', type: 'num', ans: (k - 1) / k, ansH: fr(k - 1, k),
      q: L(`Hasil tambah ketakterhinggaan suatu janjang geometri ialah ${k} kali sebutan pertamanya.<br>Cari nisbah sepunya. (Jawapan boleh ditaip sebagai pecahan, contohnya 2/5.)`,
        `The sum to infinity of a geometric progression is ${k} times its first term.<br>Find the common ratio. (You may type the answer as a fraction, for example 2/5.)`),
      sol: lines(
        `${fr(A, `1 − ${R}`)} = ${k}${A}`,
        `1 = ${k}(1 − ${R})`,
        `1 − ${R} = ${fr(1, k)}`,
        `${R} = <b>${fr(k - 1, k)}</b>`)
    };
  }

  registerTopic('T4B5', {
    subs: {
      'ap-tn': L('Sebutan ke-n janjang aritmetik', 'nth term of an arithmetic progression'),
      'ap-sn': L('Hasil tambah janjang aritmetik', 'Sum of an arithmetic progression'),
      'gp-tn': L('Sebutan ke-n dan nisbah sepunya janjang geometri', 'nth term and common ratio of a geometric progression'),
      'gp-sn': L('Hasil tambah janjang geometri', 'Sum of a geometric progression'),
      'gp-inf': L('Hasil tambah ketakterhinggaan', 'Sum to infinity'),
      'jj-rumus': L('Rumus janjang', 'Progression formulae'),
      'jj-app': L('Penyelesaian masalah janjang', 'Problem solving with progressions')
    },
    errs: {
      'tn-sn': L('Keliru antara sebutan ke-n (Tₙ) dengan hasil tambah (Sₙ)', 'Confused the nth term (Tₙ) with the sum (Sₙ)'),
      'n-1': L('Tersilap guna n dan (n − 1) dalam rumus', 'Mixed up n and (n − 1) in the formula'),
      'rumus-sn': L('Rumus hasil tambah tidak lengkap', 'Incomplete sum formula'),
      'nisbah-songsang': L('Nisbah sepunya disongsangkan', 'Common ratio inverted'),
      'beza-nisbah': L('Keliru antara beza sepunya dengan nisbah sepunya', 'Confused common difference with common ratio'),
      'indeks-sebutan': L('Tersilap kedudukan sebutan (k dengan k ± 1)', 'Wrong term position (k versus k ± 1)'),
      'lantun': L('Jarak naik dan turun lantunan tidak dikira dengan betul', 'Up and down bounce distances not counted correctly'),
      'kira': L('Kesilapan pengiraan', 'Calculation slip')
    },
    levels: [
      [A1, A2, A3, A4, A5, A6],
      [S1, S2, S3, S4, S5, S6],
      [K1, K2, K3, K4, K5, K6]
    ]
  });
})();
