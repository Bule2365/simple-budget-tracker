# Simple Budget Tracker

Simple Budget Tracker adalah aplikasi pencatatan keuangan pribadi berbasis browser yang menyimpan data transaksi menggunakan `localStorage`. Aplikasi ini dibuat untuk membantu pengguna mencatat pemasukan dan pengeluaran harian dengan cara yang cepat, ringan, dan tanpa login.

## Fitur

* Tambah transaksi baru
* Edit transaksi
* Hapus transaksi
* Filter transaksi berdasarkan kategori
* Pencarian transaksi
* Menampilkan total transaksi dalam format Rupiah
* Menyimpan data secara otomatis di browser dengan `localStorage`
* Empty state ketika belum ada data
* Export transaksi ke file CSV
* Visualisasi pengeluaran sederhana dengan pie chart
* Tampilan kategori dengan warna berbeda

## Teknologi yang Digunakan

* HTML
* CSS
* JavaScript Vanilla
* LocalStorage API
* Chart.js

## Cara Menjalankan Project

1. Clone repository ini:

   ```bash
   git clone https://github.com/username/simple-budget-tracker.git
   ```

2. Masuk ke folder project:

   ```bash
   cd simple-budget-tracker
   ```

3. Buka file `index.html` di browser, atau jalankan dengan Live Server.

## Cara Menggunakan

1. Isi form transaksi dengan judul, jumlah, dan kategori.
2. Klik tombol **Add Transaction**.
3. Data transaksi akan muncul di daftar.
4. Gunakan fitur filter atau search untuk menemukan transaksi tertentu.
5. Klik **Edit** untuk mengubah data transaksi.
6. Klik **Delete** untuk menghapus transaksi.
7. Klik **Export CSV** untuk mengunduh data transaksi.

## Struktur Project

```txt
.
├── index.html
├── style.css
├── app.js
```

## Catatan

* Data transaksi disimpan di browser, jadi akan tetap ada setelah refresh.
* Jika browser dibersihkan atau localStorage dihapus, data juga ikut hilang.
* Project ini cocok untuk latihan DOM manipulation, event handling, state sederhana, dan localStorage.

## Pengembangan Selanjutnya

Beberapa fitur yang bisa ditambahkan ke versi berikutnya:

* Dark mode
* Responsive design yang lebih rapi
* Recurring transactions
* Monthly report
* Integrasi backend / sinkronisasi user
* Authentication

## Tujuan Project

Project ini dibuat untuk melatih kemampuan dasar frontend JavaScript sekaligus menghasilkan aplikasi yang bermanfaat untuk pencatatan keuangan harian.
