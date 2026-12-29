# Portofolio Muh. Khaidir Nur

Situs portofolio satu halaman: HTML, CSS, dan JavaScript murni tanpa proses build. Animasi memakai GSAP, ScrollTrigger, dan Lenis yang disimpan di `js/vendor/`.

Situs: <https://khaidir16.github.io/>

## Mengganti foto

Foto hero diatur oleh daftar `profile.photos` di `js/data.js`. Foto pertama tampil saat halaman dibuka. Pengunjung bisa menggeser, melempar, atau mengetuk foto untuk melihat foto berikutnya.

Pakai foto yang latarnya sudah dihapus (PNG atau WebP transparan) dengan tinggi sekitar 1000 piksel, lalu simpan di `assets/`. Selama foto pertama belum bisa dimuat, bingkai hero menampilkan monogram "MKN".

## Mengubah isi

Semua teks, proyek, riset, keahlian, dan kontak ada di `js/data.js`.

- `projects`: daftar proyek di bagian "Semua proyek". Entri dengan `private: true` tampil tanpa tautan.
- `featured`: `id` proyek yang tampil sebagai kartu di bagian "Proyek unggulan".
- `about`: penjelasan proyek di kartu "Proyek unggulan". Kalau kosong, kartu memakai `desc`.
- `profile.services`: alamat situs jasa untuk menu "Jasa" dan tombol "Pesan jasa".
- `research`: daftar paper di bagian "Riset & jurnal".
- `img`: screenshot di `assets/shots/` untuk kartu dan pratinjau hover.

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
