# Perpustakaan daring dengan React

Katalog buku dengan tampilan koleksi, formulir penambahan buku, dan pratinjau sampul. Navigasi menggunakan React Router.

## Menjalankan aplikasi

Pasang Node.js dan npm. Dari direktori yang berisi [package.json](package.json), jalankan

```bash
npm ci
npm start
```

Buka [koleksi buku](http://localhost:3000/books) jika port bawaan tersedia. Tambahkan judul, penulis, penerbit, tahun, jumlah halaman, dan gambar sampul. Periksa hasilnya pada daftar buku.

> [!NOTE]
> Koleksi disimpan dalam state React. Memuat ulang halaman dapat mengembalikan daftar awal.

## Struktur kode

- [App.js](src/App.js) mendefinisikan rute `/` dan `/books`.
- [Books.js](src/pages/Books.js) mengelola daftar dan perubahan data.
- [BookForm.js](src/components/BookForm.js) membaca input dan membuat URL sementara untuk sampul.

Gunakan `npm run build` untuk menghasilkan folder `build/`. Saat hosting, arahkan permintaan langsung ke `/books` melalui `index.html` agar React Router dapat memprosesnya.
