'use strict';
/* =====================================================================
   Misi A+ Matematik Tambahan
   app.js : enjin permainan, bunyi, paparan, rekod dan laporan murid
   ===================================================================== */
(function () {
  const app = document.getElementById('app');
  const KEY = 'misiAplus.v1';
  const DEMO = /^#demo=/.test(location.hash) ? location.hash.slice(6) : '';

  /* ------------------------------ teks antara muka ------------------------------ */
  const UI = {
    subject: L('Matematik Tambahan SPM', 'SPM Additional Mathematics'),
    tagline: L('Ulang kaji sambil bermain. Kumpul bintang, pecahkan kombo dan kuasai setiap topik!',
      'Revise while you play. Collect stars, build combos and master every topic!'),
    name: L('Nama penuh', 'Full name'),
    kelas: L('Kelas', 'Class'),
    idd: L('ID DELIMa', 'DELIMa ID'),
    start: L('Mula Misi', 'Start Mission'),
    needAll: L('Sila isi nama, kelas dan ID DELIMa.', 'Please fill in your name, class and DELIMa ID.'),
    pickClass: L('Pilih kelas', 'Choose your class'),
    otherClass: L('Lain-lain', 'Other'),
    otherHint: L('Taip nama kelas', 'Type your class name'),
    form4: L('Tingkatan 4', 'Form 4'),
    form5: L('Tingkatan 5', 'Form 5'),
    ch: L('Bab', 'Ch'),
    soon: L('Akan datang', 'Coming soon'),
    stars: L('Bintang', 'Stars'),
    streak: L('Hari berturut', 'Day streak'),
    report: L('Laporan Saya', 'My Report'),
    level: L('Aras', 'Level'),
    perQ: L('soalan', 'questions'),
    secEach: L('s setiap soalan', 's per question'),
    minEach: L('min setiap soalan', 'min per question'),
    lockedHint: L('Dapatkan 1 bintang pada aras sebelumnya', 'Earn 1 star on the previous level'),
    mastery: L('Penguasaan subtopik', 'Subtopic mastery'),
    notTried: L('belum dicuba', 'not attempted'),
    check: L('Semak', 'Check'),
    next: L('Seterusnya', 'Next'),
    seeResult: L('Lihat keputusan', 'See results'),
    typeAns: L('Taip jawapan', 'Type your answer'),
    badNum: L('Masukkan nombor yang sah', 'Enter a valid number'),
    orderHint: L('Ketik langkah di bawah mengikut urutan yang betul', 'Tap the steps below in the correct order'),
    yourOrder: L('Urutan anda', 'Your order'),
    matchHint: L('Ketik satu kotak di kiri, kemudian padanannya di kanan', 'Tap a box on the left, then its match on the right'),
    wrong: L('Belum tepat', 'Not quite'),
    timeup: L('Masa tamat', "Time's up"),
    commonErr: L('Kesilapan yang dikesan', 'Mistake detected'),
    answer: L('Jawapan', 'Answer'),
    solution: L('Jalan penyelesaian', 'Worked solution'),
    quitQ: L('Keluar daripada misi ini? Jawapan yang sudah dibuat tetap direkodkan.',
      'Leave this mission? Answers already given are still recorded.'),
    won: L('Misi Berjaya!', 'Mission Complete!'),
    lost: L('Misi Gagal', 'Mission Failed'),
    lostHint: L('Nyawa habis. Baca semula jalan penyelesaian, kemudian cuba lagi!',
      'Out of lives. Review the worked solutions, then try again!'),
    correct: L('Betul', 'Correct'),
    scoreL: L('Skor', 'Score'),
    maxCombo: L('Kombo maks', 'Max combo'),
    newBadge: L('Lencana baharu', 'New badge'),
    revise: L('Ulang kaji subtopik ini', 'Revise these subtopics'),
    again: L('Main lagi', 'Play again'),
    nextLevel: L('Aras seterusnya', 'Next level'),
    toMap: L('Peta misi', 'Mission map'),
    tipTitle: L('Tip menjawab kertas SPM', 'SPM exam tips'),
    tipTopic: L('Topik ini', 'This topic'),
    tipExam: L('Teknik menjawab', 'Exam technique'),
    answered: L('Soalan dijawab', 'Questions answered'),
    accuracy: L('Ketepatan', 'Accuracy'),
    missions: L('Misi', 'Missions'),
    focus: L('3 subtopik yang perlu diulang kaji', '3 subtopics to revise'),
    focusNone: L('Tiada subtopik lemah dikesan setakat ini. Teruskan!', 'No weak subtopics detected so far. Keep going!'),
    noData: L('Belum ada rekod. Selesaikan satu misi dahulu.', 'No records yet. Complete a mission first.'),
    errors: L('Kesilapan paling kerap', 'Most frequent mistakes'),
    times: L('kali', 'times'),
    badges: L('Lencana', 'Badges'),
    noBadges: L('Belum ada lencana.', 'No badges yet.'),
    codeTitle: L('Kod laporan untuk guru', 'Report code for teacher'),
    codeHint: L('Salin kod ini dan hantar kepada guru anda.', 'Copy this code and send it to your teacher.'),
    copy: L('Salin kod', 'Copy code'),
    copied: L('Disalin!', 'Copied!'),
    editProfile: L('Tukar nama / kelas', 'Change name / class'),
    reset: L('Padam semua kemajuan', 'Erase all progress'),
    resetQ: L('Padam semua kemajuan pada peranti ini? Tindakan ini tidak boleh dibatalkan.',
      'Erase all progress on this device? This cannot be undone.'),
    last10: L('10 cubaan terakhir', 'last 10 attempts'),
    board: L('Papan Pendahulu', 'Leaderboard'),
    by: L('Disediakan oleh', 'Prepared by'),
    tapStart: L('Ketik di mana-mana untuk mula', 'Tap anywhere to start'),
    todayMsg: L('Pesanan untuk calon SPM', 'A message for SPM candidates'),
    myClass: L('Kelas saya', 'My class'),
    allClasses: L('Semua kelas', 'All classes'),
    loading: L('Memuatkan…', 'Loading…'),
    boardFail: L('Papan pendahulu tidak dapat dimuatkan. Semak sambungan Internet dan cuba lagi.',
      'The leaderboard could not be loaded. Check your Internet connection and try again.'),
    boardEmpty: L('Belum ada rekod. Jadilah yang pertama!', 'No records yet. Be the first!'),
    retry: L('Cuba lagi', 'Try again'),
    syncOk: L('Semua keputusan sudah dihantar kepada guru', 'All results have been sent to your teacher'),
    syncWait: L('misi belum dihantar kepada guru', 'missions not yet sent to your teacher'),
    syncNow: L('Hantar sekarang', 'Send now'),
    syncOff: L('Penghantaran automatik belum diaktifkan. Guna kod laporan di bawah.',
      'Automatic sending is not enabled yet. Use the report code below.')
  };
  const LEVELS = [
    { icon: '🌱', name: L('Asas', 'Basic') },
    { icon: '🔥', name: L('Sederhana', 'Intermediate') },
    { icon: '🧠', name: L('KBAT', 'HOTS') }
  ];
  const RANKS = [
    { xp: 0, icon: '🧑‍🚀', name: L('Kadet', 'Cadet') },
    { xp: 300, icon: '🛰️', name: L('Perintis', 'Pioneer') },
    { xp: 1000, icon: '✈️', name: L('Juruterbang', 'Pilot') },
    { xp: 2500, icon: '🚀', name: L('Kapten', 'Captain') },
    { xp: 5000, icon: '🌟', name: L('Komander', 'Commander') },
    { xp: 9000, icon: '👑', name: L('Legenda A+', 'A+ Legend') }
  ];
  const BADGES = {
    first: { icon: '🎖️', name: L('Misi Pertama', 'First Mission') },
    perfect: { icon: '💎', name: L('Sempurna 3 Bintang', 'Perfect 3 Stars') },
    combo5: { icon: '🔥', name: L('Kombo 5', 'Combo 5') },
    kbat: { icon: '🧠', name: L('Penakluk KBAT', 'HOTS Conqueror') },
    streak3: { icon: '📅', name: L('3 Hari Berturut-turut', '3-Day Streak') },
    master: { icon: '👑', name: L('Juara Topik (9 bintang)', 'Topic Champion (9 stars)') },
    q50: { icon: '💯', name: L('50 Jawapan Betul', '50 Correct Answers') }
  };
  const PRAISE = [
    L('Mantap!', 'Awesome!'), L('Terbaik!', 'Brilliant!'), L('Padu!', 'Spot on!'),
    L('Cemerlang!', 'Excellent!'), L('Hebat!', 'Great!')
  ];

  /* Pesanan untuk murid: dipaparkan pada paparan pembuka (rawak) dan pada peta misi (satu sehari). */
  const MESSAGES = [
    L('Setiap soalan yang kamu cuba hari ini ialah markah yang kamu selamatkan pada hari peperiksaan.',
      'Every question you try today is a mark you save on exam day.'),
    L('Jawapan salah ialah peluang belajar. Baca jalan penyelesaian, kemudian cuba lagi.',
      'A wrong answer is a chance to learn. Read the worked solution, then try again.'),
    L('Sedikit setiap hari lebih berkesan daripada banyak pada malam terakhir.',
      'A little every day works better than a lot on the last night.'),
    L('Tunjukkan jalan kerja. Langkah yang betul tetap diberi markah walaupun jawapan akhir tersilap.',
      'Show your working. Correct steps still earn marks even if the final answer slips.'),
    L('Baca soalan dua kali, jawab sekali. Gariskan apa yang diminta.',
      'Read the question twice, answer once. Underline what is being asked.'),
    L('Semak tanda negatif, unit dan bilangan tempat perpuluhan sebelum beralih ke soalan seterusnya.',
      'Check negative signs, units and decimal places before moving to the next question.'),
    L('Mulakan dengan soalan yang kamu yakin, kemudian kembali kepada yang lebih mencabar.',
      'Start with the questions you are sure of, then come back to the tougher ones.'),
    L('Tidur yang cukup dan sarapan yang baik. Otak yang segar mengira dengan lebih tepat.',
      'Sleep well and eat a good breakfast. A fresh mind calculates more accurately.'),
    L('Kamu sudah berusaha sejauh ini. Percaya pada diri sendiri dan teruskan langkah.',
      'You have worked hard to get this far. Believe in yourself and keep going.'),
    L('Usaha, doa dan tawakal. Selamat menduduki SPM, cikgu yakin kamu boleh!',
      'Effort, prayer and trust. All the best for SPM, your teacher believes in you!')
  ];
  /* Kiraan hari ke kertas Matematik Tambahan; null selepas tarikh itu berlalu. */
  function examCountdown() {
    const p = String(CONFIG.EXAM_DATE || '').split('-');
    if (p.length !== 3) {
      return null;
    }
    const exam = new Date(+p[0], +p[1] - 1, +p[2]);
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const days = Math.round((exam - today) / 86400000);
    if (days > 1) {
      return L(days + ' hari lagi ke kertas Matematik Tambahan', days + ' days to the Additional Mathematics paper');
    }
    if (days === 1) {
      return L('Esok kertas Matematik Tambahan. Rehat secukupnya malam ini!', 'The Additional Mathematics paper is tomorrow. Rest well tonight!');
    }
    if (days === 0) {
      return L('Hari ini kertas Matematik Tambahan. Semoga berjaya!', 'The Additional Mathematics paper is today. All the best!');
    }
    return null;
  }
  function creditLine() {
    return t('by') + ' <b>' + esc(CONFIG.CREDIT_NAME) + '</b><br>' + esc(CONFIG.CREDIT_TITLE[S.lang]) +
      '<br>© ' + CONFIG.COPYRIGHT_YEAR + ' ' + esc(CONFIG.CREDIT_SCHOOL);
  }

  /* ------------------------------ keadaan & storan ------------------------------ */
  function blank() {
    return {
      v: 1, lang: 'bm', sfx: true, music: true, profile: null, xp: 0, rounds: 0,
      stars: {}, best: {}, log: [], streak: { d: '', n: 0 }, badges: [], queue: [], tipIdx: 0
    };
  }
  function load() {
    try {
      const saved = JSON.parse(localStorage.getItem(KEY));
      if (saved && saved.v === 1) {
        const state = Object.assign(blank(), saved);
        state.queue.forEach(function (item) {
          item.rid = item.rid || newRid();
        });
        return state;
      }
    } catch (e) { /* storan tidak tersedia */ }
    return blank();
  }
  function newRid() {
    return Date.now().toString(36) + '-' + Math.random().toString(36).slice(2, 10);
  }
  function save() {
    if (DEMO) {
      return;
    }
    try {
      localStorage.setItem(KEY, JSON.stringify(S));
    } catch (e) { /* storan penuh atau disekat */ }
  }

  let S = load();
  let V = { screen: 'login' };   // paparan semasa
  let R = null;                  // misi (pusingan) semasa
  let timerId = null;

  function t(key) {
    return UI[key][S.lang];
  }
  function tx(v) {
    return v && typeof v === 'object' ? v[S.lang] : v;
  }
  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function dayKey(offset) {
    const d = new Date(Date.now() + (offset || 0) * 86400000);
    return d.getFullYear() + '-' + ('0' + (d.getMonth() + 1)).slice(-2) + '-' + ('0' + d.getDate()).slice(-2);
  }
  /* Had masa setiap soalan: dalam minit jika genap, selainnya dalam saat. */
  function timeLabel(sec) {
    return sec % 60 === 0 ? sec / 60 + ' ' + t('minEach') : sec + ' ' + t('secEach');
  }
  function clock(sec) {
    const s = Math.ceil(sec);
    return Math.floor(s / 60) + ':' + ('0' + (s % 60)).slice(-2);
  }

  /* ------------------------------ bunyi (Web Audio) ------------------------------ */
  const Snd = (function () {
    let ctx = null;
    let master = null;
    let musicBus = null;
    let musicTimer = null;
    let step = 0;
    let nextT = 0;
    const MELODY = [
      72, 76, 79, 76, 72, 76, 79, 84,
      71, 74, 79, 74, 71, 74, 79, 83,
      69, 72, 76, 72, 69, 72, 76, 81,
      65, 69, 72, 69, 77, 76, 74, 72
    ];
    const BASS = [60, 55, 57, 53];

    function hz(midi) {
      return 440 * Math.pow(2, (midi - 69) / 12);
    }
    function ensure() {
      if (!ctx) {
        const AC = window.AudioContext || window.webkitAudioContext;
        if (!AC) {
          return null;
        }
        ctx = new AC();
        master = ctx.createGain();
        master.gain.value = 0.9;
        master.connect(ctx.destination);
        musicBus = ctx.createGain();
        musicBus.gain.value = 0.55;
        musicBus.connect(master);
      }
      if (ctx.state === 'suspended') {
        ctx.resume();
      }
      return ctx;
    }
    function tone(midi, at, dur, type, vol, bus) {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(hz(midi), at);
      gain.gain.setValueAtTime(0.0001, at);
      gain.gain.exponentialRampToValueAtTime(vol, at + 0.012);
      gain.gain.exponentialRampToValueAtTime(0.0001, at + dur);
      osc.connect(gain);
      gain.connect(bus || master);
      osc.start(at);
      osc.stop(at + dur + 0.03);
    }
    function slide(f1, f2, at, dur, type, vol) {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(f1, at);
      osc.frequency.exponentialRampToValueAtTime(f2, at + dur);
      gain.gain.setValueAtTime(vol, at);
      gain.gain.exponentialRampToValueAtTime(0.0001, at + dur);
      osc.connect(gain);
      gain.connect(master);
      osc.start(at);
      osc.stop(at + dur + 0.03);
    }
    function play(name, arg) {
      if (!S.sfx || !ensure()) {
        return;
      }
      const at = ctx.currentTime + 0.01;
      if (name === 'tap') {
        tone(84, at, 0.05, 'square', 0.05);
      } else if (name === 'place') {
        tone(76, at, 0.08, 'triangle', 0.16);
      } else if (name === 'ok') {
        const base = 72 + Math.min((arg || 1) - 1, 6) * 2;   // nada naik mengikut kombo
        [0, 4, 7, 12].forEach(function (semi, i) {
          tone(base + semi, at + i * 0.07, 0.18, 'triangle', 0.22);
        });
      } else if (name === 'bad') {
        slide(220, 90, at, 0.4, 'sawtooth', 0.16);
      } else if (name === 'tick') {
        tone(96, at, 0.04, 'square', 0.05);
      } else if (name === 'win') {
        [72, 76, 79, 84, 88, 91].forEach(function (m, i) {
          tone(m, at + i * 0.11, 0.3, 'triangle', 0.22);
        });
        [72, 76, 79, 84].forEach(function (m) {
          tone(m, at + 0.72, 0.9, 'triangle', 0.13);
        });
      } else if (name === 'fail') {
        [67, 64, 60, 55].forEach(function (m, i) {
          tone(m, at + i * 0.18, 0.32, 'sawtooth', 0.1);
        });
      }
    }
    function schedule() {
      if (!ctx) {
        return;
      }
      while (nextT < ctx.currentTime + 0.4) {
        const i = step % MELODY.length;
        tone(MELODY[i], nextT, 0.17, 'square', 0.035, musicBus);
        if (i % 4 === 0) {
          tone(BASS[Math.floor(i / 8)], nextT, 0.45, 'triangle', 0.14, musicBus);
        }
        step++;
        nextT += 0.2;
      }
    }
    function music(on) {
      if (on) {
        if (!ensure() || musicTimer) {
          return;
        }
        nextT = ctx.currentTime + 0.1;
        musicTimer = setInterval(schedule, 120);
      } else if (musicTimer) {
        clearInterval(musicTimer);
        musicTimer = null;
      }
    }
    /* Pelayar hanya membenarkan bunyi selepas sentuhan pertama pengguna. */
    function unlock() {
      if ((S.sfx || S.music) && ensure() && S.music) {
        music(true);
      }
    }
    return { play: play, music: music, unlock: unlock };
  })();

  document.addEventListener('visibilitychange', function () {
    if (document.hidden) {
      Snd.music(false);
    } else {
      Wake.request();
      if (S.music && !DEMO) {
        Snd.music(true);
      }
    }
  });

  /* ------------------------------ skrin kekal menyala ------------------------------ */
  /* Screen Wake Lock: skrin tidak malap atau terkunci selagi halaman ini kelihatan.
     Pelayar melepaskan kunci apabila halaman disembunyikan, jadi ia diminta semula
     apabila murid kembali. Pelayar yang tidak menyokongnya diabaikan tanpa ralat. */
  const Wake = (function () {
    let lock = null;
    let pending = false;
    function request() {
      if (!navigator.wakeLock || lock || pending || document.hidden) {
        return;
      }
      pending = true;
      navigator.wakeLock.request('screen').then(function (sentinel) {
        pending = false;
        lock = sentinel;
        sentinel.addEventListener('release', function () {
          lock = null;
        });
      }).catch(function () {
        pending = false;       // contohnya mod jimat bateri; cuba lagi pada sentuhan berikutnya
      });
    }
    return { request: request };
  })();

  /* ------------------------------ konfeti ------------------------------ */
  const FX = (function () {
    const cv = document.getElementById('fx');
    const g = cv.getContext('2d');
    const COLORS = ['#ffd23f', '#ff7eb3', '#5b8cff', '#2ee59d', '#ffffff', '#ff9f1c'];
    let parts = [];
    let raf = 0;

    function frame() {
      g.clearRect(0, 0, cv.width, cv.height);
      parts.forEach(function (p) {
        p.vy += 0.25;
        p.x += p.vx;
        p.y += p.vy;
        p.rot += p.spin;
        p.life--;
        g.save();
        g.translate(p.x, p.y);
        g.rotate(p.rot);
        g.globalAlpha = Math.max(0, Math.min(1, p.life / 30));
        g.fillStyle = p.color;
        g.fillRect(-p.size / 2, -p.size / 4, p.size, p.size / 2);
        g.restore();
      });
      parts = parts.filter(function (p) { return p.life > 0 && p.y < cv.height + 20; });
      if (parts.length) {
        raf = requestAnimationFrame(frame);
      } else {
        raf = 0;
        g.clearRect(0, 0, cv.width, cv.height);
      }
    }
    function burst(count, yFrac) {
      cv.width = window.innerWidth;
      cv.height = window.innerHeight;
      for (let i = 0; i < count; i++) {
        const ang = Math.random() * Math.PI * 2;
        const speed = 3 + Math.random() * 8;
        parts.push({
          x: cv.width / 2 + (Math.random() - 0.5) * 80,
          y: cv.height * (yFrac || 0.32),
          vx: Math.cos(ang) * speed,
          vy: Math.sin(ang) * speed - 5,
          rot: Math.random() * 6,
          spin: (Math.random() - 0.5) * 0.4,
          size: 7 + Math.random() * 7,
          color: COLORS[i % COLORS.length],
          life: 60 + Math.random() * 40
        });
      }
      if (!raf) {
        raf = requestAnimationFrame(frame);
      }
    }
    return { burst: burst };
  })();

  /* ------------------------------ statistik ------------------------------ */
  function topicStars(tp) {
    return (S.stars[tp] || []).reduce(function (a, b) { return a + (b || 0); }, 0);
  }
  function totalStars() {
    return Object.keys(S.stars).reduce(function (a, tp) { return a + topicStars(tp); }, 0);
  }
  function streakNow() {
    return S.streak.d === dayKey(0) || S.streak.d === dayKey(-1) ? S.streak.n : 0;
  }
  function rankInfo() {
    let idx = 0;
    RANKS.forEach(function (r, i) {
      if (S.xp >= r.xp) {
        idx = i;
      }
    });
    const cur = RANKS[idx];
    const nxt = RANKS[idx + 1];
    const pct = nxt ? Math.round(100 * (S.xp - cur.xp) / (nxt.xp - cur.xp)) : 100;
    return { icon: cur.icon, name: cur.name, pct: pct, next: nxt };
  }
  /* Penguasaan setiap subtopik: peratus betul bagi 10 cubaan terakhir. */
  function subStats(tp) {
    const bySub = {};
    S.log.forEach(function (e) {
      if (e.tp === tp) {
        (bySub[e.sub] = bySub[e.sub] || []).push(e.ok);
      }
    });
    const out = {};
    Object.keys(bySub).forEach(function (sub) {
      const recent = bySub[sub].slice(-10);
      const ok = recent.reduce(function (a, b) { return a + b; }, 0);
      out[sub] = { n: bySub[sub].length, pct: Math.round(100 * ok / recent.length) };
    });
    return out;
  }
  function pctTone(pct) {
    return pct < 50 ? 'red' : pct < 80 ? 'yel' : 'grn';
  }
  function levelOpen(tp, lv) {
    return lv === 0 || ((S.stars[tp] || [])[lv - 1] || 0) >= 1;
  }
  function reportCode() {
    const topics = {};
    const errs = {};
    S.log.forEach(function (e) {
      const k = e.tp + '|' + e.sub;
      topics[k] = topics[k] || [0, 0];
      topics[k][0] += e.ok;
      topics[k][1]++;
      if (!e.ok && e.er) {
        errs[e.er] = (errs[e.er] || 0) + 1;
      }
    });
    const data = {
      v: 1, n: S.profile.name, k: S.profile.kelas, id: S.profile.id,
      xp: S.xp, r: S.rounds, s: S.stars, t: topics, e: errs
    };
    return 'MA1.' + btoa(unescape(encodeURIComponent(JSON.stringify(data))));
  }

  /* Hantar keputusan misi ke Google Sheets (aktif apabila CONFIG.SHEET_URL diisi).
     Misi hanya dibuang daripada baris gilir selepas pelayan mengesahkan penerimaannya,
     jadi tiada data hilang jika Internet terputus atau pelayan bermasalah. */
  let flushing = false;
  let retryTimer = null;
  let retryDelay = 5000;
  function flushQueue() {
    if (DEMO || !CONFIG.SHEET_URL || !S.queue.length || flushing || navigator.onLine === false) {
      return;
    }
    flushing = true;
    clearTimeout(retryTimer);
    const batch = S.queue.slice(0, 20);
    const finish = function (accepted) {
      flushing = false;
      if (accepted && accepted.length) {
        retryDelay = 5000;
        S.queue = S.queue.filter(function (item) { return accepted.indexOf(item.rid) < 0; });
        save();
        if (V.screen === 'report' || V.screen === 'map') {
          render();
        }
        flushQueue();
      } else {
        /* Gagal: cuba semula sendiri selepas 5 s, 10 s, 20 s ... hingga 2 minit sekali. */
        retryTimer = setTimeout(flushQueue, retryDelay);
        retryDelay = Math.min(retryDelay * 2, 120000);
      }
    };
    fetch(CONFIG.SHEET_URL, {
      method: 'POST',
      redirect: 'follow',
      headers: { 'Content-Type': 'text/plain;charset=utf-8' },
      body: JSON.stringify({ rounds: batch })
    }).then(function (res) {
      return res.json();
    }).then(function (reply) {
      finish(reply && reply.ok ? reply.diterima || [] : null);
    }).catch(function () {
      finish(null);
    });
  }
  function syncStatus() {
    if (!CONFIG.SHEET_URL) {
      return '';
    }
    if (!S.queue.length) {
      return '<div class="sync ok">✅ ' + t('syncOk') + '</div>';
    }
    return '<div class="sync wait">⏳ ' + S.queue.length + ' ' + t('syncWait') +
      ' <button class="pillbtn" data-act="sync">' + t('syncNow') + '</button></div>';
  }
  function loadBoard() {
    V.board = null;
    V.boardErr = false;
    fetch(CONFIG.SHEET_URL + '?aksi=top&kelas=' + encodeURIComponent(S.profile.kelas), { redirect: 'follow' })
      .then(function (res) { return res.json(); })
      .then(function (reply) {
        if (V.screen !== 'board') {
          return;
        }
        if (reply && reply.ok) {
          V.board = reply;
        } else {
          V.boardErr = true;
        }
        render();
      })
      .catch(function () {
        if (V.screen === 'board') {
          V.boardErr = true;
          render();
        }
      });
  }

  /* ------------------------------ logik misi ------------------------------ */
  function prepare(q) {
    if (q.type === 'mcq') {
      q.opts = shuffle(q.opts);
    } else if (q.type === 'order') {
      const ident = q.steps.map(function (s, i) { return i; });
      do {
        q.shuf = shuffle(ident);
      } while (q.shuf.every(function (v, i) { return v === i; }));
    } else if (q.type === 'match') {
      q.rshuf = shuffle(q.pairs.map(function (p, i) { return i; }));
    }
    return q;
  }
  function freshUi() {
    return { done: false, ok: false, err: '', gain: 0, chosen: -1, inp: '', msg: '', placed: [], pairs: {}, selL: -1, praise: 0 };
  }
  function startRound(tp, lv) {
    const pool = shuffle(BANK[tp].levels[lv]);
    const gens = [];
    for (let i = 0; i < CONFIG.ROUND; i++) {
      gens.push(pool[i % pool.length]);
    }
    R = {
      tp: tp, lv: lv, gens: gens, i: -1, lives: CONFIG.LIVES, combo: 0, maxCombo: 0,
      score: 0, ok: 0, marks: [], items: [], q: null, ui: null, limit: CONFIG.TIME[lv], left: CONFIG.TIME[lv], deadline: 0
    };
    nextQuestion();
  }
  function nextQuestion() {
    R.i++;
    R.q = prepare(makeQuestion(R.gens[R.i], BANK[R.tp].subs));
    R.ui = freshUi();
    R.left = R.limit;
    V = { screen: 'game' };
    render(true);
    startTimer();
  }
  function stopTimer() {
    if (timerId) {
      clearInterval(timerId);
      timerId = null;
    }
  }
  function startTimer() {
    stopTimer();
    R.deadline = performance.now() + R.limit * 1000;
    R.lastTick = -1;
    timerId = setInterval(tick, 200);
  }
  function tick() {
    if (!R || R.ui.done) {
      stopTimer();
      return;
    }
    R.left = Math.max(0, (R.deadline - performance.now()) / 1000);
    const fill = document.getElementById('tfill');
    const txt = document.getElementById('ttext');
    if (fill) {
      fill.style.width = (100 * R.left / R.limit) + '%';
      fill.classList.toggle('low', R.left <= 10);
    }
    if (txt) {
      txt.textContent = '⏱ ' + clock(R.left);
    }
    const sec = Math.ceil(R.left);
    if (R.left <= 10 && R.left > 0 && sec !== R.lastTick) {
      R.lastTick = sec;
      Snd.play('tick');
    }
    if (R.left <= 0) {
      settle(false, 'masa');
    }
  }
  /* Tutup soalan semasa: kira markah, rekod dan papar maklum balas. */
  function settle(ok, err) {
    if (R.ui.done) {
      return;
    }
    stopTimer();
    R.left = Math.max(0, (R.deadline - performance.now()) / 1000);
    const ui = R.ui;
    ui.done = true;
    ui.ok = ok;
    ui.err = ok ? '' : (err || 'salah');
    if (ok) {
      R.combo++;
      R.maxCombo = Math.max(R.maxCombo, R.combo);
      R.ok++;
      const base = 100 * (R.lv + 1);
      const speedBonus = Math.round(50 * R.left / R.limit);
      const comboMult = 1 + Math.min(R.combo - 1, 5) * 0.2;
      ui.gain = Math.round((base + speedBonus) * comboMult);
      ui.praise = Math.floor(Math.random() * PRAISE.length);
      R.score += ui.gain;
      Snd.play('ok', R.combo);
      if (R.combo >= 3) {
        FX.burst(26);
      }
    } else {
      R.combo = 0;
      R.lives--;
      Snd.play('bad');
      if (navigator.vibrate) {
        navigator.vibrate(120);
      }
    }
    R.marks.push(ok);
    const item = {
      id: R.q.id, sub: R.q.sub, ty: R.q.type, ok: ok ? 1 : 0,
      ms: Math.round((R.limit - R.left) * 1000), er: ui.err
    };
    R.items.push(item);
    S.log.push(Object.assign({ t: Date.now(), tp: R.tp, lv: R.lv }, item));
    if (S.log.length > 4000) {
      S.log.splice(0, S.log.length - 4000);
    }
    save();
    render();
    const fb = document.getElementById('fb');
    if (fb && fb.scrollIntoView) {
      fb.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
  }
  function parseNumber(raw) {
    const parts = raw.split('/');
    if (parts.length > 2) {
      return NaN;
    }
    const vals = parts.map(function (p) {
      return /^-?(\d+\.?\d*|\.\d+)$/.test(p) ? parseFloat(p) : NaN;
    });
    if (vals.some(isNaN)) {
      return NaN;
    }
    if (vals.length === 2) {
      return vals[1] === 0 ? NaN : vals[0] / vals[1];
    }
    return vals[0];
  }
  function checkAnswer() {
    const q = R.q;
    const ui = R.ui;
    if (ui.done) {
      return;
    }
    if (q.type === 'num') {
      const val = parseNumber(ui.inp);
      if (isNaN(val)) {
        ui.msg = t('badNum');
        render();
        return;
      }
      const tol = q.tol === undefined ? 0.011 : q.tol;
      settle(Math.abs(val - q.ans) <= tol, 'salah');
    } else if (q.type === 'order') {
      if (ui.placed.length < q.steps.length) {
        return;
      }
      settle(ui.placed.every(function (s, i) { return s === i; }), 'urutan');
    } else if (q.type === 'match') {
      if (Object.keys(ui.pairs).length < q.pairs.length) {
        return;
      }
      settle(q.pairs.every(function (p, i) { return ui.pairs[i] === i; }), 'padanan');
    }
  }
  function pressKey(k) {
    const ui = R.ui;
    if (ui.done) {
      return;
    }
    ui.msg = '';
    if (k === 'del') {
      ui.inp = ui.inp.slice(0, -1);
    } else if (k === 'neg') {
      ui.inp = ui.inp.charAt(0) === '-' ? ui.inp.slice(1) : '-' + ui.inp;
    } else if (k === '/') {
      if (ui.inp.indexOf('/') < 0 && /\d$/.test(ui.inp)) {
        ui.inp += '/';
      }
    } else if (k === '.') {
      const last = ui.inp.split('/').pop();
      if (last.indexOf('.') < 0) {
        ui.inp += '.';
      }
    } else if (ui.inp.replace(/[^0-9]/g, '').length < 10) {
      ui.inp += k;
    }
    render();
  }
  function newBadges(stars) {
    const got = [];
    const give = function (id, cond) {
      if (cond && S.badges.indexOf(id) < 0) {
        S.badges.push(id);
        got.push(id);
      }
    };
    const correct = S.log.reduce(function (a, e) { return a + e.ok; }, 0);
    give('first', stars >= 1);
    give('perfect', stars === 3);
    give('combo5', R.maxCombo >= 5);
    give('kbat', R.lv === 2 && stars >= 1);
    give('streak3', S.streak.n >= 3);
    give('master', topicStars(R.tp) >= 9);
    give('q50', correct >= 50);
    return got;
  }
  function endRound() {
    stopTimer();
    const failed = R.lives <= 0;
    const acc = R.ok / CONFIG.ROUND;
    const stars = failed ? 0 : acc >= 1 ? 3 : acc >= 0.8 ? 2 : 1;
    const xp = Math.round(R.score / 10) + stars * 20;
    const hadNext = levelOpen(R.tp, R.lv + 1);

    S.stars[R.tp] = S.stars[R.tp] || [0, 0, 0];
    S.stars[R.tp][R.lv] = Math.max(S.stars[R.tp][R.lv] || 0, stars);
    const bestKey = R.tp + ':' + R.lv;
    S.best[bestKey] = Math.max(S.best[bestKey] || 0, R.score);
    S.xp += xp;
    S.rounds++;
    if (S.streak.d !== dayKey(0)) {
      S.streak.n = S.streak.d === dayKey(-1) ? S.streak.n + 1 : 1;
      S.streak.d = dayKey(0);
    }
    const badges = newBadges(stars);
    /* Tip SPM: hanya apabila aras dilepasi. Tip topik ikut aras; teknik menjawab bergilir-gilir. */
    let tip = null;
    if (!failed && typeof TIPS !== 'undefined') {
      tip = {
        topic: (TIPS.topics[R.tp] || [])[R.lv] || null,
        exam: TIPS.general[(S.tipIdx || 0) % TIPS.general.length]
      };
      S.tipIdx = (S.tipIdx || 0) + 1;
    }
    const topicInfo = TOPICS.filter(function (x) { return x.id === R.tp; })[0];
    S.queue.push({
      rid: newRid(), ts: new Date().toISOString(), name: S.profile.name, kelas: S.profile.kelas, id: S.profile.id,
      tp: R.tp, tpN: topicInfo.name.bm, lv: R.lv + 1, ok: R.ok, total: CONFIG.ROUND, score: R.score, stars: stars,
      xp: S.xp, starsAll: totalStars(),
      items: R.items.map(function (it) {
        return {
          id: it.id, sub: it.sub, subN: BANK[R.tp].subs[it.sub].bm, ty: it.ty, ok: it.ok, ms: it.ms,
          er: it.er, erN: it.er && ERR[it.er] ? ERR[it.er].bm : ''
        };
      })
    });
    if (S.queue.length > 300) {
      S.queue.splice(0, S.queue.length - 300);
    }
    save();
    flushQueue();

    const weak = [];
    R.items.forEach(function (it) {
      if (!it.ok && weak.indexOf(it.sub) < 0) {
        weak.push(it.sub);
      }
    });
    V = {
      screen: 'result', tp: R.tp, lv: R.lv, failed: failed, stars: stars, ok: R.ok, score: R.score,
      xp: xp, maxCombo: R.maxCombo, badges: badges, weak: weak, tip: tip,
      unlocked: !hadNext && R.lv < 2 && levelOpen(R.tp, R.lv + 1)
    };
    render(true);
    if (failed) {
      Snd.play('fail');
    } else {
      Snd.play('win');
      FX.burst(60 + stars * 40);
    }
  }

  /* ------------------------------ paparan ------------------------------ */
  function toggles() {
    return '<button class="ib" data-act="lang">' + (S.lang === 'bm' ? 'BM' : 'EN') + '</button>' +
      '<button class="ib' + (S.sfx ? '' : ' off') + '" data-act="sfx">' + (S.sfx ? '🔊' : '🔇') + '</button>' +
      '<button class="ib' + (S.music ? '' : ' off') + '" data-act="music">🎵</button>';
  }
  function topbar(title, back) {
    return '<div class="top">' + (back ? '<button class="ib" data-act="back">←</button>' : '') +
      '<div class="ttl">' + title + '</div>' + toggles() + '</div>';
  }
  function starRow(n) {
    let h = '';
    for (let i = 0; i < 3; i++) {
      h += i < n ? '⭐' : '<span class="star-off">⭐</span>';
    }
    return h;
  }
  function subBars(tp) {
    const stats = subStats(tp);
    const subs = BANK[tp].subs;
    return Object.keys(subs).map(function (sub) {
      const st = stats[sub];
      if (!st) {
        return '<div class="subrow"><div class="lab"><span>' + tx(subs[sub]) + '</span><b class="muted">' + t('notTried') + '</b></div>' +
          '<div class="bar"></div></div>';
      }
      const tone = pctTone(st.pct);
      return '<div class="subrow"><div class="lab"><span>' + tx(subs[sub]) + '</span><b class="t-' + tone + '">' + st.pct + '%</b></div>' +
        '<div class="bar"><div class="c-' + tone + '" style="width:' + Math.max(4, st.pct) + '%"></div></div></div>';
    }).join('');
  }

  const SCREENS = {};

  SCREENS.login = function () {
    const p = V.stash || S.profile || {};
    const other = !!p.lain || (!!p.kelas && CONFIG.CLASSES.indexOf(p.kelas) < 0);
    return '<div class="top"><div class="ttl"></div>' + toggles() + '</div>' +
      '<div class="hero"><div class="rocket">🚀</div><h1>Misi A+</h1>' +
      '<div class="school">' + esc(CONFIG.CREDIT_SCHOOL) + '</div>' +
      '<div class="pill" style="margin-top:8px">' + t('subject') + '</div><p>' + t('tagline') + '</p></div>' +
      '<div class="card">' +
      '<label class="f">' + t('name') + '<input id="f-name" maxlength="60" autocomplete="name" value="' + esc(p.name || '') + '"></label>' +
      '<label class="f">' + t('kelas') + '<select id="f-kelas"><option value="">' + t('pickClass') + '</option>' +
      CONFIG.CLASSES.map(function (c) {
        return '<option' + (!other && c === p.kelas ? ' selected' : '') + '>' + esc(c) + '</option>';
      }).join('') +
      '<option value="__lain"' + (other ? ' selected' : '') + '>' + t('otherClass') + '</option></select>' +
      '<input id="f-kelas-lain" maxlength="20" placeholder="' + t('otherHint') + '" value="' + (other ? esc(p.kelas || '') : '') + '"' +
      (other ? '' : ' style="display:none"') + '></label>' +
      '<label class="f">' + t('idd') + '<input id="f-id" maxlength="80" inputmode="email" autocapitalize="off" placeholder="m-1234567@moe-dl.edu.my" value="' + esc(p.id || '') + '"></label>' +
      '<div class="errmsg" id="f-err"></div>' +
      '<button class="btn pri" data-act="login">' + t('start') + ' 🚀</button></div>' +
      '<div class="foot">' + creditLine() + '<br>Misi A+ · v' + CONFIG.VERSION + '</div>';
  };

  SCREENS.map = function () {
    const rk = rankInfo();
    const countdown = examCountdown();
    let h = topbar('🚀 Misi A+', false);
    h += '<div class="card"><div class="player"><div class="avatar">' + rk.icon + '</div><div class="who">' +
      '<div class="nm">' + esc(S.profile.name) + '</div>' +
      '<div class="small muted">' + esc(S.profile.kelas) + ' · ' + tx(rk.name) +
      (rk.next ? ' → ' + tx(rk.next.name) + ' (' + rk.next.xp + ' XP)' : '') + '</div>' +
      '<div class="xpbar"><div style="width:' + rk.pct + '%"></div></div></div></div>' +
      '<div class="stats">' +
      '<div class="stat"><b>⭐ ' + totalStars() + '</b><span>' + t('stars') + '</span></div>' +
      '<div class="stat"><b>⚡ ' + S.xp + '</b><span>XP</span></div>' +
      '<div class="stat"><b>🔥 ' + streakNow() + '</b><span>' + t('streak') + '</span></div></div>' +
      '<div class="row" style="margin-top:12px"><button class="btn gold" data-act="report">📊 ' + t('report') + '</button>' +
      (CONFIG.SHEET_URL ? '<button class="btn" style="margin-top:0" data-act="board">🏆 ' + t('board') + '</button>' : '') + '</div>' +
      (S.queue.length ? syncStatus() : '') +
      (countdown ? '<div class="count">⏳ ' + tx(countdown) + '</div>' : '') + '</div>' +
      '<div class="card quote"><div class="small muted">💬 ' + t('todayMsg') + '</div>' +
      '<div class="qt">“' + tx(MESSAGES[Math.floor(Date.now() / 86400000) % MESSAGES.length]) + '”</div>' +
      '<div class="by">' + esc(CONFIG.CREDIT_NAME) + '</div></div>';
    [4, 5].forEach(function (form) {
      h += '<div class="sec">' + t('form' + form) + '</div><div class="grid">';
      TOPICS.filter(function (tp) { return tp.form === form; }).forEach(function (tp) {
        const open = !!BANK[tp.id];
        h += '<button class="st ' + (open ? 'open' : 'locked') + '" ' +
          (open ? 'data-act="topic" data-v="' + tp.id + '"' : 'disabled') + '>' +
          '<span class="ic">' + tp.icon + '</span><span class="ch">' + t('ch') + ' ' + tp.ch + '</span>' +
          '<span class="tn">' + tx(tp.name) + '</span>' +
          '<span class="ss">' + (open ? '⭐ ' + topicStars(tp.id) + ' / 9' : '<span class="muted">🔒 ' + t('soon') + '</span>') + '</span></button>';
      });
      h += '</div>';
    });
    return h + '<div class="foot">' + creditLine() + '<br>Misi A+ · v' + CONFIG.VERSION + '</div>';
  };

  SCREENS.topic = function () {
    const tp = TOPICS.filter(function (x) { return x.id === V.tp; })[0];
    const stars = S.stars[tp.id] || [0, 0, 0];
    let h = topbar((S.lang === 'bm' ? 'T' : 'F') + tp.form + ' · ' + t('ch') + ' ' + tp.ch, true) +
      '<h2 class="ptitle">' + tp.icon + ' ' + tx(tp.name) + '</h2>';
    LEVELS.forEach(function (lvl, i) {
      const open = levelOpen(tp.id, i);
      const best = S.best[tp.id + ':' + i];
      h += '<button class="lvl ' + (open ? '' : 'locked') + '" ' + (open ? 'data-act="play" data-v="' + i + '"' : 'disabled') + '>' +
        '<span class="n">' + (open ? lvl.icon : '🔒') + '</span><span class="info"><b>' + t('level') + ' ' + (i + 1) + ' · ' + tx(lvl.name) + '</b>' +
        '<span class="small muted">' + (open
          ? CONFIG.ROUND + ' ' + t('perQ') + ' · ' + timeLabel(CONFIG.TIME[i]) + (best ? ' · 🏆 ' + best : '')
          : t('lockedHint')) + '</span></span>' +
        '<span class="stars">' + starRow(stars[i] || 0) + '</span></button>';
    });
    h += '<div class="sec">' + t('mastery') + ' <span class="muted" style="text-transform:none;letter-spacing:0">(' + t('last10') + ')</span></div>' +
      '<div class="card">' + subBars(tp.id) + '</div>';
    return h;
  };

  function answerArea(q, ui) {
    let h = '';
    if (q.type === 'mcq') {
      h += '<div class="opts">';
      q.opts.forEach(function (o, i) {
        let cls = '';
        if (ui.done) {
          cls = o.ok ? ' ok' : (i === ui.chosen ? ' bad' : '');
        }
        h += '<button class="opt' + cls + '" data-act="opt" data-v="' + i + '"' + (ui.done ? ' disabled' : '') + '>' +
          '<span class="k">' + 'ABCD'.charAt(i) + '</span><span>' + tx(o.h) + '</span></button>';
      });
      h += '</div>';
    } else if (q.type === 'num') {
      const shown = ui.inp.replace(/-/g, '−');
      h += '<div class="ninp' + (ui.done ? (ui.ok ? ' ok' : ' bad') : '') + '">' +
        (shown ? '<span>' + shown + '</span>' : '<span class="ph">' + (ui.msg || t('typeAns')) + '</span>') +
        (ui.done ? '' : '<span class="caret"></span>') + '</div>';
      if (ui.msg && shown) {
        h += '<div class="errmsg center">' + ui.msg + '</div>';
      }
      if (!ui.done) {
        const keys = ['7', '8', '9', 'del', '4', '5', '6', 'neg', '1', '2', '3', '/', '0', '.', 'go'];
        const label = { del: '⌫', neg: '+/−', go: t('check') + ' ✔' };
        h += '<div class="keys">';
        keys.forEach(function (k) {
          if (k === 'go') {
            h += '<button class="key go" style="grid-column: span 2" data-act="check">' + label.go + '</button>';
          } else {
            h += '<button class="key' + (label[k] || k === '/' ? ' fn' : '') + '" data-act="key" data-v="' + k + '">' + (label[k] || k) + '</button>';
          }
        });
        h += '</div>';
      }
    } else if (q.type === 'order') {
      h += '<div class="small muted" style="margin:0 4px 6px">' + t('yourOrder') + '</div><div class="zone">';
      if (!ui.placed.length) {
        h += '<div class="hint">' + t('orderHint') + '</div>';
      }
      ui.placed.forEach(function (stepIdx, pos) {
        const cls = ui.done ? (stepIdx === pos ? ' ok' : ' bad') : '';
        h += '<button class="step' + cls + '" data-act="unplace" data-v="' + pos + '"' + (ui.done ? ' disabled' : '') + '>' +
          '<span class="k">' + (pos + 1) + '</span><span>' + tx(q.steps[stepIdx]) + '</span></button>';
      });
      h += '</div>';
      q.shuf.filter(function (s) { return ui.placed.indexOf(s) < 0; }).forEach(function (stepIdx) {
        h += '<button class="step" data-act="place" data-v="' + stepIdx + '"><span>' + tx(q.steps[stepIdx]) + '</span></button>';
      });
      if (!ui.done) {
        h += '<button class="btn pri" style="margin-top:10px" data-act="check"' +
          (ui.placed.length < q.steps.length ? ' disabled' : '') + '>' + t('check') + ' ✔</button>';
      }
    } else if (q.type === 'match') {
      const rightOwner = {};
      Object.keys(ui.pairs).forEach(function (l) { rightOwner[ui.pairs[l]] = +l; });
      h += '<div class="small muted" style="margin:0 4px 8px">' + t('matchHint') + '</div><div class="mcols"><div>';
      q.pairs.forEach(function (p, i) {
        const paired = ui.pairs[i] !== undefined;
        let cls = paired ? ' p' + i : '';
        if (ui.done) {
          cls += ui.pairs[i] === i ? ' ok' : ' bad';
        } else if (ui.selL === i) {
          cls += ' sel';
        }
        h += '<button class="mi' + cls + '" data-act="ml" data-v="' + i + '"' + (ui.done ? ' disabled' : '') + '>' +
          (paired ? '<span class="tag">' + (i + 1) + '</span>' : '') + '<span>' + tx(p[0]) + '</span></button>';
      });
      h += '</div><div>';
      q.rshuf.forEach(function (j) {
        const owner = rightOwner[j];
        const cls = owner !== undefined ? ' p' + owner : '';
        h += '<button class="mi' + cls + '" data-act="mr" data-v="' + j + '"' + (ui.done ? ' disabled' : '') + '>' +
          (owner !== undefined ? '<span class="tag">' + (owner + 1) + '</span>' : '') + '<span>' + tx(q.pairs[j][1]) + '</span></button>';
      });
      h += '</div></div>';
      if (!ui.done) {
        h += '<button class="btn pri" data-act="check"' +
          (Object.keys(ui.pairs).length < q.pairs.length ? ' disabled' : '') + '>' + t('check') + ' ✔</button>';
      }
    }
    return h;
  }
  function solutionHtml(q) {
    if (q.sol) {
      return tx(q.sol);
    }
    if (q.type === 'order') {
      return q.steps.map(function (s, i) { return '<b>' + (i + 1) + '.</b> ' + tx(s); }).join('<br>');
    }
    if (q.type === 'match') {
      return q.pairs.map(function (p) { return tx(p[0]) + ' &nbsp;→&nbsp; ' + tx(p[1]); }).join('<br>');
    }
    return '';
  }
  function feedback(q, ui) {
    const last = R.lives <= 0 || R.i >= CONFIG.ROUND - 1;
    let h = '<div class="fb ' + (ui.ok ? 'ok' : 'bad') + '" id="fb">';
    if (ui.ok) {
      h += '<h3>✅ ' + tx(PRAISE[ui.praise]) + ' <span class="gain">+' + ui.gain + '</span></h3>';
    } else {
      h += '<h3>' + (ui.err === 'masa' ? '⏰ ' + t('timeup') : '❌ ' + t('wrong')) + '</h3>';
      if (q.type === 'mcq' && ERR[ui.err] && ui.err !== 'masa') {
        h += '<div class="errtag"><b>' + t('commonErr') + ':</b> ' + tx(ERR[ui.err]) + '</div>';
      }
    }
    if (q.type === 'num') {
      h += '<div>' + t('answer') + ': <b>' + (q.ansH || nf(q.ans)) + '</b></div>';
    }
    h += '<div class="soltt">' + t('solution') + '</div><div class="sol">' + solutionHtml(q) + '</div>' +
      '<button class="btn pri" data-act="next">' + (last ? t('seeResult') : t('next')) + ' →</button></div>';
    return h;
  }

  SCREENS.game = function () {
    const q = R.q;
    const ui = R.ui;
    let dots = '';
    for (let i = 0; i < CONFIG.ROUND; i++) {
      const cls = i < R.marks.length ? (R.marks[i] ? 'd-ok' : 'd-bad') : (i === R.i ? 'd-cur' : '');
      dots += '<span class="' + cls + '"></span>';
    }
    let hearts = '';
    for (let i = 0; i < CONFIG.LIVES; i++) {
      hearts += i < R.lives ? '❤️' : '🖤';
    }
    const pct = 100 * R.left / R.limit;
    let h = '<div class="ghead"><button class="ib" data-act="quit">✕</button><div class="dots">' + dots + '</div>' +
      '<div class="hearts">' + hearts + '</div></div>' +
      '<div class="tbar"><div id="tfill" class="' + (R.left <= 10 ? 'low' : '') + '" style="width:' + pct + '%"></div></div>' +
      '<div class="tinfo"><span id="ttext">⏱ ' + clock(R.left) + '</span>' +
      '<span class="combo' + (R.combo >= 3 ? ' hot' : '') + '">' + (R.combo >= 2 ? '🔥 ' + R.combo + 'x' : '') + '</span>' +
      '<span class="score">⚡ ' + R.score + '</span></div>' +
      '<div class="qcard"><div class="qmeta">' + (R.i + 1) + ' / ' + CONFIG.ROUND + ' · ' + tx(LEVELS[R.lv].name) + ' · ' +
      tx(BANK[R.tp].subs[q.sub]) + '</div><div class="qtext">' + tx(q.q) + '</div></div>' +
      answerArea(q, ui);
    if (ui.done) {
      h += feedback(q, ui);
    }
    return h + '<div class="gtools">' + toggles() + '</div>';
  };

  SCREENS.result = function () {
    const subs = BANK[V.tp].subs;
    let stars = '';
    for (let i = 0; i < 3; i++) {
      stars += '<span' + (i < V.stars ? '' : ' class="star-off"') + '>⭐</span>';
    }
    let h = '<div class="center" style="padding-top:26px"><div class="bigstars">' + stars + '</div>' +
      '<h1>' + (V.failed ? '💥 ' + t('lost') : '🎉 ' + t('won')) + '</h1>' +
      (V.failed ? '<p class="muted">' + t('lostHint') + '</p>' : '') + '</div>' +
      '<div class="card" style="margin-top:14px"><div class="stats" style="margin-top:0">' +
      '<div class="stat"><b>' + V.ok + ' / ' + CONFIG.ROUND + '</b><span>' + t('correct') + '</span></div>' +
      '<div class="stat"><b>' + V.score + '</b><span>' + t('scoreL') + '</span></div>' +
      '<div class="stat"><b>🔥 ' + V.maxCombo + '</b><span>' + t('maxCombo') + '</span></div>' +
      '<div class="stat"><b>+' + V.xp + '</b><span>XP</span></div></div></div>';
    if (V.tip) {
      h += '<div class="card tips"><div class="tips-h">💡 ' + t('tipTitle') + '</div>' +
        (V.tip.topic ? '<div class="tip"><span class="pill">📘 ' + t('tipTopic') + '</span><p>' + tx(V.tip.topic) + '</p></div>' : '') +
        '<div class="tip"><span class="pill">📝 ' + t('tipExam') + '</span><p>' + tx(V.tip.exam) + '</p></div></div>';
    }
    if (V.badges.length) {
      h += '<div class="card center"><div class="small muted" style="margin-bottom:6px">' + t('newBadge') + '</div>' +
        V.badges.map(function (b) {
          return '<span class="badge new">' + BADGES[b].icon + ' ' + tx(BADGES[b].name) + '</span>';
        }).join('') + '</div>';
    }
    if (V.weak.length) {
      h += '<div class="card"><div class="small muted" style="margin-bottom:6px">📌 ' + t('revise') + '</div>' +
        V.weak.map(function (s) { return '<div>• ' + tx(subs[s]) + '</div>'; }).join('') + '</div>';
    }
    if (V.lv < 2 && levelOpen(V.tp, V.lv + 1) && !V.failed) {
      h += '<button class="btn pri" data-act="play" data-v="' + (V.lv + 1) + '">' + (V.unlocked ? '🔓 ' : '') + t('nextLevel') + ' →</button>';
      h += '<button class="btn" data-act="play" data-v="' + V.lv + '">🔁 ' + t('again') + '</button>';
    } else {
      h += '<button class="btn pri" data-act="play" data-v="' + V.lv + '">🔁 ' + t('again') + '</button>';
    }
    return h + '<button class="btn" data-act="tomap">🗺️ ' + t('toMap') + '</button>';
  };

  SCREENS.report = function () {
    let h = topbar('📊 ' + t('report'), true);
    const total = S.log.length;
    const correct = S.log.reduce(function (a, e) { return a + e.ok; }, 0);
    h += '<div class="card"><div class="nm" style="font-weight:800">' + esc(S.profile.name) + '</div>' +
      '<div class="small muted">' + esc(S.profile.kelas) + ' · ' + esc(S.profile.id) + '</div>' +
      '<div class="stats">' +
      '<div class="stat"><b>' + total + '</b><span>' + t('answered') + '</span></div>' +
      '<div class="stat"><b>' + (total ? Math.round(100 * correct / total) : 0) + '%</b><span>' + t('accuracy') + '</span></div>' +
      '<div class="stat"><b>' + S.rounds + '</b><span>' + t('missions') + '</span></div>' +
      '<div class="stat"><b>⭐ ' + totalStars() + '</b><span>' + t('stars') + '</span></div></div>' +
      (CONFIG.SHEET_URL ? syncStatus() : '<div class="sync wait">ℹ️ ' + t('syncOff') + '</div>') + '</div>';
    if (!total) {
      return h + '<div class="card center muted">' + t('noData') + '</div>' + profileButtons();
    }

    const played = TOPICS.filter(function (tp) {
      return BANK[tp.id] && S.log.some(function (e) { return e.tp === tp.id; });
    });
    const weak = [];
    played.forEach(function (tp) {
      const stats = subStats(tp.id);
      Object.keys(stats).forEach(function (sub) {
        if (stats[sub].n >= 2 && stats[sub].pct < 80) {
          weak.push({ tp: tp, sub: sub, pct: stats[sub].pct });
        }
      });
    });
    weak.sort(function (a, b) { return a.pct - b.pct; });
    h += '<div class="sec">🎯 ' + t('focus') + '</div><div class="card">';
    if (weak.length) {
      weak.slice(0, 3).forEach(function (w, i) {
        h += '<div class="focus"><span class="rk">' + (i + 1) + '</span><div><b>' + tx(BANK[w.tp.id].subs[w.sub]) + '</b>' +
          '<div class="small muted">' + tx(w.tp.name) + ' · <span class="t-' + pctTone(w.pct) + '">' + w.pct + '%</span></div></div></div>';
      });
    } else {
      h += '<div class="muted">' + t('focusNone') + '</div>';
    }
    h += '</div>';

    played.forEach(function (tp) {
      h += '<div class="sec">' + tp.icon + ' ' + tx(tp.name) + '</div><div class="card">' + subBars(tp.id) + '</div>';
    });

    const errCount = {};
    S.log.forEach(function (e) {
      if (!e.ok && e.er) {
        errCount[e.er] = (errCount[e.er] || 0) + 1;
      }
    });
    const errList = Object.keys(errCount).sort(function (a, b) { return errCount[b] - errCount[a]; }).slice(0, 5);
    if (errList.length) {
      h += '<div class="sec">⚠️ ' + t('errors') + '</div><div class="card">' +
        errList.map(function (er) {
          return '<div class="subrow"><div class="lab"><span>' + tx(ERR[er] || er) + '</span><b>' + errCount[er] + ' ' + t('times') + '</b></div></div>';
        }).join('') + '</div>';
    }

    h += '<div class="sec">🏅 ' + t('badges') + '</div><div class="card">' +
      (S.badges.length
        ? S.badges.map(function (b) { return '<span class="badge">' + BADGES[b].icon + ' ' + tx(BADGES[b].name) + '</span>'; }).join('')
        : '<span class="muted">' + t('noBadges') + '</span>') + '</div>';

    h += '<div class="sec">📨 ' + t('codeTitle') + '</div><div class="card"><div class="small muted" style="margin-bottom:8px">' + t('codeHint') + '</div>' +
      '<div class="code" id="rcode">' + reportCode() + '</div>' +
      '<button class="btn gold" data-act="copy">📋 ' + t('copy') + '</button></div>';
    return h + profileButtons();
  };
  SCREENS.board = function () {
    let h = topbar('🏆 ' + t('board'), true);
    if (V.boardErr) {
      return h + '<div class="card center"><p class="muted">' + t('boardFail') + '</p>' +
        '<button class="btn pri" data-act="board">🔁 ' + t('retry') + '</button></div>';
    }
    if (!V.board) {
      return h + '<div class="card center muted">' + t('loading') + '</div>';
    }
    const list = function (rows) {
      if (!rows || !rows.length) {
        return '<div class="muted">' + t('boardEmpty') + '</div>';
      }
      return rows.map(function (m, i) {
        const me = m.nama === S.profile.name && m.kelas === S.profile.kelas;
        return '<div class="rank' + (me ? ' me' : '') + '"><span class="pos">' + (['🥇', '🥈', '🥉'][i] || (i + 1)) + '</span>' +
          '<span class="who"><b>' + esc(m.nama) + '</b><span class="small muted">' + esc(m.kelas) + '</span></span>' +
          '<span class="pts">⚡ ' + (+m.xp || 0) + '<span class="small muted"> · ⭐ ' + (+m.bintang || 0) + '</span></span></div>';
      }).join('');
    };
    h += '<div class="sec">' + t('myClass') + ' · ' + esc(S.profile.kelas) + '</div><div class="card">' + list(V.board.kelas) + '</div>' +
      '<div class="sec">' + t('allClasses') + '</div><div class="card">' + list(V.board.semua) + '</div>';
    return h;
  };

  function profileButtons() {
    return '<button class="btn" data-act="edit">✏️ ' + t('editProfile') + '</button>' +
      '<button class="btn" data-act="reset">🗑️ ' + t('reset') + '</button>';
  }

  let lastScreen = '';
  function render(toTop) {
    app.innerHTML = SCREENS[V.screen]();
    document.documentElement.lang = S.lang === 'bm' ? 'ms' : 'en';
    if (toTop || V.screen !== lastScreen) {
      window.scrollTo(0, 0);
    }
    lastScreen = V.screen;
  }

  /* ------------------------------ tindakan pengguna ------------------------------ */
  /* Kelas daripada borang: pilihan senarai, atau teks bebas apabila "Lain-lain" dipilih. */
  function readKelas() {
    const picked = document.getElementById('f-kelas').value;
    const raw = picked === '__lain' ? document.getElementById('f-kelas-lain').value : picked;
    return raw.trim().replace(/\s+/g, ' ').toUpperCase();
  }
  function stashLogin() {
    const nameEl = document.getElementById('f-name');
    if (nameEl) {
      V.stash = {
        name: nameEl.value,
        kelas: readKelas(),
        lain: document.getElementById('f-kelas').value === '__lain',
        id: document.getElementById('f-id').value
      };
    }
  }
  const ACT = {
    lang: function () {
      stashLogin();
      S.lang = S.lang === 'bm' ? 'en' : 'bm';
      save();
      render();
    },
    sfx: function () {
      stashLogin();
      S.sfx = !S.sfx;
      save();
      render();
      Snd.play('tap');
    },
    music: function () {
      stashLogin();
      S.music = !S.music;
      save();
      Snd.music(S.music);
      render();
    },
    login: function () {
      const name = document.getElementById('f-name').value.trim();
      const kelas = readKelas();
      const id = document.getElementById('f-id').value.trim().replace(/\s+/g, '').toLowerCase();
      if (!name || !kelas || !id) {
        document.getElementById('f-err').textContent = t('needAll');
        Snd.play('bad');
        return;
      }
      S.profile = { name: name, kelas: kelas, id: id };
      save();
      Snd.play('ok', 1);
      V = { screen: 'map' };
      render();
    },
    back: function () {
      V = { screen: V.screen === 'topic' || V.screen === 'report' ? 'map' : 'map' };
      render();
    },
    tomap: function () {
      V = { screen: 'map' };
      render();
    },
    topic: function (v) {
      V = { screen: 'topic', tp: v };
      render();
    },
    report: function () {
      V = { screen: 'report' };
      render();
      flushQueue();
    },
    board: function () {
      V = { screen: 'board' };
      render();
      loadBoard();
    },
    sync: function () {
      flushQueue();
    },
    play: function (v) {
      const tp = V.tp;
      const lv = +v;
      if (levelOpen(tp, lv)) {
        startRound(tp, lv);
      }
    },
    quit: function () {
      if (window.confirm(t('quitQ'))) {
        stopTimer();
        V = { screen: 'topic', tp: R.tp };
        R = null;
        render();
      }
    },
    opt: function (v) {
      if (R.ui.done) {
        return;
      }
      const o = R.q.opts[+v];
      R.ui.chosen = +v;
      settle(!!o.ok, o.err);
    },
    key: function (v) {
      pressKey(v);
    },
    check: function () {
      checkAnswer();
    },
    place: function (v) {
      if (!R.ui.done) {
        R.ui.placed.push(+v);
        Snd.play('place');
        render();
      }
    },
    unplace: function (v) {
      if (!R.ui.done) {
        R.ui.placed.splice(+v, 1);
        render();
      }
    },
    ml: function (v) {
      const ui = R.ui;
      if (ui.done) {
        return;
      }
      delete ui.pairs[+v];
      ui.selL = ui.selL === +v ? -1 : +v;
      render();
    },
    mr: function (v) {
      const ui = R.ui;
      if (ui.done) {
        return;
      }
      Object.keys(ui.pairs).forEach(function (l) {
        if (ui.pairs[l] === +v) {
          delete ui.pairs[l];
        }
      });
      if (ui.selL >= 0) {
        ui.pairs[ui.selL] = +v;
        ui.selL = -1;
        Snd.play('place');
      }
      render();
    },
    next: function () {
      if (R.lives <= 0 || R.i >= CONFIG.ROUND - 1) {
        endRound();
      } else {
        nextQuestion();
      }
    },
    copy: function (v, el) {
      const code = document.getElementById('rcode').textContent;
      const done = function () { el.textContent = '✅ ' + t('copied'); };
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(code).then(done, function () {});
      } else {
        const range = document.createRange();
        range.selectNodeContents(document.getElementById('rcode'));
        const sel = window.getSelection();
        sel.removeAllRanges();
        sel.addRange(range);
        try {
          document.execCommand('copy');
          done();
        } catch (e) { /* salin secara manual */ }
      }
    },
    edit: function () {
      V = { screen: 'login' };
      render();
    },
    reset: function () {
      if (window.confirm(t('resetQ'))) {
        const keep = { lang: S.lang, sfx: S.sfx, music: S.music };
        S = Object.assign(blank(), keep);
        save();
        V = { screen: 'login' };
        render();
      }
    }
  };

  app.addEventListener('click', function (ev) {
    const el = ev.target.closest('[data-act]');
    if (!el || el.disabled) {
      return;
    }
    Snd.unlock();
    Wake.request();
    const act = el.dataset.act;
    if (['opt', 'check', 'next', 'place', 'mr', 'sfx', 'login'].indexOf(act) < 0) {
      Snd.play('tap');
    }
    ACT[act](el.dataset.v, el);
  });

  /* Medan teks kelas hanya dipaparkan apabila "Lain-lain" dipilih. */
  app.addEventListener('change', function (ev) {
    if (ev.target.id === 'f-kelas') {
      const otherInput = document.getElementById('f-kelas-lain');
      otherInput.style.display = ev.target.value === '__lain' ? '' : 'none';
      if (ev.target.value === '__lain') {
        otherInput.focus();
      }
    }
  });

  /* Papan kekunci komputer untuk soalan berangka. */
  document.addEventListener('keydown', function (ev) {
    if (V.screen !== 'game' || !R || ev.target.tagName === 'INPUT' || ev.target.tagName === 'SELECT') {
      return;
    }
    if (ev.key === 'Enter') {
      ev.preventDefault();
      if (R.ui.done) {
        ACT.next();
      } else {
        checkAnswer();
      }
      return;
    }
    if (R.q.type !== 'num' || R.ui.done) {
      return;
    }
    if (/^[0-9./]$/.test(ev.key)) {
      pressKey(ev.key);
    } else if (ev.key === '-') {
      pressKey('neg');
    } else if (ev.key === 'Backspace') {
      pressKey('del');
    }
  });
  window.addEventListener('online', flushQueue);

  /* ------------------------------ mod demo (untuk ujian paparan) ------------------------------ */
  function demo(name) {
    S = blank();
    S.profile = { name: 'Nur Aisyah binti Ahmad', kelas: '5 Amanah', id: 'm-1234567@moe-dl.edu.my' };
    S.sfx = false;
    S.music = false;
    const parts = name.split(',');
    if (parts.indexOf('en') >= 0) {
      S.lang = 'en';
    }
    S.xp = 640;
    S.rounds = 5;
    S.stars = { T4B5: [3, 2, 0], T5B2: [2, 0, 0] };
    S.best = { 'T4B5:0': 1180, 'T4B5:1': 1650, 'T5B2:0': 990 };
    S.streak = { d: dayKey(0), n: 3 };
    S.badges = ['first', 'combo5'];
    const fake = [
      ['T4B5', 'ap-tn', [1, 1, 1, 1, 0, 1], ''], ['T4B5', 'ap-sn', [1, 0, 1, 0], 'tn-sn'], ['T4B5', 'gp-tn', [1, 1, 1], ''],
      ['T4B5', 'gp-inf', [0, 0, 1], 'salah'], ['T4B5', 'gp-sn', [1, 0, 0, 1], 'n-1'],
      ['T5B2', 'beza-asas', [1, 1, 1, 1], ''], ['T5B2', 'beza-rantai', [0, 1, 0, 0], 'rantai-dalam'], ['T5B2', 'had', [1, 0], 'salah']
    ];
    fake.forEach(function (f) {
      f[2].forEach(function (ok) {
        S.log.push({ t: Date.now(), tp: f[0], lv: 0, id: 'demo', sub: f[1], ty: 'mcq', ok: ok, ms: 30000, er: ok ? '' : f[3] });
      });
    });
    const what = parts[0];
    if (what === 'splash') {
      V = { screen: 'map' };
      render();
      return;
    }
    if (['login', 'map', 'report'].indexOf(what) >= 0) {
      if (what === 'login') {
        S.profile = null;
      }
      V = { screen: what };
      render();
      return;
    }
    if (what === 'topic') {
      V = { screen: 'topic', tp: 'T4B5' };
      render();
      return;
    }
    const tp = parts.filter(function (p) { return !!BANK[p]; })[0] || (parts.indexOf('beza') >= 0 ? 'T5B2' : 'T4B5');
    const wantId = (parts.filter(function (p) { return p.indexOf('id=') === 0; })[0] || '').slice(3);
    const lv = parts.indexOf('lv2') >= 0 ? 1 : parts.indexOf('lv3') >= 0 ? 2 : 0;
    if (what === 'result') {
      startRound(tp, lv);
      stopTimer();
      R.ok = 5;
      R.score = 1420;
      R.maxCombo = 4;
      R.items = [{ id: 'x', sub: Object.keys(BANK[tp].subs)[1], ty: 'mcq', ok: 0, ms: 1, er: 'salah' }];
      endRound();
      return;
    }
    /* what = jenis soalan: mcq | num | order | match; atau id=<ID soalan> untuk templat tertentu */
    startRound(tp, lv);
    let gen = null;
    let kind = what;
    BANK[tp].levels.forEach(function (gens, i) {
      gens.forEach(function (g) {
        const sample = g();
        const hit = wantId
          ? sample.id === wantId
          : (parts.indexOf('lv2') < 0 && parts.indexOf('lv3') < 0 || i === lv) && sample.type === what;
        if (!gen && hit) {
          gen = g;
          kind = sample.type;
          R.lv = i;
        }
      });
    });
    R.q = prepare(makeQuestion(gen, BANK[tp].subs));
    R.ui = freshUi();
    R.combo = 3;
    R.score = 560;
    R.marks = [true, true];
    R.i = 2;
    stopTimer();
    if (parts.indexOf('part') >= 0) {
      if (kind === 'num') {
        R.ui.inp = '-12.5';
      } else if (kind === 'order') {
        R.ui.placed = [R.q.shuf[0], R.q.shuf[1]];
      } else if (kind === 'match') {
        R.ui.pairs = { 0: R.q.rshuf[0], 2: R.q.rshuf[1] };
        R.ui.selL = 1;
      }
    }
    render();
    if (parts.indexOf('wrong') >= 0 || parts.indexOf('right') >= 0) {
      const right = parts.indexOf('right') >= 0;
      R.deadline = performance.now() + 40000;
      if (kind === 'mcq') {
        R.q.opts.forEach(function (o, i) {
          if (!!o.ok === right && R.ui.chosen < 0) {
            R.ui.chosen = i;
          }
        });
        settle(right, R.q.opts[R.ui.chosen].err);
      } else if (kind === 'num') {
        R.ui.inp = String(right ? R.q.ans : R.q.ans + 3);
        checkAnswer();
      } else if (kind === 'order') {
        R.ui.placed = right ? R.q.steps.map(function (s, i) { return i; }) : R.q.shuf.slice();
        checkAnswer();
      } else if (kind === 'match') {
        R.q.pairs.forEach(function (p, i) {
          R.ui.pairs[i] = right ? i : (i + 1) % R.q.pairs.length;
        });
        checkAnswer();
      }
    }
  }

  /* ------------------------------ paparan pembuka ------------------------------ */
  function runSplash() {
    const el = document.getElementById('splash');
    if (!el) {
      return;
    }
    const demoSplash = DEMO.split(',')[0] === 'splash';
    if (location.hash === '#test' || (DEMO && !demoSplash)) {
      el.remove();
      return;
    }
    const countdown = examCountdown();
    document.getElementById('sp-count').textContent = countdown ? '⏳ ' + tx(countdown) : '';
    document.getElementById('sp-msg').textContent = '“' + tx(MESSAGES[Math.floor(Math.random() * MESSAGES.length)]) + '”';
    document.getElementById('sp-tap').textContent = t('tapStart');
    document.getElementById('sp-by').textContent = t('by');
    document.getElementById('sp-title').textContent = CONFIG.CREDIT_TITLE[S.lang];
    if (demoSplash) {
      return;
    }
    const close = function () {
      el.classList.add('hide');
      setTimeout(function () { el.remove(); }, 500);
    };
    const seconds = CONFIG.SPLASH_SECONDS || 10;
    const bar = el.querySelector('.sp-bar > div');
    if (bar) {
      bar.style.animationDuration = seconds + 's';
    }
    const timer = setTimeout(close, seconds * 1000);
    el.addEventListener('click', function () {
      clearTimeout(timer);
      Wake.request();
      Snd.unlock();      // sentuhan pertama juga menghidupkan bunyi dan muzik
      close();
    });
  }

  /* ------------------------------ mula ------------------------------ */
  if (location.hash === '#test') {
    window.__misi = {
      round: function () { return R; },
      state: function () { return S; }
    };
  }
  Wake.request();
  if (DEMO) {
    demo(DEMO);
    runSplash();
  } else {
    runSplash();
    V = { screen: S.profile ? 'map' : 'login' };
    render();
    flushQueue();
  }
})();
