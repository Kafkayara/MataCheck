// DEMO STIMULUS START
function newDirections() {
  return Array.from({ length: 3 }, () => Math.floor(Math.random() * 4));
}
function demoSymbol(direction) {
  if (!Number.isInteger(direction) || direction < 0 || direction > 3) return '';
  return `<b aria-hidden="true"><svg class="demo-e" viewBox="0 0 5 5" focusable="false" style="transform:rotate(${direction * 90}deg)"><path d="M0 0H5V1H1V2H5V3H1V4H5V5H0Z"/></svg></b>`;
}
function trialLog(eye, answers, formState) {
  const directions = ['Kanan', 'Bawah', 'Kiri', 'Atas'];
  const responses = {
    atas: 'Atas',
    kanan: 'Kanan',
    bawah: 'Bawah',
    kiri: 'Kiri',
    'tidak terlihat': 'Tidak terlihat',
  };
  return answers[eye]
    .map((answer, index) => {
      const direction = formState.directions[eye][index];
      const symbol =
        Number.isInteger(direction) && direction >= 0 && direction < 4
          ? directions[direction]
          : 'Tidak tercatat';
      const response = Object.hasOwn(responses, answer) ? responses[answer] : 'Tidak tercatat';
      return (
        '<li><span class="trial-symbol">Simbol: <strong>' +
        symbol +
        '</strong></span><span class="trial-response">Respons: <strong>' +
        response +
        '</strong></span></li>'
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
