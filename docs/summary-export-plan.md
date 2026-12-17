# Ringkasan portabel dan pemulihan kesiapan

## Ekspor terstruktur v0.22.0

TXT dan cetak tetap mengikuti laporan yang terlihat. JSON dan CSV memakai data yang dipilih dari sesi selesai atau dihentikan. Keduanya memiliki ID acak yang sama selama sesi tersebut. Lihat [skema dan pemeriksaan](evaluation.md). Bila ID tidak tersedia atau data bertentangan, aplikasi menonaktifkan ekspor terstruktur. TXT dan cetak tetap dapat digunakan.

## Catatan deskriptif v0.21.0

Satu respons menyimpan indeks mata, nomor soal, arah simbol saat dijawab, jawaban, durasi aktif dan jumlah jeda manual. Data hanya berada dalam sesi browser dan salinan yang dibuat pengguna. Perubahan urutan simbol setelahnya tidak boleh mengubah pasangan yang sudah dicatat.

- Jam monoton performance.now() dimulai saat DOM soal disiapkan. Durasi mencakup waktu perangkat, pembacaan instruksi, dan masukan pendamping. Waktu tidak disinkronkan dengan penyalaan piksel layar.
- Tiap jeda manual menutup interval aktif. Melanjutkan soal membuka interval berikutnya. Jumlah interval aktif dibulatkan ke milidetik terdekat setelah jawaban diterima. Nol milidetik dapat terjadi pada input otomatis atau resolusi jam terbatas. Waktu yang tidak tersedia dilabeli “Tidak tercatat”.
- Interupsi membuang respons dan penghitung waktu mata aktif. Catatan mata yang sudah selesai tetap ada. Perubahan kondisi yang menghapus progres juga menghapus durasi terkait.
- Pilihan arah dan “Tidak terlihat” sama-sama dihitung sebagai respons. Latihan dan soal yang belum dijawab tidak membuat baris. Jumlah respons dan durasi tidak dipakai untuk menghitung skor, menetapkan ambang, atau menyimpulkan kemampuan melihat.
- Ringkasan yang dibuka ulang dan TXT mempertahankan isi laporan yang sama. Pratinjau cetak menggunakan laporan tersebut. Penghapusan sesi tidak menghapus berkas yang sudah diunduh.

## Riwayat

Lingkup v0.8: implementasi FR-09 sebagai unduh teks UTF-8 dan cetak melalui dialog browser (termasuk simpan PDF bila tersedia). Gunakan isi ringkasan yang sama dengan layar; tidak menambah backend, identitas, skor, atau diagnosis. Ekspor hanya di ringkasan lengkap. File menyertakan batasan simulasi dan tidak ikut terhapus ketika sesi dihapus.

Perbaikan interupsi: pencocokan kalibrasi yang belum selesai harus diulang dari awal tanpa menaikkan hitungan gagal; latihan dan konfirmasi pergantian mata harus dikonfirmasi lagi setelah gangguan. Kalibrasi yang sudah selesai dan jawaban mata yang sudah selesai tetap dipertahankan. Saat kembali ke trial terputus, fokus ke tombol ulang tanpa otomatis melanjutkan.

Validasi: tes handler ekspor dengan Blob dan URL tiruan (isi, guard, cleanup, kegagalan), tes state interupsi, skenario DOM untuk kedua mode dan lima viewport. Layout cetak/PDF dan unduhan nyata perlu browser/manual; jangan menyatakan terverifikasi berdasarkan mock.

Tambahan demo: SVG E 5x5 pada ukuran tetap 120 CSS px, orientasi acak independen per trial. Jeda manual mempertahankan urutan; ulang setelah interupsi menghasilkan urutan baru (bisa kebetulan sama). Tidak ada penilaian benar/salah, perubahan ukuran adaptif atau klaim ketajaman.
