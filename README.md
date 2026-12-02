# Little World

Website hadiah interaktif dengan tema romantis gelap, dibuat menggunakan Next.js.

## Menjalankan di komputer

1. Ekstrak folder proyek.
2. Buka terminal di folder proyek.
3. Jalankan:

```bash
npm install
npm run dev
```

4. Buka http://localhost:3000.

## Bagian yang bisa diubah

- `lib/content.js`: nama permainan, deskripsi, surat, fakta umum, dan kalimat tantangan.
- `app/page.jsx`: halaman utama.
- `app/games/[slug]/page.jsx`: permainan dan tautan ruang obrolan.
- `components/CanvasBoard.jsx`: alat gambar dan penyimpanan gambar.
- `app/globals.css`: warna, ukuran, dan tampilan responsif.

## Kanvas Kecil

Kanvas mendukung menggambar dengan mouse atau sentuhan, pilihan warna, ukuran kuas, penghapus, urungkan, bersihkan, unduh gambar, dan simpan gambar ke penyimpanan lokal peramban. Menekan **Jangan simpan** tidak menambahkan gambar ke galeri. Penyimpanan lokal hanya ada di perangkat dan peramban yang digunakan.

## Sebelum dipublikasikan

Ganti tautan `https://t.me/your_room_chat` di `app/games/[slug]/page.jsx` dengan tautan ruang obrolan yang benar.

## Perintah lain

```bash
npm run build
npm run start
```
