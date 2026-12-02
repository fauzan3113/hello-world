# Naskah video full + detail. Line: (caption, ucapan[, baris papan]). *kata* = penekanan.
# Scene "board": papan tabel 3D; elemen ke-4 scene = header kolom (pisah " | ").
SCENES = [
 # ================= PENDAHULUAN =================
 ("intro", "PENDAHULUAN", [
  ("Satu proyek. Lima pertanyaan. Satu benang merah.", "Satu proyek. *Lima* pertanyaan. Satu benang merah."),
  ("Proyek Gedung Perkantoran Terpadu Arunika", "Ini proyek gedung perkantoran terpadu Arunika."),
  ("Beton terpasang 91 ± 26 m³/hari (60 hari)", "Selama enam puluh hari, beton terpasang rata-rata sembilan puluh satu kubik sehari. Tapi naik turunnya, *dua puluh enam* kubik!"),
  ("Kendala: pasokan, alat & tukang, cuaca, stok, crane, bekisting", "Kendalanya saling terkait. Pasokan beton, alat dan tukang, cuaca, stok material, krein, dan bekisting."),
  ("Masalah: keputusan berbasis pengalaman & parsial", "Masalahnya, keputusan masih pakai *pengalaman*. Parsial. Rawan salah sasaran."),
  ("Diagnosis → Keputusan → Integrasi", "Jadi kita bedah tiga tahap. *Diagnosis*. *Keputusan*. Lalu *integrasi*."),
 ]),
 ("map", "PETA PERJALANAN", [
  ("Stasiun 1 · Apa yang memengaruhi produksi? → Statistik, SPC, regresi", "Stasiun satu. Apa yang memengaruhi produksi? Pakai statistik, es pe se, dan *regresi*."),
  ("Stasiun 2 · Faktor apa yang paling menentukan? → PLS-SEM", "Stasiun dua. Faktor apa yang *paling* menentukan? Pakai es e em."),
  ("Stasiun 3 · Kapan & berapa material dipesan? → EOQ, ROP, Monte Carlo", "Stasiun tiga. Kapan dan berapa material dipesan? Pakai *inventori* dan Monte Karlo."),
  ("Stasiun 4 · Komposisi produksi & pembatasnya? → LP & IP", "Stasiun empat. Komposisi produksi paling untung? Pakai *optimasi* linear."),
  ("Stasiun 5 · Vendor beton mana? → AHP–TOPSIS", "Stasiun lima. Vendor beton mana yang dipilih? Pakai a ha pe, dan *topsis*."),
  ("Jawaban tiap stasiun = bekal stasiun berikutnya", "Ingat! Jawaban tiap stasiun, jadi *bekal* buat stasiun berikutnya."),
 ]),

 # ================= STASIUN 1: STATISTIK =================
 ("desc", "1A · STATISTIK DESKRIPTIF", [
  ("60 hari pengamatan · 5 variabel operasional", "Kita mulai dari data. Enam puluh hari. Lima variabel operasional."),
  ("Truk & kesiapan operasi: cenderung stabil", "Jumlah truk dan kesiapan operasi, cenderung *stabil*."),
  ("Beton & waktu tunggu: variasi besar", "Tapi beton terpasang dan waktu tunggu, variasinya *besar*."),
  ("Hujan maks 78 mm, median cuma 4 mm", "Curah hujan timpang. Paling deras tujuh puluh delapan mili. Padahal nilai tengahnya cuma *empat*."),
 ]),
 ("board", "1A · TABEL DESKRIPTIF", [
  ("Truk mixer: rata-rata 4,57 unit · SD 1,11", "Truk mixer. Rata-rata empat koma lima tujuh unit. Simpangan baku satu koma satu satu.", "Truk mixer | 4,57 | 4 | 3–7 | 1,11"),
  ("Beton: rata-rata 91,42 m³ · SD 26,33", "Beton terpasang. Rata-rata sembilan puluh satu koma empat dua kubik. Simpangannya *dua puluh enam*.", "Beton (m³) | 91,42 | 84,5 | 43–157 | 26,33"),
  ("Waktu tunggu: 34,95 menit · SD 15,27", "Waktu tunggu. Tiga puluh lima menit. Paling lama sembilan puluh lima menit.", "Tunggu (mnt) | 34,95 | 32,5 | 13–95 | 15,27"),
  ("Kesiapan: 93,33% · SD 5,27", "Kesiapan operasi, sembilan puluh tiga persen. Tapi pernah jatuh ke *lima puluh delapan*.", "Kesiapan (%) | 93,33 | 94 | 58–98 | 5,27"),
  ("Hujan: rata-rata 7,35 mm · median 4 mm", "Curah hujan rata-rata tujuh koma tiga lima mili. Median empat. Sebarannya *nggak* merata.", "Hujan (mm) | 7,35 | 4 | 0–78 | 12,21"),
 ], "Variabel | Mean | Median | Min–Maks | SD"),
 ("corr", "1A · KORELASI & KLASTER", [
  ("Truk ↔ Beton: r 0,618 · p < 0,001", "Korelasi. Truk naik, beton ikut naik. Er nya nol koma enam satu delapan. *Signifikan*!"),
  ("Hujan ↔ Beton: r −0,366 · p 0,004", "Hujan naik, beton *turun*. Er nya minus nol koma tiga enam enam. Signifikan juga."),
  ("Tunggu r −0,201 · Kesiapan r 0,25 → p > 0,05", "Waktu tunggu dan kesiapan, kalau sendirian, *belum* signifikan. Pe nya di atas nol koma nol lima."),
  ("K-Means k = 2 (SSE 224,73) · k = 3 ada klaster tunggal", "Lalu ka mins. Dipilih dua klaster. Kalau tiga, muncul klaster isinya *satu* hari doang."),
  ("Klaster: 34 hari vs 26 hari", "Hasilnya, dua kelompok hari. Tiga puluh empat hari, dan dua puluh enam hari."),
  ("Kelompok produktif: truk banyak · tunggu singkat · hujan rendah", "Kelompok produktif, truknya banyak, tunggunya singkat, hujannya sedikit, betonnya *tinggi*."),
 ]),

 ("spc", "1B · STATISTICAL PROCESS CONTROL", [
  ("12 subgrup × 5 hari · baseline SG 1–10 · monitoring SG 11–12", "Sekarang cek kestabilan proses. Data dipotong jadi dua belas subgrup, lima hari per subgrup. Sepuluh pertama jadi patokan."),
  ("Waktu tunggu SG 3: R 73 > UCL 72,33 menit", "Subgrup tiga. Rentang waktu tunggu tujuh puluh tiga menit. *Jebol* batas atas tujuh puluh dua koma tiga tiga!"),
  ("Kesiapan SG 7: X̄ 85,40% < LCL 87,77% · R 38 > UCL 19,67", "Subgrup tujuh. Rata-rata kesiapan delapan puluh lima persen, di *bawah* batas bawah. Rentangnya juga jebol."),
  ("Curah hujan SG 10: R 78 > UCL 53,93 mm", "Subgrup sepuluh. Rentang hujan tujuh puluh delapan mili. Lagi-lagi *jebol*."),
  ("3 dari 4 penyimpangan di R-chart = variasi dalam subgrup", "Tiga dari empat penyimpangan ada di er chart. Artinya masalahnya, variasi *dalam* subgrup."),
  ("Titik ekstrem = hari beton anjlok · monitoring dalam batas", "Titik ekstrem ini *pas* sama hari beton anjlok. Subgrup monitoring, aman di dalam batas."),
 ]),
 ("board", "1B · ARTI PENYIMPANGAN", [
  ("Waktu tunggu SG 3 → jadwal kirim beton nggak sinkron", "Waktu tunggu jebol, artinya jadwal kirim beton *nggak* sinkron.", "Waktu tunggu | R-chart SG 3 | jadwal kirim tak sinkron"),
  ("Kesiapan SG 7 → gangguan alat / tenaga kerja", "Kesiapan anjlok, artinya ada gangguan *alat* atau tenaga kerja.", "Kesiapan | X̄ & R SG 7 | gangguan alat/tenaga"),
  ("Hujan SG 10 → cuaca ekstrem menghambat ngecor", "Hujan jebol, artinya cuaca ekstrem *menghambat* pengecoran.", "Curah hujan | R-chart SG 10 | cuaca ekstrem"),
  ("Truk & beton terpasang: dalam batas", "Truk dan beton terpasang, masih dalam batas.", "Truk & beton | — | dalam batas"),
 ], "Variabel | Chart | Arti"),

 ("reg", "1C · REGRESI LINEAR BERGANDA", [
  ("Seberapa besar pengaruhnya?", "Tersangkanya ketemu. Tapi seberapa *besar* pengaruhnya? Masuk regresi."),
  ("+1 truk → beton +14,53 m³", "Tambah satu truk. Beton naik *empat belas* koma lima kubik."),
  ("+1% kesiapan → beton +1,91 m³", "Kesiapan naik satu persen. Beton naik satu koma sembilan kubik."),
  ("+1 menit tunggu −0,46 m³ · +1 mm hujan −0,65 m³", "Tiap menit menunggu, beton turun nol koma empat enam. Tiap mili hujan, turun nol koma enam lima."),
  ("Semua p < 0,05 · truk paling kuat (β 0,613)", "Semua variabel *signifikan*. Dan truk, pengaruhnya paling kuat."),
 ]),
 ("board", "1C · MODEL & DIAGNOSTIK", [
  ("Ŷ = −132,03 + 14,53X₁ − 0,46X₂ + 1,91X₃ − 0,65X₄", "Ini modelnya. Koefisien dihitung pakai aturan kramer.", "Model | Ŷ = −132,03 + 14,53X₁ − 0,46X₂ + 1,91X₃ − 0,65X₄"),
  ("R² 63,96% · Adjusted R² 61,34%", "Er kuadrat enam puluh empat persen. Disesuaikan, enam puluh satu persen.", "R² / Adj R² | 63,96% / 61,34%"),
  ("F 24,402 · p 1,20 × 10⁻¹¹ → model signifikan", "Uji ef dua puluh empat koma empat. Model signifikan secara *keseluruhan*.", "Uji F | 24,402 · p 1,2×10⁻¹¹"),
  ("36,04% variasi belum terjelaskan", "Tapi tiga puluh enam persen variasi, *belum* terjelaskan.", "Sisa | 36,04% belum terjelaskan"),
  ("Residual tidak normal · sebab-akibat belum terbukti", "Residualnya nggak normal. Dan sebab akibat, *belum* terbukti.", "Catatan | residual tak normal, bukan kausal"),
 ], "Item | Nilai"),

 ("manova", "1D · ANALISIS MULTIVARIAT (MANOVA)", [
  ("3 kelompok hujan: A tanpa (25) · B ringan (28) · C deras (7)", "Fokus ke hujan. Hari dibagi tiga. Tanpa hujan dua puluh lima hari. Ringan dua puluh delapan. Deras, cuma *tujuh* hari."),
  ("H₀: vektor rata-rata kinerja ketiga kelompok sama", "Hipotesis nolnya, kinerja ketiga kelompok sama. Empat variabel diuji *sekaligus*."),
  ("Wilks' Lambda 0,7196 · p 0,0194 → H₀ ditolak", "Wilks lambda, pe nya nol koma nol satu sembilan empat. Hipotesis nol *ditolak*. Kinerjanya beda!"),
  ("Hujan deras: beton 70,71 m³ (−27,31%) · tunggu 40 menit (+11,61%)", "Saat hujan deras, beton cuma tujuh puluh koma tujuh kubik. Turun *dua puluh tujuh* persen."),
  ("Padahal kesiapan 96%!", "Padahal kesiapannya sembilan puluh enam persen! Siap aja *nggak cukup*, kalau cuaca jelek."),
 ]),
 ("board", "1D · UJI MANOVA & LANJUTAN", [
  ("Wilks' Lambda 0,7196 · p 0,0194", "Empat statistik manova, semuanya signifikan.", "Wilks' Lambda | 0,7196 | 0,0194 | signifikan"),
  ("Pillai's Trace 0,2921 · p 0,0226", "Pilai, nol koma nol dua dua enam.", "Pillai's Trace | 0,2921 | 0,0226 | signifikan"),
  ("Hotelling-Lawley 0,3734 · p 0,0186", "Hoteling, nol koma nol satu delapan enam.", "Hotelling-Lawley | 0,3734 | 0,0186 | signifikan"),
  ("Roy's Largest Root 0,3232 · p 0,0035", "Roi, nol koma nol nol tiga lima.", "Roy's Largest Root | 0,3232 | 0,0035 | signifikan"),
  ("ANOVA lanjutan: semua p > 0,0125 → tidak signifikan per variabel", "Tapi diuji satu per satu, nggak ada yang lolos batas nol koma nol satu dua lima. Bedanya *gabungan*, bukan sendiri-sendiri.", "ANOVA per variabel | — | > 0,0125 | tidak signifikan"),
 ], "Statistik | Nilai | p | Keputusan"),

 ("fc", "1E · PERAMALAN", [
  ("6 metode diadu · evaluasi hari 11–60", "Terakhir di stasiun satu. Enam metode peramalan diadu, dievaluasi hari sebelas sampai enam puluh."),
  ("Juara: MA(7) · MAD 20,82 · MSE 648,48 · MAPE 25,54%", "Juaranya, rata-rata bergerak tujuh hari. Mad, em es e, dan mape nya paling *kecil*."),
  ("F₆₁ = (73+80+109+85+123+123+157)/7 = 107,14", "Caranya, rata-ratakan tujuh hari terakhir. Hasilnya, *seratus tujuh* koma satu empat kubik per hari."),
  ("Tracking signal 7,46 → ramalan cenderung terlalu rendah", "Tapi tracking signalnya tujuh koma empat enam. Ramalan cenderung terlalu *rendah*. Harus terus diperbarui."),
 ]),
 ("board", "1E · PERBANDINGAN GALAT", [
  ("Naive: MAPE 36,31%", "Naif, paling jelek. Tiga puluh enam persen.", "Naive | 29,38 | 1187,9 | 36,31"),
  ("MA(3): MAPE 28,19% · MA(5): 27,51%", "Rata-rata tiga hari, dan lima hari, membaik.", "MA(3) / MA(5) | 22,53 / 22,34 | 809,7 / 723,46 | 28,19 / 27,51"),
  ("SES α 0,14: 26,66% · Trend: 25,77%", "Pemulusan eksponensial, dan proyeksi tren, mendekati.", "SES / Trend | 21,47 / 23,12 | 670,28 / 808,63 | 26,66 / 25,77"),
  ("MA(7): MAPE 25,54% ← terendah", "Rata-rata tujuh hari, *terendah* di ketiga ukuran.", "MA(7) ★ | 20,82 | 648,48 | 25,54"),
 ], "Metode | MAD | MSE | MAPE %"),
 ("board", "1E · KESIMPULAN STASIUN 1", [
  ("Truk paling kuat, tapi SPC temukan hambatan operasional", "Kesimpulan stasiun satu. Truk pengaruhnya paling kuat. Tapi es pe se menemukan hambatan *operasional*.", "1 | Tambah truk + jadwal kedatangan"),
  ("Kesiapan 96% belum jamin produksi saat hujan", "Kesiapan tinggi, belum jamin produksi saat hujan. Jadwal harus lihat *prakiraan cuaca*.", "2 | Jadwal ikut prakiraan cuaca"),
  ("Target 107,14 m³/hari: 5 truk · kesiapan 96% · tunggu 35 mnt · tanpa hujan", "Target seratus tujuh kubik per hari. Lima truk, kesiapan sembilan puluh enam persen, tunggu tiga puluh lima menit.", "3 | Target 107,14 m³/hari"),
 ], "No | Implikasi"),
 ("link1", "BENANG MERAH", [
  ("Stasiun 1 beres: truk, hujan, kesiapan ngaruh", "Stasiun satu beres. Truk, hujan, dan kesiapan, *terbukti* ngaruh."),
  ("Tapi kesiapan & koordinasi nggak bisa diukur langsung", "Tapi kesiapan dan koordinasi, nggak bisa diukur pakai *meteran*."),
  ("→ Stasiun 2: SEM", "Lanjut ke stasiun dua. Es e em!"),
 ]),

 # ================= STASIUN 2: SEM =================
 ("suspects", "2 · PLS-SEM · MODEL", [
  ("Pertanyaan: faktor mana yang menentukan kinerja pengecoran?", "Pertanyaannya. Faktor mana yang *menentukan* kinerja pengecoran?"),
  ("KS · Keandalan pasokan beton", "Satu. Keandalan pasokan beton."),
  ("KO · Kesiapan operasi", "Dua. Kesiapan operasi."),
  ("KP · Koordinasi pelaksanaan", "Tiga. Koordinasi pelaksanaan."),
  ("PL · Praktik pengelolaan lingkungan", "Empat. Pengelolaan lingkungan."),
  ("→ KJ · Kinerja pengecoran (hasil)", "Semuanya menunjuk ke satu hasil. Kinerja pengecoran."),
 ]),
 ("latent", "2 · KONSTRUK LATEN", [
  ("Masalah: faktor-faktor ini nggak kelihatan", "Masalahnya, faktor-faktor ini nggak kelihatan."),
  ("\"Kesiapan\" nggak punya satuan", "Kesiapan itu nggak punya *satuan*."),
  ("Namanya: KONSTRUK LATEN", "Namanya konstruk laten. Ada, tapi nggak kelihatan."),
  ("Diukur lewat 3 pertanyaan per konstruk", "Jadi diukur lewat tiga pertanyaan, per konstruk."),
  ("60 responden × 15 pertanyaan · skala 1–5 · tanpa jawaban kosong", "Enam puluh responden, lima belas pertanyaan, skala satu sampai lima."),
  ("Reflektif: panah konstruk → pertanyaan", "Modelnya reflektif. Konstruknya yang *menyebabkan* jawaban."),
 ]),
 ("why", "2 · KENAPA PLS-SEM?", [
  ("Alatnya: SEM", "Alatnya, es e em."),
  ("Ukur konstruk + hubungan antarkonstruk sekaligus", "Bisa ngukur konstruk, sekalian hubungan antarkonstruk."),
  ("Kenapa PLS-SEM, bukan CB-SEM?", "Kenapa pe el es, bukan se be?"),
  ("60 responden untuk ±35 parameter", "Sampelnya cuma enam puluh. Parameternya tiga puluh lima."),
  ("Acuan lazim: 5–10 pengamatan per parameter", "Acuannya, lima sampai sepuluh pengamatan per parameter. Kita *kurang*!"),
  ("Kenormalan ditolak di 15 indikator", "Dan kenormalan ditolak, di seluruh lima belas indikator."),
  ("SmartPLS 4.1.2.1 hitung · Python cek silang", "Hitungannya pakai smart pe el es. Paiton buat cek *silang*."),
 ]),
 ("algo", "2 · ALGORITMA PLS", [
  ("Proses berulang", "Algoritmanya, berulang."),
  ("① 3 jawaban → 1 skor berbobot", "Satu. Tiga jawaban digabung jadi satu skor berbobot."),
  ("② Skor dihubungkan lewat regresi", "Dua. Skor dihubungkan lewat regresi."),
  ("③ Bobot diperbaiki → ulang", "Tiga. Bobot diperbaiki, lalu ulang."),
  ("Konvergen di putaran 11 (perubahan < 10⁻⁷)", "Berhenti di putaran *sebelas*, saat perubahan bobot di bawah sepuluh pangkat minus tujuh."),
 ]),
 ("measure", "2 · CEK ALAT UKUR", [
  ("Cek alat ukur dulu: 15 muatan · 5 AVE · 10 pasangan HTMT", "Sebelum baca hasil, cek alat ukurnya dulu."),
  ("Muatan terlemah 0,709 (≥ 0,70)", "Muatan terlemah nol koma tujuh nol sembilan. Lolos."),
  ("AVE terendah 0,622 (≥ 0,50)", "A ve e terendah nol koma enam dua dua. Lolos."),
  ("ρC terendah 0,831 (≥ 0,70)", "Reliabilitas komposit nol koma delapan tiga satu. Lolos."),
  ("HTMT tertinggi 0,822 (< 0,90) · VIF maks 2,250", "Ha te em te tertinggi nol koma delapan dua dua. Konstruknya beda-beda. Lolos."),
  ("Cronbach α KS 0,698 — tipis di bawah 0,70", "Cuma alfa kronbak pasokan yang *tipis*. Nol koma enam sembilan delapan."),
  ("ρA 0,719 & ρC 0,831 lolos → tetap dipakai", "Tapi ukuran lainnya lolos. Konstruk tetap *dipakai*."),
 ]),
 ("boot", "2 · BOOTSTRAPPING", [
  ("Bootstrapping", "Lanjut. But streping."),
  ("5000 subsampel · dua sisi · α 0,05", "Data diambil ulang secara acak, lima ribu kali."),
  ("Hasil: nilai p tiap jalur", "Hasilnya, nilai pe tiap jalur."),
  ("p < 0,05 → nyata", "Pe di bawah nol koma nol lima, artinya *nyata*."),
  ("Ingat: 11 = putaran · 5000 = pengacakan", "Ingat. Sebelas itu putaran. Lima ribu itu pengacakan. *Beda*!"),
 ]),
 ("reveal", "2 · HASIL SEM", [
  ("Siapa yang berpengaruh?", "Hasilnya. Siapa yang berpengaruh?"),
  ("Pasokan: γ 0,176 · p 0,158 ✗", "Pasokan. Pe nya nol koma satu lima delapan. *Nggak* nyata."),
  ("Lingkungan: γ 0,181 · p 0,075 ✗", "Lingkungan. Pe nya nol koma nol tujuh lima. *Nggak* nyata."),
  ("Kesiapan: γ 0,321 · p 0,005 ✓", "Kesiapan operasi! Nol koma tiga dua satu. Pe nya nol koma nol nol lima. *Nyata*!"),
  ("Koordinasi: γ 0,308 · p 0,041 ✓", "Koordinasi! Nol koma tiga nol delapan. Pe nya nol koma nol empat satu. *Nyata*!"),
 ]),
 ("r2", "2 · R² & f²", [
  ("R² 0,539 → 54% terjelaskan (terkoreksi 0,505)", "Model menjelaskan *lima puluh empat* persen naik turunnya kinerja."),
  ("46% sisanya dari hal lain", "Sisanya empat puluh enam persen, dari hal lain."),
  ("f² 0,045–0,138: semua kecil", "Sumbangan tiap faktor kecil dan mirip. Nggak ada yang *dominan*."),
 ]),
 ("twist", "2 · PLOT TWIST", [
  ("PLOT TWIST!", "Tapi tunggu. Plot *twis*!"),
  ("Pasokan sendirian: p 0,00035 · R² 0,199", "Pasokan kalau diuji sendirian, nyata *banget*."),
  ("Koordinasi masuk → pasokan p 0,158", "Begitu koordinasi masuk, pengaruhnya *hilang*."),
  ("r 0,561 · VIF 1,513 → bukan kolinearitas", "Korelasinya nol koma lima enam satu. Tapi ve i ef nya aman. Ini tumpang tindih *makna*."),
  ("Pasokan lancar = buah koordinasi bagus", "Pasokan lancar itu *buah* dari koordinasi yang bagus."),
  ("Mediasi dua arah: R² sama persis 0,5344", "Diuji dua arah mediasi, er kuadratnya sama persis. Arah nggak bisa ditentukan."),
  ("Benahi koordinasi → pasokan ikut beres", "Jadi benahi *koordinasi*. Pasokan ikut beres."),
 ]),
 ("limits", "2 · KETERBATASAN", [
  ("Keterbatasan SEM", "Keterbatasannya."),
  ("SRMR 0,092 > 0,08 · NFI 0,713 → diterima, belum bagus", "Satu. Kecocokan model, *diterima*, tapi belum bagus."),
  ("Koordinasi lemah: selang −0,013 s/d 0,576", "Dua. Bukti koordinasi *lemah*, selangnya masih memuat nol."),
  ("Data satu waktu → keterkaitan, bukan sebab-akibat", "Tiga. Datanya satu waktu. Keterkaitan, *bukan* sebab akibat."),
 ]),
 ("link2", "BENANG MERAH", [
  ("Stasiun 2 beres: kesiapan & koordinasi = kunci", "Stasiun dua beres. Kuncinya, kesiapan dan koordinasi."),
  ("Siap = material ada saat dibutuhkan", "Dan siap itu artinya, material *ada* pas dibutuhkan."),
  ("→ Stasiun 3: Inventori", "Masuk stasiun tiga. Inventori!"),
 ]),

 # ================= STASIUN 3: INVENTORY =================
 ("eoq", "3 · EOQ & ROP", [
  ("3 material: ReadyMix · Rebar HRB400 · Formwork Plywood", "Tiga material. Beton redimiks, besi rebar, dan plywood bekisting."),
  ("EOQ = √(2·D·Co / Ch) → biaya pesan = biaya simpan", "E o ki. Jumlah pesan, saat biaya pesan dan biaya simpan *seimbang*."),
  ("ROP = d × LT → kapan pesan", "Er o pe. Permintaan harian kali lead time. Itu titik *pesan ulang*."),
  ("Kondisi dasar: SS = 0 → belum lindungi variasi", "Tapi stok pengamannya nol. Belum ada perlindungan dari *variasi*."),
 ]),
 ("board", "3 · PERHITUNGAN DETERMINISTIK", [
  ("Asumsi: 300 hari kerja · penyesuaian demand 13% (z = 3)", "Asumsinya, tiga ratus hari kerja setahun, dan penyesuaian permintaan tiga belas persen.", "Asumsi | 300 hari · +13% | — | — | —"),
  ("ReadyMix: D 13.560 m³ · LT 2 hari · EOQ 762,33 · ROP 90,40", "Redimiks. Tiga belas ribu kubik setahun. Lead time dua hari. Er o pe sembilan puluh kubik.", "ReadyMix (m³) | 13.560 | 2 | 762,33 | 90,40"),
  ("Rebar: D 960,5 t · LT 5 hari · EOQ 90,74 · ROP 16,01", "Rebar. Lead time lima hari. E o ki sembilan puluh ton. Er o pe enam belas ton.", "Rebar (ton) | 960,5 | 5 | 90,74 | 16,01"),
  ("Plywood: D 1.695 lbr · LT 3 hari · EOQ 168,08 · ROP 16,95", "Plywood. E o ki seratus enam puluh delapan lembar. Er o pe tujuh belas lembar.", "Plywood (lbr) | 1.695 | 3 | 168,08 | 16,95"),
 ], "Material | D/tahun | LT | EOQ | ROP"),
 ("mc", "3 · SIMULASI MONTE CARLO", [
  ("10.000 iterasi per material · DLT = d × LT", "Jadi kita simulasi Monte Karlo. Sepuluh ribu iterasi, per material."),
  ("Demand: triangular 80–100–120% · LT: uniform LT±1", "Permintaan acak, delapan puluh sampai seratus dua puluh persen. Lead time meleset, *satu* hari."),
  ("SSα = Pα(DLT) − mean DLT · ROPα = mean + SS", "Stok pengaman, persentil dikurang rata-rata. Er o pe baru, rata-rata *ditambah* stok pengaman."),
  ("P95: SS Rebar 4,89 t · SS Plywood 7,67 lbr", "Di persentil sembilan puluh lima. Stok pengaman rebar, *empat koma delapan sembilan* ton. Plywood, hampir *delapan* lembar."),
 ]),
 ("board", "3 · HASIL MONTE CARLO", [
  ("ReadyMix*: mean DLT 90,08 · ROP95 147,41 · SS95 57,34", "Redimiks, er o pe sembilan lima, seratus empat puluh tujuh kubik. Tapi ini teoritis. Beton segar *nggak* bisa distok.", "ReadyMix* | 90,08 | 141,36 | 147,41 | 155,56"),
  ("Rebar: mean 16,02 · ROP95 20,90 · SS95 4,89", "Rebar, er o pe sembilan lima, dua puluh koma sembilan ton.", "Rebar | 16,02 | 20,04 | 20,90 | 22,09"),
  ("Plywood: mean 16,98 · ROP95 24,65 · SS95 7,67", "Plywood, er o pe sembilan lima, dua puluh lima lembar.", "Plywood | 16,98 | 23,67 | 24,65 | 25,97"),
  ("Makin tinggi CSL → makin besar SS & ROP", "Makin tinggi level layanan, makin *besar* stok pengaman.", "Pola | — | naik | naik | naik"),
 ], "Material | Mean DLT | ROP90 | ROP95 | ROP99"),
 ("csl", "3 · KEBIJAKAN CSL 95%", [
  ("Deterministik: TRC Rp29,139 jt · risiko 50,32%", "Tanpa stok pengaman, risiko kehabisan *lima puluh* persen. Kayak lempar koin!"),
  ("CSL 95%: TRC Rp30,626 jt · risiko 5%", "Dengan level layanan sembilan puluh lima persen, risikonya tinggal *lima* persen."),
  ("Biaya cuma +5,10% (+Rp1,49 juta/tahun)", "Ongkosnya? Cuma naik *lima* persen. Satu koma lima juta setahun."),
  ("ReadyMix: Just-in-Time · reservasi batching plant", "Redimiks pakai *jas in taim*. Reservasi kapasitas batching plant, jadwal armada, dan pemasok alternatif."),
 ]),
 ("board", "3 · PEMILIHAN KEBIJAKAN", [
  ("Deterministik: Rp29,139 jt · 50,32% → tidak layak", "Deterministik, paling murah, tapi risikonya *nggak* layak.", "Deterministik | 29,139 | 50,32% | tidak"),
  ("P90: Rp30,386 jt · 10% → tidak layak", "Pe sembilan puluh, risikonya masih sepuluh persen. Belum layak.", "P90 | 30,386 | 10,00% | tidak"),
  ("P95: Rp30,626 jt · 5% → TERPILIH", "Pe sembilan lima. Biaya *termurah* yang risikonya maksimal lima persen. Terpilih!", "P95 ★ | 30,626 | 5,00% | YA"),
  ("P99: Rp30,954 jt · 1% → layak tapi lebih mahal", "Pe sembilan sembilan, layak, tapi lebih mahal.", "P99 | 30,954 | 1,00% | ya"),
 ], "Kebijakan | TRC (jt/th) | Risiko | Layak"),
 ("link3", "BENANG MERAH", [
  ("Stasiun 3 beres: material aman", "Stasiun tiga beres. Material aman."),
  ("Tukang, crane, bekisting terbatas & diperebutkan", "Tapi tukang, krein, dan bekisting itu *terbatas*. Diperebutkan slab, balok, dan kolom."),
  ("→ Stasiun 4: Optimasi", "Masuk stasiun empat. Optimasi!"),
 ]),

 # ================= STASIUN 4: LP / IP =================
 ("lp1", "4 · LINEAR & INTEGER PROGRAMMING", [
  ("Untung: slab Rp2,0 jt · balok Rp2,6 jt · kolom Rp3,0 jt", "Untung per unit. Slab dua juta. Balok dua koma enam. Kolom *tiga* juta."),
  ("Kapasitas: tukang 2.000 j · crane 600 j · bekisting 240 set", "Kapasitasnya. Tukang dua ribu jam. Krein enam ratus jam. Bekisting dua ratus empat puluh set."),
  ("Syarat: balok ≥ 60% kolom · semua ≥ 1 unit", "Syaratnya, balok minimal enam puluh persen kolom. Semua elemen *harus* diproduksi."),
  ("LP → IP: elemen nggak bisa pecahan", "Tujuan dan kendalanya linear. Tapi hasilnya harus bulat. Nggak ada *setengah* balok!"),
 ]),
 ("board", "4 · FORMULASI MODEL", [
  ("Maks Z = 2.000.000x₁ + 2.600.000x₂ + 3.000.000x₃", "Fungsi tujuannya, maksimalkan kontribusi.", "Tujuan | Maks Z = 2,0x₁ + 2,6x₂ + 3,0x₃ (juta)"),
  ("Tukang: 6x₁ + 8x₂ + 10x₃ ≤ 2.000", "Kendala tukang. Enam, delapan, sepuluh jam per unit.", "Tenaga kerja | 6x₁ + 8x₂ + 10x₃ ≤ 2.000"),
  ("Crane: 1,5x₁ + 2x₂ + 2,5x₃ ≤ 600", "Kendala krein.", "Crane | 1,5x₁ + 2x₂ + 2,5x₃ ≤ 600"),
  ("Bekisting: x₁ + x₂ + 1,2x₃ ≤ 240", "Kendala bekisting. Kolom butuh satu koma dua set.", "Bekisting | x₁ + x₂ + 1,2x₃ ≤ 240"),
  ("Rasio: x₂ − 0,6x₃ ≥ 0 · x ≥ 1, bulat", "Rasio balok kolom. Dan semua minimal satu, *bulat*. Diselesaikan solver simpleks.", "Rasio & integer | x₂ − 0,6x₃ ≥ 0 · x ≥ 1, bulat"),
 ], "Bagian | Bentuk matematis"),
 ("lp2", "4 · SOLUSI OPTIMAL", [
  ("x₁ = 1 slab · x₂ = 233 balok · x₃ = 5 kolom", "Solver menjawab. Satu slab. Dua ratus tiga puluh tiga balok. Lima kolom."),
  ("Z = Rp622,8 juta / periode", "Total kontribusi, *enam ratus dua puluh dua* koma delapan juta per periode."),
  ("Tukang 1.920/2.000 (96%) · Crane 480/600 (80%)", "Tukang terpakai seribu sembilan ratus dua puluh jam. Krein empat ratus delapan puluh jam."),
  ("Bekisting 240/240 = 100% → BOTTLENECK", "Bekisting? Dua ratus empat puluh dari dua ratus empat puluh. *Seratus* persen. Leher botolnya!"),
  ("→ Plywood bekisting wajib diutamakan (link ke inventori)", "Ini nyambung ke inventori. Plywood bekisting *wajib* diutamakan. Jangan sampai habis!"),
 ]),
 ("board", "4 · ANALISIS SLACK & REKOMENDASI", [
  ("Tukang slack 80 jam → jaga cadangan ±5%", "Tukang sisa delapan puluh jam. Kalau hujan, target langsung meleset. Sisakan cadangan *lima* persen.", "Tenaga kerja | 80 jam | jaga cadangan ±5%"),
  ("Crane slack 120 jam → jangan tambah crane", "Krein sisa seratus dua puluh jam. Kendala ini *nggak* pernah mengikat. Jangan tambah krein.", "Crane | 120 jam | pakai sisa / kurangi sewa"),
  ("Bekisting slack 0 → +1 set ≈ +Rp2,6 juta", "Bekisting sisa nol. Tiap satu set tambahan, untung naik dua koma enam juta. Sewa layak sampai sekitar *sepuluh* set.", "Bekisting | 0 set | tambah/percepat ±10 set"),
  ("Rasio balok-kolom: 230 ≥ 0 terpenuhi", "Rasio balok kolom, terpenuhi.", "Rasio | 230 | terpenuhi"),
 ], "Kendala | Slack | Tindakan"),
 ("link4", "BENANG MERAH", [
  ("Stasiun 4 beres", "Stasiun empat beres."),
  ("Beton JIT itu dibeli dari vendor mana?", "Sisa satu. Beton *jas in taim* itu, belinya dari vendor mana?"),
  ("→ Stasiun 5: AHP–TOPSIS", "Stasiun lima. A ha pe, dan topsis!"),
 ]),

 # ================= STASIUN 5: MCDM =================
 ("ahp", "5 · AHP · BOBOT KRITERIA", [
  ("Matriks perbandingan berpasangan 4 kriteria", "A ha pe membandingkan empat kriteria, berpasangan."),
  ("Quality 39,18% — paling berat", "Mutu, paling *berat*. Tiga puluh sembilan koma satu delapan persen."),
  ("Environment 29,15% · Cost 19,37% · Time 12,30%", "Lingkungan dua puluh sembilan persen. Biaya sembilan belas. Waktu dua belas."),
  ("Quality + Environment = 68,33% bobot", "Mutu dan lingkungan, menguasai *enam puluh delapan* persen bobot."),
 ]),
 ("board", "5 · UJI KONSISTENSI AHP", [
  ("Normalisasi kolom → rata-rata baris → bobot wᵢ", "Caranya. Normalisasi kolom, rata-rata baris, dapat bobot.", "Langkah | normalisasi kolom → rata-rata baris"),
  ("λmaks 4,0459", "Lamda maks, empat koma nol empat lima sembilan.", "λmaks | 4,0459"),
  ("CI = (λmaks − n)/(n − 1) = 0,01529 · RI (n=4) 0,90", "Indeks konsistensi nol koma nol satu lima. Indeks acak nol koma sembilan.", "CI / RI | 0,01529 / 0,90"),
  ("CR = CI/RI = 1,70% < 10% → KONSISTEN", "Rasio konsistensi satu koma tujuh persen. Di bawah sepuluh persen. *Konsisten*!", "CR | 1,70% < 10% → konsisten"),
  ("Catatan: konsisten ≠ objektif", "Tapi ingat. Konsisten, *belum* tentu objektif.", "Catatan | konsistensi ≠ objektivitas"),
 ], "Tahap | Hasil"),
 ("topsis", "5 · TOPSIS · RANKING VENDOR", [
  ("Matriks keputusan: 4 vendor × 4 kriteria (semua benefit)", "Topsis menilai empat vendor. Semua kriteria berupa rating. Makin *tinggi*, makin baik."),
  ("Cᵢ = S⁻ / (S⁺ + S⁻) → A 0,6635 · C 0,5734 · B 0,4266 · D 0,4011", "Nilai preferensinya, jarak ke solusi terburuk, dibagi total jarak. Vendor A *juara*. Lalu C, B, dan D."),
  ("Sensitivitas: A unggul di rentang bobot lebar", "Bobot digeser-geser. A tetap unggul, kecuali lingkungan seratus persen, A dan C seri."),
  ("Vendor A utama · Vendor C alternatif", "Jadi vendor A utama. Vendor C *alternatif*."),
 ]),
 ("board", "5 · DETAIL TOPSIS", [
  ("Vendor A: cost 5 · time 4 · quality 8 · env 7 → 0,6635", "Vendor A. Unggul biaya dari C, dengan waktu dan lingkungan sama.", "Vendor A ★ | 5 | 4 | 8 | 7 | 0,6635"),
  ("Vendor C: 3 · 4 · 9 · 7 → 0,5734", "Vendor C. Mutunya paling tinggi, tapi biayanya kalah.", "Vendor C | 3 | 4 | 9 | 7 | 0,5734"),
  ("Vendor B: 6 · 6 · 6 · 5 → 0,4266", "Vendor B.", "Vendor B | 6 | 6 | 6 | 5 | 0,4266"),
  ("Vendor D: 4 · 6 · 7 · 6 → 0,4011", "Vendor D.", "Vendor D | 4 | 6 | 7 | 6 | 0,4011"),
  ("Rentang A unggul: cost 13–41% · time 0–28% · quality 0–51%", "Rentang aman A, bobot biaya tiga belas sampai empat puluh satu persen. Bobot awal ada *di dalamnya*.", "Sensitivitas | 13–41% | 0–28% | 0–51% | 0–<100% | A stabil"),
 ], "Vendor | Cost | Time | Quality | Env | Cᵢ"),

 # ================= INTEGRASI =================
 ("integ", "INTEGRASI & REKOMENDASI", [
  ("Semua jawaban disambung", "Sekarang, semua jawaban kita sambung."),
  ("1 · Kesiapan & koordinasi + sinkron jadwal truk  ← Regresi + SEM", "Satu. Genjot kesiapan dan koordinasi, sinkronkan jadwal truk. Ini kata regresi, *dan* es e em."),
  ("2 · Bekisting 100% → tambah/percepat · cadangan tukang · pakai sisa crane  ← LP", "Dua. Tambah atau percepat bekisting. Jaga cadangan tukang. Pakai sisa krein. Ini kata optimasi."),
  ("3 · CSL 95% rebar & plywood: biaya +5,10%, risiko 50,32% → 5%  ← Inventori + LP", "Tiga. Level layanan sembilan puluh lima persen. Plywood diutamakan, karena bekisting *pembatasnya*."),
  ("4 · ReadyMix JIT ikut ramalan, kesiapan, kapasitas & cuaca  ← Peramalan + MANOVA", "Empat. Beton datang *jas in taim*, ikut ramalan, kesiapan, dan cuaca."),
  ("5 · Vendor A (0,6635) utama · Vendor C (0,5734) alternatif  ← AHP–TOPSIS", "Lima. Vendor A utama. Vendor C alternatif. Setelah verifikasi kapasitas dan mutu."),
 ]),
 ("outro", "KESIMPULAN", [
  ("Lima pertanyaan. Satu benang merah.", "Lima pertanyaan. Satu benang merah."),
  ("Dari data → jadi keputusan", "Dari data, jadi *keputusan*."),
  ("Bukan feeling lagi!", "Bukan perasaan lagi!"),
  ("SI-5101 Analisis Rekayasa · Tugas Besar", "Terima kasih!"),
 ]),
]
