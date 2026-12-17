function homeView(action) {
  return /* HTML */ `<div class="grid">
    <section>
      <h1 tabindex="-1">Latihan melihat arah huruf E</h1>
      <p>Coba sendiri atau bersama pendamping. Setelah latihan, jawab tiga kali untuk mata kanan dan tiga kali untuk mata kiri.</p>
      <p class="note smallprint" id="demo-limit">Ini simulasi. Catatan jawabanmu tidak menentukan kondisi mata atau ukuran kacamata.</p>
      ${action(PageId.SCREENING, 'Mulai simulasi →')}
    </section>
    <aside>
      <div class="poster" aria-hidden="true">
        <svg viewBox="0 0 400 220" fill="none" focusable="false">
          <g stroke="#94c6ad" stroke-width="1.5">
            <path d="M18 110H382M200 10V210" stroke-dasharray="3 6"/>
            <circle cx="200" cy="110" r="94"/>
            <path d="M42 110Q200 -42 358 110Q200 262 42 110Z" fill="#d6eacb"/>
          </g>
          <circle cx="200" cy="110" r="74" fill="#79b29b"/>
          <circle cx="200" cy="110" r="59" fill="#103e38"/>
          <path fill="#fff8df" d="M170 76h60v13h-46v14h42v13h-42v15h46v13h-60z"/>
          <circle cx="254" cy="58" r="10" fill="#ffce84"/>
        </svg>
        <div class="poster-caption">Contoh huruf E menghadap ke kanan</div>
      </div>
      <div class="prep-list">
        <h2>Sebelum mulai</h2>
        <ul>
          <li>Siapkan laptop atau komputer di tempat yang nyaman.</li>
          <li>Gunakan tombol layar atau tombol panah saat mencoba sendiri.</li>
          <li>Jika ditemani, sebutkan arah agar pendamping bisa menjawab.</li>
        </ul>
      </div>
    </aside>
  </div>`;
}

function screeningView(action) {
  return /* HTML */ `
    <h1 tabindex="-1">Periksa kesiapanmu.</h1>
    <p>Jawab pertanyaan berikut dan centang persetujuan. Usia dan penggunaan kacamata boleh dikosongkan.</p>
    <fieldset style="border:0;padding:0">
      <legend>Apakah ada kehilangan penglihatan mendadak, nyeri mata berat, atau cedera mata?</legend>
      <label class="check"
        ><input type="radio" name="condition" value="no" />Tidak ada keluhan tersebut, lanjut mencoba
        simulasi</label
      ><label class="check"
        ><input type="radio" name="condition" value="yes" />Ya, atau saya tidak yakin</label
      >
    </fieldset>
    <div id="stop" role="alert" tabindex="-1" class="note" hidden>
      Hentikan tes mandiri. Jangan gunakan simulasi untuk menilai keluhan; cari bantuan tenaga medis.
      Sesi ini dihentikan dan respons sebelumnya dihapus. Jika jawaban dipilih keliru, mulai sesi baru
      dan isi pemeriksaan awal kembali.
    </div>
    <label class="check"
      ><input id="consent" type="checkbox" />Saya memahami bahwa ini simulasi, bukan ukuran kacamata atau
      pemeriksaan kesehatan mata.</label
    >
    <p class="helper">Catatan sesi dan unduhan memuat ID acak, jawaban serta waktu aktif per simbol. Data sesi tetap di tab ini sampai dihapus atau dimuat ulang.</p>
    <p id="screening-status" role="status" class="helper"></p>
    <div class="actions">
      ${action(PageId.HOME, 'Kembali', false)}<button class="primary" id="next" data-go="2" disabled>
        Lanjut ke persiapan →
      </button>
    </div>`;
}

function setupView({ action, solo, keyboardHelp, mode }) {
  return /* HTML */ `
    <h1 tabindex="-1">Atur tempatmu dulu.</h1>
    <fieldset class="mode-picker">
      <legend>Bagaimana kamu ingin mencoba?</legend>
      <label class="check"><input type="radio" name="mode" value="solo" />Coba sendiri</label
      ><label class="check"><input type="radio" name="mode" value="helper" />Dengan pendamping</label>
    </fieldset>
    ${mode ? `<div class="grid" id="mode-guide">
      <section>
        <h2>
          ${solo() ? 'Lihat dan jawab sendiri.' : 'Laptop untuk melihat. Pendamping untuk menjawab.'}
        </h2>
        <p>
          Letakkan laptop dengan stabil.
          ${solo()
            ? 'Kenali tombol panah sebelum menutup satu mata.'
            : 'Pendamping memasukkan arah yang kamu sebutkan.'}
        </p>
        <label class="check"
          ><input class="setup" type="checkbox" />Laptop siap dan layar terlihat tanpa pantulan
          mengganggu.</label
        ><label class="check"
          ><input class="setup" type="checkbox" />${solo()
            ? 'Saya siap menggunakan keyboard atau tombol layar sendiri.'
            : 'Pendamping siap memasukkan jawaban.'}</label
        >
      </section>
      <aside>
        <h2>${solo() ? 'Cara mencoba sendiri' : 'Siapa melakukan apa?'}</h2>
        ${solo()
          ? '<p>Lihat simbol dan masukkan arah kaki E. Gunakan satu tangan untuk menutup mata tanpa menekannya dan tangan lain untuk menjawab. Buka kembali mata atau berhenti jika posisi tidak nyaman.</p><p>' +
            keyboardHelp +
            '</p>'
          : '<ol><li><strong>Peserta:</strong> duduk menghadap layar dan sebutkan arah kaki huruf E.</li><li><strong>Pendamping:</strong> baca instruksi, lalu klik jawaban yang disebutkan peserta.</li><li>Jika perlu berhenti, gunakan tombol Jeda.</li></ol>'}
      </aside>
    </div>` : '<p class="mode-hint">Pilih cara mencoba untuk melihat petunjuk dan daftar kesiapan.</p>'}
    <div class="note">
      Tidak perlu mundur ke jarak tertentu pada demo ini. Jarak dan kalibrasi harus ditetapkan sebelum
      tes sungguhan.
    </div>
    <div class="actions">
      ${action(PageId.SCREENING, 'Kembali', false)}<button
        id="next"
        class="primary"
        data-go="6"
        disabled
      >
        Coba latihan menjawab →
      </button>
    </div>`;
}

function practiceView({ action, solo, practiceFeedback, formState }) {
  return /* HTML */ `<div class="kicker">
      ${solo() ? 'Latihan sendiri' : 'Latihan bersama pendamping'}
    </div>
    <h1 tabindex="-1">Kenali arah kaki huruf E.</h1>
    <p>
      Kaki adalah tiga garis pendek pada huruf E. Pada contoh ini, semuanya mengarah ke
      <strong>kanan</strong>. Kedua mata boleh terbuka saat latihan.
    </p>
    <div class="grid">
      <section>
        <div class="symbol" aria-label="Contoh huruf E dengan kaki ke kanan">${demoSymbol(0)}</div>
        <p>
          ${solo()
            ? 'Tekan panah kanan pada keyboard, atau klik tombol Kanan.'
            : 'Peserta menyebut kanan. Pendamping menekan tombol Kanan.'}
        </p>
      </section>
      <aside>
        <h2>Coba masukkan jawaban</h2>
        <div class="actions">
          ${['Atas', 'Kiri', 'Kanan', 'Bawah']
            .map((t) => '<button data-practice="' + t.toLowerCase() + '">' + t + '</button>')
            .join('')}
        </div>
        <p id="practice-feedback" role="status">${practiceFeedback()}</p>
      </aside>
    </div>
    <div class="actions">
      ${action(PageId.SETUP, 'Kembali ke persiapan', false)}<button
        id="next"
        class="primary"
        data-go="3"
        ${formState.practiced ? '' : 'disabled'}
      >
        Siapkan mata kanan →
      </button>
    </div>`;
}

function switchEyeView(formState) {
  return /* HTML */ `<div class="kicker">Mata kanan selesai</div>
    <h1 tabindex="-1">Jeda dulu, lalu ganti mata.</h1>
    <p>Tiga respons mata kanan sudah dicatat. Beristirahatlah sebelum melanjutkan.</p>
    ${eyeGuide('kiri')}
    <ol>
      <li>Buka kembali mata kiri.</li>
      <li>Tutup mata kanan dengan lembut tanpa menekannya.</li>
      <li>Biarkan mata kiri terbuka untuk demo berikutnya.</li>
    </ol>
    <label class="check"
      ><input id="switch-eye" type="checkbox" ${formState.switched ? 'checked' : ''} />Peserta siap: mata
      kanan tertutup, mata kiri terbuka.</label
    >
    <div class="actions">
      <button id="next" class="primary" data-go="4" ${formState.switched ? '' : 'disabled'}>
        Mulai demo mata kiri →
      </button>
    </div>`;
}

function eyePreparationView({ eye, closed, solo, keyboardHelp, action }) {
  return /* HTML */ `<div class="kicker">Demo mata ${eye}</div>
    <h1 tabindex="-1">Sekarang, mata ${eye}.</h1>
    <p>Tutup mata ${closed} dengan lembut, tanpa menekannya. Biarkan mata ${eye} terbuka.</p>
    ${eyeGuide(eye)}
    <aside>
      <h2>${solo() ? 'Untuk kamu' : 'Untuk pendamping'}</h2>
      <p>
        ${solo()
          ? keyboardHelp
          : 'Minta peserta menyebutkan arah kaki huruf E. Masukkan jawaban tanpa petunjuk. Pilih Tidak terlihat jika peserta tidak dapat menyebutkan arahnya.'}
      </p>
    </aside>
    <div class="actions">
      ${action(PageId.SETUP, 'Kembali ke persiapan', false)}<button class="primary" id="ready">
        Siap, mulai demo →
      </button>
    </div>`;
}

function trialView({ eye, closed, solo, formState, page, q, paused, interrupted }) {
  return /* HTML */ `<div class="kicker">Mata ${eye} · Percobaan ${q + 1} dari 3 · Simulasi</div>
    <h1 tabindex="-1">Ke arah mana?</h1>
    <div class="grid">
      <section>
        <div class="symbol">
          ${paused ? 'Sesi dijeda' : demoSymbol(formState.directions[page - 3][q])}
        </div>
        <p class="muted">
          ${paused
            ? 'Simbol disembunyikan sampai sesi dilanjutkan.'
            : `Mata ${closed} tertutup. Sebutkan arah kaki huruf E.`}
        </p>
      </section>
      <aside>
        <h2>${solo() ? 'Masukkan jawabanmu' : 'Pendamping: masukkan jawaban'}</h2>
        <p id="symbol-error" role="alert" hidden></p>
        <div class="pad">
          <span></span><button data-answer="atas" aria-label="Atas" ${paused ? 'disabled' : ''}>↑</button
          ><span></span
          ><button data-answer="kiri" aria-label="Kiri" ${paused ? 'disabled' : ''}>←</button
          ><span></span
          ><button data-answer="kanan" aria-label="Kanan" ${paused ? 'disabled' : ''}>→</button
          ><span></span
          ><button data-answer="bawah" aria-label="Bawah" ${paused ? 'disabled' : ''}>↓</button>
        </div>
        <div class="actions">
          <button
            data-answer="tidak terlihat"
            aria-describedby="unseen-help"
            ${paused ? 'disabled' : ''}
          >
            Tidak terlihat</button
          ><button id="pause">${interrupted ? 'Ulangi mata ini' : paused ? 'Lanjutkan' : 'Jeda'}</button>
        </div>
        <p id="unseen-help" class="helper">
          Pilih Tidak terlihat jika arah kaki E tidak dapat dikenali. Tidak perlu
          menebak.${solo() ? ' Pintasan keyboard: N.' : ''}
        </p>
      </aside>
    </div>`;
}

function eyeReport(records, eye) {
  const { directions, unseen, missing, complete } = describeEye(records);
  const name = eye === 0 ? 'kanan' : 'kiri';
  const status = complete ? 'Lengkap' : records.length ? 'Sebagian' : 'Belum ada respons';
  return `<section>
    <h2>Catatan mata ${name}</h2>
    <p class="eye-status">${status}</p>
    <dl class="response-counts">
      <div><dt>Memilih arah</dt><dd>${directions}</dd></div>
      <div><dt>Tidak terlihat</dt><dd>${unseen}</dd></div>
      <div><dt>Belum dijawab</dt><dd>${missing}</dd></div>
    </dl>
    ${records.length ? '<ol>' + trialLog(records) + '</ol>' : '<p>Belum ada respons yang dicatat.</p>'}
  </section>`;
}

function sessionCoverage(answers, state) {
  const missing = answers.map(records => describeEye(records).missing);
  const remaining = missing[0] + missing[1];
  const completeness = remaining
    ? `Tercatat ${6 - remaining} dari 6 respons. Belum dijawab: mata kanan ${missing[0]}, mata kiri ${missing[1]}.`
    : 'Semua 6 respons demo tercatat.';
  const scale = state.calibration?.status === 'valid'
    ? 'Pencocokan penggaris selesai.' : 'Tidak ada pencocokan penggaris yang berlaku.';
  const distance = state.distance ? 'Jarak dicatat sendiri.' : 'Jarak tidak dicatat.';
  return `<div id="session-coverage">
    <p><strong>${completeness}</strong></p>
    <p>${scale} ${distance} Keduanya opsional untuk demo.</p>
    <p>Jumlah respons menunjukkan kelengkapan catatan. Ukuran simbol tetap dan tidak disesuaikan dengan jarak, sehingga ketajaman penglihatan tidak dapat disimpulkan.</p>
  </div>`;
}

function reportView({
  formState,
  answers,
  solo,
  action,
  formatSessionTime,
  APP_VERSION,
  calibrationLabel,
  distanceLabel,
  ageLabel,
  correctionLabel,
  qualityResetView,
}) {
  const evaluation = evaluationData(formState,answers,APP_VERSION);
  return /* HTML */ `<article id="session-report">
      <div class="kicker">
        ${formState.endedEarly ? 'Sesi dihentikan / Belum lengkap' : 'Sesi selesai / Ringkasan simulasi'}
      </div>
      <h1 tabindex="-1">Catatan percobaanmu.</h1>
      <div id="session-metadata">
        <p>ID sesi <code id="session-id">${evaluation?.sessionId ?? 'Tidak tersedia'}</code></p>
        <p>
          Mulai:
          <time id="session-start" datetime="${formState.startedAt ?? ''}"
            >${formatSessionTime(formState.startedAt)}</time
          ><br />${formState.endedEarly ? 'Dihentikan' : 'Selesai'}:
          <time id="session-end" datetime="${formState.completedAt ?? ''}"
            >${formatSessionTime(formState.completedAt)}</time
          >
        </p>
        <p class="helper">
          Waktu mengikuti jam perangkat. MataCheck v${APP_VERSION} · Simulasi, bukan pemeriksaan mata.
        </p>
      </div>
      <p>
        ${formState.endedEarly
          ? 'Sesi dihentikan sebelum kedua mata selesai. Catatan parsial ini bukan hasil pengukuran.'
          : 'Kedua mata sudah menyelesaikan demo.'}
        Mode ${solo() ? 'coba sendiri' : 'dengan pendamping'}. Berikut arah simbol dan respons yang
        dicatat, sesuai urutan percobaan. Latihan awal tidak disertakan. Pasangan ini tidak dihitung
        sebagai skor penglihatan.
      </p>
      <h2>Pengamatan</h2>
      <div class="results" aria-live="polite">
        <div>
          Mata kanan<strong
            >${answers[0].length ? answers[0].length + ' dari 3 respons' : '0 dari 3 respons'}</strong
          >
        </div>
        <div>
          Mata kiri<strong
            >${answers[1].length ? answers[1].length + ' dari 3 respons' : '0 dari 3 respons'}</strong
          >
        </div>
      </div>
      <p class="helper" id="timing-help">Waktu aktif dihitung sejak aplikasi menyiapkan simbol sampai jawaban dimasukkan. Jeda manual tidak dihitung. ${solo() ? '' : 'Waktu ini juga mencakup pendamping memasukkan jawaban. '}Durasi ini bukan ukuran kemampuan melihat.</p>
      <div class="grid response-log">
        ${answers.map(eyeReport).join('')}
      </div>
      <section id="session-quality">
        <h2>Kualitas sesi</h2>
        ${sessionCoverage(answers, formState)}
        ${formState.endedEarly
          ? '<p class="note" id="incomplete-session">Sesi belum lengkap. Respons yang belum diberikan tidak dihitung sebagai Tidak terlihat. Mulai sesi baru jika ingin mencoba lagi.</p>'
          : ''}
        <p>
          Ukuran layar: ${calibrationLabel()}. Pencocokan ini belum digunakan untuk menilai penglihatan.
        </p>
        <p id="calibration-evidence">${calibrationEvidence(formState.calibration)}</p>
        <p id="stimulus-evidence">Simbol latihan dan demo tetap ${DEMO_SIDE_PX} piksel CSS per sisi. Jarak tidak mengubah ukurannya.</p>
        <p id="preview-evidence">Pratinjau penggaris terpisah dari demo. ${previewDescription(formState.calibration)}</p>
        <p>${distanceLabel()}</p>
        <p id="session-age">Usia: ${ageLabel()}. Catatan pengguna, bukan penetapan kelayakan tes.</p>
        <p>Kacamata / lensa kontak: ${correctionLabel()}. Dicatat dari pilihan pengguna.</p>
        ${qualityResetView()}
        <p id="interruption-summary">
          Interupsi terdeteksi: mata kanan ${formState.interruptions[0]} kali; mata kiri ${formState.interruptions[1]} kali. Jawaban sebelum pengulangan tidak disertakan dalam catatan
          di atas.
        </p>
        <p class="helper">
          Jumlah ini hanya mencatat perpindahan tab atau jendela yang terdeteksi saat demo mata berjalan.
          Tidak mencakup jeda manual atau semua perubahan posisi peserta.
        </p>
      </section>
      <section>
        <h2>Makna catatan</h2>
        <div class="note">
          Tidak ada kesimpulan kondisi mata. Prototipe ini tidak menghasilkan ukuran minus, plus,
          silinder, atau resep.
        </div>
      </section>
      <section>
        <h2>Tindak lanjut</h2>
        <p>
          Kamu dapat mengulang simulasi untuk mengenali alurnya. Untuk mengetahui kondisi penglihatan,
          lakukan pemeriksaan mata profesional; catatan ini tidak menggantikannya.
        </p>
      </section>
    </article>
    <div class="actions">
      <button id="download-summary">Unduh catatan (.txt)</button
      ><button id="print-summary">Cetak / simpan PDF</button>
    </div>
    <p class="helper">
      File disimpan di perangkatmu. Hapus sesi tidak menghapus file yang sudah diunduh. Untuk PDF, pilih
      Simpan sebagai PDF di dialog cetak jika tersedia.
    </p>
    <section class="evaluation-options" aria-labelledby="evaluation-title">
      <h2 id="evaluation-title">Data evaluasi</h2>
      <p id="evaluation-help">CSV untuk tabel, JSON untuk pengolahan data. Keduanya memuat ID acak, mode, kondisi sesi, jawaban dan waktu aktif. Usia, jam sesi, dan angka jarak tidak disertakan. ID dapat menghubungkan berkas dari sesi yang sama.</p>
      ${evaluation ? '<div class="actions"><button id="download-csv" aria-describedby="evaluation-help">Unduh CSV</button><button id="download-json" aria-describedby="evaluation-help">Unduh JSON</button></div>' : '<p role="alert">Data tidak konsisten atau ID sesi tidak tersedia. Ekspor CSV dan JSON dinonaktifkan.</p>'}
    </section>
    <p id="export-status" role="status"></p>
    <div class="actions">
      ${action(PageId.HOME, 'Kembali ke beranda', false)}<button class="primary" id="restart">
        Ulangi simulasi
      </button>
    </div>`;
}

// Calibration is an engineering check. Keep the reference readings hidden until both axes are submitted.
function calibrationLine(length, vertical = false) {
  const end = length + 6;
  const path = vertical
    ? `M12 6V${end}M4 6H20M4 ${end}H20`
    : `M6 12H${end}M6 4V20M${end} 4V20`;
  return `<svg class="cal-line" width="${vertical ? 24 : length + 12}" height="${vertical ? length + 12 : 24}"
    aria-hidden="true"><path d="${path}"/></svg>`;
}

function calibrationView(c) {
  const matching = c.status === 'pending' && c.stage !== 'verify';
  let controls = '';
  if (matching) {
    controls = `
      <h2>Pencocokan ${c.stage === 'match1' ? 1 : 2} dari 2</h2>
      <p id="cal-guide">Sejajarkan angka <strong>0</strong> pada penggaris dengan pusat tanda kiri.
        Atur garis sampai pusat tanda kanan tepat di <strong>10 cm</strong>. Jangan tekan layar.</p>
      <div class="cal-area" id="cal-area">${calibrationLine(c.width)}</div>
      <label for="cal-width">Panjang garis</label>
      <input id="cal-width" type="range" min="100" max="900" step="0.1" value="${c.width}" aria-describedby="cal-guide cal-fit">
      <div class="actions cal-adjust">
        <button data-cal-adjust="-1">Lebih pendek</button>
        <button data-cal-adjust="1">Lebih panjang</button>
        <button id="cal-reset">Reset garis</button>
      </div>
      <p id="cal-fit" class="helper" role="status"></p>
      <button id="cal-match" class="primary" aria-describedby="cal-fit">Sesuai penggaris</button>`;
  } else if (c.status === 'pending') {
    controls = `
      <p id="cal-guide">Ukur dari pusat tanda pertama ke pusat tanda kedua. Masukkan angka yang terbaca dalam milimeter, tanpa satuan.</p>
      <div id="cal-area" class="cal-area">
        <div id="axis-x"><h2>1 dari 2 · Horizontal</h2>${calibrationLine(c.scale * 50)}</div>
        <div id="axis-y" hidden><h2>2 dari 2 · Vertikal</h2>${calibrationLine(c.scale * 50, true)}</div>
      </div>
      <p id="cal-fit" class="helper" role="status"></p>
      <div id="reading-x">
        <label for="cal-x">Garis horizontal (mm)</label>
        <input id="cal-x" type="text" inputmode="decimal" autocomplete="off" aria-describedby="cal-guide cal-fit">
        <button id="cal-next-axis" class="primary">Ukur garis vertikal</button>
      </div>
      <div id="reading-y" hidden>
        <label for="cal-y">Garis vertikal (mm)</label>
        <input id="cal-y" type="text" inputmode="decimal" autocomplete="off" aria-describedby="cal-guide cal-fit">
        <div class="actions"><button id="cal-prev-axis">Kembali ke horizontal</button>
        <button id="cal-verify" class="primary">Periksa ukuran</button></div>
      </div>`;
  } else if (c.status === 'valid') {
    controls = `
      <section class="cal-result" aria-labelledby="cal-record">
        <h2 id="cal-record">Catatan penggaris</h2>
        <p>${calibrationEvidence(c)}</p>
        <p>Ukuran ini belum digunakan untuk mengatur simbol demo. Ulangi pencocokan jika berpindah monitor atau mengubah zoom.</p>
      </section>
      <section class="ruler-check" aria-labelledby="ruler-title">
        <h2 id="ruler-title">Periksa ukuran huruf E</h2>
        <p>Ukur lebar dan tinggi dari tepi luar huruf dengan penggaris. Putar huruf untuk memeriksa sisi lain. Ini contoh ukuran layar, bukan soal simulasi.</p>
        <div id="ruler-frame" role="img" aria-label="Contoh huruf E"></div>
        <div class="actions"><button id="rotate-ruler" type="button">Putar 90°</button></div>
        <p id="ruler-size" role="status"></p>
      </section>
      <button class="primary" data-go="2">Kembali ke persiapan</button>`;
  } else if (c.status === 'stale') {
    controls = '<button id="cal-retry" class="primary">Cocokkan ulang</button>';
  }
  return `<h1 tabindex="-1">Cocokkan ukuran layar</h1>
    <p>Gunakan penggaris fisik. Pertahankan layar, orientasi, dan zoom yang sama.</p>
    <p id="cal-message" role="status" tabindex="-1">${c.message}</p>
    ${controls}
    <p class="helper">Percobaan yang belum sesuai: ${c.failures} dari 3. Ini uji persiapan layar, bukan pemeriksaan mata.</p>
    <div class="actions"><button id="cal-skip">Lanjut demo tanpa kalibrasi</button>
    <button id="cal-screen-change">Saya memindahkan layar / mengubah tampilan</button></div>`;
}
