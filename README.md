<p align="center"><img src="assets/logo.svg" width="140" alt="Logo ImMusic"></p>

# ImMusic (Ima Music)
Pemutar musik web bernuansa pastel untuk mendemonstrasikan **divide and conquer** dan **decrease and conquer**.

## Fitur
- Putar, jeda, lagu berikut/sebelumnya, geser posisi
- Cari awalan judul, urutkan lagu, animasi langkah algoritma
- Tampilan responsif untuk HP

## Algoritma
| Algoritma | Strategi | Waktu terburuk |
|---|---|---|
| Merge sort | Divide and conquer: bagi dua, selesaikan **keduanya**, gabungkan | O(n log n) |
| Insertion sort | Decrease and conquer: kurangi satu | O(n²) |
| Binary search | Decrease and conquer: kurangi setengah, lanjut **satu** bagian | O(log n) |

Catatan: sebagian buku menggolongkan binary search sebagai divide and conquer. Proyek ini mengikuti klasifikasi Levitin (decrease by a constant factor).

Di aplikasi, pencarian mengurutkan daftar dulu (O(n log n)) lalu mengumpulkan k hasil (O(log n + k)). Untuk data besar, simpan daftar terurut sekali saja. Dengan hanya 6 lagu, perbedaan kecepatan tidak terasa; yang ditunjukkan adalah cara kerjanya.

## Menjalankan
```bash
python server.py                  # buka http://localhost:8000
python tools/generate_audio.py    # buat ulang audio (opsional)
cd python && python -m unittest   # uji algoritma
```

## Online dan akses dari HP (GitHub Pages)
1. Buat repository baru bernama `immusic` (public), tanpa README.
2. Di folder proyek:
```bash
git init
git add .
git commit -m "ImMusic versi pertama"
git branch -M main
git remote add origin https://github.com/USERNAME/immusic.git
git push -u origin main
```
3. Settings → Pages → Deploy from a branch → `main` / `(root)` → Save.
4. Buka `https://USERNAME.github.io/immusic/` di HP, lalu pilih **Tambahkan ke layar utama**.

Untuk iPhone, pakai GitHub Pages: `server.py` sederhana tidak mendukung pemutaran audio Safari dengan baik.

## Struktur
`js/` antarmuka dan algoritma, `python/` algoritma dan tes, `tools/` pembuat audio, `assets/` logo dan audio.

## Lisensi
Kode: MIT. Audio: dibuat sendiri oleh `tools/generate_audio.py`, dirilis CC0 1.0 (domain publik).
