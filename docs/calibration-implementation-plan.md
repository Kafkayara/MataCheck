# Implementasi kalibrasi penggaris

Tujuan: implementasi bagian 5 spesifikasi protocol-and-calibration.md sebagai uji rekayasa opsional dalam Persiapan. Alur demo tetap tersedia tanpa penggaris dan tidak menjadi tes pengukuran. Tidak mengaktifkan jarak atau hasil klinis.

Arsitektur: model di public/calibration.js, tampilan di public/views.js, pengendali di public/app.js, tanpa dependensi baru; CSS di public/styles.css, preview dari generator yang ada. State kalibrasi tidak persisten.

- [x] Uji fungsi asli: dua panjang positif, toleransi konsistensi 2%, verifikasi dua sumbu 49–51 mm, gagal tiga kali, reset garis tidak menghapus penghitung.
- [x] Tambah subhalaman kalibrasi, slider dan kontrol +/-; endpoint SVG terukur, pengulangan dari panjang awal berbeda, konfirmasi dua sumbu, jalur kembali ke demo yang jelas.
- [x] Integrasikan status pada persiapan/ringkasan, guard saat kalibrasi belum selesai, hapus sesi dan pergantian mode.
- [x] Invalidasi snapshot saat resize/DPR/visualViewport/fullscreen/orientasi berubah, serta tombol manual perubahan layar; buang respons sesi bila kalibrasi berubah di tengah demo.
- [x] Perluas fixture DOM untuk kalibrasi berhasil/gagal/skip/reset dan perubahan tampilan; perbarui preview, jalankan npm test dan persiapan fixture.

Fokus review: layar sempit tidak memampatkan ukuran; nilai nonfinite ditolak; stale callback/input tidak mengisi sesi; penghitungan kegagalan tidak terhapus oleh Reset; status kalibrasi tidak menyiratkan hasil klinis. Pengukuran dengan penggaris fisik dan eksekusi browser tetap bukti terpisah.

## Uji fisik v0.19.0

**BELUM DIUJI.** Salin [templat CSV](calibration-log-template.csv) ke luar repositori. Isi satu baris per percobaan. Pakai alias perangkat tanpa nomor seri, identitas peserta, atau data kesehatan. Biarkan kolom yang tidak tersedia kosong. Jangan mengganti data yang hilang dengan nol.

1. Catat browser, layar, skala sistem, zoom awal, dan orientasi. Pilih mode sebelum membuka penggaris. Siapkan penggaris fisik dengan skala milimeter.
2. Sejajarkan pusat tanda kiri dengan angka nol. Atur jarak antarpusat ke 10 cm. Ulangi dari panjang awal berbeda. Bila tidak muat, catat kendala dan gunakan layar lebih besar.
3. Minta penguji kedua membaca garis horizontal dan vertikal secara bergantian. Masukkan bacaan aktual. Catat juga percobaan yang ditolak. Galat bertanda tiap sumbu adalah bacaan dalam mm dikurangi 50 mm. Jangan mengubah bacaan agar diterima.
4. Setelah berhasil, salin panjang CSS, selisih relatif, dan skala dari catatan layar. Bandingkan dengan ringkasan dan unduhan TXT. Tidak ada riwayat otomatis antarperangkat.
5. Uji perubahan zoom, orientasi, layar penuh, dan perpindahan monitor satu per satu sebelum sesi berakhir. Catat apakah aplikasi membatalkan kalibrasi dan meminta ulang persiapan. Bila monitor berubah tanpa sinyal browser, gunakan tombol perubahan tampilan manual.
6. Ulangi pada beberapa layar dan pengaturan zoom. Bandingkan hasil pengulangan pada kondisi yang sama dan galat tiap sumbu antarperangkat. Skala piksel CSS/mm dapat berbeda antarperangkat.

Toleransi saat ini berasal dari [protokol rekayasa](protocol-and-calibration.md). Hasil otomatis tercatat di [verifikasi](verification.md). Pengujian ini tidak menetapkan ketajaman penglihatan.

## Pratinjau E v0.20.0

Setelah verifikasi dua sumbu, renderer SVG yang sama digunakan untuk memeriksa geometri pada acuan penggaris 50 mm. Sisi yang diminta dalam piksel CSS adalah 50 dikalikan skala rata-rata sesi. Browser melaporkan persegi pembatas yang dirender melalui getBoundingClientRect(). Empat rotasi menggunakan pusat yang sama. Jika ruang tidak mencukupi, pratinjau tidak ditampilkan. Pengukuran fisik tetap manual.

Catatan hanya menyimpan orientasi dan dimensi pratinjau terakhir dalam memori sesi. Lewati kalibrasi, ubah tampilan sebelum akhir sesi, atau hapus sesi untuk membuang data pratinjau. Respons demo tetap terpisah. Integrasi ukuran berbasis jarak dan sudut untuk tiap mata menunggu profil yang ditinjau profesional serta bukti uji perangkat.
