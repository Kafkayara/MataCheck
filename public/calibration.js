// CALIBRATION MODEL START
function newCalibration() {
  return {
    verification: null,
    preview: null,
    status: 'pending',
    stage: 'match1',
    first: null,
    second: null,
    scale: null,
    width: 300,
    failures: 0,
    snapshot: null,
    message: '',
  };
}
function failCalibration(c) {
  c.verification = null;
  c.preview = null;
  c.failures++;
  c.first = null;
  c.second = null;
  c.scale = null;
  c.stage = 'match1';
  c.width = 300;
  c.snapshot = null;
  c.status = c.failures >= 3 ? 'blocked' : 'pending';
  c.message =
    c.status === 'blocked'
      ? 'Tiga percobaan belum sesuai. Kamu bisa melanjutkan demo tanpa kalibrasi atau menghapus sesi.'
      : 'Ukuran belum konsisten. Ulangi pencocokan dari awal.';
}
function recordMatch(c, pixels) {
  if (c.status !== 'pending' || !['match1', 'match2'].includes(c.stage)) return;
  if (!Number.isFinite(pixels) || pixels <= 0) {
    failCalibration(c);
    return;
  }
  if (c.stage === 'match1') {
    c.first = pixels;
    c.stage = 'match2';
    c.width = pixels > 300 ? 240 : 360;
    c.message = 'Cocokkan lagi dengan 10 cm pada penggaris.';
    return;
  }
  const average = (c.first + pixels) / 2;
  if (!Number.isFinite(average) || Math.abs(c.first - pixels) / average > 0.02) {
    failCalibration(c);
    return;
  }
  c.second = pixels;
  c.scale = average / 100;
  c.stage = 'verify';
  c.message = 'Ukur kedua garis verifikasi dengan penggaris.';
}
function verifyCalibration(c, x, y) {
  if (c.status !== 'pending' || c.stage !== 'verify') return false;
  const values = [x, y].map((v) =>
    typeof v === 'string' || typeof v === 'number' ? String(v).trim().replace(',', '.') : null,
  );
  if (values.some((v) => v === null || !/^\d+(?:\.\d+)?$/.test(v))) {
    failCalibration(c);
    c.message =
      'Masukkan pembacaan penggaris dalam angka desimal biasa (koma atau titik), tanpa satuan, notasi eksponen, atau kode bilangan. ' +
      c.message;
    return false;
  }
  if (values.some((v) => !Number.isFinite(Number(v)) || Number(v) < 49 || Number(v) > 51)) {
    failCalibration(c);
    return false;
  }
  c.verification = { horizontalMm: Number(values[0]), verticalMm: Number(values[1]) };
  c.status = 'valid';
  c.stage = 'done';
  c.message = 'Ukuran layar sudah dicocokkan dengan penggaris.';
  return true;
}
function hasVerifiedScale(c) {
  if (c?.status !== 'valid' || ![c.first, c.second, c.scale].every((n) => Number.isFinite(n) && n > 0))
    return false;
  const mean = (c.first + c.second) / 2;
  return (
    Math.abs(c.first - c.second) / mean <= 0.02 &&
    mean / 100 === c.scale &&
    [c.verification?.horizontalMm, c.verification?.verticalMm].every(
      (n) => Number.isFinite(n) && n >= 49 && n <= 51,
    )
  );
}
function calibrationMetrics(c) {
  if (!hasVerifiedScale(c)) return '';
  const difference = Math.abs(c.first - c.second) / ((c.first + c.second) / 2);
  const format = (n) => n.toLocaleString('id-ID', { maximumFractionDigits: 4 });
  return (
    ' Dua pencocokan 100 mm: ' +
    format(c.first) +
    ' dan ' +
    format(c.second) +
    ' piksel CSS. Selisih relatif: ' +
    format(difference * 100) +
    '%. Skala rata-rata: ' +
    format(c.scale) +
    ' piksel CSS/mm.'
  );
}
function calibrationEvidence(c) {
  const v = c?.verification;
  if (
    c?.status !== 'valid' ||
    !v ||
    ![v.horizontalMm, v.verticalMm].every((n) => Number.isFinite(n) && n >= 49 && n <= 51)
  )
    return 'Pembacaan verifikasi penggaris tidak tersedia.';
  return (
    'Pembacaan penggaris yang dimasukkan pengguna: horizontal ' +
    String(v.horizontalMm).replace('.', ',') +
    ' mm; vertikal ' +
    String(v.verticalMm).replace('.', ',') +
    ' mm. Acuan garis verifikasi 50 mm (rekayasa). Bukan pengukuran otomatis atau validasi klinis.' +
    calibrationMetrics(c)
  );
}
// CALIBRATION MODEL END
