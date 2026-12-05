'use strict';
/* =====================================================================
   Misi A+ Matematik Tambahan
   tips.js : tip menjawab kertas SPM, dipaparkan setiap kali murid melepasi satu aras.
   - TIPS.general : teknik menjawab kertas (dipaparkan bergilir-gilir)
   - TIPS.topics  : tiga tip bagi setiap topik, satu bagi setiap aras (Asas, Sederhana, KBAT)
   Format kertas (LP, mulai SPM 2021):
     Kertas 1: 2 jam, 80 markah. Bahagian A 12 soalan (jawab semua), Bahagian B 3 soalan (jawab 2).
     Kertas 2: 2 jam 30 minit, 100 markah. Bahagian A 7 soalan (jawab semua),
               Bahagian B 4 soalan (jawab 3), Bahagian C 4 soalan (jawab 2).
   ===================================================================== */

const TIPS = {
  general: [
    L('Kertas 1 memberi 80 markah dalam 2 jam, iaitu kira-kira 1.5 minit bagi setiap markah. Soalan 4 markah patut siap dalam lebih kurang 6 minit.',
      'Paper 1 carries 80 marks in 2 hours, about 1.5 minutes per mark. A 4-mark question should take roughly 6 minutes.'),
    L('Kertas 2 memberi 100 markah dalam 2 jam 30 minit. Jika satu soalan mengambil masa terlalu lama, tandakan dan teruskan dahulu.',
      'Paper 2 carries 100 marks in 2 hours 30 minutes. If a question is taking too long, mark it and move on first.'),
    L('Kertas 1 Bahagian B: jawab 2 daripada 3 soalan. Baca ketiga-tiga soalan dahulu sebelum memilih.',
      'Paper 1 Section B: answer 2 out of 3 questions. Read all three questions before choosing.'),
    L('Kertas 2: Bahagian B jawab 3 daripada 4 soalan, Bahagian C jawab 2 daripada 4. Pilih topik yang paling kamu kuasai.',
      'Paper 2: answer 3 out of 4 questions in Section B and 2 out of 4 in Section C. Choose the topics you know best.'),
    L('Bahagian C Kertas 2 menguji Penyelesaian Segi Tiga, Nombor Indeks, Kinematik Gerakan Linear dan Pengaturcaraan Linear. Kuasai sekurang-kurangnya dua daripadanya.',
      'Paper 2 Section C tests Solution of Triangles, Index Numbers, Kinematics of Linear Motion and Linear Programming. Master at least two of them.'),
    L('Tunjukkan setiap langkah jalan kerja. Markah kaedah masih diberi walaupun jawapan akhir tersilap.',
      'Show every step of your working. Method marks are still awarded even if the final answer is wrong.'),
    L('Senarai rumus dan jadual taburan normal piawai dibekalkan dalam kertas soalan. Biasakan diri dengan susunannya supaya tidak membuang masa mencari.',
      'The formula list and the standard normal table are provided in the question paper. Get familiar with their layout so you do not waste time searching.'),
    L('Jangan bundarkan nilai di pertengahan pengiraan. Simpan sekurang-kurangnya 4 angka bererti dan bundarkan pada jawapan akhir sahaja.',
      'Do not round off in the middle of a calculation. Keep at least 4 significant figures and round off only the final answer.'),
    L('Ikut bentuk jawapan yang diminta: bilangan tempat perpuluhan, "dalam sebutan π", atau "dalam bentuk termudah".',
      'Give the answer in the form requested: the number of decimal places, "in terms of π", or "in its simplest form".'),
    L('Jawapan bahagian (a) selalunya digunakan dalam bahagian (b). Jika tersekat di (a), cuba juga bahagian seterusnya dengan apa yang ada.',
      'The answer to part (a) is often used in part (b). If you are stuck on (a), still attempt the next parts with what you have.'),
    L('Semak mod kalkulator sebelum mula: darjah untuk kebanyakan soalan trigonometri, radian untuk sukatan membulat.',
      'Check your calculator mode before you start: degrees for most trigonometry questions, radians for circular measure.'),
    L('Tulis unit pada jawapan akhir jika kuantiti itu berunit, contohnya cm², m s⁻¹ atau RM.',
      'Write the unit in your final answer if the quantity has one, for example cm², m s⁻¹ or RM.'),
    L('Jawab soalan yang kamu yakin dahulu untuk mengumpul markah, kemudian kembali kepada soalan yang lebih sukar.',
      'Answer the questions you are confident about first to collect marks, then return to the harder ones.'),
    L('Bagi soalan "tunjukkan bahawa" atau "buktikan", tulis setiap langkah dengan lengkap sehingga sampai kepada bentuk yang diminta.',
      'For "show that" or "prove" questions, write every step in full until you reach the required form.'),
    L('Jika ada masa lebih, semak tanda negatif, kurungan dan nombor yang disalin daripada soalan. Di situlah markah paling kerap hilang.',
      'If you have time left, check negative signs, brackets and numbers copied from the question. That is where marks are most often lost.')
  ],

  topics: {
    T4B1: [
      L('fg(x) bermaksud g dahulu, kemudian f. Tulis f[g(x)] supaya tertib gubahan tidak tertukar.',
        'fg(x) means g first, then f. Write f[g(x)] so the order of composition is not mixed up.'),
      L('Untuk fungsi songsang, katakan y = f(x), jadikan x sebagai perkara rumus, kemudian tukar y kepada x. Ingat, f⁻¹(x) bukan 1/f(x).',
        'For an inverse function, let y = f(x), make x the subject, then replace y with x. Remember, f⁻¹(x) is not 1/f(x).'),
      L('|f(x)| = k memberi dua kes: f(x) = k dan f(x) = −k. Bagi |f(x)| < k, tulis −k < f(x) < k.',
        '|f(x)| = k gives two cases: f(x) = k and f(x) = −k. For |f(x)| < k, write −k < f(x) < k.')
    ],
    T4B2: [
      L('Jenis punca ditentukan oleh b² − 4ac: lebih daripada 0 (dua punca berbeza), sama dengan 0 (dua punca sama), kurang daripada 0 (tiada punca nyata).',
        'The type of roots is decided by b² − 4ac: greater than 0 (two different roots), equal to 0 (two equal roots), less than 0 (no real roots).'),
      L('Bagi ketaksamaan kuadratik, cari punca, lakar graf, kemudian baca julat daripada lakaran. Jangan teka arah ketaksamaan.',
        'For a quadratic inequality, find the roots, sketch the graph, then read the range from the sketch. Do not guess the direction of the inequality.'),
      L('Bentuk verteks a(x − h)² + k memberi verteks (h, k) dan paksi simetri x = h. Perhatikan tanda: (x + 3)² bermaksud h = −3.',
        'The vertex form a(x − h)² + k gives the vertex (h, k) and the axis of symmetry x = h. Watch the sign: (x + 3)² means h = −3.')
    ],
    T4B3: [
      L('Nomborkan setiap persamaan (1), (2), (3) dan tulis operasi yang dibuat, contohnya (1) + (2). Pemeriksa dapat mengikut jalan kerja kamu.',
        'Number each equation (1), (2), (3) and write the operation used, for example (1) + (2). The examiner can then follow your working.'),
      L('Bagi persamaan serentak, mula dengan persamaan linear: jadikan satu pemboleh ubah sebagai perkara rumus, kemudian ganti ke dalam persamaan tak linear.',
        'For simultaneous equations, start with the linear equation: make one variable the subject, then substitute into the non-linear equation.'),
      L('Dalam masalah berayat, takrifkan pemboleh ubah dahulu dan tulis satu persamaan bagi setiap maklumat. Semak jawapan dengan menggantikannya semula.',
        'In word problems, define the variables first and write one equation for each piece of information. Check your answer by substituting it back.')
    ],
    T4B4: [
      L('Untuk persamaan indeks, samakan asas dahulu, kemudian samakan indeks.',
        'For index equations, make the bases the same first, then equate the indices.'),
      L('log (x + y) tidak sama dengan log x + log y. Hukum yang betul: log x + log y = log xy.',
        'log (x + y) is not equal to log x + log y. The correct law is log x + log y = log xy.'),
      L('Semak jawapan persamaan logaritma: nilai di dalam log mesti positif, jadi sesetengah punca perlu ditolak.',
        'Check your answers to logarithmic equations: the value inside a log must be positive, so some roots must be rejected.')
    ],
    T4B5: [
      L('Kenal pasti dahulu jenis janjang: aritmetik (beza sepunya d) atau geometri (nisbah sepunya r).',
        'Identify the type of progression first: arithmetic (common difference d) or geometric (common ratio r).'),
      L('Jika Sₙ diberi, sebutan ke-n ialah Tₙ = Sₙ − Sₙ₋₁. Jangan terus menganggap Sₙ sebagai Tₙ.',
        'If Sₙ is given, the nth term is Tₙ = Sₙ − Sₙ₋₁. Do not treat Sₙ as Tₙ.'),
      L('Dalam masalah berayat, tentukan sama ada soalan meminta satu sebutan (Tₙ) atau jumlah (Sₙ). S∞ hanya wujud apabila −1 < r < 1.',
        'In word problems, decide whether the question asks for one term (Tₙ) or a total (Sₙ). S∞ exists only when −1 < r < 1.')
    ],
    T4B6: [
      L('Tulis hubungan dalam bentuk Y = mX + c dahulu, kemudian nyatakan Y, X, m dan c dengan jelas.',
        'Write the relation in the form Y = mX + c first, then state Y, X, m and c clearly.'),
      L('Kira kecerunan daripada dua titik yang terletak pada garis lurus penyuaian terbaik, bukan daripada titik dalam jadual.',
        'Calculate the gradient from two points that lie on the line of best fit, not from points in the table.'),
      L('Bagi y = abˣ atau y = axⁿ, ambil log kedua-dua belah. Selepas mendapat log a daripada pintasan, ingat untuk mencari a = 10 kuasa pintasan.',
        'For y = abˣ or y = axⁿ, take logs of both sides. After getting log a from the intercept, remember to find a = 10 to the power of the intercept.')
    ],
    T4B7: [
      L('Garis selari: m₁ = m₂. Garis berserenjang: m₁m₂ = −1.',
        'Parallel lines: m₁ = m₂. Perpendicular lines: m₁m₂ = −1.'),
      L('Untuk luas poligon, susun bucu mengikut tertib, ulang bucu pertama di hujung, dan ambil nilai mutlak jawapan.',
        'For the area of a polygon, list the vertices in order, repeat the first vertex at the end, and take the absolute value of the answer.'),
      L('Untuk persamaan lokus, katakan P(x, y), tulis syarat jarak, kuasa duakan kedua-dua belah, kemudian permudahkan.',
        'For the equation of a locus, let P(x, y), write the distance condition, square both sides, then simplify.')
    ],
    T4B8: [
      L('Vektor AB = OB − OA, iaitu titik hujung tolak titik pangkal.',
        'Vector AB = OB − OA, that is the end point minus the starting point.'),
      L('Magnitud xi + yj ialah √(x² + y²). Vektor unit ialah vektor itu dibahagi dengan magnitudnya.',
        'The magnitude of xi + yj is √(x² + y²). The unit vector is the vector divided by its magnitude.'),
      L('Untuk menunjukkan tiga titik segaris, tunjukkan AB = kBC dan nyatakan bahawa B ialah titik sepunya.',
        'To show that three points are collinear, show AB = kBC and state that B is a common point.')
    ],
    T4B9: [
      L('Guna petua sinus apabila ada sepasang sisi dan sudut bertentangan. Guna petua kosinus bagi dua sisi dengan sudut kandung, atau tiga sisi.',
        'Use the sine rule when you have a side and its opposite angle as a pair. Use the cosine rule for two sides with the included angle, or three sides.'),
      L('Luas = ½ab sin C memerlukan dua sisi dan sudut kandung di antara dua sisi itu.',
        'Area = ½ab sin C needs two sides and the included angle between those two sides.'),
      L('Kes berambiguiti: jika sudut tirus diberi dan sisi bertentangannya lebih pendek daripada sisi yang satu lagi, semak sudut kedua, iaitu 180° tolak sudut pertama.',
        'The ambiguous case: if an acute angle is given and its opposite side is shorter than the other side, check the second angle, which is 180° minus the first angle.')
    ],
    T4B10: [
      L('I = Q₁/Q₀ × 100. Tahun asas ialah penyebut. Indeks 120 bermaksud kenaikan 20% berbanding tahun asas.',
        'I = Q₁/Q₀ × 100. The base year is the denominator. An index of 120 means a 20% increase compared with the base year.'),
      L('Indeks gubahan = ΣIw ÷ Σw. Tunjukkan hasil darab setiap indeks dengan pemberatnya dalam jalan kerja.',
        'Composite index = ΣIw ÷ Σw. Show the product of each index and its weightage in your working.'),
      L('Untuk menukar tahun asas, darab dua indeks dan bahagi 100. Jangan tambah indeks.',
        'To change the base year, multiply the two indices and divide by 100. Do not add indices.')
    ],
    T5B1: [
      L('Rumus s = rθ dan A = ½r²θ hanya betul apabila θ dalam radian. Tukar darjah kepada radian dengan mendarab π/180.',
        'The formulae s = rθ and A = ½r²θ are only correct when θ is in radians. Convert degrees to radians by multiplying by π/180.'),
      L('Luas tembereng = luas sektor − luas segi tiga. Pastikan kalkulator dalam mod radian apabila mengira sin θ.',
        'Area of a segment = area of sector − area of triangle. Make sure the calculator is in radian mode when finding sin θ.'),
      L('Untuk perimeter rantau berlorek, senaraikan setiap sisinya (lengkok dan garis lurus) dahulu sebelum menjumlahkan.',
        'For the perimeter of a shaded region, list each of its sides (arcs and straight lines) first before adding them.')
    ],
    T5B2: [
      L('Kenal pasti petua yang perlu sebelum membeza: petua rantai, hasil darab atau hasil bahagi.',
        'Identify the rule needed before differentiating: chain rule, product rule or quotient rule.'),
      L('Pada titik pusingan, dy/dx = 0. Guna d²y/dx² untuk menentukan titik maksimum (negatif) atau minimum (positif).',
        'At a turning point, dy/dx = 0. Use d²y/dx² to decide whether it is a maximum (negative) or a minimum (positive).'),
      L('Kadar perubahan: dy/dt = dy/dx × dx/dt. Tokokan kecil: δy ≈ dy/dx × δx. Tulis rumus ini dahulu sebelum menggantikan nilai.',
        'Rates of change: dy/dt = dy/dx × dx/dt. Small changes: δy ≈ dy/dx × δx. Write the formula first before substituting values.')
    ],
    T5B3: [
      L('Bagi kamiran tak tentu, jangan lupa pemalar + c.',
        'For an indefinite integral, do not forget the constant + c.'),
      L('Untuk persamaan lengkung daripada dy/dx, kamirkan, kemudian ganti titik yang diberi untuk mencari c.',
        'For the equation of a curve from dy/dx, integrate, then substitute the given point to find c.'),
      L('Rantau di bawah paksi-x memberi kamiran negatif. Asingkan rantau itu dan ambil nilai mutlak sebelum menjumlahkan luas. Isi padu kisaran pada paksi-x ialah π∫y² dx.',
        'A region below the x-axis gives a negative integral. Separate that region and take the absolute value before adding the areas. The volume of revolution about the x-axis is π∫y² dx.')
    ],
    T5B4: [
      L('Tanya diri: adakah tertib penting? Jika ya, guna pilih atur. Jika tidak, guna gabungan.',
        'Ask yourself: does order matter? If yes, use a permutation. If not, use a combination.'),
      L('Objek yang mesti bersebelahan dianggap sebagai satu unit, kemudian darab dengan susunan di dalam unit itu. Dalam bulatan, n objek disusun dalam (n − 1)! cara.',
        'Objects that must be together are treated as one unit, then multiply by the arrangements within that unit. In a circle, n objects are arranged in (n − 1)! ways.'),
      L('Bagi "sekurang-kurangnya", pertimbangkan kaedah pelengkap: jumlah semua cara tolak cara yang tidak dikehendaki.',
        'For "at least", consider the complement method: the total number of ways minus the unwanted ways.')
    ],
    T5B5: [
      L('Bagi taburan binomial, nyatakan n, p dan q dahulu. "Sekurang-kurangnya satu" ialah 1 − P(X = 0).',
        'For a binomial distribution, state n, p and q first. "At least one" is 1 − P(X = 0).'),
      L('Min = np, varians = npq, sisihan piawai = √(npq). Baca soalan dengan teliti: varians atau sisihan piawai?',
        'Mean = np, variance = npq, standard deviation = √(npq). Read the question carefully: variance or standard deviation?'),
      L('Bagi taburan normal, tukar X kepada skor-z, lakar lengkung dan lorek rantau yang dikehendaki sebelum membaca jadual.',
        'For a normal distribution, convert X to a z-score, sketch the curve and shade the required region before reading the table.')
    ],
    T5B6: [
      L('Untuk persamaan trigonometri: cari sudut rujukan, tentukan sukuan daripada tanda nisbah, kemudian senaraikan semua sudut dalam julat yang diberi.',
        'For trigonometric equations: find the reference angle, decide the quadrants from the sign of the ratio, then list all the angles in the given range.'),
      L('Bagi y = a sin bx + c: amplitud ialah |a|, tempoh ialah 360° ÷ b, dan graf dianjak c unit ke atas. Bagi tan, tempoh ialah 180° ÷ b.',
        'For y = a sin bx + c: the amplitude is |a|, the period is 360° ÷ b, and the graph is shifted c units up. For tan, the period is 180° ÷ b.'),
      L('Untuk membuktikan identiti, mula dari sebelah yang lebih rumit dan tukar semuanya kepada sin dan kos.',
        'To prove an identity, start from the more complicated side and change everything to sin and cos.')
    ],
    T5B7: [
      L('"Selebih-lebihnya" dan "tidak melebihi" bermaksud ≤. "Sekurang-kurangnya" bermaksud ≥. Garis padu untuk ≤ dan ≥, garis sempang untuk < dan >.',
        '"At most" and "not more than" mean ≤. "At least" means ≥. Use a solid line for ≤ and ≥, and a dashed line for < and >.'),
      L('Takrifkan x dan y dengan jelas pada awal jawapan, kemudian tulis satu ketaksamaan bagi setiap ayat kekangan.',
        'Define x and y clearly at the start of your answer, then write one inequality for each constraint sentence.'),
      L('Nilai optimum berlaku pada bucu rantau tersaur. Ganti setiap bucu ke dalam fungsi objektif dan bandingkan.',
        'The optimum value occurs at a vertex of the feasible region. Substitute each vertex into the objective function and compare.')
    ],
    T5B8: [
      L('Daripada s kepada v kepada a, beza. Daripada a kepada v kepada s, kamir, dan cari pemalar daripada syarat awal.',
        'From s to v to a, differentiate. From a to v to s, integrate, and find the constant from the initial conditions.'),
      L('Berhenti seketika: v = 0. Halaju maksimum: a = 0. Kembali ke O: s = 0. Bergerak ke arah negatif: v < 0.',
        'Instantaneously at rest: v = 0. Maximum velocity: a = 0. Back at O: s = 0. Moving in the negative direction: v < 0.'),
      L('Jumlah jarak tidak sama dengan sesaran. Cari masa zarah bertukar arah (v = 0), kemudian jumlahkan jarak setiap bahagian perjalanan.',
        'Total distance is not the same as displacement. Find the time when the particle changes direction (v = 0), then add the distances of each part of the journey.')
    ]
  }
};

if (typeof module !== 'undefined') {
  module.exports.TIPS = TIPS;
}
