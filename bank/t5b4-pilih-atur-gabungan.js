'use strict';
/* =====================================================================
   Bank soalan: Tingkatan 5 Bab 4 - Pilih Atur dan Gabungan (Permutation and Combination)
   ===================================================================== */
(function () {
  const fact = function (n) {
    let v = 1;
    for (let i = 2; i <= n; i++) {
      v *= i;
    }
    return v;
  };
  const perm = function (n, r) { return fact(n) / fact(n - r); };
  const npr = function (n, r) { return '<sup>' + n + '</sup><i>P</i><sub>' + r + '</sub>'; };
  const N = '<i>n</i>';
  const Rr = '<i>r</i>';

  /* ------------------------- ARAS 1: ASAS ------------------------- */

  function A1() {
    const p = ri(2, 5);
    const q = ri(2, 4);
    const r = ri(2, 3);
    const ans = p * q * r;
    return {
      id: 'PG-A1', sub: 'pg-darab', type: 'num', ans: ans,
      q: L(`Aina mempunyai ${p} helai baju, ${q} helai seluar dan ${r} pasang kasut. Berapakah bilangan cara dia boleh memilih satu set pakaian yang terdiri daripada sehelai baju, sehelai seluar dan sepasang kasut?`,
        `Aina has ${p} shirts, ${q} pairs of trousers and ${r} pairs of shoes. In how many ways can she choose an outfit consisting of one shirt, one pair of trousers and one pair of shoes?`),
      sol: lines(L('Petua pendaraban:', 'Multiplication rule:'), `${p} × ${q} × ${r} = <b>${ans}</b>`)
    };
  }

  function A2() {
    const n = ri(5, 8);
    const r = ri(2, 3);
    const ans = perm(n, r);
    const factors = [];
    for (let i = 0; i < r; i++) {
      factors.push(n - i);
    }
    return {
      id: 'PG-A2', sub: 'pg-atur', type: 'num', ans: ans,
      q: L(`Cari nilai ${npr(n, r)}.`, `Find the value of ${npr(n, r)}.`),
      sol: lines(`${npr(n, r)} = ${fr(n + '!', '(' + n + ' − ' + r + ')!')} = ${fr(n + '!', (n - r) + '!')}`,
        `= ${factors.join(' × ')} = <b>${ans}</b>`)
    };
  }

  function A3() {
    const n = ri(5, 9);
    const r = ri(2, 3);
    const ans = ncr(n, r);
    return {
      id: 'PG-A3', sub: 'pg-gabung', type: 'num', ans: ans,
      q: L(`Cari nilai ${ncrH(n, r)}.`, `Find the value of ${ncrH(n, r)}.`),
      sol: lines(`${ncrH(n, r)} = ${fr(n + '!', r + '!(' + n + ' − ' + r + ')!')} = ${fr(npr(n, r), r + '!')}`,
        `= ${fr(perm(n, r), fact(r))} = <b>${ans}</b>`)
    };
  }

  function A4() {
    const n = ri(6, 10);
    const r = 3;
    const ordered = Math.random() < 0.5;
    const right = ordered ? npr(n, r) : ncrH(n, r);
    const wrong = ordered ? ncrH(n, r) : npr(n, r);
    return {
      id: 'PG-A4', sub: 'pg-atur', type: 'mcq',
      q: ordered
        ? L(`Seorang pengerusi, seorang setiausaha dan seorang bendahari hendak dipilih daripada ${n} orang ahli kelab. Ungkapan manakah yang memberi bilangan cara pemilihan?`,
          `A chairperson, a secretary and a treasurer are to be chosen from ${n} club members. Which expression gives the number of ways of choosing them?`)
        : L(`Tiga orang wakil hendak dipilih daripada ${n} orang ahli kelab, tanpa jawatan tertentu. Ungkapan manakah yang memberi bilangan cara pemilihan?`,
          `Three representatives are to be chosen from ${n} club members, with no particular posts. Which expression gives the number of ways of choosing them?`),
      opts: mcq(right, [
        [wrong, 'pg-atur-gabung'],
        [n + '<sup>' + r + '</sup>', 'pg-ulang'],
        [n + ' × ' + r, 'pg-ulang']
      ]),
      sol: lines(ordered
        ? L('Jawatan berbeza, jadi <b>tertib penting</b>: gunakan pilih atur.', 'The posts are different, so <b>order matters</b>: use a permutation.')
        : L('Tiada jawatan, jadi <b>tertib tidak penting</b>: gunakan gabungan.', 'There are no posts, so <b>order does not matter</b>: use a combination.'),
        L(`Bilangan cara = <b>${right}</b> = ${ordered ? perm(n, r) : ncr(n, r)}`, `Number of ways = <b>${right}</b> = ${ordered ? perm(n, r) : ncr(n, r)}`))
    };
  }

  function A5() {
    const pool = [
      [L(`Susunan ${N} objek berlainan dalam satu baris`, `Arrangements of ${N} different objects in a row`), `${N}!`],
      [`<sup>${N}</sup><i>P</i><sub>${Rr}</sub>`, fr(`${N}!`, `(${N} − ${Rr})!`)],
      [`<sup>${N}</sup><i>C</i><sub>${Rr}</sub>`, fr(`${N}!`, `${Rr}!(${N} − ${Rr})!`)],
      [L(`Susunan ${N} objek berlainan dalam satu bulatan`, `Arrangements of ${N} different objects in a circle`), `(${N} − 1)!`],
      [L(`Susunan ${N} objek dengan <i>p</i> objek secaman`, `Arrangements of ${N} objects with <i>p</i> identical objects`), fr(`${N}!`, '<i>p</i>!')],
      ['0!', '1']
    ];
    return {
      id: 'PG-A5', sub: 'pg-atur', type: 'match',
      q: L('Padankan setiap perkara dengan rumus atau nilainya.', 'Match each item with its formula or value.'),
      pairs: shuffle(pool).slice(0, 4)
    };
  }

  function A6() {
    const n = ri(4, 6);
    const ans = fact(n);
    const factors = [];
    for (let i = n; i >= 1; i--) {
      factors.push(i);
    }
    return {
      id: 'PG-A6', sub: 'pg-atur', type: 'num', ans: ans,
      q: L(`Berapakah bilangan cara untuk menyusun ${n} buah buku yang berlainan dalam satu baris di atas rak?`,
        `In how many ways can ${n} different books be arranged in a row on a shelf?`),
      sol: lines(`${n}! = ${factors.join(' × ')}`, `= <b>${ans}</b>`)
    };
  }

  /* ----------------------- ARAS 2: SEDERHANA ----------------------- */

  function S1() {
    const word = pick(['MALAYSIA', 'BUKU', 'MATEMATIK', 'STATISTIK', 'NOMBOR', 'GABUNGAN', 'RUMUS', 'PELAJAR', 'ANGKA', 'KELAS', 'JADUAL']);
    const counts = {};
    word.split('').forEach(function (ch) { counts[ch] = (counts[ch] || 0) + 1; });
    const repeats = Object.keys(counts).filter(function (ch) { return counts[ch] > 1; });
    const denom = repeats.reduce(function (acc, ch) { return acc * fact(counts[ch]); }, 1);
    const ans = fact(word.length) / denom;
    const denH = repeats.map(function (ch) { return counts[ch] + '!'; }).join(' ');
    const note = repeats.map(function (ch) { return ch + ' × ' + counts[ch]; }).join(', ');
    return {
      id: 'PG-S1', sub: 'pg-syarat', type: 'num', ans: ans,
      q: L(`Cari bilangan cara untuk menyusun semua huruf dalam perkataan <b>${word}</b>.`,
        `Find the number of ways to arrange all the letters of the word <b>${word}</b>.`),
      sol: repeats.length
        ? lines(L(`${word.length} huruf dengan huruf secaman: ${note}`, `${word.length} letters with identical letters: ${note}`),
          `${fr(word.length + '!', denH)} = ${fr(fact(word.length), denom)}`, `= <b>${ans}</b>`)
        : lines(L(`${word.length} huruf yang semuanya berlainan`, `${word.length} letters, all different`), `${word.length}! = <b>${ans}</b>`)
    };
  }

  function S2() {
    const n = ri(4, 7);
    const ans = 2 * fact(n - 1);
    return {
      id: 'PG-S2', sub: 'pg-syarat', type: 'num', ans: ans,
      q: L(`${n} orang murid, termasuk Ali dan Bala, hendak disusun dalam satu baris. Cari bilangan susunan jika Ali dan Bala mesti berdiri bersebelahan.`,
        `${n} students, including Ali and Bala, are to be arranged in a row. Find the number of arrangements if Ali and Bala must stand next to each other.`),
      sol: lines(L(`Anggap Ali dan Bala sebagai satu unit: ${n - 1} unit disusun dalam (${n - 1})! cara.`,
        `Treat Ali and Bala as one unit: ${n - 1} units can be arranged in (${n - 1})! ways.`),
        L('Ali dan Bala boleh bertukar tempat: 2! cara.', 'Ali and Bala can swap places: 2! ways.'),
        `${n - 1}! × 2! = ${fact(n - 1)} × 2 = <b>${ans}</b>`)
    };
  }

  function S3() {
    const n = ri(4, 7);
    const ans = fact(n) - 2 * fact(n - 1);
    return {
      id: 'PG-S3', sub: 'pg-syarat', type: 'num', ans: ans,
      q: L(`${n} orang murid, termasuk Chong dan Devi, hendak disusun dalam satu baris. Cari bilangan susunan jika Chong dan Devi <b>tidak</b> boleh berdiri bersebelahan.`,
        `${n} students, including Chong and Devi, are to be arranged in a row. Find the number of arrangements if Chong and Devi must <b>not</b> stand next to each other.`),
      sol: lines(L(`Jumlah susunan tanpa syarat = ${n}! = ${fact(n)}`, `Total arrangements without restriction = ${n}! = ${fact(n)}`),
        L(`Susunan dengan Chong dan Devi bersebelahan = ${n - 1}! × 2! = ${2 * fact(n - 1)}`, `Arrangements with Chong and Devi together = ${n - 1}! × 2! = ${2 * fact(n - 1)}`),
        `${fact(n)} − ${2 * fact(n - 1)} = <b>${ans}</b>`)
    };
  }

  function S4() {
    let m;
    let w;
    let a;
    let b;
    let vals;
    do {
      m = ri(4, 7);
      w = ri(4, 6);
      a = ri(1, 3);
      b = ri(1, 3);
      vals = [ncr(m, a) * ncr(w, b), ncr(m, a) + ncr(w, b), perm(m, a) * perm(w, b), ncr(m + w, a + b)];
    } while (new Set(vals).size < 4);
    return {
      id: 'PG-S4', sub: 'pg-gabung', type: 'mcq',
      q: L(`Sebuah jawatankuasa yang terdiri daripada ${a} orang lelaki dan ${b} orang perempuan hendak dipilih daripada ${m} orang lelaki dan ${w} orang perempuan. Cari bilangan cara jawatankuasa itu boleh dibentuk.`,
        `A committee consisting of ${a} ${a === 1 ? 'man' : 'men'} and ${b} ${b === 1 ? 'woman' : 'women'} is to be chosen from ${m} men and ${w} women. Find the number of ways the committee can be formed.`),
      opts: mcq(String(vals[0]), [[String(vals[1]), 'pg-tambah-darab'], [String(vals[2]), 'pg-atur-gabung'], [String(vals[3]), 'pg-syarat-abai']]),
      sol: lines(L(`Pilih lelaki: ${ncrH(m, a)} = ${ncr(m, a)}`, `Choose the men: ${ncrH(m, a)} = ${ncr(m, a)}`),
        L(`Pilih perempuan: ${ncrH(w, b)} = ${ncr(w, b)}`, `Choose the women: ${ncrH(w, b)} = ${ncr(w, b)}`),
        `${ncrH(m, a)} × ${ncrH(w, b)} = ${ncr(m, a)} × ${ncr(w, b)} = <b>${vals[0]}</b>`)
    };
  }

  function S5() {
    const n = pick([5, 6, 7]);
    const evens = Math.floor(n / 2);
    const total = evens * (n - 1) * (n - 2) * (n - 3);
    const digits = [];
    for (let i = 1; i <= n; i++) {
      digits.push(i);
    }
    return {
      id: 'PG-S5', sub: 'pg-atur', type: 'order',
      q: L(`Nombor genap empat digit hendak dibentuk daripada digit ${digits.join(', ')} tanpa ulangan.<br>Susun langkah untuk mencari bilangan nombor yang boleh dibentuk.`,
        `Four-digit even numbers are to be formed from the digits ${digits.join(', ')} without repetition.<br>Arrange the steps to find how many numbers can be formed.`),
      steps: [
        L(`Digit terakhir mesti genap: ${evens} cara`, `The last digit must be even: ${evens} ways`),
        L(`Digit pertama daripada digit yang tinggal: ${n - 1} cara`, `The first digit from the remaining digits: ${n - 1} ways`),
        L(`Digit kedua: ${n - 2} cara`, `The second digit: ${n - 2} ways`),
        L(`Digit ketiga: ${n - 3} cara`, `The third digit: ${n - 3} ways`),
        L(`Bilangan nombor = ${n - 1} × ${n - 2} × ${n - 3} × ${evens} = ${total}`, `Number of numbers = ${n - 1} × ${n - 2} × ${n - 3} × ${evens} = ${total}`)
      ]
    };
  }

  function S6() {
    const n0 = ri(5, 12);
    const v = ncr(n0, 2);
    return {
      id: 'PG-S6', sub: 'pg-gabung', type: 'num', ans: n0,
      q: L(`Diberi <sup>${N}</sup><i>C</i><sub>2</sub> = ${v}. Cari nilai ${N}.`, `Given <sup>${N}</sup><i>C</i><sub>2</sub> = ${v}. Find the value of ${N}.`),
      sol: lines(`${fr(N + '(' + N + ' − 1)', 2)} = ${v}`, `${poly([1, -1, -2 * v], 'n')} = 0`,
        `(${N} − ${n0})(${N} + ${n0 - 1}) = 0`,
        L(`${N} > 0, maka ${N} = <b>${n0}</b>`, `${N} > 0, so ${N} = <b>${n0}</b>`))
    };
  }

  /* ------------------------- ARAS 3: KBAT ------------------------- */

  function K1() {
    const m = ri(4, 6);
    const w = ri(3, 5);
    const r = ri(3, 4);
    const all = ncr(m + w, r);
    const none = ncr(m, r);
    const ans = all - none;
    return {
      id: 'PG-K1', sub: 'pg-app', type: 'num', ans: ans,
      q: L(`Sebuah pasukan ${r} orang hendak dipilih daripada ${m} orang lelaki dan ${w} orang perempuan. Cari bilangan cara pasukan itu boleh dibentuk jika pasukan itu mesti mempunyai sekurang-kurangnya seorang perempuan.`,
        `A team of ${r} people is to be chosen from ${m} men and ${w} women. Find the number of ways the team can be formed if it must have at least one woman.`),
      sol: lines(L(`Jumlah pemilihan tanpa syarat = ${ncrH(m + w, r)} = ${all}`, `Total selections without restriction = ${ncrH(m + w, r)} = ${all}`),
        L(`Pemilihan tanpa perempuan = ${ncrH(m, r)} = ${none}`, `Selections with no women = ${ncrH(m, r)} = ${none}`),
        `${all} − ${none} = <b>${ans}</b>`)
    };
  }

  function K2() {
    const v = pick([['KAMPUS', 2], ['RUMAH', 2], ['SEKOLAH', 3], ['PELANGI', 3], ['PENSIL', 2], ['MEJA', 2], ['SUKAN', 2]]);
    const word = v[0];
    const vow = v[1];
    const n = word.length;
    const units = n - vow + 1;
    const ans = fact(units) * fact(vow);
    return {
      id: 'PG-K2', sub: 'pg-syarat', type: 'mcq',
      q: L(`Cari bilangan cara untuk menyusun semua huruf dalam perkataan <b>${word}</b> jika semua huruf vokal mesti berada bersebelahan.`,
        `Find the number of ways to arrange all the letters of the word <b>${word}</b> if all the vowels must be next to one another.`),
      opts: mcq(String(ans), [
        [String(fact(units)), 'pg-blok-dalam'],
        [String(fact(n)), 'pg-syarat-abai'],
        [String(fact(n - vow) * fact(vow)), 'pg-blok-kira']
      ]),
      sol: lines(L(`${word} mempunyai ${n} huruf berlainan, termasuk ${vow} huruf vokal.`, `${word} has ${n} different letters, including ${vow} vowels.`),
        L(`Anggap ${vow} vokal sebagai satu unit: ${n - vow} konsonan + 1 unit = ${units} unit, disusun dalam ${units}! cara.`,
          `Treat the ${vow} vowels as one unit: ${n - vow} consonants + 1 unit = ${units} units, arranged in ${units}! ways.`),
        L(`Vokal dalam unit itu disusun dalam ${vow}! cara.`, `The vowels within the unit are arranged in ${vow}! ways.`),
        `${units}! × ${vow}! = ${fact(units)} × ${fact(vow)} = <b>${ans}</b>`)
    };
  }

  function K3() {
    const p = ri(3, 6);
    const q = ri(3, 6);
    const ans = ncr(p, 2) * ncr(q, 2);
    return {
      id: 'PG-K3', sub: 'pg-app', type: 'num', ans: ans,
      q: L(`${p} garis lurus selari bersilang dengan ${q} garis lurus selari yang lain. Cari bilangan segi empat selari yang terbentuk.`,
        `${p} parallel straight lines intersect ${q} other parallel straight lines. Find the number of parallelograms formed.`),
      sol: lines(L('Setiap segi empat selari memerlukan 2 garis daripada setiap set garis selari.', 'Each parallelogram needs 2 lines from each set of parallel lines.'),
        `${ncrH(p, 2)} × ${ncrH(q, 2)} = ${ncr(p, 2)} × ${ncr(q, 2)} = <b>${ans}</b>`)
    };
  }

  function K4() {
    const v = pick([[[1, 2, 3, 5, 6, 7], 5000], [[2, 4, 5, 6, 8, 9], 5000], [[1, 3, 4, 6, 7, 9], 6000], [[1, 2, 3, 4, 5, 9], 4000],
      [[2, 3, 4, 5, 7, 8], 4000], [[1, 2, 4, 6, 7, 8], 6000]]);
    const digits = v[0];
    const limit = v[1];
    const first = digits.filter(function (d) { return d * 1000 >= limit; }).length;
    const ans = first * 5 * 4 * 3;
    return {
      id: 'PG-K4', sub: 'pg-syarat', type: 'num', ans: ans,
      q: L(`Nombor empat digit hendak dibentuk daripada digit ${digits.join(', ')} tanpa ulangan. Berapakah bilangan nombor yang lebih besar daripada ${limit}?`,
        `Four-digit numbers are to be formed from the digits ${digits.join(', ')} without repetition. How many of the numbers are greater than ${limit}?`),
      sol: lines(L(`Digit pertama mesti ${limit / 1000} atau lebih: ${first} cara`, `The first digit must be ${limit / 1000} or more: ${first} ways`),
        L('Tiga digit seterusnya daripada 5 digit yang tinggal: 5 × 4 × 3 cara', 'The next three digits from the 5 remaining digits: 5 × 4 × 3 ways'),
        `${first} × 5 × 4 × 3 = <b>${ans}</b>`)
    };
  }

  function K5() {
    const m = ri(4, 6);
    const w = ri(4, 6);
    const c1 = ncr(w, 2) * ncr(m, 2);
    const c2 = ncr(w, 3) * ncr(m, 1);
    const c3 = ncr(w, 4);
    return {
      id: 'PG-K5', sub: 'pg-app', type: 'order',
      q: L(`Sebuah jawatankuasa 4 orang hendak dipilih daripada ${m} orang lelaki dan ${w} orang perempuan, dengan syarat sekurang-kurangnya 2 orang perempuan.<br>Susun langkah untuk mencari bilangan cara pemilihan.`,
        `A committee of 4 people is to be chosen from ${m} men and ${w} women, with at least 2 women.<br>Arrange the steps to find the number of ways of choosing the committee.`),
      steps: [
        L(`Kes 1 (2 perempuan, 2 lelaki): ${ncrH(w, 2)} × ${ncrH(m, 2)} = ${c1}`, `Case 1 (2 women, 2 men): ${ncrH(w, 2)} × ${ncrH(m, 2)} = ${c1}`),
        L(`Kes 2 (3 perempuan, 1 lelaki): ${ncrH(w, 3)} × ${ncrH(m, 1)} = ${c2}`, `Case 2 (3 women, 1 man): ${ncrH(w, 3)} × ${ncrH(m, 1)} = ${c2}`),
        L(`Kes 3 (4 perempuan): ${ncrH(w, 4)} = ${c3}`, `Case 3 (4 women): ${ncrH(w, 4)} = ${c3}`),
        L(`Jumlah = ${c1} + ${c2} + ${c3}`, `Total = ${c1} + ${c2} + ${c3}`),
        `= ${c1 + c2 + c3}`
      ]
    };
  }

  function K6() {
    const n = ri(5, 8);
    const ans = 2 * fact(n - 2);
    return {
      id: 'PG-K6', sub: 'pg-syarat', type: 'mcq',
      q: L(`${n} orang, termasuk sepasang suami isteri, hendak duduk mengelilingi sebuah meja bulat. Cari bilangan susunan jika suami isteri itu mesti duduk bersebelahan.`,
        `${n} people, including a married couple, are to be seated around a round table. Find the number of arrangements if the couple must sit next to each other.`),
      opts: mcq(String(ans), [
        [String(fact(n - 1)), 'pg-syarat-abai'],
        [String(2 * fact(n - 1)), 'pg-bulatan-baris'],
        [String(fact(n - 2)), 'pg-blok-dalam']
      ]),
      sol: lines(L(`Anggap suami isteri sebagai satu unit: ${n - 1} unit dalam bulatan disusun dalam (${n - 1} − 1)! = ${n - 2}! cara.`,
        `Treat the couple as one unit: ${n - 1} units in a circle are arranged in (${n - 1} − 1)! = ${n - 2}! ways.`),
        L('Suami dan isteri boleh bertukar tempat: 2! cara.', 'The husband and wife can swap places: 2! ways.'),
        `${n - 2}! × 2! = ${fact(n - 2)} × 2 = <b>${ans}</b>`)
    };
  }

  registerTopic('T5B4', {
    subs: {
      'pg-darab': L('Petua pendaraban', 'Multiplication rule'),
      'pg-atur': L('Pilih atur', 'Permutations'),
      'pg-syarat': L('Pilih atur dengan syarat (objek secaman, bersebelahan, bulatan)', 'Permutations with conditions (identical objects, adjacent, circular)'),
      'pg-gabung': L('Gabungan', 'Combinations'),
      'pg-app': L('Penyelesaian masalah pilih atur dan gabungan', 'Problem solving with permutations and combinations')
    },
    errs: {
      'pg-atur-gabung': L('Keliru antara pilih atur (tertib penting) dengan gabungan (tertib tidak penting)', 'Confused permutation (order matters) with combination (order does not matter)'),
      'pg-ulang': L('Membenarkan ulangan atau mendarab secara terus', 'Allowed repetition or multiplied directly'),
      'pg-tambah-darab': L('Menambah, bukan mendarab, bilangan cara bagi dua pemilihan', 'Added instead of multiplying the numbers of ways of the two selections'),
      'pg-syarat-abai': L('Syarat dalam soalan diabaikan', 'Ignored the condition in the question'),
      'pg-blok-dalam': L('Lupa susunan di dalam unit yang digabungkan', 'Forgot the arrangements within the grouped unit'),
      'pg-blok-kira': L('Bilangan unit selepas penggabungan dikira dengan salah', 'Number of units after grouping counted wrongly'),
      'pg-bulatan-baris': L('Susunan bulatan dikira seperti susunan sebaris', 'Circular arrangement counted like a row arrangement')
    },
    levels: [
      [A1, A2, A3, A4, A5, A6],
      [S1, S2, S3, S4, S5, S6],
      [K1, K2, K3, K4, K5, K6]
    ]
  });
})();
