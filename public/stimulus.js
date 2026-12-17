// DEMO STIMULUS START
function newDirections() {
  return Array.from({ length: 3 }, () => Math.floor(Math.random() * 4));
}
const DEMO_SIDE_PX = 120;
const RULER_REFERENCE_MM = 50;
const E_DIRECTIONS = ['Kanan', 'Bawah', 'Kiri', 'Atas'];

function symbolSvg(direction, side, preview = false) {
  if (!Number.isInteger(direction) || direction < 0 || direction >= E_DIRECTIONS.length) return '';
  if (!Number.isFinite(side) || side <= 0) return '';
  return `<svg class="${preview ? 'ruler-e' : 'demo-e'}" width="${side}" height="${side}"
    viewBox="0 0 5 5" focusable="false" aria-hidden="true" style="transform:rotate(${direction * 90}deg)"><path d="M0 0H5V1H1V2H5V3H1V4H5V5H0Z"/></svg>`;
}

function demoSymbol(direction) {
  const svg = symbolSvg(direction, DEMO_SIDE_PX);
  return svg ? '<b aria-hidden="true">' + svg + '</b>' : '';
}

// Reuse the ruler reference for a geometry check only. Never set trial sizes from this preview.
function rulerSide(c) {
  if (!hasVerifiedScale(c)) return null;
  const side = RULER_REFERENCE_MM * c.scale;
  return Number.isFinite(side) && side > 0 ? side : null;
}

function previewRecord(requested, rect, availableWidth, availableHeight, direction) {
  if (
    ![requested, rect.width, rect.height, availableWidth, availableHeight].every(
      (n) => Number.isFinite(n) && n > 0,
    )
  )
    return null;
  if (
    Math.max(requested, rect.width) > availableWidth ||
    Math.max(requested, rect.height) > availableHeight
  )
    return null;
  if (!Number.isInteger(direction) || direction < 0 || direction >= E_DIRECTIONS.length) return null;
  return { requested, width: rect.width, height: rect.height, direction };
}

function previewDescription(c) {
  const requested = rulerSide(c);
  if (!requested) return 'Pratinjau ukuran fisik tidak tersedia tanpa kalibrasi yang berlaku.';
  const record = c.preview;
  const format = (n) => n.toLocaleString('id-ID', { maximumFractionDigits: 4 });
  const target =
    'Target sisi E ' +
    RULER_REFERENCE_MM +
    ' mm. Ukuran yang diminta ' +
    format(requested) +
    ' piksel CSS.';
  if (!record || record.requested !== requested)
    return target + ' Pratinjau tidak tersedia pada ruang tampilan ini.';
  return (
    target +
    ' Ukuran yang dirender browser ' +
    format(record.width) +
    ' × ' +
    format(record.height) +
    ' piksel CSS. Arah terakhir: ' +
    E_DIRECTIONS[record.direction] +
    '. Ukuran fisik perlu diperiksa dengan penggaris.'
  );
}

function demoFits(container) {
  const svg = container?.querySelector('.demo-e');
  if (!svg) return false;
  const box = svg.getBoundingClientRect();
  const frame = container.getBoundingClientRect();
  return (
    box.width === DEMO_SIDE_PX &&
    box.height === DEMO_SIDE_PX &&
    box.left >= frame.left &&
    box.right <= frame.right &&
    box.top >= frame.top &&
    box.bottom <= frame.bottom
  );
}

function trialLog(records) {
  const responses = {
    atas: 'Atas',
    kanan: 'Kanan',
    bawah: 'Bawah',
    kiri: 'Kiri',
    'tidak terlihat': 'Tidak terlihat',
  };
  return records
    .map(({ answer, direction, activeMs, pauses }) => {
      const duration =
        Number.isSafeInteger(activeMs) && activeMs >= 0 ? activeMs + ' ms' : 'Tidak tercatat';
      const pauseLabel = Number.isSafeInteger(pauses) && pauses > 0 ? ' · Jeda ' + pauses + ' kali' : '';
      const symbol =
        Number.isInteger(direction) && direction >= 0 && direction < 4
          ? E_DIRECTIONS[direction]
          : 'Tidak tercatat';
      const response = Object.hasOwn(responses, answer) ? responses[answer] : 'Tidak tercatat';
      return (
        '<li><span class="trial-symbol">Simbol: <strong>' +
        symbol +
        '</strong></span><span class="trial-response">Respons: <strong>' +
        response +
        '</strong></span><span class="trial-time">Waktu aktif: ' +
        duration +
        pauseLabel +
        '</span></li>'
      );
    })
    .join('');
}
// DEMO STIMULUS END
function eyeGuide(activeEye) {
  return (
    '<div class="eye-guide" role="img" aria-label="Kiri layar: mata kiri ' +
    (activeEye === 'kiri' ? 'terbuka' : 'ditutup') +
    '. Kanan layar: mata kanan ' +
    (activeEye === 'kanan' ? 'terbuka' : 'ditutup') +
    '.">' +
    ['kiri', 'kanan']
      .map((side) => {
        const open = side === activeEye;
        const drawing = open
          ? '<path d="M10 30Q50 -5 90 30Q50 65 10 30Z"/><circle cx="50" cy="30" r="12"/>'
          : '<path d="M10 30Q50 60 90 30M25 40L20 50M50 46V57M75 40L80 50"/>';
        return (
          '<span data-eye="' +
          side +
          '" class="' +
          (open ? 'eye-open' : 'eye-closed') +
          '"><svg viewBox="0 0 100 60" aria-hidden="true">' +
          drawing +
          '</svg>Mata ' +
          side +
          '<strong>' +
          (open ? 'TERBUKA' : 'DITUTUP') +
          '</strong></span>'
        );
      })
      .join('') +
    '</div>'
  );
}
