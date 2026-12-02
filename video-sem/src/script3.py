# Naskah dari user (integrasi). (caption, ucapan). *kata* = penekanan. Elemen ke-5 scene = opts.
SCENES = [
 ("n_intro", "BENANG MERAH", [
  ("Proyek ini berangkat dari satu masalah", "Proyek ini berangkat dari satu masalah."),
  ("Pengecoran belum stabil", "Pengecoran belum *stabil*,"),
  ("Beton terpasang rata-rata 91 ± 26 m³/hari", "dengan beton terpasang rata-rata sembilan puluh satu, plus minus *dua puluh enam* meter kubik per hari."),
 ]),
 ("n_stat", "STATISTIK · PENYEBAB", [
  ("Analisis statistik menunjukkan penyebabnya", "Analisis statistik menunjukkan *penyebabnya*."),
  ("Truk mixer & kesiapan operasi → produksi naik", "Jumlah truk mixer dan kesiapan operasi, mendorong produksi *naik*,"),
  ("Waktu tunggu & curah hujan → produksi tertekan", "sedangkan waktu tunggu dan curah hujan, *menekannya*."),
 ]),
 ("spc", "SPC · MEMPERKUAT", [
  ("SPC memperkuat temuan itu", "Es pe se memperkuat temuan itu,"),
  ("Penyimpangan: waktu tunggu", "karena penyimpangan muncul pada *waktu tunggu*,"),
  ("Penyimpangan: kesiapan operasi", "*kesiapan operasi*,"),
  ("Penyimpangan: hujan", "dan *hujan*,"),
  ("= hari-hari volume beton rendah", "bertepatan dengan hari-hari volume beton *rendah*."),
 ]),
 ("reveal", "SEM · MEMPERSEMPIT FOKUS", [
  ("SEM mempersempit fokus", "Es e em kemudian mempersempit *fokusnya*."),
  ("Dari semua faktor…", "Dari semua faktor,"),
  ("hanya kesiapan operasi", "hanya *kesiapan operasi*,"),
  ("dan koordinasi pelaksanaan", "dan *koordinasi pelaksanaan*,"),
  ("yang nyata → perbaikan diarahkan ke sana", "yang berpengaruh nyata terhadap kinerja pengecoran. Sehingga perbaikan, sebaiknya diarahkan *ke sana*."),
 ], None, {"lineOf":[1,2,3,1]}),
 ("fc", "PERAMALAN · BERAPA DIKEJAR", [
  ("Setelah tahu apa yang perlu dibenahi…", "Setelah tahu apa yang perlu dibenahi,"),
  ("…berapa yang harus dikejar?", "pertanyaan berikutnya adalah, berapa yang harus *dikejar*."),
  ("Acuan kebutuhan ±107,14 m³/hari", "Peramalan memberi acuan kebutuhan, sekitar *seratus tujuh koma satu empat* meter kubik per hari,"),
  ("Uji terhadap kapasitas yang tersedia", "dan angka ini perlu *diuji*, terhadap kapasitas yang benar-benar tersedia."),
 ], None, {"capLabel":True}),
 ("lp2", "OPTIMASI · KAPASITAS", [
  ("Di titik itu optimasi bekerja", "Di titik itu, *optimasi* bekerja."),
  ("Hasilnya menunjukkan…", "Hasilnya menunjukkan,"),
  ("Tukang & crane masih punya sisa", "bahwa tukang dan krein, masih punya *sisa*,"),
  ("Bekisting 100% → pembatas", "tetapi bekisting terpakai *seratus* persen, sehingga menjadi pembatas."),
  ("Tambah tenaga ≠ solusi · tertahan di bekisting & plywood", "Artinya, target produksi tidak akan tercapai hanya dengan menambah tenaga. Karena kapasitasnya tertahan di bekisting, dan material pendukungnya, seperti *plywood*."),
 ]),
 ("eoq", "PERSEDIAAN · BUKAN SEKADAR BIAYA", [
  ("Karena itu, pengendalian persediaan…", "Karena itu, pengendalian persediaan,"),
  ("…bukan sekadar menekan biaya pesan & simpan", "tidak boleh dipahami *sekadar* menekan biaya pesan dan simpan."),
  ("Persediaan menjaga kapasitas hasil optimasi", "Persediaan harus menjaga, agar kapasitas yang sudah dihitung optimasi, tidak *terganggu*."),
 ], None, {"noSS":True}),
 ("n_two", "HUBUNGAN DUA ARAH", [
  ("Hubungannya dua arah", "Hubungannya *dua arah*."),
  ("Optimasi → material paling kritis dijaga", "Optimasi menunjukkan, material mana yang paling *kritis* dijaga."),
  ("Ketidakpastian: pasokan telat · permintaan fluktuatif", "Sedangkan ketidakpastian persediaan, misalnya keterlambatan pasokan, atau permintaan yang berfluktuasi,"),
  ("→ hasil optimasi tak tercapai di lapangan", "bisa membuat hasil optimasi, *tidak* tercapai di lapangan."),
  ("Safety stock & ROP = penjaga rencana produksi", "*Safety stock* dan titik pemesanan ulang, menjadi penjaga, agar rencana produksi tetap berjalan."),
 ]),
 ("topsis", "AHP–TOPSIS · PEMASOK", [
  ("Keandalan persediaan bergantung pada pemasok", "Keandalan persediaan sendiri, bergantung pada *pemasoknya*. Dan di sinilah, a ha pe topsis masuk."),
  ("Memilih pemasok beton paling layak", "Metode ini memilih pemasok beton yang paling *layak*,"),
  ("Vendor A utama · Vendor C alternatif", "yaitu Vendor A sebagai utama, dan Vendor C sebagai alternatif."),
 ], None, {"noSlider":True,"recAt":2}),
 ("n_time", "KOREKSI · BOBOT WAKTU", [
  ("Kaitkan lagi dengan temuan awal", "Namun, hasil ini perlu dikaitkan lagi, dengan temuan di *awal*."),
  ("Bobot waktu AHP hanya 12,30%", "A ha pe memberi bobot waktu, hanya *dua belas koma tiga* persen."),
  ("Regresi: +1 menit tunggu → −0,46 m³ beton", "Padahal regresi menunjukkan, setiap tambahan satu menit waktu tunggu, menurunkan sekitar nol koma empat enam meter kubik beton terpasang."),
  ("SPC: penyimpangan waktu tunggu (SG 3)", "Dan es pe se, sudah menandai penyimpangan *waktu tunggu*."),
  ("Pemasok lambat = produktivitas turun → tinjau bobot", "Pemasok yang lambat, berarti produktivitas *turun*. Sehingga bobot waktu, layak ditinjau ulang."),
  ("Sensitivitas: seberapa jauh bobot boleh naik", "Analisis sensitivitas membantu menentukan, seberapa jauh bobot itu boleh dinaikkan."),
  ("Vendor A tetap unggul sampai bobot waktu ±27,67%", "Karena Vendor A tetap unggul, selama bobot waktu berada sampai sekitar *dua puluh tujuh koma enam tujuh* persen."),
 ]),
 ("n_cycle", "ALUR MELINGKAR", [
  ("Alurnya melingkar & saling mengoreksi", "Dengan begitu, alurnya *melingkar*, dan saling mengoreksi."),
  ("Statistik + SEM → APA yang diperbaiki", "Statistik dan es e em, menentukan *apa* yang perlu diperbaiki."),
  ("Peramalan + Optimasi → BERAPA & seberapa mampu", "Peramalan dan optimasi, menentukan *berapa* yang dikejar, dan seberapa mampu kapasitasnya."),
  ("Inventori + Pemasok → MENJAGA terlaksana", "Sedangkan inventori dan pemilihan pemasok, *menjaga* agar semuanya bisa terlaksana."),
  ("Efisiensi biaya · Produktivitas · Kontinuitas", "Ketiga tujuannya, yaitu efisiensi biaya, produktivitas, dan kontinuitas pekerjaan,"),
  ("Seimbang: tak ada keputusan yang diambil sendirian", "akhirnya dicapai secara *seimbang*. Karena tidak ada keputusan, yang diambil sendirian."),
 ]),
]
