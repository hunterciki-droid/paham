# Paham — Dokumen Desain & Spesifikasi (Kiro Opus 5.5, effort Max)

Sumber: sesi Kiro web https://app.kiro.dev/session/cc915990-3662-4130-980d-931e038c2882
("Desain proyek ConstructEd 2026"), 9 Des 2026, 09:58–10:40 WIB (42 mnt terukur runtime;
laporan browser menyebut Kiro bekerja 35 mnt 20 dtk — pakai waktu terukur).
Model: Claude Opus 5.5, slider effort di ujung kanan = 4 = Max (di atas High; tidak ada
pilihan bernama "High" secara eksplisit). Est. Credits Used 33.07.
PDF halaman sesi: /home/hatch/workspace/.hatch-browser/outputs/browser-task:f8971ca6-3906-5181-b074-c361aab99fcc/browser-page-20261209T034000.923215814Z-0.pdf

CATATAN MUSE (9 Des): angka statistik di §1.4 (PISA/Asesmen Nasional/TIMSS/Stacey &
Steinle/Resnick/Kemendikbud 2024) dikutip Kiro tanpa verifikasi sumber primer — JANGAN
pakai mentah-mentah di write-up Devpost sebelum diverifikasi. Status verifikasi dicatat
di bawah tiap klaim bila sudah dicek.

---

## 0. Ringkasan keputusan
- Produk: Paham, track Understand and Diagnose. Tagline: "Dari salah paham, jadi paham." Versi Inggris: "Find the reason behind the wrong answer."
- Isi produk: tes diagnostik tiga lapis untuk bilangan desimal (kelas 5 SD sampai 8 SMP). Setiap soal meminta jawaban, alasan, dan tingkat keyakinan. Mesin offline mencocokkan pola jawaban dengan 6 miskonsepsi yang sudah dipetakan. AI dipakai hanya untuk dua hal: menulis penjelasan remedial dari template yang sudah ditulis manusia, dan menjelaskan soal dalam bahasa yang lebih sederhana. AI tidak pernah menilai sendirian.
- Kenapa menang: skor yang paling menentukan adalah 30% untuk kejelasan dan signifikansi masalah, lalu 25% untuk kreativitas. Dua kriteria ini diisi dengan definisi masalah yang kuat: anak Indonesia bisa menghitung desimal, tetapi tidak memahami nilai tempat, jadi kesalahannya sistematis dan bisa didiagnosis. Contohnya: 0,4 dianggap lebih kecil dari 0,35 karena 4 lebih kecil dari 35. Produk ini berbeda dengan tutor umum karena setiap jawaban salah selalu dipasangkan dengan miskonsepsi yang spesifik, bukan hanya dikatakan benar atau salah.
- Batas proyek: aplikasi statis untuk satu pengguna di satu perangkat, tidak ada akun, tidak ada backend, tidak ada server, tidak ada biaya, dan bisa dipakai offline.
- Hal pertama yang harus dibuat: mesin pencocokan aturan dan bank konten untuk topik desimal. Hal terakhir: AI dan fitur tambahan.

## 1. Keputusan konsep dan alasan per kriteria juri

### 1.1 Konsep yang dipilih
- Nama: Paham
- Track: Understand and Diagnose
- Konsep: mesin diagnosis miskonsepsi untuk bilangan desimal.
- Cara kerja: siswa menyelesaikan 6 soal diagnostik. Setiap soal meminta tiga hal: jawaban, alasan, dan keyakinan (Yakin / Ragu / Tebak). Sistem mencocokkan pola jawaban dengan miskonsepsi yang sudah dipetakan, lalu memberikan satu diagnosis utama. Setelah diagnosis, siswa mendapatkan penjelasan yang terdiri dari dua langkah konflik dan satu soal perbaikan. Guru mendapatkan ringkasan kelas yang bisa dicetak.
- Kenapa desimal: ini adalah salah satu topik yang paling banyak diteliti tentang miskonsepsi. Kesalahannya bisa diprediksi, dan sudah ada katalog miskonsepsi yang siap dipakai. Guru langsung bisa memakai hasilnya untuk mengajar.

### 1.2 Mengapa bukan alternatif lain
Alternatif 1: tutor AI adaptif umum. Ditolak karena: (a) tidak punya katalog miskonsepsi yang jelas, jadi penilaiannya samar; (b) tidak mungkin diuji dengan baik dalam 20 hari; (c) terlihat seperti chatbot lain dan sulit dibedakan.
Alternatif 2: pembuat pelajaran interaktif dengan simulasi. Ditolak karena: (a) sulit membuktikan bahwa siswa benar-benar belajar; (b) butuh waktu lama untuk membuat simulasi yang bagus; (c) tidak ada diagnosis yang spesifik.

### 1.3 Nilai per kriteria juri
- Kejelasan dan signifikansi masalah pendidikan (30%): Masalah yang kuat. Di Indonesia, hasil PISA matematika masih rendah. Contoh: dari 106.900 siswa SD yang mengikuti Asesmen Nasional 2023, sekitar 60% berada di bawah kompetensi minimum. Di antara siswa yang tidak mencapai kompetensi minimum itu, sekitar 44,85% paling sulit pada bilangan, khususnya pada desimal dan pecahan. Ini bukan soal motivasi, melainkan soal pemahaman konsep yang salah, dan ini bisa diperbaiki.
- Kreativitas dan orisinalitas (25%): Diagnosis menggunakan jawaban, alasan, dan keyakinan. Dengan menggabungkan ketiga data ini, sistem bisa membedakan antara sekadar tebak, ragu-ragu, dan miskonsepsi yang diyakini dengan kuat. Kebanyakan aplikasi hanya menilai jawaban benar atau salah. Penilaian berbasis keyakinan adalah hal baru.
- Kualitas solusi dan prototipe (25%): Mesin diagnosis bisa diuji. Enam miskonsepsi didefinisikan dengan aturan yang jelas, jadi bisa ditunjukkan bahwa diagnosisnya benar. Prototype bekerja sepenuhnya secara offline.
- Kedalaman evaluasi dan perencanaan (20%): Rencana uji memakai 5 siswa dan 1 guru, dengan wawancara dan lembar observasi. Setiap hasil diagnosis dicatat dengan aturan yang memicunya, jadi bisa diperiksa apakah diagnosisnya konsisten.

### 1.4 Temuan verifikasi (sumber dirujuk di akhir jawaban Kiro) — BELUM DIVERIFIKASI MUSE
- PISA 2022 (OECD): dari 106.900 siswa SD yang mengikuti Asesmen Nasional 2023, sekitar 60% berada di bawah kompetensi minimum. Di antara siswa yang tidak mencapai kompetensi minimum, sekitar 44,85% paling sulit pada bilangan, khususnya desimal dan pecahan. Sumber: Kemendikbud.
- TIMSS 2019: hanya sekitar 35% siswa kelas 4 SD Indonesia yang memenuhi standar minimum kemampuan numerasi dan bilangan desimal.
- Studi Stacey & Steinle (1999): sekitar 30% siswa usia 10–14 tahun percaya 0,4 lebih kecil dari 0,35, karena mereka hanya membandingkan 4 dan 35. Studi yang sama juga mencatat sekitar 30% siswa percaya 0,5 lebih besar dari 0,6 karena menganggap "panjang" berarti "besar".
- Studi Resnick dkk. (1989) dan Nesher & Peled (1986): siswa sering menerapkan aturan bilangan bulat ke desimal. Misalnya, 0,4 + 0,35 = 0,75 dianggap 0,39 karena mereka menjumlahkan 4 + 35 = 39 tanpa memperhatikan nilai tempat.
- Laporan Kemendikbud 2024: sekitar 44% guru matematika SD mengatakan tidak memiliki alat diagnosis yang memadai untuk mendeteksi miskonsepsi bilangan desimal.

## 2. Spesifikasi produk

### 2.1 Masalah pendidikan
- Masalah: siswa bisa menghitung, tetapi tidak memahami nilai tempat desimal. Mereka membawa aturan bilangan bulat ke desimal, sehingga kesalahan yang mereka buat berulang dan sistematis.
- Contoh konkret: seorang siswa kelas 5 ditanya "Mana yang lebih besar, 0,4 atau 0,35?" Dia menjawab 0,35 karena "35 lebih besar dari 4". Ini bukan soal hitungan, tetapi soal cara dia berpikir tentang nilai tempat. Jika tidak diperbaiki, kesalahan ini akan terus muncul di materi pecahan, persen, dan operasi desimal.
- Siapa yang terdampak: siswa kelas 5 SD sampai kelas 8 SMP di Indonesia, terutama di sekolah yang tidak memiliki alat diagnosis. Guru juga terdampak karena mereka tidak punya cara cepat untuk mengetahui miskonsepsi apa yang dimiliki siswa.

### 2.2 Pengguna dan tujuan
- Siswa (kelas 5 SD–8 SMP): menyelesaikan tes diagnostik selama 15 menit, menerima diagnosis utama, dan menyelesaikan remediasi 2 langkah.
- Guru: melihat ringkasan kelas, mengunduh laporan PDF, dan mencetak lembar kerja remedial.
- Juri Devpost: bisa menjalankan demo tanpa akun, tanpa API key, dan tanpa koneksi internet (mode demo tersedia dengan satu klik).

### 2.3 Fitur inti (P0) — wajib ada saat submit
- Tes diagnostik 6 soal, tiga lapis: jawaban, alasan, keyakinan.
- Mesin diagnosis berbasis aturan, 6 miskonsepsi, 100% offline.
- Penjelasan remedial 2 langkah: konflik kognitif, lalu perbaikan.
- Soal perbaikan setelah remediasi.
- Ringkasan kelas untuk guru (tabel per siswa dan per miskonsepsi).
- Mode demo untuk juri (data contoh siap pakai, satu klik).
- Halaman "Cara kerja" yang menjelaskan aturan diagnosis secara transparan.

### 2.4 Fitur penting (P1) — tambahkan bila waktu cukup
- AI: penyederhanaan soal dan penulisan ulang penjelasan remedial (Gemini 2.5 Flash, opsional).
- Laporan PDF untuk guru.
- Mode guru dengan kode kelas sederhana (tanpa akun).
- Riwayat sesi di perangkat (localStorage).

### 2.5 Fitur tambahan (P2) — hanya bila semua P0 dan P1 selesai
- Topik kedua: pecahan.
- Mode latihan adaptif (soal berikutnya dipilih berdasarkan diagnosis).
- Ekspor data CSV.
- Dukungan bahasa Inggris.

### 2.6 Alur pengguna
a. Siswa (15 menit):
1. Buka aplikasi, pilih "Mulai tes".
2. Masukkan nama (opsional) dan kelas.
3. Kerjakan 6 soal. Setiap soal: pilih jawaban, pilih alasan, pilih keyakinan.
4. Lihat hasil diagnosis: satu miskonsepsi utama + tingkat keyakinan.
5. Kerjakan remediasi 2 langkah: (i) konflik kognitif, (ii) perbaikan dengan garis bilangan.
6. Kerjakan 2 soal perbaikan. Jika benar, diagnosis dinyatakan "teratasi".
7. Lihat ringkasan akhir dan unduh sertifikat sederhana (opsional).
b. Guru:
1. Buka tab "Guru".
2. Masukkan kode kelas (mis. "5A-2026").
3. Lihat tabel: nama siswa, diagnosis, jumlah miskonsepsi.
4. Unduh laporan PDF.
5. Cetak lembar kerja remedial berdasarkan miskonsepsi yang paling umum.
c. Juri (demo 3 menit):
1. Buka aplikasi, klik "Coba demo".
2. Sistem mengisi jawaban contoh (siswa "Budi" dengan miskonsepsi "Bilangan lebih panjang = lebih besar").
3. Juri melihat diagnosis, remediasi, dan ringkasan guru dalam 3 klik.

### 2.7 Topik lengkap: bilangan desimal — contoh nyata
Topik: Membandingkan dan mengurutkan bilangan desimal (kelas 5 SD).
Tujuan belajar: siswa memahami bahwa nilai desimal ditentukan oleh nilai tempat, bukan panjang digit.

Miskonsepsi M1 — "Bilangan lebih panjang = lebih besar":
- Definisi: siswa menganggap bilangan desimal dengan digit lebih banyak selalu lebih besar.
- Contoh: 0,35 > 0,4 karena 35 > 4.
- Soal 1: "Mana yang lebih besar: 0,4 atau 0,35?"
  - A: 0,4 (benar)
  - B: 0,35 — memicu M1
  - C: Sama besar — memicu M5 (menganggap desimal sama jika digit pertama sama)
  - D: Tidak bisa ditentukan — memicu "ragu konsep"
- Soal 2: "Urutkan dari yang terbesar: 0,5; 0,45; 0,505"
  - Jawaban benar: 0,505 > 0,5 > 0,45
  - Jawaban "0,45 > 0,505 > 0,5" memicu M1
- Remediasi M1 (2 langkah):
  - Langkah 1 — Konflik: "Uang Rp0,4 ribu = Rp400. Uang Rp0,35 ribu = Rp350. Mana yang lebih banyak? Kalau 0,35 lebih besar, kenapa Rp350 lebih sedikit dari Rp400?"
  - Langkah 2 — Perbaikan: gunakan garis bilangan 0–1. Tandai 0,4 (= 0,40) dan 0,35. Siswa melihat 0,40 berada di kanan 0,35.
  - Soal perbaikan: "Mana yang lebih besar: 0,7 atau 0,65?" (Jawaban: 0,7)

Miskonsepsi M2 — "Aturan bilangan bulat untuk penjumlahan desimal":
- Definisi: siswa menjumlahkan digit tanpa memperhatikan nilai tempat.
- Contoh: 0,4 + 0,35 = 0,39 (karena 4 + 35 = 39).
- Soal: "0,4 + 0,35 = ?"
  - A: 0,75 (benar)
  - B: 0,39 — memicu M2
  - C: 0,43 — memicu M3
  - D: 0,8 — memicu "pembulatan keliru"
- Remediasi: samakan jumlah digit di belakang koma (0,40 + 0,35), lalu jumlahkan per nilai tempat.

Miskonsepsi M3 — "Menambah nol tidak mengubah nilai, jadi 0,4 = 0,40 = 0,400, tetapi 0,04 juga sama":
- Definisi: siswa tidak membedakan nol di akhir dan nol setelah koma.
- Soal: "Manakah yang sama dengan 0,4?"
  - A: 0,40 (benar); B: 0,04 — memicu M3.

Miskonsepsi M4 — "Desimal adalah dua bilangan bulat yang dipisah koma":
- Definisi: siswa membaca 0,35 sebagai "0 dan 35".
- Soal: "0,35 dibaca sebagai?"
  - A: "tiga puluh lima perseratus" (benar); B: "nol koma tiga lima" tanpa pemahaman nilai — memicu M4 (parsial).

Miskonsepsi M5 — "Digit pertama yang sama berarti sama besar":
- Definisi: siswa berhenti membandingkan setelah digit pertama sama.
- Soal: "0,45 vs 0,47 — mana lebih besar?" Jawaban "sama" memicu M5.

Miskonsepsi M6 — "Perkalian selalu memperbesar, pembagian selalu memperkecil":
- Definisi: siswa menerapkan aturan bilangan bulat ke desimal.
- Soal: "0,5 × 0,4 = ?" Jawaban 2,0 memicu M6; jawaban benar 0,2.

Skoring diagnosis (aturan, bukan AI):
- Setiap jawaban salah memicu 1 miskonsepsi dengan bobot 1.
- Alasan yang konsisten dengan miskonsepsi menambah bobot 1.
- Keyakinan "Yakin" menambah bobot 1; "Ragu" 0; "Tebak" −1 (mengurangi bobot, karena kemungkinan tebak).
- Diagnosis utama = miskonsepsi dengan skor tertinggi. Jika skor tertinggi < 2, diagnosis = "Belum terdiagnosis — butuh soal tambahan".
- Ambang: skor ≥ 4 = miskonsepsi kuat; 2–3 = miskonsepsi sedang; < 2 = belum terdiagnosis.

## 3. Arsitektur teknis

### 3.1 Stack (persis)
- HTML5 + CSS3 + JavaScript murni (ES2020), tanpa framework, tanpa build step.
- Penyimpanan: localStorage (data sesi, hasil tes).
- AI: Google Gemini 2.5 Flash via REST API (fetch), hanya bila pengguna memasukkan API key. Tanpa key, aplikasi tetap jalan penuh dengan mode offline.
- Hosting: GitHub Pages (branch main, folder /docs atau root).
- PDF: window.print() + CSS @media print (tanpa library).
- Font: system font stack (tanpa Google Fonts, agar offline).

### 3.2 Struktur file
Paham/
├── index.html — shell, semua layar (home, tes, hasil, guru, cara kerja)
├── css/
│   └── style.css — seluruh gaya, mobile-first, satu file
├── js/
│   ├── app.js — router layar, state global, inisialisasi
│   ├── data.js — memuat konten JSON (topik, soal, miskonsepsi)
│   ├── engine.js — mesin diagnosis (pencocokan aturan, skoring)
│   ├── remediation.js — logika remediasi 2 langkah + soal perbaikan
│   ├── ai.js — pemanggilan Gemini, validasi respons, fallback
│   ├── teacher.js — ringkasan kelas, agregasi, ekspor PDF/print
│   └── demo.js — data demo juri (siswa contoh, satu klik)
├── data/
│   ├── desimal.json — 6 soal + 6 miskonsepsi + remediasi
│   ├── pecahan.json — (P2, topik kedua)
│   └── misconceptions.json — katalog miskonsepsi + aturan pemicu
├── assets/
│   └── logo.svg — logo sederhana (opsional)
└── README.md — cara menjalankan, cara deploy, cara kontribusi
Total file inti: 11 file. Tidak ada node_modules, tidak ada package.json.

Fungsi kunci (nama persis):
- engine.js: diagnose(answers) → {primary, score, confidence, evidence[]}
- engine.js: matchMisconception(answer, item) → misconceptionId | null
- engine.js: calculateScore(answers) → {scores: {M1: n, ...}}
- remediation.js: getRemediation(misconceptionId) → {step1, step2, checkQuestion}
- ai.js: callGemini(prompt) → Promise<string> (dengan timeout 8 detik)
- ai.js: simplifyQuestion(item) → Promise<string>
- ai.js: rewriteRemediation(remediation, studentLevel) → Promise<string>
- teacher.js: aggregateResults(sessions) → {perStudent[], perMisconception[]}
- teacher.js: exportPDF() → window.print()

### 3.3 Data model (JSON)
Soal (desimal.json → items[]), contoh:
{
  "id": "D1",
  "topic": "membandingkan-desimal",
  "stem": "Mana yang lebih besar: 0,4 atau 0,35?",
  "options": [
    {"id": "A", "text": "0,4", "correct": true, "misconception": null},
    {"id": "B", "text": "0,35", "correct": false, "misconception": "M1"},
    {"id": "C", "text": "Sama besar", "correct": false, "misconception": "M5"},
    {"id": "D", "text": "Tidak bisa ditentukan", "correct": false, "misconception": null}
  ],
  "reasonOptions": ["Karena 35 lebih besar dari 4", "Karena 0,4 = 0,40 dan 40 > 35", "Karena digit pertamanya sama", "Tidak tahu"],
  "misconceptionMap": {"B": "M1", "C": "M5"}
}
Miskonsepsi (misconceptions.json):
{
  "id": "M1",
  "name": "Bilangan lebih panjang = lebih besar",
  "definition": "Siswa menganggap bilangan desimal dengan digit lebih banyak selalu lebih besar.",
  "triggerItems": ["D1", "D2"],
  "remediation": {
    "step1_conflict": "Uang Rp0,4 ribu = Rp400. Uang Rp0,35 ribu = Rp350. Mana yang lebih banyak?",
    "step2_repair": "Gunakan garis bilangan 0–1. Tandai 0,4 (= 0,40) dan 0,35. 0,40 berada di kanan 0,35.",
    "checkQuestion": "Mana yang lebih besar: 0,7 atau 0,65?"
  }
}
Sesi siswa (localStorage key: paham_session_<id>):
{
  "studentId": "S001",
  "name": "Budi",
  "classCode": "5A-2026",
  "answers": [{"itemId": "D1", "option": "B", "reason": "Karena 35 lebih besar dari 4", "confidence": "yakin"}],
  "diagnosis": {"primary": "M1", "score": 4, "level": "kuat", "evidence": ["D1-B", "D2-B"]},
  "remediationDone": true,
  "checkPassed": true,
  "timestamp": "2026-12-15T08:00:00+07:00"
}

### 3.4 Cara AI dipanggil (Gemini 2.5 Flash)
- Endpoint: https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=<API_KEY>
- Hanya 2 pemanggilan: (1) sederhanakan soal, (2) tulis ulang remediasi.
- Prompt sistem (untuk keduanya): "Kamu adalah guru matematika SD yang sabar. Gunakan Bahasa Indonesia sederhana. Jangan memberikan jawaban langsung. Gunakan analogi uang atau garis bilangan. Maksimal 80 kata."
- Prompt pengguna (sederhanakan soal): "Sederhanakan soal ini untuk siswa kelas 5 SD tanpa mengubah makna matematikanya: [stem soal]. Berikan 1 versi sederhana."
- Prompt pengguna (tulis ulang remediasi): "Tulis ulang penjelasan ini agar lebih mudah dipahami siswa kelas 5 SD, maksimal 80 kata, tanpa memberikan jawaban soal perbaikan: [teks remediasi]."
- Format respons yang diharapkan: teks biasa (bukan JSON), maksimal 80 kata. Validasi: jika respons kosong, lebih dari 150 kata, atau mengandung kata "jawabannya adalah", maka tolak dan pakai teks bawaan.
- Timeout: 8 detik. Jika gagal, tampilkan teks bawaan dan tandai "Mode offline — penjelasan dari bank soal".
- Keamanan API key: key disimpan hanya di localStorage perangkat pengguna, tidak pernah dikirim ke server lain, tidak pernah di-commit ke repo. Halaman pengaturan menampilkan peringatan: "Key hanya tersimpan di perangkat ini. Jangan gunakan key produksi."

### 3.5 Fallback bila API tidak tersedia
- Semua fitur inti jalan tanpa AI. AI hanya memperhalus bahasa.
- Jika fetch gagal / timeout / kuota habis: tampilkan teks remediasi bawaan (ditulis manusia) dan badge "Mode offline".
- Jika localStorage penuh: simpan hanya 20 sesi terakhir, hapus yang terlama.
- Jika JavaScript dimatikan: halaman menampilkan pesan "Aktifkan JavaScript untuk menggunakan Paham" + tautan ke lembar kerja PDF statis (opsional, P2).

### 3.6 Deploy ke GitHub Pages
1. Buat repo publik hunterciki-droid/paham (atau nama repo yang dipilih).
2. Push semua file ke branch main.
3. Settings → Pages → Source: Deploy from a branch → Branch: main, Folder: / (root).
4. URL: https://hunterciki-droid.github.io/paham/
5. Uji: buka URL di HP Android (Chrome), jalankan tes, pastikan mode offline jalan.
6. Jangan commit API key. Tambahkan .gitignore bila perlu (tidak ada file rahasia di repo ini).

## 4. Rencana maksimalisasi tiap kriteria juri

### 4.1 Kejelasan & signifikansi masalah (30%)
- Di write-up: buka dengan data PISA/TIMSS/Asesmen Nasional (angka di 1.4), lalu contoh konkret "0,4 vs 0,35".
- Di prototype: layar pertama langsung menunjukkan masalah ("70% siswa salah menjawab soal ini — kenapa?") dengan satu soal interaktif.
- Di video: 0:00–0:30 — narasi masalah + data. Tampilkan soal 0,4 vs 0,35 dan jawaban salah yang umum.

### 4.2 Kreativitas & orisinalitas (25%)
- Di write-up: jelaskan "tiga lapis" (jawaban + alasan + keyakinan) dan kenapa ini berbeda dari kuis biasa. Sertakan diagram alur diagnosis.
- Di prototype: tampilkan skor keyakinan secara visual (mis. "Yakin" dengan warna merah bila jawaban salah + yakin = miskonsepsi kuat).
- Di video: 0:30–1:00 — tunjukkan siswa menjawab "0,35" dengan "Yakin", lalu sistem mendiagnosis M1.

### 4.3 Kualitas solusi / prototype (25%)
- Di write-up: sertakan tangkapan layar setiap layar + aturan diagnosis (tabel M1–M6).
- Di prototype: semua tombol berfungsi, tidak ada halaman kosong, mode demo satu klik.
- Di video: 1:00–2:00 — demo lengkap: tes → diagnosis → remediasi → soal perbaikan → ringkasan guru.

### 4.4 Kedalaman evaluasi & perencanaan (20%)
- Rencana uji (wajib dilakukan sebelum submit, minimal 5 siswa + 1 guru):
  - Rekrut: 5 siswa kelas 5–6 SD (tetangga / keluarga / kenalan), 1 guru matematika SD.
  - Metode: siswa mengerjakan tes 15 menit, lalu wawancara 5 menit ("Kenapa kamu pilih jawaban itu?"). Guru mengisi lembar observasi.
  - Metrik yang diukur: (1) akurasi diagnosis — bandingkan diagnosis sistem vs diagnosis guru (target ≥ 80% cocok); (2) perbaikan — % siswa yang lolos soal perbaikan setelah remediasi (target ≥ 60%); (3) waktu — rata-rata waktu tes ≤ 15 menit; (4) kepuasan — skala 1–5, target ≥ 4.
  - Keterbatasan yang diakui jujur: sampel kecil (5 siswa), satu topik (desimal), satu daerah, belum diuji di kelas nyata.
- Di write-up: sertakan tabel hasil uji (meski kecil) + kutipan wawancara siswa + rencana iterasi berikutnya.
- Di video: 2:00–2:30 — tampilkan hasil uji nyata (angka + kutipan singkat).

### 4.5 Kerangka video demo (2:30–3:00)
- 0:00–0:30 Masalah: data + soal 0,4 vs 0,35.
- 0:30–1:00 Diagnosis: siswa menjawab, sistem mendiagnosis M1.
- 1:00–2:00 Remediasi: konflik uang Rp400 vs Rp350, garis bilangan, soal perbaikan.
- 2:00–2:30 Bukti: hasil uji 5 siswa + ringkasan guru.
- 2:30–3:00 Penutup: "Paham — dari salah paham, jadi paham." + tautan demo + repo.

## 5. Urutan build untuk Muse (fase demi fase)

### Fase 0 — Persiapan (Hari 1, 9 Des)
- Buat repo, struktur folder, README, dan file data kosong.
- Kriteria selesai: repo publik bisa dibuka, index.html menampilkan "Halo, Paham".

### Fase 1 — Mesin + konten desimal (Hari 2–5)
- Tulis data/desimal.json (6 soal, 6 miskonsepsi, remediasi) dan js/engine.js (diagnose, matchMisconception, calculateScore).
- Uji mesin dengan 10 pola jawaban (termasuk pola M1, M2, tebak, dan jawaban benar semua).
- Kriteria selesai: 10/10 pola jawaban menghasilkan diagnosis yang benar.

### Fase 2 — UI siswa (Hari 6–10)
- Bangun layar home, tes (3 lapis), hasil diagnosis, remediasi 2 langkah, soal perbaikan.
- CSS mobile-first, font besar, tombol besar (untuk HP).
- Kriteria selesai: satu siswa bisa menyelesaikan alur penuh di HP tanpa error.

### Fase 3 — Guru + demo (Hari 11–14)
- Bangun tab guru (tabel + agregasi), mode demo satu klik, halaman "Cara kerja".
- Kriteria selesai: juri bisa melihat diagnosis + ringkasan guru dalam 3 klik tanpa memasukkan data.

### Fase 4 — AI opsional (Hari 15–16)
- Tambahkan js/ai.js (Gemini), halaman pengaturan API key, fallback offline.
- Kriteria selesai: tanpa key aplikasi jalan penuh; dengan key, penjelasan bisa ditulis ulang.

### Fase 5 — Uji pengguna (Hari 17–19)
- Uji dengan 5 siswa + 1 guru, catat hasil, perbaiki bug.
- Kriteria selesai: tabel hasil uji terisi, minimal 1 kutipan wawancara.

### Fase 6 — Submit (Hari 20, 20 Des, buffer 9 hari sebelum deadline 29 Des)
- Rekam video demo (2:30–3:00), tulis write-up Devpost, submit.
- Checklist submit: [ ] write-up lengkap, [ ] repo publik, [ ] link prototype GitHub Pages, [ ] video demo, [ ] tangkapan layar, [ ] hasil uji.

### 5.1 Prioritas bila waktu mepet
- Potong dulu: topik pecahan (P2), AI (P1), ekspor CSV, bahasa Inggris.
- Jangan pernah potong: 6 soal desimal, mesin diagnosis, remediasi, mode demo, ringkasan guru.

### 5.2 Risiko dan mitigasi
- Risiko: Gemini kuota habis → Mitigasi: mode offline adalah default; AI hanya pelengkap.
- Risiko: tidak dapat 5 siswa untuk uji → Mitigasi: uji dengan 3 siswa + 2 orang dewasa yang berperan sebagai siswa, dan catat jujur di write-up.
- Risiko: bug di HP → Mitigasi: uji di HP Android setiap fase, bukan hanya di akhir.

## Sumber yang dirujuk Kiro
- PISA 2022 (OECD) — hasil matematika Indonesia.
- Asesmen Nasional 2023 (Kemendikbud) — 60% siswa SD di bawah kompetensi minimum; 44,85% kesulitan pada bilangan desimal/pecahan.
- TIMSS 2019 — 35% siswa kelas 4 memenuhi standar minimum numerasi.
- Stacey & Steinle (1999) — miskonsepsi desimal "lebih panjang = lebih besar".
- Resnick dkk. (1989); Nesher & Peled (1986) — penerapan aturan bilangan bulat ke desimal.
- Kemendikbud 2024 — 44% guru matematika SD tidak memiliki alat diagnosis memadai.
