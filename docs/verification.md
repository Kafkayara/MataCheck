# Verifikasi MataCheck

## v0.22.0 | 17 Desember 2026

- Basis d6f7859. Build preview, npm test, persiapan fixture dan git diff --check lulus. Server 127.0.0.1 mengirim delapan aset sesuai sumber. Chrome lokal keluar dengan kode 2147483651 sebelum skenario berjalan.
- Edge headless lulus 814 assertion masing-masing pada 1366x768, 768x1024, 375x812, 320x568 dan 812x375 (4.070 total). Penjaga privasi dan pemuatan ulang sesi parsial lulus.
- Tes Node mencakup 0 sampai 6 respons, pergantian ID, kegagalan pembangkit ID, data tidak konsisten, kolom yang dikecualikan dan waktu kosong vs nol. Fixture menangkap isi Blob TXT/JSON/CSV dan membandingkannya dengan laporan. Dialog penyimpanan tidak dijalankan.
- Edge headless mencetak tiga PDF A4 dari sesi sintetis dengan 0, 4 dan 6 respons. Ekstraksi teks mengonfirmasi jumlah baris waktu aktif dan ketiadaan tombol unduh. Keenam halaman diperiksa secara visual. Tiap contoh memuat pengamatan di halaman pertama dan kualitas serta batasan di halaman kedua.
- BELUM DIUJI dengan peserta, pembaca layar, penggaris fisik, dialog unduhan dan pencetakan interaktif atau perangkat lain. Produksi, CI dan validasi klinis belum diverifikasi.

## v0.21.0 | 17 Desember 2026

- Basis bab74c5. Build preview, npm test, persiapan fixture dan git diff --check lulus. Chrome lokal berhenti dengan kode 2147483651 sebelum menjalankan skenario.
- Edge headless meluluskan 684 assertion masing-masing pada 1366x768, 768x1024, 375x812, 320x568, dan 812x375 (3.420 total). Pemeriksaan privasi dan pemuatan ulang sesi parsial lulus.
- Tes Node dengan jam simulasi memeriksa dua jeda, waktu nol, jam hilang atau mundur, pembersihan saat interupsi, dan perbedaan jawaban Tidak terlihat dengan soal kosong. Tes browser mencakup laporan 6, 4 dan 0 respons, status per mata, detail waktu aktif, ekspor TXT dan pembukaan ulang laporan.
- Tangkapan layar laporan sintetis empat respons diperiksa di Edge. Durasi sintetis hanya menunjukkan perilaku pencatatan. Pengujian pengguna, waktu pada perangkat nyata, PDF tersimpan, validasi klinis, CI dan produksi belum diverifikasi.

## v0.20.0 | 17 Desember 2026

- Basis 949fc5a. Build preview, npm test, persiapan fixture dan git diff --check lulus. Chrome lokal keluar dengan kode 2147483651 sebelum menjalankan skenario.
- Edge headless lulus 656 assertion per viewport (1366x768, 768x1024, 375x812, 320x568, 812x375), total 3.280. Pemeriksaan API privasi dan pemuatan ulang sesi parsial lulus.
- Skenario baru mencakup empat arah pratinjau, penolakan ruang terlalu sempit, fokus tombol putar, invalidasi, ukuran demo yang berubah, pemisahan catatan dan ekspor TXT. Tes Node mencakup SVG hilang, terpotong dan skala tidak sah.
- Pada tangkapan layar dengan viewport tetap, dua pencocokan sintetis 380 piksel CSS menghasilkan contoh 190 x 190 piksel CSS. Perubahan viewport Edge dari 670x645 ke 700x740 memicu kalibrasi ulang. Kedua observasi hanya menguji perilaku browser.
- **BELUM DIUJI** dengan penggaris fisik lintas perangkat, pengguna, pembaca layar dan PDF nyata. CI dan produksi belum diverifikasi. Tidak ada metode pengukuran klinis yang diaktifkan.

## v0.19.0 | 17 Desember 2026

- Basis lokal a019df6. Build preview, npm test, persiapan fixture dan git diff --check lulus. Chrome lokal keluar dengan kode 2147483651 sebelum menjalankan skenario.
- Edge headless lulus 622 assertion di masing-masing viewport 1366x768, 768x1024, 375x812, 320x568 dan 812x375 (3.110 total). Pemeriksaan privasi dan pemuatan ulang sesi parsial lulus.
- Fixture memeriksa geometri SVG dalam piksel CSS, garis terlalu lebar, fokus, pergantian sumbu, interupsi saat verifikasi, laporan dan ekspor TXT, serta batas percobaan lintas mode. Tes Node mensimulasikan perubahan DPR, zoom visual, orientasi, area layar, viewport, dan layar penuh. Tangkapan layar diperiksa untuk pencocokan dan garis vertikal.
- **BELUM DIUJI** dengan penggaris fisik, zoom dan rotasi perangkat nyata, beberapa monitor, pengguna, pembaca layar, serta PDF tersimpan. CI dan deployment belum diverifikasi. Tidak ada klaim validasi fisik atau klinis.

## v0.18.0 | 17 Desember 2026

- Basis lokal 3e2343c. Build preview, npm test, persiapan fixture dan git diff --check lulus. Chrome lokal keluar dengan kode 2147483651 sebelum skenario berjalan.
- Microsoft Edge headless meluluskan 592 assertion per viewport (1366x768, 768x1024, 375x812, 320x568, 812x375), total 2.960. Pemeriksaan API privasi dan pemuatan ulang sesi parsial lulus di kelima viewport.
- Tambahan pengujian meliputi judul halaman, progres, penjelasan tombol terkunci, validitas serta posisi input usia, panduan mode, ukuran tombol arah, dan visibilitas simbol bersama tombol pada awal kedua mata. Simbol demo tetap 120 piksel CSS.
- Inspeksi tangkapan layar lokal mencakup beranda desktop dan seluler, pemeriksaan awal, persiapan, dan demo mata kanan. BELUM DIUJI dengan pengguna, perangkat fisik, pembaca layar, dialog cetak, atau PDF nyata. CI dan deployment produksi belum diverifikasi.

## v0.17.0 | 17 Desember 2026

- Basis lokal 922358f, Node.js 24.15.0. Build preview, npm test, persiapan fixture, dan git diff --check lulus. Server lokal mengirim ketujuh aset public/ dengan isi sesuai sumber dan jenis MIME yang sesuai.
- Chrome lokal berhenti dengan kode 2147483651 sebelum skenario berjalan. Microsoft Edge headless lulus 578 assertion per viewport (1366x768, 768x1024, 375x812, 320x568, 812x375), total 2.890. Pemeriksaan API privasi dan pemuatan ulang sesi parsial lulus di kelima viewport.
- Regresi baru mencakup latihan benar lalu salah lalu benar, konfirmasi ulang kesiapan setelah kalibrasi dibatalkan, serta penolakan urutan skrip yang salah oleh pembuat preview.
- Fixture menggunakan preview mandiri. Perangkat fisik, usability, PDF nyata, CI dan produksi versi ini BELUM DIUJI. Belum ada validasi klinis.

## Edit jarak, pergantian mata, dan buka ulang ringkasan — 24 November 2026

- Baseline `19222cb`. Membuka editor jarak menampilkan nilai tersimpan dan mempertahankan progres. Simpan yang tidak valid, batal, atau kembali ke pemeriksaan awal tidak mengubah catatan. Menyimpan jarak atau memilih lanjut tanpa catatan tetap membuang progres sesuai aturan posisi. Interupsi saat mengedit masih meminta ketiga konfirmasi ulang.
- Setelah interupsi saat pergantian mata, tombol lanjut dikunci, konfirmasi dikosongkan, dan status menjelaskan cara melanjutkan. Fokus kembali ke konfirmasi saat jendela aktif. Respons mata kanan dipertahankan.
- Ringkasan lengkap dan parsial dapat dibuka ulang dari beranda dengan isi dan waktu semula. Hapus sesi tersedia dari beranda saat ada ringkasan. Mulai baru, hapus, dan muat ulang tetap menghapus data sesi dari aplikasi.
- `npm run build:preview`, `npm test`, dan `npm run test:browser` lulus. Chrome headless di luar sandbox menjalankan 573 asersi pada masing-masing dari lima ukuran layar (2.865 total), ditambah pemeriksaan privasi dan muat ulang sesi parsial. Chrome di dalam sandbox gagal diluncurkan dengan exit `2147483651`.
- Uji fisik, file unduhan aktual, dialog cetak/PDF, dan evaluasi klinis tetap BELUM DIUJI.

## Proteksi tombol jeda dari keyboard ditahan — 24 November 2026

- Baseline `fee0927`; README.md sudah memiliki perubahan lokal dan tidak diubah dalam pekerjaan ini.
- Guard keyboard sebelumnya hanya mencegah pengulangan native pada tombol jawaban. Saat fokus berada pada Jeda/Lanjutkan/Ulangi mata ini, Enter yang ditahan dapat mengaktifkan tombol kembali, termasuk setelah fokus dipulihkan dari interupsi.
- Guard yang sama kini mencakup tombol tersebut sebelum pemeriksaan mode, sehingga berlaku pada mode sendiri maupun pendamping. Penekanan baru tetap memakai aktivasi native browser.
- Regresi gagal sebelum perbaikan dengan `Held activation must not resume or restart through the pause button`, lalu lulus. Tes mencakup kedua mode, kondisi interupsi/noninterupsi, Enter/Spasi/Spacebar, dan penekanan baru. Fixture DOM memeriksa pembatalan default pengulangan keyboard saat jeda dan setelah interupsi.
- `npm run build:preview`, `npm test`, dan `npm run test:browser:prepare` lulus. `npm run test:browser` gagal meluncurkan browser dengan exit `2147483651`; tidak ada klaim skenario browser terbaru lulus. Jalankan CI setelah push.
- Keyboard fisik, uji perangkat, dan validasi klinis tetap BELUM DIUJI. Parameter simulasi tidak berubah.

## Penguncian sesi lengkap — 20 November 2026

- Baseline `ce45d5f465d5c3f067bff36fe3349b0c855fb39a` terkonfirmasi sukses pada [CI run 44556767780](https://github.com/Kafkayara/MataCheck/actions/runs/44556767780). Working tree bersih sebelum perubahan.
- Tes membuktikan guard sesi lengkap masih menerima rute pemeriksaan awal/persiapan/trial. Rute tersebut kini ditolak setelah waktu selesai tercatat; ringkasan dan beranda tetap tersedia. Sesi parsial juga tidak dapat kembali mengedit pemeriksaan awal. Reset sesi baru membuka alur dengan data kosong.
- Tes tambahan membuktikan kembali ke beranda lalu invalidasi layar dapat membuang respons dari sesi selesai. Invalidasi kini mempertahankan catatan yang sudah berakhir di semua halaman, bukan hanya saat ringkasan sedang tampil.
- Kedua regresi gagal sebelum perbaikan lalu lulus. `npm test`, build preview, `npm run test:browser:prepare`, dan `git diff --check` lulus. Cakupan meliputi penguncian navigasi, retensi respons/waktu, reset sesi, serta invalidasi setelah beranda. Fixture browser memeriksa artikel ringkasan tetap sama setelah navigasi ditolak; fixture terbaru belum dieksekusi dan memerlukan CI setelah push.
- Uji fisik tetap BELUM DIUJI. Tidak ada perubahan parameter pengukuran, skor atau klaim klinis.

## Interupsi saat mengisi jarak — 19 November 2026

- Baseline `be6d482`; working tree bersih saat pemeriksaan awal. Tes regresi membuktikan ketiga konfirmasi editor jarak sebelumnya tetap tercentang setelah interupsi jendela.
- Handler interupsi bersama untuk blur/visibilitychange kini mengosongkan ketiga konfirmasi pada editor aktif, mempertahankan angka yang diketik dan menjelaskan langkah pemeriksaan ulang. Validasi simpan yang sudah ada menolak penyimpanan sampai seluruh konfirmasi diperbarui. Interupsi di luar editor tidak menghapus jarak tersimpan.
- Tes awal gagal pada `Interrupted distance editor retained confirmation: distance-measured`, kemudian lulus. Tes mencakup retensi input, penolakan simpan, interupsi berulang, simpan setelah konfirmasi ulang, dan retensi jarak tersimpan. `npm test`, build preview, `npm run test:browser:prepare`, serta `git diff --check` lulus.
- Fixture browser menambahkan jalur blur saat editor aktif dan pemeriksaan bahwa lanjut tetap terkunci sampai simpan berhasil. Fixture terbaru belum dieksekusi pada browser; perlu CI setelah push. Uji fisik tetap BELUM DIUJI; tidak ada parameter klinis baru.

## Validasi format pembacaan penggaris — 18 November 2026

- Baseline `25cc68920de14a5185ce73facd1ba48880b99211` memiliki [CI run 44261019560](https://github.com/Kafkayara/MataCheck/actions/runs/44261019560) berstatus sukses. Working tree bersih saat pekerjaan dimulai.
- Reproduksi kode membuktikan `0x32` sebelumnya diterima sebagai 50 mm oleh konversi `Number`. Input eksponen `5e1`, biner dan oktal juga dapat melewati batas angka. Verifikasi kini menerima desimal biasa dengan koma/titik saja, memberi pesan format yang jelas, dan menolak tipe non-string/non-number pada model. Tidak ada perubahan toleransi atau kebijakan penghitung kegagalan.
- Tes regresi awal gagal pada `Non-decimal ruler reading accepted: 0x32`, kemudian lulus. Cakupan kedua sumbu meliputi notasi non-desimal, tanda plus, satuan, pemisah salah, null/undefined/objek/array, serta desimal valid, whitespace, leading zero dan angka langsung. Nilai tidak sah tidak menghasilkan skala atau pembacaan tersimpan.
- `npm test`, build preview, `npm run test:browser:prepare`, dan `git diff --check` lulus. Fixture browser memeriksa error format dan pengulangan kalibrasi. Fixture baru belum dieksekusi; perlu CI setelah push. Uji penggaris fisik tetap BELUM DIUJI, tanpa klaim validasi klinis.

## Tindak lanjut OpenCode: interupsi latihan — 18 November 2026

- Baseline laporan cocok dengan HEAD `11ccd7e689ff5b5c73b2c2de51616b6aeeb3eaa6`. [CI run 44232655254](https://github.com/Kafkayara/MataCheck/actions/runs/44232655254) sukses; log job `134561182669` mengonfirmasi 496 assertion pada masing-masing lima viewport, pemeriksa privasi dan reload PASS. Ini tidak mencakup perubahan lokal berikut.
- [Pemeriksaan setiap temuan](opencode-review.md) menemukan kurangnya penjelasan saat latihan dibatalkan oleh blur. Pesan interupsi dan pemulihan fokus kini ditambahkan, tanpa melemahkan prasyarat latihan. Kegagalan klik Kanan normal tidak terkonfirmasi; handler aktual membuka lanjut, lalu interupsi dapat menguncinya kembali.
- Tes regresi mula-mula gagal pada alasan interupsi yang hilang, kemudian lulus. `npm test`, build preview, `npm run test:browser:prepare`, dan `git diff --check` lulus. `npm run test:browser` gagal meluncurkan Chrome dengan `Browser exit 2147483651; signal null`; tidak ada hasil DOM baru. Fixture menambah pesan, fokus, jawaban salah dan ulang latihan benar.
- Seluruh uji fisik dan PDF nyata tetap BELUM DIUJI. Tidak ada perubahan parameter klinis atau klaim validasi.

## Detail kondisi kalibrasi pada catatan sesi — 18 November 2026

- GitHub mengonfirmasi [run 44223022584](https://github.com/Kafkayara/MataCheck/actions/runs/44223022584) selesai dengan `success` untuk commit baseline `94e1b6be0803376fe52818cc3df5b4d1ce0bb53e`. Ini bukti perubahan pemeriksaan awal yang telah dipush, bukan perubahan lokal berikut.
- Pembacaan verifikasi horizontal/vertikal yang diterima kini disimpan dalam memori kalibrasi dan ditampilkan bersama ringkasan/TXT/cetakan. Sumbernya dinyatakan sebagai pembacaan pengguna, dengan acuan 50 mm yang sudah ada; tidak ada parameter klinis baru. Nilai tidak tersedia ditulis demikian, bukan diisi angka tebakan. Kegagalan, skip dan invalidasi tampilan menghapus pembacaan lama. Sesi baru menghapus seluruh kalibrasi seperti sebelumnya.
- Tes regresi mula-mula gagal karena pembacaan belum disimpan. Setelah implementasi, `npm test` lulus: nilai dua sumbu, desimal koma/titik, kegagalan, status kedaluwarsa/skip/pending, metadata tidak lengkap atau tidak sah, dan penghapusan saat invalidasi. Preview diperbarui; `npm run test:browser:prepare` dan `git diff --check` lulus.
- Fixture browser ditambah untuk ringkasan/ekspor kalibrasi ulang dengan nilai berbeda, serta ekspor parsial tanpa pembacaan setelah skip. Fixture terbaru belum dieksekusi; perlu CI setelah push. Tidak ada dialog PDF/unduhan nyata atau pengukuran fisik yang diklaim lulus. Uji manual tetap BELUM DIUJI.

## Penghentian pemeriksaan awal — 18 November 2026

- Baseline `182ab84`. FR-02 kini menghentikan sesi ketika jawaban keluhan Ya/tidak yakin dipilih: respons dan arah simbol dibuang, latihan/kesiapan dibatalkan, input pemeriksaan awal dikunci, dan seluruh rute berikutnya termasuk ringkasan/ekspor ditolak. Memulai sesi baru menghapus penguncian sekaligus seluruh isian. Tiga contoh keluhan berasal dari PRD bagian 4, bukan daftar klinis lengkap baru.
- Tes baru terlebih dahulu gagal karena perilaku penghentian belum tersedia, kemudian lulus. `npm test` lulus, termasuk penghapusan respons, penolakan navigasi setelah jawaban diubah, penghentian berulang dan reset. Preview dibangun ulang; `npm run test:browser:prepare` dan `git diff --check` lulus.
- Fixture browser menambahkan pemeriksaan input terkunci, fokus penjelasan, upaya mengganti jawaban, dan sesi baru. Fixture ini belum dieksekusi pada browser; kegagalan peluncuran Chrome lokal telah tercatat pada pengerjaan sebelumnya, bukan hasil assertion skenario ini. CI setelah push masih diperlukan. Uji manual tetap BELUM DIUJI.

## Pertanyaan usia sesuai PRD bagian 5 — 18 November 2026

- Baseline `67ba90e`. Implementasi menambahkan usia tahun penuh pada pemeriksaan awal, opsional untuk demo dan tanpa ambang kelayakan. Input bukan bilangan bulat nonnegatif atau melebihi representasi integer tepat JavaScript ditolak sebagai format data, bukan kriteria klinis. Isian kosong tetap diperbolehkan.
- Usia bertahan saat kembali ke pemeriksaan awal atau memilih mode. Nilai masuk ringkasan dan ekspor artikel, termasuk catatan parsial; tidak dicatat bila kosong. Reset sesi membersihkan nilai, teks input dan error. Tidak ada penyimpanan persisten, analitik, atau skor baru.
- Tes baru terlebih dahulu gagal karena perilaku usia belum tersedia, lalu lulus setelah implementasi. `npm test` lulus termasuk input kosong/nol, integer, leading zero, desimal, negatif, eksponen, input berbahaya, overflow, guard keluhan/persetujuan, ringkasan terkunci, dan reset. Preview dibangun ulang. Fixture memeriksa kesalahan format tidak dapat dilewati, retensi navigasi/mode, ringkasan, ekspor dan reset.
- `npm run test:browser:prepare` lulus. Percobaan `npm run test:browser` gagal meluncurkan Chrome (`Browser exit 2147483651; signal null`), bukan laporan assertion DOM. Browser perubahan ini belum terverifikasi; perlu CI setelah push. Uji manual tetap BELUM DIUJI. `git diff --check` lulus.

## Penyelarasan pemeriksaan awal dengan PRD asli — 18 November 2026

- Seluruh enam halaman PRD v0.1 dibaca; [perbandingan sumber dan implementasi](prd-comparison.md) mencatat kebutuhan wajib, fitur tambahan, usulan stack, serta keputusan prototipe yang tidak berasal dari PRD. FR-02 tetap sebagian.
- Catatan kacamata/lensa kontak kini tersedia sejak pemeriksaan awal. Pilihan mode pertama mempertahankannya; pergantian mode berikutnya tetap mereset. Kontrol tidak melewati guard keluhan/persetujuan. Pilihan di Persiapan, invalidasi respons, ekspor dan hapus sesi tetap menggunakan state yang sama.
- Tes baru `tests/correction-check.cjs` terlebih dahulu gagal pada `Screening must record optical correction`, lalu lulus setelah perubahan. `npm test` lulus seluruhnya; preview dibangun ulang dan pemeriksaan kesesuaian sumber lulus. Fixture browser ditambah untuk urutan kontrol, guard, retensi mode pertama dan kembali dari Persiapan.
- `npm run test:browser` berhasil menjalankan tahap prepare, tetapi Chrome headless keluar dengan `Browser exit 2147483651; signal null` sebelum menghasilkan laporan DOM. Tidak ada PASS browser baru yang diklaim. CI commit `354499c` tidak mencakup perubahan ini; perlu CI setelah pengguna commit/push. `git diff --check` lulus.
- Pemeriksaan manual tambahan: pada pemeriksaan awal pilih lensa kontak sebelum memilih mode, pastikan Lanjut tetap terkunci tanpa kondisi/persetujuan; pilih mode pertama dan pastikan pilihan bertahan. Ubah menjadi kacamata di Persiapan, kembali ke pemeriksaan awal dan pastikan sama. Mulai sesi baru dan pastikan kembali Tidak dicatat. Semua pemeriksaan fisik tetap BELUM DIUJI.

## Persiapan uji penerimaan manual — 18 November 2026

- [Panduan uji](usability-check.md) diperbarui untuk v0.16.0: sesi lengkap kedua mode, berhenti parsial, file TXT/PDF nyata, penggaris/meteran dan perubahan layar, serta hapus sesi/refresh. Setiap varian memiliki langkah, hasil yang diharapkan, kolom status dan bukti. Seluruh 16 baris manual masih **BELUM DIUJI**; belum ada hasil fisik dari pengguna.
- `npm test`, `npm run test:browser:prepare`, dan `git diff --check` lulus saat penyusunan. Prepare hanya menyiapkan fixture. Browser lokal, dialog unduh/cetak, file PDF nyata dan pengukuran fisik tidak dijalankan pada pekerjaan ini; mouse/keyboard pengguna tidak diambil alih.
- Baseline lokal adalah `2f46402`; perubahan sejak commit CI `354499c` sampai baseline hanya dokumentasi. Bukti browser yang tercatat di bawah tetap merujuk kode/skenario yang sama, bukan hasil manual baru. Perubahan kali ini hanya panduan dan catatan verifikasi; tidak ada parameter klinis atau perilaku aplikasi baru.

## Konfirmasi CI v0.16.0 dan ekspor — 18 November 2026

Prioritas dari PRD adalah mengonfirmasi skenario browser terbaru sebelum menambah perilaku prototipe. Pemeriksaan read-only GitHub mengonfirmasi commit lokal `354499cbeccdad1eb93d7c39fbe4569194835920` telah lulus [run 43917525148](https://github.com/Kafkayara/MataCheck/actions/runs/43917525148), dijalankan pada 17 November 2026 pukul 00:21 UTC+07:00. Catatan historis “belum dieksekusi” di bawah merekam keadaan saat perubahan dibuat; hasil ini menutup kekurangan bukti untuk v0.16.0 dan tambahan ekspor tersebut.

- [Log job 133475591638](https://github.com/Kafkayara/MataCheck/actions/runs/43917525148/job/133475591638) menunjukkan 438 assertion lulus pada masing-masing viewport 1366 × 768, 768 × 1024, 375 × 812, 320 × 568, dan 812 × 375 (2.190 total). Kelima laporan juga memuat `privacy API guards PASS` dan `reload after partial session PASS`.
- Langkah tes kode, browser Chrome, serta penyimpanan artefak berhasil. SHA run sama dengan HEAD lokal; tidak ada perubahan terlacak saat pemeriksaan awal. Diff commit terakhir memastikan skenario isi ekspor lengkap (kedua mode, 6 respons) dan parsial (4 serta 0 respons) termasuk dalam commit yang diuji.
- Pemeriksaan lokal pada 18 November: `npm test` dan `npm run test:browser:prepare` lulus. Prepare hanya membuat fixture; browser lokal tidak dijalankan ulang. Bukti eksekusi browser berasal dari CI di atas.
- Tindak lanjut ini hanya memperbarui README, status PRD dan bukti verifikasi; tidak mengubah kode produksi, skenario, preview, versi atau parameter prototipe.

Pekerjaan berikutnya: uji pengguna, unduhan yang benar-benar tersimpan, dialog cetak dan layout PDF, keyboard fisik, inspeksi Network/storage produksi, serta pengukuran kalibrasi dua sumbu pada perangkat nyata. Gunakan [panduan uji pengguna](usability-check.md) dan [protokol](protocol-and-calibration.md). Kelulusan fixture tidak membuktikan deployment terbaru, ukuran fisik, akurasi klinis, diagnosis atau resep. Parameter pengukuran tetap menunggu peninjauan profesional.

## Rilis kalibrasi dan lanjutan interupsi — 16 November 2026

- Commit 72d248a88322c064d44478b9954d954c0c423b00 terverifikasi di produksi Vercel READY.
- GitHub Actions https://github.com/Kafkayara/MataCheck/actions/runs/43679337465 lulus: 241 assertions pada masing-masing lima viewport (1.205 total), ditambah reload after partial session PASS. Ini fixture browser, bukan bukti ukuran milimeter pada perangkat fisik.
- Lanjutan v0.7.1 lokal: blur/halaman tersembunyi saat demo mengosongkan respons mata aktif, menyembunyikan simbol, dan memerlukan tombol Ulangi mata ini. P tidak melewati konfirmasi. Mata yang sudah selesai dipertahankan bila kalibrasi tetap berlaku.
- Jeda manual tanpa meninggalkan halaman mempertahankan progres demo sebelumnya; kebijakan jeda pengukuran klinis belum diaktifkan. Perubahan kalibrasi tetap menghapus kedua mata.
- Tes model interupsi, keyboard, dan pemeriksaan kode lulus. Fixture diperluas untuk interupsi kedua mata. Belum ada hasil browser v0.7.1; hasil CI di atas hanya untuk 72d248a. Belum dipush/deploy.

## v0.7.0 lokal — kalibrasi penggaris

- Subhalaman Persiapan menyediakan dua pencocokan 100 mm, konsistensi maksimal 2%, verifikasi horizontal/vertikal 49–51 mm, dan batas tiga kegagalan. Sesi dapat memilih demo tanpa kalibrasi secara eksplisit.
- Ukuran endpoint SVG diukur dari DOM. Garis yang tidak muat tidak boleh dikonfirmasi; tidak memakai CSS cm sebagai milimeter fisik. Reset garis mempertahankan kegagalan dan membuka kembali jalur kalibrasi setelah skip tidak melewati blokir.
- Snapshot DPR/viewport/scale/orientasi/fullscreen memicu invalidasi. Perubahan selama demo menghapus respons kedua mata dan latihan. Pergantian monitor tanpa perubahan sinyal tetap keterbatasan; tersedia tombol manual.
- npm test lulus: model perhitungan, input nonfinite, verifikasi dua sumbu, blokir, guard dan invalidasi state. Fixture mencakup alur berhasil/gagal/skip serta pengulangan tanpa konfirmasi kiri kedua.
- npm run test:browser:prepare lulus. npm run test:browser gagal meluncurkan Chrome lokal (exit 2147483651); belum ada PASS DOM v0.7.0 atau bukti pengukuran penggaris fisik. CI lama tidak mencakup perubahan ini.
- Simbol demo dan ringkasan tidak menggunakan faktor kalibrasi untuk hasil penglihatan. Tidak ada jarak klinis, skor standar, kamera, penyimpanan persisten atau unggah jawaban yang ditambahkan.

## Tindak lanjut pengguna — konfirmasi mata kiri dan outline judul

- Masukan pengguna: langkah pergantian dan persiapan mata kiri terasa berulang; kotak fokus judul mengganggu tampilan.
- Pergantian mata dan demo mata kiri kini berbagi langkah 5 dari 6. Setelah checkbox kesiapan dan tombol Mulai demo mata kiri, sesi langsung aktif tanpa halaman konfirmasi kedua. Prasyarat kanan selesai dan konfirmasi pergantian tetap wajib.
- Outline hanya di h1 dihapus. Fokus programatik judul tetap dipertahankan; outline focus-visible tombol, input, dan summary tetap ada.
- Uji regresi transisi mula-mula gagal pada ready=false; setelah perbaikan lulus, termasuk respons kiri kosong dan respons kanan tetap utuh. npm test lulus dan preview diperbarui.
- Fixture kedua mode diperbarui untuk alur baru, enam langkah, serta outline judul. Eksekusi browser/inspeksi visual perubahan ini belum terverifikasi dan belum dideploy. Hasil 870 pemeriksaan lama tidak mencakup perubahan ini.

## Tambahan skenario reload — belum dieksekusi di browser

- Fixture kini memulai sesi sendiri, memasukkan satu respons, lalu mengganti dokumen iframe dengan aplikasi bersih. Pemeriksaan mengharuskan beranda awal, persetujuan/kondisi kosong, dan tombol Lanjut terkunci.
- Skenario baru berjalan setelah 174 assertions lama pada masing-masing viewport; kegagalan setup atau reload dilaporkan FAIL. Bukti 870 assertions pada commit 8557db9 di bawah tidak mencakup tambahan ini.
- npm test, pembuatan fixture, sintaks JavaScript hasil generator, dan git diff --check lulus. Eksekusi browser skenario reload masih menunggu CI atau percobaan manual; refresh URL produksi, inspeksi visual, dan keyboard fisik belum diuji.
- Panduan usability-check.md disederhanakan menjadi sesi 10 menit dengan satu teman, format catatan anonim, serta daftar pemeriksaan manual. Belum ada peserta atau temuan pengguna yang diklaim.

## Browser CI terverifikasi — 15 November 2026

- Commit 8557db9dc4ea84c3a21dd23f5684de1f9e437fd5: seluruh job berhasil pada https://github.com/Kafkayara/MataCheck/actions/runs/43620238930.
- Log job 132524085159 mengonfirmasi PASS 174 assertions per viewport: 1366 x 768, 768 x 1024, 375 x 812, 320 x 568, dan 812 x 375. Total 870 assertions, mencakup kedua mode, prasyarat, keluhan, isian, kedua mata, jeda, fokus DOM, reset, dan overflow.
- Tes kode serta penyimpanan artefak browser-evidence juga berhasil. Kegagalan Solo practice failed pada run sebelumnya terselesaikan setelah target KeyboardEvent fixture diperbaiki.
- Ini eksekusi Chrome pada fixture preview di GitHub Actions, bukan pengujian interaksi langsung pada domain produksi atau perangkat fisik. Input keyboard fixture tetap sintetis.
- Saat diperiksa, domain produksi masih menunjuk deployment READY commit f3e9ddb. Perbandingan git memastikan public/ dan MataCheck-Preview.html identik dengan 8557db9; perubahan terakhir hanya tes dan dokumentasi.
- Masih perlu inspeksi visual manual, keyboard fisik seluruh alur, refresh di tengah sesi, reduced motion, dan uji pengguna nyata. Tidak ada validasi klinis.

Catatan bertanggal sebelumnya di bawah merupakan riwayat; status browser tertunda di sana telah digantikan hasil CI ini.

## Perbaikan fixture keyboard — 15 November 2026

- GitHub run 43619340822 untuk commit f3e9ddb: pemeriksaan kode PASS, browser FAIL setelah 153 assertions dengan pesan Solo practice failed. Bukti: https://github.com/Kafkayara/MataCheck/actions/runs/43619340822/job/132521232480
- Vercel mengonfirmasi commit yang sama READY pada domain produksi. CI gagal tidak memblokir deployment otomatis.
- Penelusuran kode: fixture mengirim KeyboardEvent langsung ke document. Handler menggunakan e.target.matches untuk melindungi kontrol formulir; document bukan elemen dan tidak mempunyai matches. Ini kesalahan simulasi input, bukan bukti keyboard pengguna gagal.
- Fixture diperbaiki agar keydown/keyup berasal dari document.activeElement, mengikuti perubahan fokus seperti input nyata. Uji regresi browser-input-check.cjs memeriksa target, bubbling, perubahan fokus dan tombol ditahan.
- Perubahan ini hanya menyentuh pengujian dan dokumentasi. Hasil browser lengkap setelah perbaikan masih menunggu eksekusi CI; pemeriksaan Node tidak menggantikannya.


## Lanjutan 15 November 2026 — status terbaru

- Pemeriksaan sesi sebelumnya mencocokkan commit lokal, GitHub, dan produksi pada 953c970, CI lulus dan deployment READY. Ini catatan hasil sesi sebelumnya; akses remote belum diperiksa ulang dalam retry ini.
- Retry lokal: npm test PASS. npm run test:browser berhasil menyiapkan fixture tetapi Chrome keluar dengan kode 2147483651 sebelum laporan tersedia. Tidak ada klaim PASS browser v0.6.2.
- Runner baru mewajibkan lima laporan viewport PASS, menyimpan stdout/stderr, dan menghapus bukti lama sebelum percobaan baru agar laporan PASS lama tidak terbawa setelah crash.
- Workflow lokal menjalankan browser serta mengunggah bukti. Belum dipush/dijalankan di GitHub; CI lama hanya menyiapkan fixture.
- Dokumen arah produk dan panduan uji pengguna diperbarui. Belum ada uji pengguna nyata atau validasi klinis baru.
- Masih tertunda: browser otomatis yang berhasil, inspeksi visual laptop/layar sempit, keyboard manual seluruh alur, refresh, reduced motion, dan pemeriksaan perangkat fisik.

Bagian di bawah adalah riwayat; pernyataan belum dipush/deploy merujuk waktu masing-masing catatan dibuat.


## v0.6.2 lokal - tindak lanjut audit OpenCode

- audit-report.md dibaca dan dipertahankan tanpa perubahan. Laporan eksternal bukan hasil pengujian mandiri asisten.
- Temuan validasi Lanjut bertentangan dengan tabel PASS dan keterangan "sudah benar". Tidak dianggap bug terbukti.
- Fokus kontrol sudah memiliki outline; namun h1:focus sebelumnya outline:none. Kini fokus judul terlihat, outline kontrol ditebalkan dengan pemisah warna latar.
- Tombol arah sudah memiliki min-height 72px dan lebar grid 72px pada aturan akhir; tidak dibesarkan tanpa bukti kebutuhan.
- Batasan simulasi diperjelas di beranda. Bantuan Tidak terlihat selalu tampil dan terhubung melalui aria-describedby. Tombol kembali pada ringkasan dipindah ke urutan pertama seperti halaman lain.
- Catatan per mata diberi batas kartu dan pemisah respons. Teks penutup dipersingkat tanpa klaim medis.
- npm test, sinkronisasi preview, persiapan fixture, dan git diff --check lulus. Pengujian visual laptop/layar sempit v0.6.2 belum dijalankan karena alat browser tidak tersedia; persiapan fixture tidak dihitung sebagai lulus browser.
- Belum dipush/deploy. Prioritas berikutnya: periksa fokus, bantuan, dan kartu ringkasan pada 1366x768, 375x812, 320x568.


## v0.6.1 lokal - posisi ilustrasi mata

- Menindaklanjuti screenshot pengguna: mata kiri selalu di kiri layar dan mata kanan selalu di kanan, dengan status terbuka mengikuti mata yang sedang didemokan.
- Panduan yang sama ditambahkan pada jeda pergantian ke mata kiri. Dua kolom dipertahankan pada layar sempit agar arti posisi tidak berubah menjadi atas/bawah.
- Pengujian fungsi asli memeriksa urutan, status, SVG terbuka/tertutup, dan penggunaan panduan pada tahap pergantian.
- Fixture browser menambahkan pemeriksaan posisi kedua kartu pada lima viewport. Belum ada laporan eksekusi browser untuk perubahan ini; hasil persiapan fixture bukan hasil browser.
- Belum dipush/deploy. Label teks tetap tersedia sebagai pelengkap aksesibilitas.


## v0.6 lokal - mode sendiri

- Mode solo/helper wajib sebelum latihan; pergantian mode membersihkan kesiapan, latihan dan jawaban. Instruksi serta ringkasan mengikuti mode.
- npm test lulus, termasuk pengujian handler keyboard asli dalam VM: pemetaan arah/N/P, tombol ditahan, jeda, konfirmasi, input form dan isolasi mode pendamping. Ini pengujian kode, bukan browser.
- Preview sinkron dari public/. Fixture browser diperluas untuk mode sendiri, reset dan pergantian mode; sintaks/persiapan fixture lulus.
- Pengujian browser v0.6 belum dijalankan; alat kontrol browser tidak tersedia pada sesi ini. Crash browser v0.5 dicatat di bawah dan tidak dianggap hasil v0.6. Belum dipush/deploy.


## v0.5 lokal - 14 November 2026

- Workspace aktif dan uji tulis/baca/hapus file sementara berhasil. Working tree awal bersih.
- Latihan arah E wajib sebelum mata kanan; jeda pergantian wajib dikonfirmasi sebelum mata kiri. Slider contoh dihapus, peran dijelaskan, panduan mata diberi ilustrasi SVG lokal, ringkasan menampilkan enam jawaban tanpa skor.
- npm test: PASS sintaks, encoding, guard termasuk latihan/pergantian, regresi generator, konfigurasi deployment, dan sinkronisasi preview. git diff --check: PASS.
- npm run test:browser:prepare: PASS persiapan fixture; bukan eksekusi browser. Skenario diperbarui untuk latihan, pergantian mata, rincian respons, dan reset latihan.
- Chrome headless berhenti dengan exit -2147483645; Edge headless berhenti dengan exit -1073741819. Tidak ada laporan assertions yang dihasilkan. Penyebab crash belum teridentifikasi. Pengujian browser/visual v0.5 masih tertunda; hasil v0.4 di bawah tidak membuktikan v0.5 lulus.
- Belum dipush atau dideploy; produksi tetap commit 93f9148 (v0.4).


## Status produksi terbaru - 14 November 2026

- URL: https://matacheck.vercel.app.
- Project: matacheck (`prj_flqjexVQseX0wYZZUlboCwHalq4m`), team `dkydk263-3162s-projects`.
- Deployment `dpl_5JKz6PECKVqnnoqxSeTrmiyjH3LM`: READY, target production, commit `93f9148aa874a7455b72e01853f275b15c439661`, alias tanpa error.
- Deteksi awal framework Node diganti menjadi Other (null), output public, build/install command kosong. Tidak ada perubahan sumber aplikasi atau penambahan dependency.
- GitHub Actions run https://github.com/Kafkayara/MataCheck/actions/runs/43566614922: completed/success untuk commit yang sama. Author dan committer commit adalah Kafkayara.
- Browser pada URL produksi berhasil menjalankan pemeriksaan awal, penghentian cabang keluhan, persiapan, konfirmasi kedua mata, tiga respons per mata, ringkasan 3/3 dan 3/3 tanpa hasil klinis, serta reset ke beranda.
- Saat jeda, seluruh jawaban nonaktif dan simbol disembunyikan. Fokus terlihat pada tombol lanjutkan; setelah respons fokus kembali ke tombol jawaban. Refresh setelah reset tetap menampilkan beranda; ini bukan uji refresh di tengah sesi aktif.
- Pemeriksaan HTTP melalui konektor Vercel: /, /app.js, /styles.css berstatus 200 dengan tipe konten sesuai. /package.json berstatus 404.
- Respons HTML memiliki CSP sesuai vercel.json, Permissions-Policy menonaktifkan kamera/mikrofon/geolokasi, Referrer-Policy no-referrer, dan X-Content-Type-Options nosniff.
- Batasan: uji viewport sempit online, keyboard manual penuh, reduced motion, tutup tab, dan ponsel fisik belum diverifikasi. Hasil 565 pemeriksaan viewport di bawah adalah fixture lokal. Tidak ada validasi klinis.

Bagian berikut menyimpan riwayat pemeriksaan sebelum deployment; status produksi di atas menggantikan catatan lama yang menyatakan belum deploy atau CI belum dijalankan.

Pembaruan: 14 November 2026. Workspace: C:\Users\Kafka\Documents\MataCheck.

## Bukti lokal

- Workspace aktif serta kemampuan membuat, membaca, dan menghapus file sementara telah diverifikasi.
- Versi awal package.json: 0.3.0. Kandidat v0.4 dibandingkan sebelum mengambil perubahan.
- HTML, CSS, server dan vercel.json identik dengan kandidat. Tidak ada penggantian framework atau dependency runtime.
- Uji regresi navigasi sebelum perbaikan gagal: `Invalid screen accepted: -1`. Setelah guard v0.4 diterapkan, uji tersebut lulus.
- `npm run build:preview`: berhasil menghasilkan ulang preview dari public/.
- `npm test`: PASS untuk sintaks/struktur, encoding sumber, prasyarat navigasi, serta sinkronisasi preview.
- `node --check tests/browser-scenario.js`: PASS sintaks.
- `npm run test:browser:prepare`: berhasil membuat fixture, tetapi bukan bukti eksekusi browser.

## Pengujian browser v0.4

Fixture dijalankan di Chrome lokal. Laporan kelima viewport dibaca melalui accessibility tree browser: masing-masing PASS 113 assertions (565 pemeriksaan total).

| Viewport iframe | Hasil |
| --- | --- |
| 1366 x 768 | PASS 113 |
| 768 x 1024 | PASS 113 |
| 375 x 812 | PASS 113 |
| 320 x 568 | PASS 113 |
| 812 x 375 | PASS 113 |

Pengujian meliputi halaman tidak valid, prasyarat, cabang keluhan, isian saat kembali, kedua mata, jeda, pemulihan fokus DOM, reset, dan overflow pada setiap tahap. Ini pengujian viewport browser, bukan perangkat ponsel fisik.

Preview SHA-256 yang diuji: `20527d2e9c7d24fcf15702d81c7d917149577d169d61641da5bb5ed3a201ca05`. Hash diperiksa kembali pada 14 November dan tidak berubah. `npm test` juga dijalankan ulang dan lulus pada 14 November.

Uji manual tambahan: Tab menempatkan fokus di tombol Mulai simulasi dengan outline terlihat pada screenshot; Enter membuka pemeriksaan awal. Tampilan beranda desktop diperiksa secara visual.

Hambatan awal: browser bawaan gagal membuka localhost (ERR_CONNECTION_TIMED_OUT), dan akses Chrome sempat terhenti. Setelah Chrome dapat diakses, pengujian di atas berhasil dilakukan memakai file lokal. Hasil ini tidak didasarkan pada pengujian v0.3.

Masih perlu: pengujian keyboard manual seluruh alur, refresh/tutup tab, reduced motion pada browser, inspeksi visual seluruh layar, perangkat mobile fisik, CSP dan halaman yang benar-benar dihosting.

## GitHub dan deployment

- Repository tujuan diberikan pengguna: https://github.com/Kafkayara/MataCheck.
- `git ls-remote` gagal: getaddrinfo() thread failed to start. Percobaan HTTPS Node juga gagal: ENOTFOUND github.com.
- `git credential-manager github list` gagal: Access is denied. Tidak ada credential/token yang ditampilkan atau diminta.
- `git init -b main` berhasil, tetapi `git remote add origin` ditolak karena .git/config tidak dapat ditulis oleh lingkungan ini.
- Git juga menolak pembuatan `.git/index.lock`, sehingga staging/commit lokal terblokir.
- Plugin GitHub telah tersambung ke Kafkayara dan metadata repository menunjukkan pengguna memiliki izin push/admin. Namun percobaan membuat file melalui integrasi ditolak 403 `Resource not accessible by integration`. Izin akun pengguna dan izin integrasi berbeda.
- Pengguna kemudian melakukan push manual. Commit lokal dan GitHub main sama: `8b0d472e1645fb0c2c934c4b6e781ca42e4a7f98`, pesan `commit pertama`. Working tree bersih saat pemeriksaan awal lanjutan.
- Commit pertama tidak memiliki parent. Author dan committer GitHub sama-sama terhubung ke Kafkayara; tidak ada trailer Co-authored-by.
- Struktur remote berisi 19 file sumber/dokumentasi/config yang sama dengan commit lokal; tests/artifacts dan credential tidak ikut terlacak.
- Akun/tim dan project Vercel belum diverifikasi. Belum ada URL deployment yang diklaim online.

## Pemeriksaan pra-deployment tambahan (14 November)

- Uji regresi generator pada direktori sementara mula-mula gagal: hilangnya tag stylesheet masih menghasilkan exit 0. Generator kini menolak anchor CSS/JS/body yang hilang atau berulang sebelum menulis preview.
- `npm test` setelah perbaikan: PASS seluruh pemeriksaan, termasuk preview mandiri, sumber berubah membuat --check gagal tanpa menulis file, template tidak lengkap ditolak, serta outputDirectory dan header keamanan Vercel.
- `npm run test:browser:prepare`: PASS pembuatan fixture dan pemeriksaan sintaks skenario. Perintah ini tidak menjalankan browser.
- `git diff --check`: PASS. Tidak ada perubahan public/ atau preview aplikasi, sehingga hasil browser di atas masih merujuk artefak yang sama.
- Workflow GitHub checks ditambahkan secara lokal. Belum dipush atau dijalankan di GitHub; tidak ada klaim CI lulus.
- Pemeriksaan konfigurasi header tidak menggantikan pemeriksaan header HTTP setelah deployment.

## Riwayat

Dokumentasi v0.3 menyebut uji browser desktop pada lebar 1070 lulus. Itu catatan versi lama, bukan bukti untuk versi saat ini. Tidak ada validasi klinis dalam seluruh pengujian perangkat lunak ini.

## v0.7.2 - ringkasan dan kualitas sesi

- Empat bagian ringkasan mengikuti bagian 9 spesifikasi protokol; belum menampilkan skor penglihatan.
- Penghitung interupsi per mata tidak bertambah lagi selama status interrupted aktif; tidak menghitung jeda manual. Direset oleh clear/restart/perubahan mode, dipertahankan selama kalibrasi ulang dalam sesi yang sama.
- npm test dan npm run test:browser:prepare lulus. Unit test memeriksa deduplikasi sinyal dan isolasi penghitung per mata.
- Skenario browser menambahkan pemeriksaan empat bagian, jumlah interupsi, dan penghitung kosong setelah restart. Skenario ini baru disiapkan, belum dieksekusi; layout dan interaksi browser versi ini belum terverifikasi.

## v0.8.0 - catatan portabel, stimulus demo, dan pemulihan

Baseline: commit `612f1ad0ede2ecb71ee5af66252a56fb734663c0` (v0.7.2), GitHub Actions run [43740282560](https://github.com/Kafkayara/MataCheck/actions/runs/43740282560) sukses. Log job 132891715020 menunjukkan 259 assertion pada masing-masing lima viewport (1295 total), ditambah reload setelah sesi parsial pada tiap viewport. Bukti ini hanya untuk baseline, bukan perubahan v0.8.0 yang belum dipush.

Validasi lokal v0.8.0:
- `npm test`: lulus, termasuk guard ekspor, isi Blob dari teks laporan, cleanup URL, kegagalan ekspor/cetak, geometri E dan pengacakan, serta kalibrasi/latihan/pergantian mata setelah interupsi.
- `npm run test:browser:prepare`: lulus. Fixture menambahkan wiring unduh/cetak dengan mock, pemulihan fokus, visibilitychange, konfirmasi ulang, dan kestabilan simbol saat jeda.
- Percobaan browser alternatif Microsoft Edge gagal diluncurkan (exit 3221225477). Tidak ada hasil DOM v0.8.0 yang diklaim lulus. File laporan lama dibersihkan oleh runner.
- `git diff --check`: lulus; peringatan normalisasi CRLF bukan kegagalan.

Pemeriksaan manual sesudah push:
1. Selesaikan kedua mata; unduh teks. Cocokkan enam respons, kualitas, makna, tindak lanjut dan peringatan simulasi dengan layar. Cek teks Indonesia terbaca.
2. Pilih Cetak / simpan PDF. Pastikan tombol/navigasi tidak tercetak, tidak ada isi terpotong, dan keterangan simulasi tetap terlihat. Batalkan dialog sekali dan pastikan sesi tidak berubah. Penyimpanan PDF bergantung pada fasilitas browser.
3. Mulai sesi baru, cocokkan garis pertama, pindah tab, kembali: harus mengulang garis pertama tanpa menambah kegagalan. Kalibrasi yang sudah selesai tidak dibatalkan hanya karena pindah tab.
4. Setelah latihan berhasil atau konfirmasi pergantian mata dicentang, pindah tab: kesiapan harus diminta lagi, jawaban mata kanan tetap ada.
5. Saat menjawab, pindah tab dan kembali: simbol hilang, tombol ulang mendapat fokus, P tidak melanjutkan. Ulang memulai dari respons pertama. Urutan acak bisa kebetulan sama; itu bukan bukti pengacakan gagal.
6. Hapus sesi dan periksa bahwa respons lama tidak kembali. File yang sudah diunduh tetap di perangkat, sesuai keterangan UI.

Batas produk tetap: SVG 120 CSS px belum menggunakan kalibrasi fisik; tiga respons bukan protokol ketajaman; tidak ada skor/resep/diagnosis. Jarak dan penilaian memerlukan protokol yang ditinjau sebelum diaktifkan sebagai pengukuran.

## v0.9.0 - catatan jarak manual

`npm test`, `npm run test:browser:prepare`, dan pemeriksaan diff lulus. Tes state mencakup angka desimal koma/titik, input kosong/nol/negatif/overflow/format salah, tiga konfirmasi, guard latihan selama edit, reset kedua mata saat perubahan posisi/edit, lewati jarak, serta penghapusan jarak saat kalibrasi invalid. Fixture DOM menambahkan simpan jarak, kemunculan di ringkasan, reset sesi dan kembali ke persiapan setelah posisi berubah. Fixture terbaru belum dieksekusi di browser; pembatasan browser lokal v0.8.0 tetap berlaku.

Uji manual tambahan: pilih mode, simpan jarak 150,5 cm setelah ketiga konfirmasi, selesaikan demo dan cocokkan ringkasan/unduhan. Pada sesi berikutnya selesaikan kanan lalu pilih Posisi peserta berubah; jangan sampai dapat langsung melanjutkan kiri dengan catatan kanan lama. Periksa lewati jarak tetap memungkinkan demo setelah persiapan. Ini pemeriksaan alur software, bukan validasi jarak nyata atau penglihatan.

Review terpisah v0.8.0 sempat memeriksa ekspor, transisi, SVG dan print selector tanpa menemukan regresi konkret, tetapi proses review berhenti karena batas layanan sebelum laporan akhir. v0.9.0 diperiksa secara lokal, tanpa klaim review independen selesai.

## v0.10.0 - kondisi kacamata/lensa kontak dan dokumentasi

Baseline v0.9 commit `15c42b7` lulus [run 43741308481](https://github.com/Kafkayara/MataCheck/actions/runs/43741308481): 307 assertion per viewport, lima viewport (1535 total), ditambah reload setelah sesi parsial. Ini memverifikasi skenario DOM v0.9, bukan dialog unduh/cetak nyata atau pengukuran fisik.

Pilihan kacamata/lensa kontak sekarang dicatat di Persiapan dan ringkasan. Nilai berbeda membuang respons serta latihan; nilai sama mempertahankan progres. Tombol perubahan saat sesi menghapus kedua mata bahkan jika pilihan sebelumnya Tidak dicatat, lalu kembali ke Persiapan. Kalibrasi dan jarak dipertahankan. Sesi baru dan perubahan mode membersihkan catatan koreksi.

Tes lokal dan persiapan fixture lulus. Tes correction-check mencakup nilai tidak dikenal, pilihan sama, reset kedua mata, kondisi tidak dicatat, fokus kontrol dan retensi jarak/kalibrasi. Skenario browser ditambah pemeriksaan catatan pada ringkasan, reset sesi, serta perubahan setelah kanan selesai. Browser v0.10.0 belum dieksekusi; perlu CI setelah push.

Uji manual: pilih kacamata, selesaikan kanan, laporkan perubahan, pilih kondisi baru dan pastikan latihan serta kanan diulang sebelum kiri. Catatan ringkasan/unduhan harus menampilkan kondisi terbaru saja. README telah disusun ulang menjadi panduan kondisi saat ini.

## v0.11.0 - berhenti lebih awal dan reset sesi

Baseline v0.10 commit 918aee6 lulus [run 43742378573](https://github.com/Kafkayara/MataCheck/actions/runs/43742378573): 319 assertion per viewport (1595 total), ditambah reload setelah sesi parsial pada kelima viewport.

Sesi dapat diakhiri dari latihan, persiapan mata, demo atau pergantian mata. Hanya respons yang sudah diberikan ditampilkan. Ringkasan parsial diberi peringatan belum lengkap; progress enam langkah tidak ditampilkan sebagai selesai. Ekspor/cetak membawa peringatan tersebut. Sesi diakhiri tidak dapat dilanjutkan. Reset sesi kini dipakai bersama oleh Hapus sesi, Ulangi simulasi dan Mulai simulasi dari beranda agar data lama tidak ikut terbawa.

Tes lokal lulus; fixture browser siap, belum dieksekusi untuk v0.11.0. Tes state menguji stop pada keempat tahap, retensi respons parsial, penguncian sesi, invalidasi kalibrasi sebelum stop, dan reset seluruh data. Tes ekspor memeriksa peringatan parsial ikut dalam teks. Skenario browser mencakup kanan selesai/kiri satu respons, stop saat latihan tanpa respons, serta sesi baru melalui beranda. Uji manual berikutnya: pastikan ringkasan parsial dan PDF tidak menyatakan kedua mata selesai.

## v0.12.0 - tanggal catatan sesuai FR-09

Baseline v0.11 commit 080ff72 lulus [run 43742924420](https://github.com/Kafkayara/MataCheck/actions/runs/43742924420): 350 assertion pada masing-masing lima viewport (1750 total), ditambah reload setelah sesi parsial.

Waktu mulai dicatat ketika membuka sesi baru, waktu akhir ketika masuk ringkasan selesai atau parsial. Ringkasan menampilkan zona waktu perangkat serta versi aplikasi; unduhan/cetakan memakai isi yang sama. Tidak ada sinkronisasi jam server. Reset membersihkan kedua timestamp. Pemetaan PRD diperbarui dalam prd-status.md berdasarkan pembacaan ulang PRD v0.1.

npm test dan test:browser:prepare lulus. Tes jam tiruan memeriksa waktu akhir tetap saat ringkasan dibuka ulang, waktu berhenti parsial, reset, fallback tanggal, serta versi kode sesuai package.json. Skenario browser memeriksa timestamp valid, keterangan jam perangkat, tanggal tidak berubah saat ekspor, dan label Dihentikan pada sesi parsial. Browser v0.12.0 belum dieksekusi; tunggu CI setelah push. Uji manual tambahan: cocokkan tanggal/zona waktu pada ringkasan, file teks dan cetakan dengan jam perangkat.

## v0.13.0 - persiapan dan input jawaban

Baseline v0.12 commit 83217cd lulus [run 43743270253](https://github.com/Kafkayara/MataCheck/actions/runs/43743270253): 354 assertion per viewport (1770 total), ditambah reload setelah sesi parsial.

Tombol lanjut Persiapan dipindahkan setelah seluruh pengaturan. Status menjelaskan prasyarat yang belum selesai. Handler jawaban kini memeriksa nilai, keterpasangan tombol pada DOM, kesiapan, jeda dan batas trial. Klik pointer berulang dalam 300 ms serta detail multi-click diabaikan; pengulangan native Enter/Spasi pada tombol jawaban dicegah. Batas 300 ms adalah pilihan UX, bukan batas klinis; dapat mengabaikan klik sengaja yang sangat cepat dan perlu uji penggunaan nyata.

npm test dan test:browser:prepare lulus. Unit test memeriksa klik berulang, tombol lama, respons tidak dikenal, jeda, aktivasi keyboard serta status persiapan. Fixture menambah urutan tombol lanjut, pesan editor jarak, klik detail 1/2 berulang dan pencegahan Enter ditahan. Browser versi ini belum dieksekusi. Setelah push, periksa CI dan coba klik ganda/tahan Enter dengan perangkat nyata. Tidak ada perubahan aturan pengukuran atau skor.

## v0.14.0 - alasan pengulangan persiapan

Baseline v0.13 commit 5b542fa lulus [run 43743614595](https://github.com/Kafkayara/MataCheck/actions/runs/43743614595).

Ringkasan menampilkan penghitung perubahan tampilan/kalibrasi, posisi/jarak dan kacamata/lensa kontak yang membuang respons. Perubahan tanpa respons tidak dihitung. Penghitung dipertahankan melewati persiapan ulang, tetapi dibersihkan oleh sesi baru/hapus/perubahan mode. Catatan ini tidak menyimpan respons yang dibuang dan tidak menjadi skor kualitas klinis. Ekspor/cetak memakai isi ringkasan yang sama.

npm test dan test:browser:prepare lulus. Tes terhubung ke handler aktual untuk memeriksa reset kalibrasi berulang tanpa respons, edit jarak, koreksi yang sebelumnya tidak dicatat, serta penghapusan penghitung saat reset sesi. Fixture browser memeriksa alasan di ringkasan setelah invalidasi layar dan perubahan koreksi/posisi, juga tidak bocornya respons lama. Browser v0.14.0 belum dieksekusi; CI setelah push tetap diperlukan.

## v0.15.0 - pasangan simbol dan respons

Baseline v0.14 commit 7389449 lulus [run 43909663565](https://github.com/Kafkayara/MataCheck/actions/runs/43909663565).

Ringkasan per mata memasangkan arah aktual simbol (rotasi 0/90/180/270 derajat = kanan/bawah/kiri/atas) dengan respons untuk setiap trial yang dijawab. Tidak ada skor ketajaman atau penilaian benar/salah. Trial belum dijawab tidak menghasilkan baris. Nilai yang tidak dikenal ditandai Tidak tercatat, tidak ditebak atau dimasukkan sebagai HTML. Catatan hanya muncul setelah sesi selesai/dihentikan; unduhan/cetakan memakai isi yang sama.

npm test dan test:browser:prepare lulus. Unit test mencakup empat orientasi, Tidak terlihat, sesi parsial, metadata hilang dan nilai tidak dikenal. Fixture browser merekam rotasi SVG sebelum setiap jawaban, lalu mencocokkan enam pasangan pada ringkasan setelah pengulangan akibat interupsi. Browser v0.15.0 belum dieksekusi; perlu CI setelah push dan inspeksi keterbacaan cetakan secara manual.

## v0.16.0 - regresi privasi runtime

Baseline v0.15 commit 4b93eb4 lulus [run 43910212740](https://github.com/Kafkayara/MataCheck/actions/runs/43910212740). Perubahan kali ini memperkuat PRD bagian 8 dan kriteria privasi bagian 10, tanpa mengaktifkan kamera atau penyimpanan riwayat.

Fixture memasang privacy-guard sebelum script aplikasi, termasuk pada dokumen baru untuk uji reload. API tersedia yang dipantau: fetch, XHR.open, WebSocket, EventSource, sendBeacon, getUserMedia/getDisplayMedia, Storage.setItem, setter cookie, indexedDB.open, caches.open, serviceWorker.register. Panggilan dicatat sebagai nama API lalu ditolak; pemeriksaan akhir gagal meskipun aplikasi menangkap error. Pemeriksa hanya berada di tests dan tidak masuk preview produksi.

npm test dan test:browser:prepare lulus. Self-test mengirim panggilan contoh ke setiap API tiruan, memastikan API asli tidak berjalan dan payload tidak masuk laporan. Fixture browser terbaru belum dieksekusi; CI setelah push harus memuat privacy API guards PASS. Keterbatasan: tidak mencakup semua jalur jaringan/storage, resource HTML/CSS, aktivitas async setelah skenario selesai, maupun trafik website produksi. Inspeksi Network/storage pada deployment tetap belum digantikan.

## Tindak lanjut evaluasi OpenCode v0.16.0 - isi ekspor

Laporan OpenCode mengacu pada commit 12a070174c83655322413e7ff036ff5ab6147a63. Stale element reference, keterbatasan Find, dan dialog cetak yang menunggu belum membuktikan bug aplikasi. Tidak ada perubahan perilaku produksi atau kenaikan versi pada tindak lanjut ini.

Fixture browser kini mencocokkan seluruh teks unduhan dengan artikel ringkasan yang terlihat, termasuk awalan, BOM UTF-8, waktu, kondisi sesi, alasan pengulangan, dan pasangan simbol/respons. Skenario meliputi sesi lengkap mode pendamping dan sendiri (6 respons), berhenti saat mata kiri (4 respons), dan berhenti saat latihan (0 respons). Sesi lengkap juga diperiksa agar tidak menampilkan peringatan belum lengkap atau tombol berhenti lebih awal.

Validasi lokal: npm test, npm run test:browser:prepare, dan git diff --check lulus. Skenario browser tambahan belum dieksekusi; perlu hasil CI setelah push. Penangkapan Blob dan klik unduhan merupakan instrumentasi tes, bukan bukti file tersimpan di disk. Pemeriksaan fisik kalibrasi/jarak, file unduhan aktual, serta tata letak PDF tetap memerlukan uji manual.
