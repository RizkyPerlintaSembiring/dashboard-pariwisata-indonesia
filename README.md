# Dashboard Kunjungan Wisatawan Mancanegara ke Indonesia

Dashboard visualisasi data berbasis web yang menunjukkan tren kunjungan
wisatawan mancanegara ke Indonesia, lima pintu masuk tersibuk, dan proporsi
kunjungan menurut jenis pintu masuk.

**Penyusun:** Rizky Perlinta Sembiring  
**NIM:** 2311102061

## Tujuan

Dashboard ini dibuat untuk membantu pengguna memahami:

1. Perkembangan kunjungan wisatawan mancanegara ke Indonesia pada
   2016–2025.
2. Dampak pandemi COVID-19 dan proses pemulihan kunjungan wisatawan
   mancanegara setelahnya.
3. Konsentrasi kedatangan wisatawan mancanegara pada pintu masuk utama
   Indonesia.
4. Perbandingan jalur kedatangan melalui pintu udara, laut, dan darat
   pada tahun 2025.

## Link Deployment

Dashboard dapat diakses melalui:

https://GANTI-DENGAN-LINK-VERCEL

## Teknologi yang Digunakan

- HTML untuk struktur halaman.
- CSS untuk tampilan dan tata letak responsif.
- JavaScript untuk membaca dataset dan mengaktifkan interaksi.
- Chart.js untuk membuat line chart, bar chart, dan pie chart.
- GitHub untuk menyimpan source code.
- Vercel untuk deployment dashboard.

## Sumber Dataset

Data bersumber dari publikasi Badan Pusat Statistik (BPS) berjudul
_Statistik Kunjungan Wisatawan Mancanegara 2025_.

- Nomor katalog: 8401011
- Nomor publikasi: 06300.26004
- ISSN: 2085-9309

Publikasi BPS tersebut menggunakan data administrasi Direktorat Jenderal
Imigrasi, Kementerian Imigrasi dan Pemasyarakatan, serta Mobile Positioning
Data (MPD) untuk wilayah perbatasan.

Data yang digunakan pada dashboard disimpan dalam file `dataset.csv`.
File tersebut merupakan hasil pemilihan dan agregasi data dari publikasi
BPS agar sesuai dengan kebutuhan visualisasi.

## Deskripsi Dataset

Dataset memiliki empat kolom:

| Kolom              | Deskripsi                                                |
| ------------------ | -------------------------------------------------------- |
| `jenis_data`       | Kelompok data: `tren`, `pintu_masuk`, atau `jenis_pintu` |
| `label`            | Nama kategori atau pintu masuk                           |
| `tahun`            | Tahun pencatatan data                                    |
| `jumlah_kunjungan` | Jumlah kunjungan wisatawan mancanegara                   |

Dataset terdiri atas:

- 10 baris data tren tahunan pada 2016–2025.
- 5 baris data pintu masuk tersibuk pada 2025.
- 3 baris data kunjungan menurut jenis pintu masuk pada 2025.

Untuk pie chart, kunjungan melalui pintu laut utama digabungkan dengan
perbatasan laut. Kunjungan melalui pintu darat utama juga digabungkan
dengan perbatasan darat. Penggabungan ini dilakukan agar total pintu
udara, laut, dan darat sama dengan total kunjungan nasional pada 2025,
yaitu 15.386.646 kunjungan.

## Visualisasi

### 1. Line Chart: Tren Kunjungan 2016–2025

Line chart menunjukkan perubahan jumlah kunjungan wisatawan mancanegara
dari tahun ke tahun. Visualisasi ini memperlihatkan pertumbuhan sebelum
pandemi, penurunan tajam pada 2020–2021, dan pemulihan bertahap hingga 2025.

Pengguna dapat menekan tombol berikut untuk mengubah periode yang
ditampilkan:

- Semua 2016–2025
- Prapandemi 2016–2019
- Pandemi & Pemulihan 2020–2025

### 2. Bar Chart: Lima Pintu Masuk Tersibuk 2025

Bar chart membandingkan jumlah kunjungan melalui Bandara Ngurah Rai,
Bandara Soekarno-Hatta, Pelabuhan Batam, Bandara Juanda, dan Bandara
Kualanamu.

Pengguna dapat mengubah tampilan bar chart menjadi:

- Jumlah kunjungan.
- Persentase dari total kunjungan nasional pada 2025.

Bandara Ngurah Rai merupakan pintu masuk tersibuk dengan 6.907.585
kunjungan atau 44,89% dari total nasional.

### 3. Pie Chart: Jenis Pintu Masuk 2025

Pie chart menunjukkan proporsi kunjungan wisatawan mancanegara menurut
jenis pintu masuk:

- Pintu udara: 10.819.291 kunjungan atau 70,32%.
- Pintu laut: 3.028.546 kunjungan atau 19,68%.
- Pintu darat: 1.538.809 kunjungan atau 10,00%.

Pengguna dapat menekan tombol Udara, Laut, atau Darat untuk menyorot
irisan pie chart yang dipilih.

## Temuan Utama

- Kunjungan wisatawan mancanegara mencapai 15,39 juta pada 2025.
- Jumlah tersebut meningkat 10,79% dibandingkan tahun 2024.
- Capaian tahun 2025 setara dengan 95,53% dari jumlah kunjungan pada
  tahun 2019, sehingga pemulihan belum sepenuhnya kembali ke level
  prapandemi.
- Bandara Ngurah Rai menjadi pintu masuk utama dengan kontribusi
  44,89% dari total kunjungan nasional.
- Pintu udara mendominasi kedatangan wisatawan mancanegara dengan
  proporsi 70,32%.

## Struktur Proyek

- `index.html` — struktur dan isi dashboard.
- `style.css` — tampilan, warna, dan tata letak responsif.
- `script.js` — pembacaan dataset, pembuatan grafik, dan interaksi tombol.
- `dataset.csv` — dataset hasil agregasi dari publikasi BPS.
- `README.md` — dokumentasi proyek.

## Cara Menjalankan Secara Lokal

1. Buka folder proyek menggunakan Visual Studio Code.
2. Buka file `index.html`.
3. Klik tombol **Go Live** pada Visual Studio Code.
4. Dashboard akan terbuka melalui browser.

Dashboard perlu dijalankan melalui Live Server atau layanan hosting seperti
Vercel karena JavaScript membaca file `dataset.csv`. Membuka `index.html`
langsung melalui `file://` dapat menyebabkan dataset gagal dimuat akibat
batasan keamanan browser.

## Keterbatasan

- Dataset yang digunakan merupakan data agregat, bukan data individu
  wisatawan.
- Dashboard hanya menampilkan tren tahunan dan ringkasan pintu masuk
  tahun 2025.
- Data tidak diperbarui secara otomatis karena dataset disimpan dalam
  file `dataset.csv`.
- Persentase pada bar chart dihitung dari total kunjungan nasional pada
  tahun 2025.
