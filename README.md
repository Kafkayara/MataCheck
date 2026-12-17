# MataCheck — panduan serah-terima

Dokumen ini membantu kontributor baru melanjutkan repo setelah dipindah atau dibuka dari akun lain. Baca seluruh bagian sebelum mengubah perilaku aplikasi. Sumber kebutuhan utama adalah `PRD.pdf` v0.1; status teknis terbaru ada di `docs/prd-status.md` dan perbandingan sumber di `docs/prd-comparison.md`.

## Ringkasan proyek

MataCheck adalah prototipe simulasi penglihatan terpandu berbahasa Indonesia, untuk mode sendiri atau dengan pendamping. Ini **bukan pemeriksaan klinis**. Aplikasi tidak menghasilkan ketajaman standar, diagnosis, nilai SPH/CYL/AXIS, ukuran kacamata, atau resep.

Tujuan akhir PRD adalah alur skrining terstruktur, hasil per mata, pemeriksaan kondisi sesi, penjelasan batas hasil, dan tindak lanjut. Pengukuran refraksi dari rumah adalah visi jangka panjang yang memerlukan metode tervalidasi dan evaluasi profesional. Proyek saat ini masih prototipe alur. Kalibrasi hanya mengatur ukuran contoh E pada halaman penggaris. Demo per mata memakai ukuran tetap dan tidak menghitung penglihatan.

## Mulai lokal

Gunakan Node.js 24. Dependensi eksternal tidak diperlukan.

```sh
npm start
```

Buka http://127.0.0.1:4173. Untuk preview offline, buka `MataCheck-Preview.html`.

Sumber aplikasi berada di `public/`. Setelah mengubah sumber, bangun preview dan jalankan tes:

```sh
npm run build:preview
npm test
npm run test:browser:prepare
npm run test:browser
```

Preview dihasilkan otomatis. Jangan mengedit `MataCheck-Preview.html` langsung. Browser test menjalankan Chrome/Chromium pada lima viewport. Atur `MATACHECK_BROWSER` bila executable tidak terdeteksi. `test:browser:prepare` hanya menyiapkan fixture; perintah itu tidak menjalankan browser. Bila Chrome lokal gagal, buka `tests/artifacts/browser-test.html` dan periksa kelima laporan.

## Peta repo

- `public/`: HTML, CSS, dan JavaScript aplikasi.
- `tests/`: tes model, input, ekspor, privasi, dan fixture browser.
- `scripts/build-preview.cjs`: generator preview offline.
- `MataCheck-Preview.html`: keluaran generator yang dilacak Git.
- `docs/prd-status.md`: pemetaan kebutuhan PRD dan kekurangan aktif.
- `docs/prd-comparison.md`: perbandingan PRD asli, implementasi, dan keputusan prototipe.
- `docs/protocol-and-calibration.md`: usulan protokol rekayasa; bukan protokol klinis disetujui.
- `docs/usability-check.md`: skenario penerimaan manual, tabel hasil, dan panduan uji pengguna.
- `docs/verification.md`: bukti tes historis dan batas bukti.
- `docs/opencode-review.md`: evaluasi laporan OpenCode dan tindak lanjutnya.
- `.github/workflows/checks.yml`: CI kode dan browser.

## Perilaku prototipe

- Alur: pemeriksaan awal, Persiapan, latihan, mata kanan, mata kiri, ringkasan.
- Pemeriksaan awal mencatat usia opsional dan kondisi kacamata/lensa kontak. Usia tidak menentukan kelayakan klinis. Jawaban keluhan “Ya/tidak yakin” menghentikan sesi dan mengunci alur sampai sesi baru.
- Mode sendiri memakai panah, `N` untuk “Tidak terlihat”, dan `P` untuk jeda. Mode pendamping memakai tombol layar.
- Demo memakai simbol E SVG tetap 120 CSS px dan tiga respons per mata. Ini keputusan prototipe, bukan parameter PRD yang disetujui.
- Kalibrasi penggaris dan catatan jarak bersifat opsional untuk demo. Ambang kalibrasi yang ada adalah toleransi rekayasa, bukan validasi klinis.
- Interupsi, perubahan tampilan, posisi, atau koreksi dapat membatalkan kesiapan dan respons sesuai aturan di aplikasi. Respons yang dibuang tidak muncul di ringkasan.
- Catatan sesi memisahkan Pengamatan, Kualitas sesi, Makna catatan, dan Tindak lanjut. Sesi parsial diberi peringatan dan tidak menghasilkan kesimpulan.
- TXT dan cetak/PDF memakai isi ringkasan lengkap. CSV dan JSON tidak memuat usia, tanggal, jam, nilai jarak atau data mentah kalibrasi.
- Data sesi hanya berada di memori tab. Refresh, tutup tab, atau sesi baru menghapus data. File yang sudah diunduh tetap ada.

## Aturan kerja penting

1. Baca `docs/prd-status.md`, `docs/prd-comparison.md`, dan bagian terkait di `docs/verification.md` sebelum memilih pekerjaan.
2. Perlakukan `PRD.pdf` sebagai sumber kebutuhan. Dokumen protokol dan catatan progres berisi keputusan rekayasa yang tidak otomatis menjadi persyaratan PRD.
3. Jangan mengarang usia kelayakan, populasi, jarak target, tingkat ukuran, jumlah trial, aturan berhenti, ambang hasil, skor ketajaman, diagnosis, atau resep. Parameter tersebut belum ditetapkan atau perlu tinjauan profesional.
4. Jangan menganggap kelulusan unit test, fixture browser, atau CI sebagai validasi fisik atau klinis.
5. Pertahankan batas privasi: tanpa unggah jawaban, analitik, kamera aktif, atau penyimpanan sesi persisten tanpa perubahan kebutuhan dan tinjauan yang jelas.
6. Jangan menimpa perubahan lokal yang sudah ada. Periksa `git status` dan diff sebelum mengedit. Jangan commit/push tanpa instruksi pemilik proyek.
7. Setelah mengubah `public/`, jalankan `npm run build:preview`, `npm test`, dan `npm run test:browser:prepare`. Jalankan `npm run test:browser` bila lingkungan mendukung, lalu laporkan bila browser gagal diluncurkan.
8. Perbarui `docs/prd-status.md` dan `docs/verification.md` jika status kebutuhan atau bukti berubah. Pertahankan label **BELUM DIUJI** untuk uji fisik/manual yang belum dilakukan.

## Keadaan kerja terakhir yang tercatat

Versi lokal **v0.22.0** melanjutkan commit `d6f7859`. Pada ringkasan, pilih **Unduh CSV** atau **Unduh JSON** untuk data evaluasi dengan ID acak per sesi. Baca [panduan evaluasi dan kriteria MVP](docs/evaluation.md) sebelum menggabungkan data. ID dapat menghubungkan beberapa berkas dari satu sesi. Simpan hasil di luar repositori. Catatan per mata memisahkan pilihan arah, jawaban **Tidak terlihat**, dan soal yang belum dijawab. Setiap respons memuat arah simbol, jawaban, waktu aktif dalam milidetik, dan jumlah jeda manual bila ada. Catatan parsial hanya memuat respons yang diterima. Data ini ikut dalam ekspor TXT dan tampilan cetak.

Waktu aktif dihitung sejak aplikasi menyiapkan simbol hingga menerima jawaban, dikurangi jeda manual. Waktu mencakup penggunaan perangkat dan masukan pendamping. Durasi serta jumlah jawaban tidak menilai ketajaman penglihatan. Rincian ada di [panduan catatan sesi](docs/summary-export-plan.md).

Pilih mode dan buka **Cocokkan dengan penggaris**. Setelah dua pencocokan dan verifikasi kedua sumbu, gunakan **Putar 90°** untuk memeriksa contoh E. Target 50 mm memakai acuan penggaris yang sudah ada. Laporan dan TXT memisahkan ukuran contoh yang diminta dan dirender dari ukuran demo. Jika tampilan berubah, ulangi kalibrasi.

Latihan dan demo per mata tetap 120 piksel CSS. Respons ditolak bila SVG hilang, ukurannya berubah, atau keluar dari bidang simbol. Belum ada profil sudut, jarak, atau tingkat ukuran yang disetujui untuk pengukuran. Pengujian antarperangkat dengan penggaris masih diperlukan.

Lihat [panduan kalibrasi](docs/calibration-implementation-plan.md) dan [templat pencatatan](docs/calibration-log-template.csv). Simpan salinan hasil pengujian di luar repositori.

Skrip klasik dimuat berurutan dengan atribut `defer`. `session.js` memuat status awal, validasi input, dan aturan navigasi. `calibration.js` menangani model penggaris. `stimulus.js` menghasilkan simbol, panduan mata, dan catatan respons. `evaluation.js` memeriksa dan menyusun ekspor terstruktur. `views.js` memuat template layar. `app.js` menghubungkan DOM, interaksi, dan siklus sesi. Saat menambah aset, periksa urutan di `public/index.html`, server lokal, pembuat preview, dan tes deployment.

Edge lokal lulus 814 pemeriksaan pada masing-masing dari lima ukuran layar (4.070 total). Lihat `docs/verification.md` untuk batas pengujian. CI dan deployment versi ini belum diverifikasi.

Tiga PDF sintetis dari Edge headless sudah diperiksa. Kalibrasi penggaris pada perangkat nyata, meteran, dialog unduh/cetak interaktif, audit Network/storage produksi, keyboard fisik, dan uji pengguna tetap **BELUM DIUJI** menurut bukti yang tersedia saat serah-terima.

## Pekerjaan berikutnya

Gunakan `docs/prd-status.md` sebagai antrean. Pekerjaan teknis yang tidak menunggu keputusan klinis boleh dilanjutkan. Contohnya: perkuat aksesibilitas dan penguncian alur, validasi input, konsistensi ekspor, serta tes regresi. Pekerjaan ukuran stimulus, target jarak, aturan penilaian, hasil standar, dan kamera memerlukan keputusan produk/profesional terlebih dahulu.

Untuk uji pengguna dan pemeriksaan perangkat, ikuti `docs/usability-check.md`. Jangan tandai hasil manual atau fisik sebagai lulus sebelum penguji mencatat hasil dan bukti.

## Proyek dan deployment

Repo GitHub: https://github.com/Kafkayara/MataCheck

URL yang tercatat: https://matacheck.vercel.app

CI sukses tidak membuktikan deployment produksi memakai commit terbaru. Verifikasi commit deployment secara terpisah sebelum membuat klaim tentang situs live.
