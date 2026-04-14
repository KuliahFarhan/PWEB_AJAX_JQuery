# PWEB Bootstrap - Arsenal Fan Page

Website statis bertema Arsenal FC untuk tugas PWEB, dibangun dengan Bootstrap 5.

## Ringkasan Proyek

Proyek ini berisi beberapa halaman terpisah yang saling terhubung:

- Halaman home sebagai entry point aplikasi.
- Halaman autentikasi (Sign In dan Register) dalam satu tampilan tab.
- Halaman konten/dashboard utama.
- Halaman squad, fixtures, dan performance.

Selain itu, kode sudah dirapikan dengan memindahkan CSS dan JavaScript inline ke file aset terpisah.

## Fitur Utama

- Integrasi alur Sign In dari halaman login ke halaman konten.
- Validasi form login dan register (simulasi) menggunakan JavaScript.
- Navigasi antar halaman yang konsisten melalui navbar.
- Styling terpusat pada satu file CSS utama.
- Struktur file sederhana dan mudah dikembangkan.

## Struktur File

```text
PWEB_Bootstrap/
├─ index.html
├─ halaman-login-register.html
├─ halaman-konten.html
├─ squad.html
├─ fixtures.html
├─ performance.html
├─ README.md
└─ assets/
	├─ css/
	│  └─ style.css
	├─ js/
	│  └─ scripts.js
	└─ img/
```

## Penjelasan Halaman

- index.html: halaman utama/landing page dan pusat navigasi.
- halaman-login-register.html: halaman autentikasi dengan tab Sign In dan Register.
- halaman-konten.html: dashboard konten setelah login.
- squad.html: daftar pemain Arsenal musim 2025/2026.
- fixtures.html: jadwal pertandingan dan hasil terbaru.
- performance.html: statistik performa tim.

## Alur Aplikasi

1. Pengguna membuka index.html atau langsung ke halaman-login-register.html.
2. Pengguna melakukan Sign In.
3. JavaScript memvalidasi input login.
4. Jika valid, pengguna diarahkan ke halaman-konten.html.
5. Pengguna dapat berpindah ke halaman lain melalui navbar.

## Teknologi

- HTML5
- CSS3
- JavaScript (Vanilla JS)
- Bootstrap 5.3.3 (CDN)

## Cara Menjalankan

1. Buka folder proyek PWEB_Bootstrap di VS Code.
2. Jalankan file index.html menggunakan browser atau Live Server.
3. Navigasikan ke halaman login/register, lalu coba alur Sign In.

## Catatan

- Validasi login/register pada proyek ini masih bersifat simulasi (belum terhubung backend/database).
