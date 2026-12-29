# Portofolio Muh. Khaidir Nur

Situs portofolio satu halaman: HTML, CSS, dan JavaScript murni tanpa proses build. Animasi memakai GSAP, ScrollTrigger, dan Lenis yang disimpan di `js/vendor/`.

Situs: <https://khaidir16.github.io/>

## Mengganti foto

Foto hero diatur oleh daftar `profile.photos` di `js/data.js`. Foto pertama tampil saat halaman dibuka. Pengunjung bisa menggeser, melempar, atau mengetuk foto untuk melihat foto berikutnya.

Pakai foto yang latarnya sudah dihapus (PNG atau WebP transparan) dengan tinggi sekitar 1000 piksel, lalu simpan di `assets/`. Selama foto pertama belum bisa dimuat, bingkai hero menampilkan monogram "MKN".

## Mengubah isi

Semua teks, proyek, riset, keahlian, dan kontak ada di `js/data.js`.

- `projects`: daftar proyek di bagian "Semua proyek". Entri dengan `private: true` tampil tanpa tautan.
- `featured`: `id` proyek yang tampil sebagai kartu di bagian "Proyek unggulan", sesuai urutannya. CV hanya memuat 6 proyek pertama dari daftar ini agar tetap satu halaman.
- `about`: penjelasan proyek di kartu "Proyek unggulan". Kalau kosong, kartu memakai `desc`.
- `profile.services`: alamat situs jasa untuk menu "Jasa" dan tombol "Pesan jasa".
- `research`: daftar paper di bagian "Riset & jurnal".
- `img`: screenshot di `assets/shots/` untuk kartu dan pratinjau hover.
- `categories` dan `cat`: kategori filter di bagian "Semua proyek". Setiap proyek boleh masuk lebih dari satu kategori.
- `experience`: daftar pengalaman kerja di bagian "Tentang", dengan `points` untuk rincian tugas.
- `certificates`: daftar sertifikat dengan format `{ name, issuer, year, url }`. Bagian "Sertifikat" baru tampil setelah daftar ini berisi.

## Dua bahasa

Situs tampil dalam bahasa Indonesia, dan `?lang=en` menampilkan versi bahasa Inggris. Tombol ID/EN di header menyimpan pilihan pengunjung di `localStorage`.

- Teks yang tertulis di `index.html` diterjemahkan lewat atribut `data-i18n`, `data-i18n-html`, dan `data-i18n-attr`. Terjemahannya ada di kamus `STR` dalam `js/i18n.js`.
- Teks dari `js/data.js` diterjemahkan lewat field `en` di objek yang sama, misalnya `{ desc: "...", en: { desc: "..." } }`. Pada versi Inggris, isi `en` menggantikan field yang bernama sama. Field yang tidak punya `en` tetap tampil dalam bahasa Indonesia.

## CV dan gambar pratinjau tautan

Tombol "Unduh CV" membuka PDF di `assets/cv/` sesuai bahasa halaman. PDF itu dicetak dari `cv.html`, yang mengambil isinya dari `js/data.js`. Gambar pratinjau tautan untuk WhatsApp, LinkedIn, dan media sosial lain (`assets/og.png`, 1200×630) dibuat dari `scripts/og.html`.

Setelah `js/data.js` berubah, buat ulang kedua PDF dan gambar itu:

```bash
pip install playwright && playwright install chromium   # sekali saja
python3 scripts/build_assets.py
```

Skrip memberi peringatan kalau CV lebih panjang dari satu halaman A4.

## Halaman 404

GitHub Pages menampilkan `404.html` untuk alamat yang tidak ada. Semua tautan di halaman itu memakai path absolut (`/`) karena halaman bisa tampil di alamat sedalam apa pun.

## Menjalankan secara lokal

```bash
python3 -m http.server 8000
```

Lalu buka <http://localhost:8000>.

## Mesin pencari

`robots.txt` menunjuk ke peta situs portofolio dan peta situs RIXX. Setelah perubahan tayang, jalankan perintah ini untuk mengabari Bing dan mesin pencari lain yang mendukung IndexNow:

```bash
python3 scripts/indexnow.py
```

Berkas `.txt` dengan nama 32 karakter adalah kunci IndexNow dan memang harus publik. Google tidak memakai IndexNow, jadi pendaftarannya lewat Google Search Console.
