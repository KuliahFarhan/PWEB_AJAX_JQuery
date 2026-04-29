# PWEB Bootstrap - Muhammad Farhan

Proyek ini adalah website statis bertema Arsenal FC berbasis HTML, Bootstrap, dan CSS custom. Website terdiri dari beberapa halaman utama: landing page, login/register, dashboard konten, squad, fixtures, dan performance.

## Tentang Web Ini

Website ini dibuat untuk menampilkan pengalaman fan page yang rapi, ringan, dan mudah dinavigasi. Konsep utamanya:

- Halaman awal sebagai entry point dan pusat navigasi.
- Autentikasi sederhana dengan tab Sign In dan Register.
- Dashboard konten sebagai ringkasan informasi tim.
- Halaman khusus untuk squad, jadwal, dan statistik performa.

## Isi Website

1. Halaman Landing
   File: index.html

   Halaman ini berfungsi sebagai pintu masuk utama. Isinya:
   - Hero section dan deskripsi singkat proyek.
   - Quick links ke halaman login, konten, fixtures, dan performance.
   - Navbar untuk navigasi ke semua halaman.

2. Halaman Login/Register
   File: pages/halaman-login-register.html

   Halaman autentikasi dengan tampilan tab. Isinya:
   - Form Sign In (email dan password).
   - Form Register dengan validasi sederhana.
   - Tombol Sign In dan Register.

3. Halaman Dashboard Konten
   File: pages/halaman-konten.html

   Halaman dashboard setelah login. Isinya:
   - Navbar untuk berpindah halaman.
   - Sidebar ringkas (berita, statistik, sejarah).
   - Kartu fitur dan artikel utama.

4. Halaman Squad
   File: pages/squad.html

   Menampilkan daftar pemain utama Arsenal musim 2025/2026, dikelompokkan per posisi.

5. Halaman Fixtures
   File: pages/fixtures.html

   Menampilkan jadwal pertandingan dan hasil terbaru dalam bentuk kartu fixture.

6. Halaman Performance
   File: pages/performance.html

   Menampilkan ringkasan statistik musim dan tabel klasemen.

7. File CSS dan JavaScript
   File: assets/css/style.css dan assets/js/scripts.js

   File ini menyimpan seluruh pengaturan tampilan tambahan di luar Bootstrap dan logika validasi form.

## Struktur File

```
PWEB_Bootstrap/
  index.html
  pages/
	 halaman-login-register.html
	 halaman-konten.html
	 squad.html
	 fixtures.html
	 performance.html
  assets/
	 css/
		style.css
	 js/
		scripts.js
	 img/
  README.md
```

## Cara Kerja Web

Alur webnya sederhana:

1. Pengguna membuka index.html.
2. Pengguna masuk ke halaman login/register.
3. JavaScript memvalidasi input login atau register.
4. Jika valid, pengguna diarahkan ke halaman dashboard.
5. Pengguna dapat berpindah halaman melalui navbar.

Karena proyek ini bersifat statis, autentikasi hanya simulasi dan belum terhubung ke backend.

## Detail Kode per File

index.html

- Navbar berisi link ke semua halaman utama.
- Hero section berisi ringkasan dan tombol menuju login.
- Quick links memudahkan akses cepat ke halaman lain.

pages/halaman-login-register.html

- Form Sign In memanggil fungsi `validateLogin`.
- Form Register memanggil fungsi `validateRegister`.
- Tab switch diatur oleh `switchTab` di file JavaScript.

pages/halaman-konten.html

- Konten utama berada di area `main` dan sidebar.
- Kartu fitur dan artikel ditampilkan dalam layout kolom Bootstrap.

pages/squad.html, pages/fixtures.html, pages/performance.html

- Masing-masing halaman punya navbar dan konten khusus sesuai judul halaman.
- Tidak ada proses dinamis, semua data bersifat statis.

assets/css/style.css

- Mengatur tipografi, warna, spacing, layout dashboard, dan halaman login.

assets/js/scripts.js

- Validasi sederhana login/register.
- Navigasi tab login/register.

## Teknologi yang Dipakai

- HTML5 untuk struktur halaman.
- Bootstrap 5.3.3 (CDN) untuk komponen dan layout.
- CSS custom untuk tampilan khusus.
- JavaScript (Vanilla JS) untuk validasi sederhana.
