# Paham — Dari salah paham, jadi paham

Tes diagnostik miskonsepsi bilangan desimal untuk kelas 5 SD–8 SMP.
Dibangun untuk [ConstructEd 2026](https://constructed-2026.devpost.com/)
(track **Understand and Diagnose**). Desain oleh Kiro Opus 5.5 (Max effort),
implementasi oleh Muse. Dokumen desain lengkap: `DESIGN-KIRO.md`.

## Masalah

Banyak siswa bisa menghitung desimal, tapi tidak memahami nilai tempat —
jadi kesalahannya sistematis dan berulang. Contoh klasik:

> **Mana yang lebih besar: 0,4 atau 0,35?**
> Banyak siswa menjawab **0,35**, karena "35 lebih besar dari 4".

Itu bukan soal hitungan. Itu soal cara berpikir tentang nilai tempat.
Kalau tidak diperbaiki, kesalahan yang sama muncul lagi di pecahan, persen,
dan operasi desimal. Guru umumnya tidak punya alat cepat untuk mengetahui
miskonsepsi apa yang dimiliki tiap siswa — Paham mengisi celah itu.

## Cara kerja

Setiap soal meminta **tiga lapis**: jawaban, alasan, dan tingkat keyakinan
(Yakin / Ragu / Tebak). Mesin berbasis aturan mencocokkan pola jawaban dengan
6 miskonsepsi desimal yang sudah dipetakan (M1–M6), lalu memberi satu
diagnosis utama + remediasi 2 langkah (konflik kognitif, lalu perbaikan)
+ soal perbaikan.

**Aturan skoring** (transparan, bisa dicek di halaman "Cara Kerja"):
- Jawaban salah yang cocok dengan satu miskonsepsi: +1
- Alasan yang konsisten dengan miskonsepsi itu: +1
- Keyakinan Yakin: +1, Ragu: 0, Tebak: −1
- Skor ≥ 4 = miskonsepsi kuat, 2–3 = sedang, < 2 = belum terdiagnosis

**AI hanya memperhalus bahasa** (Gemini 2.5 Flash, opsional, pakai API key
pengguna sendiri). AI tidak pernah menilai sendirian. Tanpa key, aplikasi
jalan penuh dalam mode offline.

## Fitur

- Tes diagnostik 6 soal, tiga lapis (jawaban + alasan + keyakinan)
- Mesin diagnosis 6 miskonsepsi, 100% offline
- Remediasi 2 langkah + 2 soal perbaikan per miskonsepsi
- Tab Guru: ringkasan kelas (per siswa & per miskonsepsi), cetak laporan PDF
- Mode Demo satu klik untuk juri (siswa contoh "Budi", miskonsepsi M1)
- Halaman "Cara Kerja" — semua aturan diagnosis dijelaskan terbuka
- Riwayat sesi di perangkat (localStorage, maks 20 sesi)

## Menjalankan

Buka `index.html` langsung di browser, atau jalankan server statis apa pun:

```bash
python3 -m http.server 8000
# buka http://localhost:8000
```

Tanpa build step, tanpa dependensi, tanpa backend, tanpa akun.

## Uji mesin diagnosis

```bash
node tests/engine.test.mjs
# 10 pola jawaban (M1 kuat/sedang, M2, M3, M4, M5, M6, tebak, semua benar, demo Budi)
# + sanity remediasi & agregasi guru
```

## Deploy (GitHub Pages)

1. Push repo ini ke branch `main`.
2. Settings → Pages → Source: Deploy from a branch → Branch: `main`, Folder: `/ (root)`.
3. URL: `https://hunterciki-droid.github.io/paham/`

## Struktur

```
index.html            — shell, semua layar
css/style.css         — seluruh gaya, mobile-first
js/app.js             — router layar, state, inisialisasi
js/data.js            — muat JSON + sesi localStorage
js/engine.js          — mesin diagnosis (diagnose, matchMisconception, calculateScore)
js/remediation.js     — remediasi 2 langkah + soal perbaikan
js/ai.js              — Gemini 2.5 Flash (opsional), timeout 8 dtk, fallback offline
js/teacher.js         — agregasi kelas + ekspor PDF/print
js/demo.js            — data demo juri
data/desimal.json     — 6 soal + 6 miskonsepsi
data/misconceptions.json — katalog miskonsepsi + remediasi
tests/engine.test.mjs — 10 pola jawaban + sanity
DESIGN-KIRO.md        — dokumen desain & spesifikasi dari Kiro
DEVPOST.md            — draf write-up Devpost
```

## Catatan kejujuran

- Angka statistik (PISA/TIMSS/Asesmen Nasional) yang muncul di draf awal
  desain **belum terverifikasi dari sumber primer** dan tidak dipakai di
  write-up sebelum dicek. Lihat `DESIGN-KIRO.md` §1.4.
- Uji pengguna (5 siswa + 1 guru) direncanakan sebelum submit; hasilnya
  dicatat jujur di write-up, termasuk keterbatasannya.
