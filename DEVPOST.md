# DEVPOST.md — Draf write-up ConstructEd 2026 (Paham)

> DRAF — dilengkapi setelah uji pengguna (Fase 5) dan video demo (Fase 6).
> Statistik PISA/TIMSS/Asesmen Nasional dari draf desain Kiro BELUM
> terverifikasi dari sumber primer — JANGAN dimasukkan sebelum dicek.

## Inspiration

Mana yang lebih besar: 0,4 atau 0,35?

Banyak siswa kelas 5 menjawab 0,35 — karena "35 lebih besar dari 4".
Jawabannya salah, tapi alasannya masuk akal kalau kita memakai aturan
bilangan bulat. Masalahnya bukan hitungan. Masalahnya adalah cara berpikir
tentang nilai tempat — dan kesalahan seperti ini sistematis: siswa yang
salah di soal ini akan salah lagi di pecahan, persen, dan operasi desimal.

Guru matematika umumnya tahu siswanya salah, tapi tidak tahu *kenapa*.
Kuis biasa hanya memberi tahu benar atau salah. Paham memberi tahu
miskonsepsinya — dan cara memperbaikinya.

## What it does

Paham adalah tes diagnostik miskonsepsi bilangan desimal untuk kelas 5 SD
sampai 8 SMP. Setiap soal meminta tiga hal: **jawaban, alasan, dan tingkat
keyakinan** (Yakin / Ragu / Tebak). Mesin berbasis aturan mencocokkan pola
jawaban dengan 6 miskonsepsi desimal yang sudah dipetakan, lalu memberi:

1. **Satu diagnosis utama** — mis. "Bilangan lebih panjang = lebih besar"
   (M1), lengkap dengan tingkat (kuat/sedang) dan bukti dari jawaban siswa.
2. **Remediasi 2 langkah** — konflik kognitif (mis. analogi uang
   Rp400 vs Rp350), lalu perbaikan dengan garis bilangan.
3. **2 soal perbaikan** — kalau lolos, miskonsepsi dinyatakan teratasi.
4. **Tab Guru** — ringkasan kelas per siswa dan per miskonsepsi,
   plus laporan PDF yang bisa dicetak.

Mode Demo satu klik memungkinkan juri melihat diagnosis, remediasi, dan
ringkasan guru dalam 3 klik — tanpa akun, tanpa API key, tanpa internet.

## How we built it

- **Desain:** Kiro (Claude Opus 5.5, Max effort) sebagai otak — konsep,
  katalog 6 miskonsepsi, aturan skoring, dan rencana maksimalisasi kriteria
  juri. Implementasi: Muse.
- **Stack:** HTML + CSS + JavaScript murni, tanpa framework, tanpa build
  step, tanpa backend. Data soal di JSON, sesi di localStorage.
- **Mesin diagnosis:** aturan eksplisit, bukan AI. Jawaban salah +1,
  alasan konsisten +1, Yakin +1 / Ragu 0 / Tebak −1. Skor ≥ 4 = kuat,
  2–3 = sedang, < 2 = belum terdiagnosis. Diuji dengan 10 pola jawaban
  (`node tests/engine.test.mjs`) — semua menghasilkan diagnosis yang benar.
- **AI (opsional):** Gemini 2.5 Flash hanya menyederhanakan soal dan
  menulis ulang penjelasan — tidak pernah menilai. Tanpa API key, aplikasi
  jalan penuh dalam mode offline.
- **Deploy:** GitHub Pages (statis).

## Challenges we ran into

- **Membedakan tebak dan miskonsepsi:** jawaban salah yang ditebak tidak
  boleh didiagnosis sebagai miskonsepsi. Solusinya: lapis keyakinan —
  "Tebak" mengurangi bobot, "Yakin" menambahnya.
- **Alasan yang tidak konsisten:** siswa bisa memilih jawaban M1 dengan
  alasan yang benar. Aturan skoring hanya memberi bonus alasan bila
  alasan itu konsisten dengan miskonsepsi yang sama.
- **Tetap berguna tanpa AI:** semua fitur inti harus jalan offline karena
  sekolah tidak selalu punya internet stabil. AI dibuat murni pelengkap
  dengan fallback ke teks bawaan.

## Accomplishments that we're proud of

- Mesin diagnosis yang **bisa diuji**: setiap miskonsepsi punya aturan
  pemicu eksplisit, jadi diagnosisnya bisa dibuktikan benar atau salah —
  bukan kotak hitam.
- **Tiga lapis** (jawaban + alasan + keyakinan) — kebanyakan aplikasi
  hanya menilai jawaban benar/salah.
- **Mode Demo 1 klik** dan seluruh alur bisa selesai tanpa akun,
  tanpa server, tanpa biaya.

## What we learned

- Kesalahan siswa itu berpola — dan pola itu bisa dipetakan sebelum
  satu baris kode pun ditulis. Katalog miskonsepsi adalah fondasi produk,
  bukan fitur tambahan.
- Keyakinan siswa adalah data, bukan hiasan. Jawaban salah + "Yakin"
  artinya miskonsepsi yang mengakar; jawaban salah + "Tebak" artinya
  belum tahu — penanganannya beda.

## What's next for Paham

- Topik kedua: pecahan (pola miskonsepsi yang sama).
- Mode latihan adaptif: soal berikutnya dipilih berdasarkan diagnosis.
- Uji di kelas nyata dengan guru matematika, lalu iterasi berdasarkan
  hasil diagnosis vs diagnosis guru.

## Uji pengguna (diisi setelah Fase 5)

- [ ] 5 siswa kelas 5–6 + 1 guru matematika SD
- [ ] Akurasi diagnosis vs diagnosis guru (target ≥ 80%)
- [ ] % siswa lolos soal perbaikan (target ≥ 60%)
- [ ] Rata-rata waktu tes (target ≤ 15 menit)
- [ ] Kepuasan 1–5 (target ≥ 4)
- [ ] Kutipan wawancara siswa

## Link

- Prototype: https://hunterciki-droid.github.io/paham/
- Repo: https://github.com/hunterciki-droid/paham
- Video demo: (diisi setelah Fase 6)
