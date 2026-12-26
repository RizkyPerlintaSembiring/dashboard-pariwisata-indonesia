# Dashboard Kunjungan Wisatawan Mancanegara ke Indonesia

Dashboard visualisasi data satu halaman tentang kunjungan wisatawan mancanegara ke Indonesia periode 2016–2025. Dashboard ini dibuat dengan HTML, CSS, JavaScript, dan Chart.js, dengan tata letak responsif untuk desktop dan smartphone.

**Penyusun:** Rizky Perlinta Sembiring  
**NIM:** 2311102061

**Link deployment:** https://dashboard-pariwisata-indonesia-swart.vercel.app

## Tujuan

Dashboard ini dibuat untuk membantu pengguna memahami:

1. Perkembangan kunjungan wisatawan mancanegara ke Indonesia pada 2016–2025.
2. Dampak pandemi COVID-19 dan proses pemulihan kunjungan setelahnya.
3. Konsentrasi kedatangan pada lima bandara dan pelabuhan tersibuk setiap tahun.
4. Perbandingan kedatangan melalui jalur udara, laut, dan darat setiap tahun.

## Sumber dan Deskripsi Dataset

Data yang digunakan berasal dari publikasi resmi Badan Pusat Statistik (BPS), _Statistik Kunjungan Wisatawan Mancanegara_. Dataset ini bukan hasil mengunduh satu file Excel BPS secara langsung. Angka-angka dari beberapa edisi publikasi BPS dipilih, digabungkan, dan disusun ulang ke dalam `dataset.csv` agar dapat dibaca oleh dashboard. File tersebut kemudian dibaca oleh `script.js` menggunakan `fetch`, sehingga angka yang tampil berasal dari file dataset, bukan ditulis langsung di dalam kode JavaScript.

Publikasi BPS yang digunakan memiliki nomor katalog yang sama, yaitu **8401011**, dan ISSN **2085-9309**:

- [_Statistik Kunjungan Wisatawan Mancanegara 2019_](https://www.bps.go.id/id/publication/2020/06/26/94ceb011540bd0cd73e3474c/statistik-kunjungan-wisatawan-mancanegara-2019.html), nomor publikasi **06330.2003**.
- _Statistik Kunjungan Wisatawan Mancanegara 2021_, nomor publikasi **06300.2206**.
- [_Statistik Kunjungan Wisatawan Mancanegara 2023_](https://www.bps.go.id/en/publication/2024/04/05/0ba2b8f3f4f15dd18799f0c0/statistik-kunjungan-wisatawan-mancanegara-2023.html), nomor publikasi **06300.24002**.
- [_Statistik Kunjungan Wisatawan Mancanegara 2024_](https://www.bps.go.id/id/publication/2025/03/20/a85d584df19ea65a5e2b3d0b/international-visitor-arrival-statistics-2024), nomor publikasi **06300.25004**.
- _Statistik Kunjungan Wisatawan Mancanegara 2025_, nomor publikasi **06300.26004**.
- Berita Resmi Statistik BPS _Perkembangan Pariwisata Desember 2025_, No. **13/02/Th. XXIX**, 2 Februari 2026, digunakan untuk menyesuaikan rincian perbatasan tahun 2024 dengan total tahunan terbaru.

Pada edisi terbaru, BPS menjelaskan bahwa data dasarnya berasal dari data administrasi Direktorat Jenderal Imigrasi serta _Mobile Positioning Data_ (MPD) untuk wilayah perbatasan.

### Isi Dataset

File `dataset.csv` memiliki kolom `jenis_data`, `label`, `tahun`, dan `jumlah_kunjungan`, dengan total 90 baris data:

- `tren` — 10 baris total kunjungan wisatawan mancanegara per tahun, 2016–2025.
- `gerbang` — 50 baris lima bandara dan pelabuhan tersibuk pada setiap tahun, 2016–2025.
- `jalur_masuk` — 30 baris kunjungan menurut jenis jalur masuk (udara, laut, dan darat) pada setiap tahun, 2016–2025.

Total kunjungan tercatat 16.106.954 pada 2019, turun menjadi 1.557.530 pada 2021, lalu pulih menjadi 15.386.646 pada 2025 atau sekitar 95,53% dari capaian 2019.

### Catatan Pengolahan Data

- Lima gerbang tersibuk dipilih setiap tahun dari data gerbang kedatangan utama BPS. Karena Batam dan Tanjung Uban merupakan pelabuhan, judul visualisasinya menggunakan istilah “bandara dan pelabuhan”, bukan hanya “bandara”.
- Kunjungan jalur laut dan darat merupakan gabungan gerbang utama dan gerbang perbatasan, sedangkan jalur udara berasal dari gerbang utama.
- Untuk tahun 2024, rincian jalur laut dan darat menggabungkan data gerbang utama dari publikasi BPS 2024 dengan data perbatasan hasil penyesuaian pada Berita Resmi Statistik Desember 2025. Dengan cara ini, jumlah ketiga jalur sama dengan total kunjungan 2024 sebesar 13.886.678.
- Persentase, pertumbuhan tahunan, dan perbandingan terhadap tahun 2019 dihitung oleh dashboard dari angka kunjungan pada `dataset.csv`. Pertumbuhan 2025 yang dihitung langsung dari total tahunan adalah 10,80%; ringkasan eksekutif publikasi BPS 2025 menuliskannya sebagai 10,79% karena perbedaan pembulatan.

## Penjelasan Visualisasi

### Kartu Ringkasan

Empat kartu ringkasan menampilkan total kunjungan, pertumbuhan dibandingkan tahun sebelumnya, bandara/pelabuhan tersibuk, dan perbandingan terhadap tahun 2019. Tahun yang ditampilkan dapat diganti melalui dropdown **Tahun Ringkasan**, sehingga keempat kartu berubah mengikuti tahun pilihan.

### Line Chart — Tren Kunjungan 2016–2025

Line chart menunjukkan perubahan total kunjungan wisatawan mancanegara dari tahun ke tahun. Pengguna dapat menampilkan semua tahun atau memilih rentang tahun melalui dropdown **Dari** dan **Sampai**. Grafik ini memperlihatkan penurunan tajam pada masa pandemi dan pemulihan sesudahnya.

### Bar Chart — Lima Bandara dan Pelabuhan Tersibuk

Bar chart menampilkan lima bandara dan pelabuhan dengan kunjungan terbanyak pada tahun pilihan. Tahun bar chart diganti melalui dropdown tersendiri, terpisah dari pie chart. Pada 2025, Ngurah Rai menjadi yang tersibuk dengan 6.907.585 kunjungan, diikuti Soekarno-Hatta dan Batam.

### Pie Chart — Kunjungan menurut Jenis Jalur Masuk

Pie chart menunjukkan komposisi kunjungan melalui jalur udara, laut, dan darat pada tahun pilihan, dengan dropdown tahun tersendiri. Pada 2025, jalur udara mendominasi dengan 10.819.291 kunjungan (70,32%), diikuti jalur laut 3.028.546 (19,68%) dan jalur darat 1.538.809 (10,00%).

## Temuan Utama

- Kunjungan wisatawan mancanegara mencapai 15.386.646 pada 2025.
- Jumlah tersebut setara dengan 95,53% dari capaian tahun 2019, sehingga pemulihan belum sepenuhnya kembali ke level prapandemi.
- Bandara Ngurah Rai menjadi gerbang tersibuk pada 2025 dengan 6.907.585 kunjungan atau 44,89% dari total nasional.
- Jalur udara mendominasi kedatangan pada 2025 dengan proporsi 70,32%.

## Keterbatasan

- Dataset merupakan data agregat tahunan, bukan data individu wisatawan.
- Bar chart hanya menampilkan lima gerbang tersibuk setiap tahun, bukan seluruh gerbang kedatangan.
- Data tidak diperbarui secara otomatis karena dataset disimpan dalam file `dataset.csv`.

## Cara Menjalankan

Buka folder proyek di Visual Studio Code, lalu jalankan `index.html` melalui ekstensi Live Server (tombol **Go Live**). Dashboard juga dapat dibuka langsung melalui link deployment Vercel di atas. Membuka `index.html` langsung dari file explorer tidak disarankan karena `fetch("dataset.csv")` dapat gagal pada protokol `file://`.

## Struktur File

- `index.html` — struktur halaman dashboard.
- `style.css` — tampilan dan tata letak responsif.
- `script.js` — pembacaan `dataset.csv` dan pembuatan grafik Chart.js.
- `dataset.csv` — data kunjungan wisatawan mancanegara dari BPS.
- `README.md` — dokumentasi proyek ini.
