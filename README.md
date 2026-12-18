# SIM-ASET Kampus

Prototype Sistem Informasi Manajemen Sarana dan Prasarana untuk demonstrasi Milestone 1-3.

## Fitur

- Portal login demo dengan pemilihan peran.
- Dashboard monitoring sarpras.
- Data master aset dengan pencarian, filter, pengelolaan data, dan ekspor CSV.
- Form registrasi, draf lokal, dan kalkulasi depresiasi.
- Laporan pemeliharaan dan cetak ringkasan.
- Sirkulasi peminjaman dan pengembalian.
- Pengaturan operator dan notifikasi.

## Menjalankan

Buka `index.html` di browser, atau jalankan server statis dari direktori proyek:

```bash
python -m http.server 8000
```

Lalu buka `http://localhost:8000`.

Kredensial login demo: username `admin`, password `admin123`. SSO belum dikonfigurasi.

## Struktur

- `docs/perancangan.md`: rancangan menu dan ERD.
- `docs/design-system.md`: token desain.
- `assets/css/`: styling bersama.
- `assets/js/`: navigasi, state lokal, dan interaksi.
- `assets/img/`: screenshot referensi Stitch.
- `pages/`: dashboard, data master, form, laporan, sirkulasi, dan pengaturan.

Data demo disimpan di `localStorage` browser dan tidak dikirim ke server.

## Database dan deployment Vercel

Proyek menyediakan endpoint baca aset Vercel Functions dan menggunakan Neon
Postgres. Endpoint ini hanya menerima `GET`; penambahan/perubahan aset dari
antarmuka demo tetap tersimpan di browser.

1. Buat database PostgreSQL di Neon.
2. Jalankan `database/schema.sql`, lalu `database/seed.sql` di SQL Editor Neon.
   Seed berisi 18 data aset dummy (maksimal 30).
3. Atur `DATABASE_URL` di **Vercel Project → Settings → Environment Variables**
   memakai connection string Neon, lalu aktifkan untuk environment deployment
   yang diperlukan.
4. Deploy folder `stitch_asset_management_information_system` sebagai **Root
   Directory** proyek Vercel. Vercel akan menyediakan endpoint
   `/api/assets`; dashboard dan halaman aset membaca database saat dibuka.
   Tombol sinkronisasi pada dashboard mengambil data terbaru dari database.

Jika `DATABASE_URL` belum diatur atau tabel belum tersedia, halaman tetap dapat
dibuka menggunakan data lokal demo. Perubahan data lokal tidak ditulis kembali
ke database.
