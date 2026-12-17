(() => {
  const root = document.getElementById('mata'),
    main = root.querySelector('main');
  let page = PageId.HOME,
    q = 0,
    ready = false,
    paused = false,
    interrupted = false,
    answers = [[], []];
  const names = [
    'Beranda',
    'Pemeriksaan awal',
    'Persiapan',
    'Mata kanan',
    'Mata kiri',
    'Ringkasan',
    'Latihan menjawab',
    'Jeda pergantian mata',
  ];
  const steps = [
    PageId.SCREENING,
    PageId.SETUP,
    PageId.PRACTICE,
    PageId.RIGHT,
    PageId.LEFT,
    PageId.REPORT,
  ];
  const formState = createSession();
  // PROGRESS START
  function clearProgress() {
    answers = [[], []];
    formState.directions = [[], []];
    formState.trialClock = null;
    formState.practiced = false;
    formState.practiceInterrupted = false;
    formState.switched = false;
    ready = false;
    paused = false;
    interrupted = false;
    q = 0;
  }
  // PROGRESS END

  // SESSION METADATA START
  const APP_VERSION = '0.22.0';
  function formatSessionTime(iso) {
    if (!iso || !Number.isFinite(Date.parse(iso))) return 'Tidak tercatat';
    return new Date(iso).toLocaleString('id-ID', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      timeZoneName: 'short',
    });
  }
  // SESSION METADATA END
  // AGE START
  const ageError =
    'Masukkan usia dalam tahun penuh berupa bilangan bulat nol atau lebih, atau kosongkan untuk tidak mencatat.';
  function updateScreening() {
    const age = main.querySelector('#age');
    age.setAttribute('aria-invalid', String(formState.ageInvalid));
    main.querySelector('#age-error').textContent = formState.ageInvalid ? ageError : '';
    const next = main.querySelector('#next');
    next.disabled = !canEnter(PageId.SETUP);
    next.setAttribute('aria-describedby', 'screening-status');
    const status = main.querySelector('#screening-status');
    if (formState.screeningStopped) status.textContent = '';
    else if (formState.ageInvalid) status.textContent = 'Perbaiki atau kosongkan usia.';
    else if (!formState.condition)
      status.textContent = 'Pilih jawaban tentang keluhan untuk melanjutkan.';
    else if (!formState.consent) status.textContent = 'Centang persetujuan untuk melanjutkan.';
    else status.textContent = 'Kamu bisa lanjut ke persiapan.';
  }
  function ageLabel() {
    return Number.isSafeInteger(formState.age) && formState.age >= 0
      ? formState.age + ' tahun penuh'
      : 'Tidak dicatat';
  }
  root.addEventListener('input', (e) => {
    if (page !== PageId.SCREENING || formState.screeningStopped || e.target.id !== 'age') return;
    Object.assign(formState, parseAge(e.target.value));
    updateScreening();
  });
  // AGE END
  // ANSWER INPUT START
  let lastPointerAnswerAt = -Infinity;
  function submitAnswer(button, event) {
    const answer = button.dataset.answer;
    if (
      !['atas', 'kanan', 'bawah', 'kiri', 'tidak terlihat'].includes(answer) ||
      button.disabled ||
      !main.contains(button) ||
      paused ||
      !ready ||
      ![PageId.RIGHT, PageId.LEFT].includes(page) ||
      q >= 3
    )
      return;
    const pointer = event.detail > 0,
      now = performance.now();
    // Brief pointer lock prevents a double tap from answering the next symbol.
    if (pointer && (event.detail > 1 || now - lastPointerAnswerAt < 300)) return;
    if (!demoFits(main.querySelector('.symbol'))) {
      const warning = main.querySelector('#symbol-error');
      warning.hidden = false;
      warning.textContent =
        'Simbol tidak tampil utuh. Jawaban belum dicatat. Periksa tampilan atau hentikan sesi.';
      return;
    }
    if (pointer) lastPointerAnswerAt = now;
    const eye = page - PageId.RIGHT;
    answers[eye].push(
      recordResponse(eye, q, formState.directions[eye][q], answer, formState.trialClock, now),
    );
    formState.trialClock = null;
    q++;
    if (q === 3) go(page === PageId.RIGHT ? 7 : 5);
    else {
      render();
      main.querySelector('[data-answer="' + answer + '"]')?.focus();
    }
  }
  // ANSWER INPUT END
  // PRACTICE FEEDBACK START
  function practiceFeedback() {
    if (formState.practiceInterrupted)
      return 'Latihan terhenti karena kamu meninggalkan halaman atau jendela. Ulangi latihan dengan memilih Kanan sebelum menyiapkan mata kanan.';
    return formState.practiced
      ? 'Latihan selesai. Jawaban latihan tidak masuk catatan sesi.'
      : 'Latihan ini menjelaskan tombol, bukan menilai penglihatan.';
  }
  // PRACTICE FEEDBACK END
  // PREPARATION STATUS START
  function preparationMessage() {
    if (!['solo', 'helper'].includes(formState.mode))
      return 'Pilih cara mencoba: sendiri atau dengan pendamping.';
    if (!formState.setup.every(Boolean)) return 'Centang kedua kesiapan perangkat dan alat jawab.';
    if (formState.distanceEditing)
      return 'Simpan catatan jarak, batalkan perubahan, atau lanjut tanpa catatan jarak.';
    if (formState.calibration && !['valid', 'skipped'].includes(formState.calibration.status))
      return 'Selesaikan pencocokan ukuran layar atau pilih demo tanpa kalibrasi.';
    return 'Persiapan demo siap. Lanjutkan ke latihan menjawab.';
  }
  // PREPARATION STATUS END
  // QUALITY RESET START
  const resetLabels = {
    display: 'Tampilan atau kalibrasi berubah',
    position: 'Posisi atau catatan jarak berubah',
    correction: 'Kacamata / lensa kontak berubah',
  };
  function recordQualityReset(reason) {
    if (!Object.hasOwn(resetLabels, reason) || !answers.some((list) => list.length > 0)) return;
    formState.qualityResets ??= { display: 0, position: 0, correction: 0 };
    formState.qualityResets[reason]++;
  }
  function qualityResetView() {
    const entries = Object.entries(resetLabels).filter(
      ([reason]) => formState.qualityResets[reason] > 0,
    );
    return (
      '<div id="quality-resets"><h3>Pengulangan persiapan</h3>' +
      (entries.length
        ? '<ul>' +
          entries
            .map(
              ([reason, label]) =>
                '<li>' + label + ': ' + formState.qualityResets[reason] + ' kali</li>',
            )
            .join('') +
          '</ul>'
        : '<p>Tidak ada pengulangan persiapan setelah respons tercatat.</p>') +
      '<p class="helper">Hanya menghitung perubahan yang membuang respons sebelumnya dalam sesi ini. Respons yang dibuang tidak disimpan dalam catatan akhir. Ini bukan penilaian keandalan klinis.</p></div>'
    );
  }
  // QUALITY RESET END
  // CORRECTION START
  const correctionLabels = {
    unrecorded: 'Tidak dicatat',
    none: 'Tanpa kacamata atau lensa kontak',
    glasses: 'Memakai kacamata',
    contacts: 'Memakai lensa kontak',
  };
  function correctionLabel() {
    return correctionLabels[formState.correction] ?? correctionLabels.unrecorded;
  }
  function changeCorrection(value) {
    if (!Object.hasOwn(correctionLabels, value) || value === formState.correction) return false;
    recordQualityReset('correction');
    formState.correction = value;
    clearProgress();
    return true;
  }
  // CORRECTION END

  // DISTANCE MODEL START

  function clearPositionProgress() {
    recordQualityReset('position');
    clearProgress();
    formState.distance = null;
  }
  function distanceLabel() {
    return formState.distance
      ? `Jarak mata ke layar ${formState.distance.mm / 10} cm, dikonfirmasi pengguna. Browser tidak memverifikasi posisi atau jarak secara otomatis.`
      : 'Jarak mata ke layar belum dicatat atau diverifikasi pada demo ini.';
  }
  // DISTANCE MODEL END
  function distanceView() {
    const intro = '<h2>Catatan jarak - opsional</h2><p>' + distanceLabel() + '</p>';
    if (!formState.distanceEditing)
      return (
        '<section class="cal-summary">' +
        intro +
        '<button id="distance-open" ' +
        (!['solo', 'helper'].includes(formState.mode) ? 'disabled' : '') +
        '>' +
        (formState.distance ? 'Ubah catatan jarak' : 'Tambahkan catatan jarak') +
        '</button></section>'
      );
    return `<section class="cal-summary">${intro}<p>Ukur dengan meteran dari bidang layar pada posisi simbol ke posisi mata, bukan ke keyboard atau tepi meja. Tandai posisi duduk. Aplikasi belum menetapkan jarak tes; catatan ini belum digunakan untuk mengukur penglihatan.</p><label for="distance-cm">Jarak yang diukur (cm)</label><input id="distance-cm" type="text" inputmode="decimal" autocomplete="off" aria-describedby="distance-error"><label class="check"><input id="distance-measured" type="checkbox">Saya mengukur jarak dengan meteran fisik.</label><label class="check"><input id="distance-stable" type="checkbox">Layar dan posisi duduk stabil.</label><label class="check"><input id="distance-input" type="checkbox">${solo() ? 'Saya dapat menjawab dari posisi ini tanpa maju ke laptop, misalnya dengan keyboard nirkabel.' : 'Pendamping dapat memasukkan jawaban sementara peserta tetap di posisi ukur.'}</label><p id="distance-error" role="alert"></p><div class="actions"><button id="distance-save">Simpan catatan jarak</button><button id="distance-skip">Lanjut tanpa catatan jarak</button></div></section>`;
  }

  // DISPLAY SNAPSHOT START
  function displaySnapshot() {
    return JSON.stringify([
      innerWidth,
      innerHeight,
      devicePixelRatio,
      window.visualViewport?.scale ?? 1,
      screen.width,
      screen.height,
      screen.availWidth,
      screen.availHeight,
      screen.orientation?.type ?? '',
      screen.orientation?.angle ?? null,
      !!document.fullscreenElement,
    ]);
  }
  // DISPLAY SNAPSHOT END
  function calibrationLabel() {
    const status = formState.calibration?.status;
    return status === 'valid'
      ? 'Dicocokkan dengan penggaris (bukan validasi klinis)'
      : status === 'stale'
        ? 'Perlu dicocokkan ulang'
        : status === 'pending'
          ? 'Belum selesai'
          : status === 'blocked'
            ? 'Belum berhasil setelah tiga percobaan'
            : 'Tidak digunakan — sesi demo';
  }
  function renderRulerPreview(c, direction) {
    const frame = main.querySelector('#ruler-frame');
    if (!frame) return;
    const side = rulerSide(c);
    const rotate = main.querySelector('#rotate-ruler');
    const available = frame.clientWidth;
    c.preview = null;
    frame.replaceChildren();
    if (side && side <= available && side <= innerHeight) {
      frame.innerHTML = symbolSvg(direction, side, true);
      const svg = frame.querySelector('svg');
      if (svg)
        c.preview = previewRecord(side, svg.getBoundingClientRect(), available, innerHeight, direction);
    }
    if (c.preview) {
      frame.setAttribute(
        'aria-label',
        'Contoh huruf E menghadap ' + E_DIRECTIONS[direction].toLowerCase(),
      );
    } else {
      frame.replaceChildren();
      frame.setAttribute('aria-label', 'Pratinjau tidak tersedia');
    }
    rotate.disabled = !c.preview;
    main.querySelector('#ruler-size').textContent = previewDescription(c);
  }

  function fitCalibration() {
    const area = main.querySelector('#cal-area');
    if (!area) return;
    const vertical = !!main.querySelector('#axis-y:not([hidden])');
    const line = area.querySelector(vertical ? '#axis-y svg' : '#axis-x svg, :scope > svg');
    const rect = line.getBoundingClientRect();
    const fits =
      rect.width > 0 &&
      rect.height > 0 &&
      rect.width <= area.clientWidth &&
      (!vertical || rect.height <= innerHeight);
    const button = main.querySelector(vertical ? '#cal-verify' : '#cal-match,#cal-next-axis');
    button.disabled = !fits;
    const hint = main.querySelector('#cal-fit');
    const message = fits
      ? 'Pastikan kedua tanda terlihat utuh.'
      : 'Garis tidak muat. Gunakan layar lebih besar atau lanjut tanpa kalibrasi. Jangan memendekkan garis hanya agar muat.';
    if (hint.textContent !== message) hint.textContent = message;
    return fits;
  }
  function showRulerAxis(vertical) {
    for (const prefix of ['axis', 'reading']) {
      main.querySelector('#' + prefix + '-x').hidden = vertical;
      main.querySelector('#' + prefix + '-y').hidden = !vertical;
    }
    fitCalibration();
    main.querySelector('#cal-area').scrollIntoView({ block: 'nearest' });
    main.querySelector(vertical ? '#cal-y' : '#cal-x').focus();
  }
  // INVALIDATE START
  function invalidateCalibration() {
    const c = formState.calibration;
    if (!c || c.status === 'skipped' || c.status === 'blocked') return;
    if (page === PageId.REPORT || formState.completedAt || formState.endedEarly) return;
    recordQualityReset('display');
    c.status = 'stale';
    c.verification = null;
    c.scale = null;
    c.first = null;
    c.second = null;
    c.preview = null;
    c.snapshot = null;
    c.message =
      'Tampilan berubah. Cocokkan ulang ukuran layar sebelum melanjutkan, atau pilih demo tanpa kalibrasi.';
    formState.distance = null;
    formState.distanceEditing = false;
    formState.setup = [false, false];
    clearProgress();
    if (page >= PageId.RIGHT) page = PageId.CALIBRATION;
    render();
    main.querySelector('h1')?.focus();
  }
  // INVALIDATE END
  // DISPLAY CHECK START
  function checkCalibration() {
    const c = formState.calibration;
    if (c?.snapshot && c.snapshot !== displaySnapshot()) invalidateCalibration();
    if (page === PageId.CALIBRATION) fitCalibration();
  }
  // DISPLAY CHECK END
  const action = (n, t, primary = true) =>
    `<button class="${primary ? 'primary' : ''}" data-go="${n}">${t}</button>`;
  // GUARD START
  function canEnter(n) {
    return canVisit(n, formState, answers);
  }
  // GUARD END
  // NAVIGATION START
  function go(n) {
    checkCalibration();
    if (!canEnter(n)) return;
    if (page === PageId.SETUP && n !== PageId.SETUP) formState.distanceEditing = false;
    if ((page === PageId.RIGHT || page === PageId.LEFT) && ready && q < 3 && n !== PageId.REPORT)
      answers[page - 3] = [];
    const startLeft = page === PageId.SWITCH && n === PageId.LEFT;
    if (n === PageId.REPORT && !formState.completedAt) formState.completedAt = new Date().toISOString();
    formState.trialClock = null;
    page = n;
    q = 0;
    ready = startLeft;
    paused = false;
    interrupted = false;
    if (startLeft) {
      answers[1] = [];
      formState.directions[1] = newDirections();
    }
    render();
    if (page === PageId.HOME) root.scrollIntoView?.({ block: 'start' });
    else if (!ready) main.scrollIntoView?.({ block: 'start' });
    main.querySelector('h1')?.focus({ preventScroll: true });
  }
  // NAVIGATION END
  const solo = () => formState.mode === 'solo';
  const keyboardHelp =
    'Panah: arah E. N: Tidak terlihat. P: Jeda atau lanjutkan. Lepaskan tombol sebelum menjawab lagi.';

  function render() {
    root.dataset.screen = String(page);
    root.querySelector('#clear-session').hidden = page === PageId.HOME && !formState.completedAt;
    if (page === PageId.CALIBRATION) {
      const c = formState.calibration;
      main.innerHTML = calibrationView(c);
      if (c.status === 'valid') renderRulerPreview(c, c.preview?.direction ?? 0);
    }
    if (page === PageId.HOME) main.innerHTML = homeView(action);
    if (page === PageId.SCREENING) main.innerHTML = screeningView(action);
    if (page === PageId.SETUP)
      main.innerHTML = setupView({ action, solo, keyboardHelp, mode: formState.mode });

    if (page === PageId.PRACTICE)
      main.innerHTML = practiceView({ action, solo, practiceFeedback, formState });
    if (page === PageId.SWITCH) main.innerHTML = switchEyeView(formState);

    if (page === PageId.RIGHT || page === PageId.LEFT) {
      const eye = page === PageId.RIGHT ? 'kanan' : 'kiri',
        closed = page === PageId.RIGHT ? 'kiri' : 'kanan';
      if (!ready) main.innerHTML = eyePreparationView({ eye, closed, solo, keyboardHelp, action });
      else main.innerHTML = trialView({ eye, closed, solo, formState, page, q, paused, interrupted });
    }
    if (page === PageId.REPORT)
      main.innerHTML = reportView({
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
      });

    if (page === PageId.SCREENING) {
      const r = main.querySelector('[name=condition][value="' + formState.condition + '"]');
      if (r) r.checked = true;
      main.querySelector('#consent').checked = formState.consent;
      main.querySelector('#stop').hidden = formState.condition !== 'yes';

      main.insertAdjacentHTML(
        'beforeend',
        '<p class="helper">Jawab sesuai keadaan. Daftar ini bukan pemeriksaan lengkap atau penetapan kelayakan klinis.</p>',
      );
    }
    if (page === PageId.SETUP) {
      main.querySelectorAll('.setup').forEach((c, i) => (c.checked = formState.setup[i]));
      main.querySelectorAll('[name=mode]').forEach((c) => (c.checked = c.value === formState.mode));
      main.querySelector('#next').disabled = !canEnter(PageId.PRACTICE);
      main.insertAdjacentHTML(
        'beforeend',
        '<p id="preparation-status" class="helper" role="status">' + preparationMessage() + '</p>',
      );
    }
    main.querySelectorAll('.pad button').forEach((b) => {
      b.insertAdjacentHTML('beforeend', '<span>' + b.getAttribute('aria-label') + '</span>');
    });
    if (
      solo() &&
      (((page === PageId.RIGHT || page === PageId.LEFT) && ready) || page === PageId.PRACTICE)
    )
      main.insertAdjacentHTML('beforeend', '<p class="helper">' + keyboardHelp + '</p>');
    if (page === PageId.SCREENING || page === PageId.SETUP)
      main.insertAdjacentHTML(
        'beforeend',
        '<section class="cal-summary"><h2>Kondisi saat mencoba</h2><label for="correction">Kacamata atau lensa kontak yang sedang dipakai</label><select id="correction" aria-describedby="correction-help">' +
          Object.entries(correctionLabels)
            .map(
              ([value, label]) =>
                '<option value="' +
                value +
                '" ' +
                (formState.correction === value ? 'selected' : '') +
                '>' +
                label +
                '</option>',
            )
            .join('') +
          '</select><p id="correction-help" class="helper">Opsional. Catat kondisi yang sedang digunakan, tanpa memasukkan ukuran resep. Jika kondisi berubah, ulangi persiapan sebelum melanjutkan kedua mata.</p></section>',
      );
    if (page === PageId.HOME && formState.completedAt) {
      const start = main.querySelector('[data-go="1"]');
      start.textContent = 'Mulai sesi baru →';
      start.insertAdjacentHTML(
        'beforebegin',
        action(PageId.REPORT, 'Buka catatan sesi terakhir', false) + ' ',
      );
    }
    if (page === PageId.SWITCH) {
      const confirmation = main.querySelector('#switch-eye');
      confirmation.setAttribute('aria-describedby', 'switch-status');
      confirmation
        .closest('label')
        .insertAdjacentHTML('afterend', '<p id="switch-status" class="helper" role="status"></p>');
    }
    if (page === PageId.SCREENING)
      main
        .querySelector('#consent')
        .closest('label')
        .before(main.querySelector('#correction').closest('section'));
    if (page === PageId.SCREENING) {
      main
        .querySelector('#correction')
        .closest('section')
        .insertAdjacentHTML(
          'beforebegin',
          '<section><label for="age">Usia dalam tahun penuh (opsional untuk demo)</label><input id="age" type="text" inputmode="numeric" autocomplete="off" aria-describedby="age-help age-error"><p id="age-help" class="helper">Boleh dikosongkan. Usia hanya dicatat dalam sesi dan ikut dalam unduhan/cetakan bila diisi. Rentang usia yang boleh mengikuti tes belum ditetapkan; isian ini bukan persetujuan kelayakan klinis.</p><p id="age-error" role="alert"></p></section>',
        );
      main.querySelector('#age').value = formState.ageInput;
      updateScreening();
    }
    if (page === PageId.SETUP) {
      main.insertAdjacentHTML('beforeend', distanceView());
      if (formState.distanceEditing) {
        const input = main.querySelector('#distance-cm');
        if (formState.distance) input.value = String(formState.distance.mm / 10).replace('.', ',');
        main
          .querySelector('#distance-skip')
          .insertAdjacentHTML('beforebegin', '<button id="distance-cancel">Batalkan perubahan</button>');
      }
    }
    if ([PageId.RIGHT, PageId.LEFT, PageId.PRACTICE, PageId.SWITCH].includes(page))
      main.insertAdjacentHTML(
        'beforeend',
        '<div class="actions"><button id="position-change">Posisi peserta berubah</button><button id="correction-change">Kacamata / lensa kontak berubah</button><button id="end-session">Berhenti &amp; lihat catatan</button></div>',
      );
    if (page === PageId.SETUP)
      main.insertAdjacentHTML(
        'beforeend',
        '<section class="cal-summary"><h2>Ukuran layar — uji persiapan</h2><p>' +
          calibrationLabel() +
          '</p><p>Opsional untuk demo ini. Siapkan penggaris untuk mencoba pencocokan ukuran; hasil tetap catatan simulasi.</p><button id="cal-open">Cocokkan dengan penggaris</button></section>',
      );
    if (
      formState.calibration?.status === 'valid' &&
      page !== PageId.HOME &&
      page !== PageId.REPORT &&
      page !== PageId.CALIBRATION
    )
      main.insertAdjacentHTML(
        'beforeend',
        '<div class="actions"><button id="cal-screen-change">Saya memindahkan layar / mengubah tampilan</button></div>',
      );
    if (interrupted && (page === PageId.RIGHT || page === PageId.LEFT))
      main.insertAdjacentHTML(
        'afterbegin',
        '<p class="note" role="alert">Sesi terhenti karena kamu meninggalkan halaman atau jendela. Jawaban mata ini dibersihkan. Pastikan posisi dan mata yang ditutup sudah sesuai, lalu pilih Ulangi mata ini. Pintasan P tidak melanjutkan interupsi.</p>',
      );
    if (page === PageId.SETUP) {
      main.querySelector('#next').setAttribute('aria-describedby', 'preparation-status');
      main.append(main.querySelector('#preparation-status'));
      main.append(main.querySelector('#next').closest('.actions'));
    }
    if (page === PageId.SCREENING && formState.screeningStopped) {
      main.querySelectorAll('input,select').forEach((input) => (input.disabled = true));
      main.querySelector('#next').disabled = true;
      main.querySelector('#stop').hidden = false;
      main.insertAdjacentHTML('beforeend', '<button id="screening-restart">Mulai sesi baru</button>');
    }
    const stage =
      page === PageId.CALIBRATION ? PageId.SETUP : page === PageId.SWITCH ? PageId.LEFT : page;
    const step = steps.indexOf(stage) + 1;
    document.title = (page === PageId.CALIBRATION ? 'Kalibrasi layar' : names[page]) + ' | MataCheck';
    if (page > 0 && !(page === PageId.REPORT && formState.endedEarly))
      main.insertAdjacentHTML(
        'afterbegin',
        `<div class="step-label"><span>Langkah ${step} dari ${steps.length}</span><span>${names[stage]}</span></div>
        <div class="session-line" role="progressbar" aria-label="Progres simulasi"
          aria-valuemin="1" aria-valuemax="${steps.length}" aria-valuenow="${step}"
          aria-valuetext="Langkah ${step} dari ${steps.length}, ${names[stage]}">
          ${steps.map((_, i) => '<span class="' + (i < step ? 'done' : '') + '"></span>').join('')}
        </div>`,
      );
    if (ready && !paused && (page === PageId.RIGHT || page === PageId.LEFT)) {
      formState.trialClock = resumeTrial(formState.trialClock, performance.now());
    }
    // Keep the trial number, symbol and direction buttons together on short screens.
    if (ready && !paused && q === 0 && (page === PageId.RIGHT || page === PageId.LEFT)) {
      main.querySelector('.kicker').scrollIntoView({ block: 'start' });
    }
  }
  // PRIMARY CLICK START
  root.addEventListener('click', (e) => {
    const b = e.target.closest('button');
    if (!b || b.disabled) return;
    checkCalibration();
    if (b.id === 'clear-session') {
      resetSession(0);
      return;
    }
    if (b.id === 'screening-restart' && page === PageId.SCREENING && formState.screeningStopped) {
      resetSession(1);
      return;
    }
    if (b.dataset.go !== undefined) {
      if (page === PageId.HOME && b.dataset.go === '1') return resetSession(1);
      return go(+b.dataset.go);
    }
    if (b.dataset.practice && page === PageId.PRACTICE) {
      if (b.dataset.practice === 'kanan') {
        formState.practiced = true;
        formState.practiceInterrupted = false;
        main.querySelector('#next').disabled = false;
        main.querySelector('#practice-feedback').textContent =
          'Benar untuk contoh ini: kaki huruf E mengarah ke kanan. Latihan selesai; lanjutkan saat siap.';
      } else {
        formState.practiced = false;
        main.querySelector('#next').disabled = true;
        main.querySelector('#practice-feedback').textContent =
          'Coba lagi: tiga garis pendek pada contoh ini mengarah ke kanan. Pilih tombol Kanan.';
      }
      return;
    }
    if (b.id === 'ready') {
      checkCalibration();
      if (!canEnter(page) || page === PageId.CALIBRATION) return;
      formState.trialClock = null;
      ready = true;
      answers[page - 3] = [];
      formState.directions[page - 3] = newDirections();
      if (page === PageId.RIGHT) {
        answers[1] = [];
        formState.switched = false;
      }
      render();
      main.querySelector('h1')?.focus({ preventScroll: true });
    }
    if (b.id === 'pause') {
      if (interrupted) formState.directions[page - 3] = newDirections();
      if (!paused) formState.trialClock = pauseTrial(formState.trialClock, performance.now());
      paused = !paused;
      interrupted = false;
      render();
      main.querySelector('#pause')?.focus();
    }
    if (b.dataset.answer) submitAnswer(b, e);
    if (b.id === 'restart') resetSession(1);
  });
  // PRIMARY CLICK END
  // MODE START
  function changeMode(value) {
    if (formState.mode !== null) formState.correction = 'unrecorded';
    formState.mode = value;
    formState.interruptions = [0, 0];
    formState.qualityResets = { display: 0, position: 0, correction: 0 };
    formState.distance = null;
    formState.distanceEditing = false;
    // A mode change clears the scale but cannot renew the session's attempt budget.
    const failures = formState.calibration?.failures ?? 0;
    formState.calibration = failures ? { status: 'skipped', failures } : null;
    formState.setup = [false, false];
    clearProgress();
    render();
    main.querySelector('[name=mode]:checked')?.focus();
  }
  // MODE END
  root.addEventListener('change', (e) => {
    if (page === PageId.SCREENING && formState.screeningStopped) return;
    if (page === PageId.SETUP && e.target.name === 'mode') {
      return changeMode(e.target.value);
    }
    if (page === PageId.SWITCH) {
      formState.switched = root.querySelector('#switch-eye').checked;
      root.querySelector('#next').disabled = !formState.switched;
    }
    if (page === PageId.SCREENING) {
      formState.condition = root.querySelector('[name=condition]:checked')?.value ?? null;
      formState.consent = root.querySelector('#consent').checked;
      if (formState.condition === 'yes') {
        stopScreening();
        render();
        main.querySelector('#stop')?.focus();
        return;
      }
    }
    if (page === PageId.SETUP && formState.mode) {
      formState.setup = [...root.querySelectorAll('.setup')].map((c) => c.checked);
    }
    if (page === PageId.SCREENING) {
      updateScreening();
    }
    if (page === PageId.SETUP) {
      root.querySelector('#next').disabled = !canEnter(PageId.PRACTICE);
      root.querySelector('#preparation-status').textContent = preparationMessage();
    }
  });
  const heldKeys = new Set();
  // KEYBOARD START
  function handleKey(e) {
    if (
      e.repeat &&
      ['Enter', ' ', 'Spacebar'].includes(e.key) &&
      e.target?.matches('button[data-answer],#pause')
    ) {
      e.preventDefault();
      return;
    }
    if (
      !solo() ||
      e.ctrlKey ||
      e.altKey ||
      e.metaKey ||
      e.shiftKey ||
      e.isComposing ||
      e.target?.matches('input,select,textarea,[contenteditable]')
    )
      return;
    const keys = {
      ArrowUp: 'atas',
      ArrowLeft: 'kiri',
      ArrowRight: 'kanan',
      ArrowDown: 'bawah',
      n: 'tidak terlihat',
    };
    const key = e.key.length === 1 ? e.key.toLowerCase() : e.key;
    if (!keys[key] && key !== 'p') return;
    if (page !== PageId.PRACTICE && !((page === PageId.RIGHT || page === PageId.LEFT) && ready)) return;
    e.preventDefault();
    if (e.repeat || heldKeys.has(key)) return;
    heldKeys.add(key);
    if (key === 'p') {
      if (interrupted) return;
      if (page !== PageId.PRACTICE) main.querySelector('#pause')?.click();
      return;
    }
    if (paused) return;
    const selector =
      page === PageId.PRACTICE
        ? '[data-practice="' + keys[key] + '"]'
        : '[data-answer="' + keys[key] + '"]';
    main.querySelector(selector)?.click();
  }
  // KEYBOARD END
  document.addEventListener('keydown', handleKey);
  document.addEventListener('keyup', (e) =>
    heldKeys.delete(e.key.length === 1 ? e.key.toLowerCase() : e.key),
  );
  // SCREENING STOP START
  function stopScreening() {
    formState.screeningStopped = true;
    formState.consent = false;
    clearProgress();
    formState.completedAt = null;
    heldKeys.clear();
  }
  // SCREENING STOP END
  // SESSION END START
  function resetSession(target) {
    Object.assign(formState, createSession());
    answers = [[], []];
    lastPointerAnswerAt = -Infinity;
    heldKeys.clear();
    if (target === PageId.SCREENING) formState.sessionId = newSessionId();
    formState.startedAt = target === 1 ? new Date().toISOString() : null;
    go(target);
  }
  function endSession() {
    checkCalibration();
    if (![PageId.RIGHT, PageId.LEFT, PageId.PRACTICE, PageId.SWITCH].includes(page) || !canEnter(page))
      return;
    formState.endedEarly = true;
    heldKeys.clear();
    go(PageId.REPORT);
  }
  root.addEventListener('click', (e) => {
    const b = e.target.closest('button');
    if (b && !b.disabled && b.id === 'end-session') endSession();
  });
  // SESSION END END
  // CORRECTION UI START
  root.addEventListener('change', (e) => {
    if (![1, 2].includes(page) || e.target.id !== 'correction') return;
    if (formState.screeningStopped) return;
    if (!changeCorrection(e.target.value)) return;
    // Update only readiness: preserve an unsaved distance editor and keyboard focus.
    if (page === PageId.SETUP) main.querySelector('#next').disabled = !canEnter(PageId.PRACTICE);
  });
  root.addEventListener('click', (e) => {
    const b = e.target.closest('button');
    if (
      !b ||
      b.disabled ||
      b.id !== 'correction-change' ||
      ![PageId.RIGHT, PageId.LEFT, PageId.PRACTICE, PageId.SWITCH].includes(page)
    )
      return;
    if (formState.correction === 'unrecorded') recordQualityReset('correction');
    changeCorrection('unrecorded');
    // Even an unrecorded change must discard responses made under the previous conditions.
    clearProgress();
    formState.setup = [false, false];
    go(PageId.SETUP);
    main.querySelector('#correction')?.focus();
  });
  // CORRECTION UI END
  // DISTANCE UI START
  root.addEventListener('click', (e) => {
    const b = e.target.closest('button');
    if (!b || b.disabled) return;
    if (
      b.id === 'position-change' &&
      [PageId.RIGHT, PageId.LEFT, PageId.PRACTICE, PageId.SWITCH].includes(page)
    ) {
      clearPositionProgress();
      formState.distanceEditing = false;
      formState.setup = [false, false];
      go(PageId.SETUP);
      return;
    }
    if (page !== PageId.SETUP) return;
    if (b.id === 'distance-open') {
      formState.distanceEditing = true;
      render();
      main.querySelector('#distance-cm')?.focus();
      return;
    }
    if (formState.distanceEditing && ['distance-skip', 'distance-cancel'].includes(b.id)) {
      if (b.id === 'distance-skip') clearPositionProgress();
      formState.distanceEditing = false;
      render();
      main.querySelector('#distance-open')?.focus();
      return;
    }
    if (b.id === 'distance-save' && formState.distanceEditing) {
      const input = main.querySelector('#distance-cm'),
        mm = parseDistanceCm(input.value);
      const confirmed = ['distance-measured', 'distance-stable', 'distance-input'].every(
        (id) => main.querySelector('#' + id).checked,
      );
      if (mm === null || !confirmed) {
        main.querySelector('#distance-error').textContent =
          mm === null
            ? 'Masukkan jarak positif dalam cm, misalnya 150 atau 150,5.'
            : 'Centang ketiga konfirmasi setelah memeriksa posisi dan alat jawab.';
        if (mm === null) input.focus();
        return;
      }
      clearPositionProgress();
      formState.distance = { mm };
      formState.distanceEditing = false;
      render();
      main.querySelector('#distance-open')?.focus();
    }
  });
  // DISTANCE UI END
  // SUMMARY EXPORT START
  function exportSummary(kind) {
    if (page !== PageId.REPORT || !canEnter(PageId.REPORT)) return;
    const status = main.querySelector('#export-status');
    if (kind === 'print') {
      try {
        window.print();
        status.textContent =
          'Dialog cetak ditutup. File PDF hanya tersimpan jika kamu memilih menyimpannya.';
      } catch {
        status.textContent = 'Dialog cetak tidak dapat dibuka. Kamu masih dapat mengunduh catatan teks.';
      }
      return;
    }
    if (!['text', 'json', 'csv'].includes(kind)) return;
    let url, link;
    try {
      let content, type, filename;
      if (kind === 'text') {
        content =
          '\uFEFFMataCheck - Catatan simulasi\nBukan pemeriksaan mata atau resep.\n\n' +
          main.querySelector('#session-report').innerText;
        type = 'text/plain';
        filename = 'MataCheck-catatan-simulasi.txt';
      } else {
        const data = evaluationData(formState, answers, APP_VERSION);
        if (!data) {
          status.textContent =
            'Data evaluasi tidak konsisten atau ID sesi tidak tersedia. Gunakan catatan teks.';
          return;
        }
        content = kind === 'json' ? JSON.stringify(data, null, 2) : '\uFEFF' + evaluationCsv(data);
        type = kind === 'json' ? 'application/json' : 'text/csv';
        filename = 'MataCheck-' + data.sessionId + '.' + kind;
      }
      url = URL.createObjectURL(new Blob([content], { type: type + ';charset=utf-8' }));
      link = document.createElement('a');
      link.href = url;
      link.download = filename;
      document.body.append(link);
      link.click();
      status.textContent = 'Permintaan unduh dikirim ke browser. Periksa folder unduhanmu.';
    } catch {
      status.textContent = 'Catatan belum berhasil diunduh. Coba lagi atau gunakan Cetak / simpan PDF.';
    } finally {
      link?.remove();
      if (url) setTimeout(() => URL.revokeObjectURL(url), 10000);
    }
  }
  root.addEventListener('click', (e) => {
    const button = e.target.closest('button');
    if (!button || button.disabled) return;
    if (button.id === 'download-summary') exportSummary('text');
    if (button.id === 'download-json') exportSummary('json');
    if (button.id === 'download-csv') exportSummary('csv');
    if (button.id === 'print-summary') exportSummary('print');
  });
  // SUMMARY EXPORT END
  // INTERRUPTION START
  function interruptSession() {
    heldKeys.clear();
    if (page === PageId.SETUP && formState.distanceEditing) {
      for (const id of ['distance-measured', 'distance-stable', 'distance-input'])
        main.querySelector('#' + id).checked = false;
      main.querySelector('#distance-error').textContent =
        'Persiapan jarak terhenti karena kamu meninggalkan halaman atau jendela. Angka jarak tetap tersimpan di isian; periksa kembali pengukuran, posisi, dan alat jawab sebelum mencentang ketiga konfirmasi.';
      return;
    }
    const c = formState.calibration;
    if (
      page === PageId.CALIBRATION &&
      c?.status === 'pending' &&
      (c.first !== null || c.stage === 'verify')
    ) {
      const failures = c.failures;
      formState.calibration = newCalibration();
      formState.calibration.failures = failures;
      formState.calibration.message =
        'Pencocokan terhenti. Mulai lagi dari garis pertama agar kedua ukuran diambil dalam kondisi yang sama.';
      render();
      return;
    }
    if (page === PageId.PRACTICE && formState.practiced) {
      formState.practiced = false;
      formState.practiceInterrupted = true;
      render();
      return;
    }
    if (page === PageId.SWITCH && formState.switched) {
      formState.switched = false;
      main.querySelector('#switch-eye').checked = false;
      main.querySelector('#next').disabled = true;
      main.querySelector('#switch-status').textContent =
        'Pergantian mata terhenti. Pastikan mata kanan tertutup dan mata kiri terbuka, lalu centang ulang. Respons mata kanan tetap tersimpan.';
      return;
    }
    if (!ready || ![PageId.RIGHT, PageId.LEFT].includes(page) || interrupted) return;
    formState.trialClock = null;
    formState.interruptions[page - 3]++;
    answers[page - 3] = [];
    q = 0;
    paused = true;
    interrupted = true;
    render();
  }
  // INTERRUPTION END
  window.addEventListener('blur', interruptSession);
  // RESTORE FOCUS START
  function restoreSessionFocus() {
    checkCalibration();
    if (interrupted) main.querySelector('#pause')?.focus({ preventScroll: true });
    else if (page === PageId.PRACTICE && formState.practiceInterrupted)
      main.querySelector('[data-practice="kanan"]')?.focus({ preventScroll: true });
    else if (
      page === PageId.SWITCH &&
      !formState.switched &&
      main.querySelector('#switch-status').textContent
    )
      main.querySelector('#switch-eye').focus({ preventScroll: true });
  }
  // RESTORE FOCUS END
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) interruptSession();
    else restoreSessionFocus();
  });

  root.addEventListener('input', (e) => {
    if (page === PageId.CALIBRATION && e.target.id === 'cal-width' && main.contains(e.target)) {
      const c = formState.calibration;
      if (c?.status !== 'pending') return;
      c.width = Number(e.target.value);
      main.querySelector('#cal-area').innerHTML = calibrationLine(c.width);
      fitCalibration();
    }
  });
  root.addEventListener('click', (e) => {
    const b = e.target.closest('button');
    if (!b || b.disabled) return;
    if (b.id === 'cal-open') {
      if (!formState.calibration || formState.calibration.status === 'skipped') {
        const failures = formState.calibration?.failures ?? 0;
        formState.calibration = newCalibration();
        formState.calibration.failures = failures;
        if (failures >= 3) {
          formState.calibration.status = 'blocked';
          formState.calibration.message =
            'Tiga percobaan belum sesuai. Hapus sesi untuk mulai ulang, atau lanjutkan demo.';
        }
      }
      go(PageId.CALIBRATION);
      fitCalibration();
      return;
    }
    const c = formState.calibration;
    if (!c) return;
    if (b.id === 'cal-screen-change') {
      invalidateCalibration();
      return;
    }
    if (page !== PageId.CALIBRATION || !main.contains(b)) return;
    if (b.id === 'rotate-ruler') {
      if (c.status === 'valid' && c.preview) renderRulerPreview(c, (c.preview.direction + 1) % 4);
      return;
    }
    if (b.id === 'cal-next-axis' || b.id === 'cal-prev-axis') {
      if (b.id === 'cal-next-axis' && !fitCalibration()) return;
      showRulerAxis(b.id === 'cal-next-axis');
      return;
    }
    if (b.id === 'cal-skip') {
      c.status = 'skipped';
      c.verification = null;
      c.scale = null;
      c.first = null;
      c.second = null;
      c.preview = null;
      c.snapshot = null;
      go(PageId.SETUP);
      return;
    }
    if (b.id === 'cal-retry') {
      const failures = c.failures;
      formState.calibration = newCalibration();
      formState.calibration.failures = failures;
    }
    if (b.id === 'cal-reset' || b.dataset.calAdjust) {
      const slider = main.querySelector('#cal-width');
      if (!slider) return;
      slider.value =
        b.id === 'cal-reset'
          ? c.stage === 'match2'
            ? c.first > 300
              ? 240
              : 360
            : 300
          : Number(slider.value) + Number(b.dataset.calAdjust);
      slider.dispatchEvent(new Event('input', { bubbles: true }));
      return;
    }
    if (b.id === 'cal-match' && c.status === 'pending') {
      if (!fitCalibration()) return;
      const box = main.querySelector('.cal-line').getBoundingClientRect();
      if (c.snapshot && c.snapshot !== displaySnapshot()) {
        invalidateCalibration();
        return;
      }
      c.snapshot = displaySnapshot();
      recordMatch(c, box.width - 12);
    }
    if (b.id === 'cal-verify' && c.status === 'pending') {
      if (main.querySelector('#axis-y').hidden || !fitCalibration()) return;
      if (c.snapshot !== displaySnapshot()) {
        invalidateCalibration();
        return;
      }
      if (verifyCalibration(c, main.querySelector('#cal-x').value, main.querySelector('#cal-y').value))
        c.snapshot = displaySnapshot();
    }
    render();
    fitCalibration();
    main.querySelector('#cal-message')?.focus();
  });
  for (const event of ['resize', 'orientationchange']) window.addEventListener(event, checkCalibration);
  window.visualViewport?.addEventListener('resize', checkCalibration);
  screen.orientation?.addEventListener?.('change', checkCalibration);
  document.addEventListener('fullscreenchange', checkCalibration);
  window.addEventListener('focus', restoreSessionFocus);
  window.addEventListener('pageshow', (e) => {
    if (e.persisted) {
      heldKeys.clear();
      root.querySelector('#clear-session').click();
    }
  });
  let densityQuery;
  function watchDensity() {
    densityQuery?.removeEventListener('change', densityChanged);
    densityQuery = window.matchMedia('(resolution: ' + devicePixelRatio + 'dppx)');
    densityQuery.addEventListener('change', densityChanged);
  }
  function densityChanged() {
    checkCalibration();
    watchDensity();
  }
  watchDensity();
  render();
})();
