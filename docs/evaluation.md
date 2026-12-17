# Evaluasi terkontrol MataCheck v0.22.0

Tujuan evaluasi adalah memeriksa alur, pemahaman batas simulasi, dan konsistensi catatan. Belum ada penetapan akurasi atau kelayakan klinis.

## Memilih format

| Format | Penggunaan | Isi |
| --- | --- | --- |
| TXT, cetak/PDF | Membaca kembali laporan | Termasuk usia bila diisi, waktu perangkat, jarak dan kondisi sesi |
| JSON | Pengolahan data per sesi | Objek dengan dua entri `eyes`, masing-masing memiliki daftar `trials` |
| CSV | Pengolahan tabel | UTF-8 dengan BOM, pemisah koma, dua baris ringkasan mata ditambah satu baris per respons |

Unduhan dibuat di browser. Satu ID acak 96 bit dibuat ketika sesi dimulai, tetap sama ketika laporan dibuka kembali, dan diganti pada sesi baru. ID menghubungkan berkas, bukan identitas orang. Jangan menganggap berkas sepenuhnya anonim. Jangan memasukkan data peserta ke repositori. Menghapus sesi tidak menghapus unduhan.

## Skema versi 1

JSON menggunakan camelCase dan CSV menggunakan snake_case. JSON menyimpan penghitung pengulangan di `resets`. CSV memuat `resets_display`, `resets_position`, dan `resets_correction`.

- Sesi memuat versi skema dan aplikasi, ID, tujuan simulasi, mode solo/helper, status complete/partial, jumlah respons, status pencocokan penggaris dan ada tidaknya catatan jarak.
- Setiap mata memuat sisi kanan/kiri, interupsi, jumlah pilihan arah, jawaban tidak terlihat, soal kosong dan kelengkapan. Lengkap berarti tiga respons. Angka ini tidak menyatakan jumlah jawaban benar.
- Setiap respons memuat nomor soal mulai 1 per mata, arah simbol, jawaban, milidetik aktif dan jumlah jeda. Waktu tidak tersedia berupa null di JSON atau sel kosong di CSV. Nol adalah nilai yang tercatat.
- Usia, tanggal dan jam, angka jarak, jenis koreksi, dimensi layar, data mentah penggaris, dan isian pemeriksaan awal tidak masuk JSON/CSV.

**Hindari hitung ganda.** Pilih `row_type=eye` untuk ringkasan satu mata. Pilih `row_type=trial` untuk respons. Jangan menjumlahkan kolom total yang diulang di setiap baris. Kunci respons adalah kombinasi `session_id`, `eye`, dan `trial`. Jangan menggabungkan unduhan berulang sebagai sesi berbeda.

## Pemeriksaan sebelum evaluasi

1. Gunakan data sintetis. Catat versi, perangkat, browser, mode dan bantuan yang diperlukan. Jangan mengisi nama atau kontak.
2. Hentikan sesi saat latihan, setelah empat jawaban, lalu selesaikan sesi lain. Harapkan 2, 6 dan 8 baris CSV tanpa judul kolom. JSON masing-masing memiliki 0, 4 dan 6 respons.
3. Bandingkan ID, arah, jawaban, waktu aktif dan jeda dengan laporan di layar. Periksa berkas TXT dan PDF secara terpisah. Ulangi pembukaan laporan dan pembuatan sesi baru.
4. Verifikasi bahwa sesi tanpa kalibrasi dan jarak tetap tercatat sebagai simulasi. Pengaturan tersebut opsional. Coba jeda, perubahan posisi dan interupsi. Pastikan respons yang dibuang tidak muncul.
5. Ikuti [panduan pengguna](usability-check.md) dan [prosedur perangkat](calibration-implementation-plan.md). Catat ketidaksesuaian serta bukti sebelum menyatakan lulus.

## Kriteria MVP yang masih perlu ditutup

| Kriteria | Bukti saat ini | Tindak lanjut |
| --- | --- | --- |
| Alur dua mata, sesi parsial, hapus sesi | Regresi Edge dan Node | Uji pengguna pada perangkat nyata |
| Pembatalan kalibrasi dan konsistensi ukuran | Geometri CSS dan simulasi perubahan tampilan | Uji penggaris, meteran dan lintas monitor |
| Laporan tanpa diagnosis dan resep | Pemeriksaan otomatis dan contoh cetak | Tinjauan profesional atas bahasa dan tindak lanjut |
| Privasi tanpa kamera | Penjaga API pada fixture | Audit Network dan storage di produksi. Penolakan izin belum berlaku selama kamera tidak digunakan |
| Protokol dan metode pengukuran | Belum disetujui | Tentukan populasi, stimulus, jarak, aturan berhenti dan interpretasi bersama profesional |
| Kesesuaian hasil terhadap pembanding | Belum ada studi | Rancang evaluasi terkontrol terpisah sebelum klaim akurasi |

Status ini tidak menyatakan kesiapan rilis klinis. Catat hasil aktual, versi dan tanggal evaluasi sebelum memperbarui status.
