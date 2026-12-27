# Portofolio Muh. Khaidir Nur

Situs portofolio satu halaman: HTML, CSS, dan JavaScript murni tanpa proses build. Animasi memakai GSAP, ScrollTrigger, dan Lenis yang disimpan di `js/vendor/`.

Situs: <https://khaidir16.github.io/>

## Mengganti foto

Simpan foto sebagai `assets/foto.webp`. Foto potret dengan rasio 3:4 paling pas. Selama file itu belum ada, bingkai hero menampilkan monogram "MKN".

Untuk memakai nama atau format lain, ubah `profile.photo` di `js/data.js`.

## Mengubah isi

Semua teks, proyek, riset, keahlian, dan kontak ada di `js/data.js`.

- `projects`: daftar proyek di bagian "Semua proyek". Entri dengan `private: true` tampil tanpa tautan.
- `featured`: `id` proyek yang tampil sebagai kartu di bagian "Proyek unggulan".
- `research`: daftar paper di bagian "Riset & jurnal".
- `img`: screenshot di `assets/shots/` untuk kartu dan pratinjau hover.

## Menjalankan secara lokal

```bash
python3 -m http.server 8000
```

Lalu buka <http://localhost:8000>.
