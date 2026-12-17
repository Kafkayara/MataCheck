const { section, read, contextWithSession } = require('./app-context.cjs');
const vm = require('node:vm'),
  assert = require('node:assert/strict');
const block = read('calibration.js');
assert(block, 'Calibration model missing');
const ctx = contextWithSession({});
vm.runInContext(block, ctx);
const create = () => ctx.newCalibration();
for (const value of [
  '0x32',
  '5e1',
  '0b110010',
  '0o62',
  '+50',
  '50 mm',
  '49,5.0',
  '50,0,0',
  null,
  undefined,
  {},
  [50],
]) {
  for (const axis of [0, 1]) {
    const invalid = create();
    ctx.recordMatch(invalid, 380);
    ctx.recordMatch(invalid, 380);
    const readings = ['50', '50'];
    readings[axis] = value;
    assert.equal(
      ctx.verifyCalibration(invalid, ...readings),
      false,
      'Non-decimal ruler reading accepted: ' + String(value),
    );
    assert.equal(invalid.failures, 1);
    assert.equal(invalid.scale, null);
    assert.equal(invalid.verification, null);
  }
}
for (const readings of [
  [' 49,5 ', '50.5'],
  ['049', '051'],
  [50, 50],
]) {
  const valid = create();
  ctx.recordMatch(valid, 380);
  ctx.recordMatch(valid, 380);
  assert.equal(
    ctx.verifyCalibration(valid, ...readings),
    true,
    'Ordinary decimal ruler reading rejected',
  );
}
let c = create();
ctx.recordMatch(c, 380);
assert.equal(c.stage, 'match2');
ctx.recordMatch(c, 384);
assert.equal(c.stage, 'verify');
assert.equal(c.scale, 3.82);
assert.equal(ctx.verifyCalibration(c, '50', '50'), true);
assert.equal(c.status, 'valid');
assert.equal(c.second, 384);
assert(ctx.calibrationEvidence(c).includes('380 dan 384 piksel CSS'));
assert(ctx.calibrationEvidence(c).includes('Selisih relatif: 1,0471%'));
assert(ctx.calibrationEvidence(c).includes('3,82 piksel CSS/mm'));
assert.equal(ctx.calibrationMetrics({ ...c, status: 'stale' }), '');
assert.equal(ctx.calibrationMetrics({ ...c, second: Infinity }), '');
assert.equal(ctx.calibrationMetrics({ ...c, scale: 3.81 }), '');
assert.equal(c.verification.horizontalMm, 50);
assert.equal(c.verification.verticalMm, 50);
assert(ctx.calibrationEvidence(c).includes('horizontal 50 mm'));
assert(ctx.calibrationEvidence(c).includes('vertikal 50 mm'));
assert.equal(
  ctx.calibrationEvidence({ status: 'valid' }),
  'Pembacaan verifikasi penggaris tidak tersedia.',
);
assert.equal(
  ctx.calibrationEvidence({ status: 'stale', verification: { horizontalMm: 50, verticalMm: 50 } }),
  'Pembacaan verifikasi penggaris tidak tersedia.',
);
for (const [second, expected] of [
  [404, 'verify'],
  [404.1, 'match1'],
]) {
  const boundary = create();
  ctx.recordMatch(boundary, 396);
  ctx.recordMatch(boundary, second);
  assert.equal(boundary.stage, expected, 'Relative difference must include exactly 2%');
}
const failed = create();
ctx.recordMatch(failed, 380);
ctx.recordMatch(failed, 380);
assert.equal(ctx.verifyCalibration(failed, '50', '52'), false);
assert.equal(failed.verification, null);
assert.equal(failed.second, null);
assert.equal(failed.first, null);
assert.equal(failed.scale, null);
const decimal = create();
ctx.recordMatch(decimal, 380);
ctx.recordMatch(decimal, 380);
assert.equal(ctx.verifyCalibration(decimal, '49,5', '50.5'), true);
assert.equal(decimal.verification.horizontalMm, 49.5);
assert.equal(decimal.verification.verticalMm, 50.5);
assert(ctx.calibrationEvidence(decimal).includes('horizontal 49,5 mm; vertikal 50,5 mm'));
for (const status of ['skipped', 'blocked', 'pending'])
  assert.equal(
    ctx.calibrationEvidence({ ...decimal, status }),
    'Pembacaan verifikasi penggaris tidak tersedia.',
  );
assert.equal(
  ctx.calibrationEvidence({ status: 'valid', verification: { horizontalMm: '<img>', verticalMm: 50 } }),
  'Pembacaan verifikasi penggaris tidak tersedia.',
);
for (const v of [0, -1, NaN, Infinity]) {
  c = create();
  ctx.recordMatch(c, v);
  assert.equal(c.status, 'pending');
  assert.equal(c.failures, 1);
}
c = create();
ctx.recordMatch(c, 380);
ctx.recordMatch(c, 420);
assert.equal(c.failures, 1);
assert.equal(c.scale, null);
ctx.recordMatch(c, 380);
ctx.recordMatch(c, 380);
assert.equal(ctx.verifyCalibration(c, '50', '52'), false);
assert.equal(c.failures, 2);
ctx.recordMatch(c, 380);
ctx.recordMatch(c, 380);
ctx.verifyCalibration(c, '', '50');
assert.equal(c.status, 'blocked');
assert.equal(c.failures, 3);
ctx.recordMatch(c, 380);
assert.equal(c.status, 'blocked');
assert.equal(c.failures, 3);
c = create();
ctx.recordMatch(c, 380);
ctx.recordMatch(c, 380);
assert.equal(ctx.verifyCalibration(c, '49', '51'), true);
console.log('PASS: calibration scale, two axes, invalid measurements, three-failure lock');

vm.runInContext(section('QUALITY RESET'), ctx);
const invalidate = section('INVALIDATE');
const state = {
  distance: { mm: 1500 },
  distanceEditing: true,
  calibration: {
    status: 'valid',
    verification: { horizontalMm: 49.5, verticalMm: 50.5 },
    scale: 3.82,
    first: 380,
    second: 384,
    snapshot: 'old',
  },
  practiced: true,
  switched: true,
};
Object.assign(ctx, {
  formState: state,
  page: 4,
  answers: [['a', 'b', 'c'], ['a']],
  q: 1,
  ready: true,
  paused: false,
  render() {},
  main: { querySelector: () => ({ focus() {} }) },
});
vm.runInContext(invalidate, ctx);
ctx.invalidateCalibration();
assert.equal(ctx.page, 8);
assert.equal(state.calibration.status, 'stale');
assert.equal(state.calibration.scale, null);
assert.equal(state.calibration.second, null);
assert.equal(
  state.calibration.verification,
  null,
  'Display invalidation must discard old ruler readings',
);
assert.equal(state.distance, null);
assert.equal(state.distanceEditing, false);
assert.equal(ctx.answers.flat().length, 0);
assert.equal(ctx.ready, false);
assert.equal(state.practiced, false);
state.calibration.status = 'skipped';
ctx.page = 3;
ctx.invalidateCalibration();
assert.equal(ctx.page, 3);
console.log('PASS: display change clears responses and readiness; skipped demo remains available');
const check = section('DISPLAY CHECK');
Object.assign(ctx, { displaySnapshot: () => 'current', fitCalibration() {}, page: 3 });
state.calibration = { status: 'valid', snapshot: 'current', scale: 3.82 };
vm.runInContext(check, ctx);
ctx.checkCalibration();
assert.equal(ctx.page, 3);
state.calibration.snapshot = 'previous';
ctx.checkCalibration();
assert.equal(ctx.page, 8);
assert.equal(state.calibration.status, 'stale');
console.log('PASS: unchanged display retained; changed snapshot triggers invalidation');
assert.equal(
  state.qualityResets.display,
  1,
  'Repeated invalidation without responses must not count again',
);
state.completedAt = '2026-11-20T00:00:00.000Z';
state.calibration = { status: 'valid', scale: 3.82, snapshot: 'old' };
ctx.page = 0;
ctx.answers = [
  ['atas', 'kanan', 'kiri'],
  ['atas', 'kanan', 'kiri'],
];
ctx.invalidateCalibration();
assert.equal(
  state.calibration.status,
  'valid',
  'Leaving summary for home must not unfreeze a completed report',
);
assert.equal(ctx.answers.flat().length, 6);

// Simulate individual browser signals, without claiming physical zoom or monitor coverage.
const display = contextWithSession({
  innerWidth: 1200,
  innerHeight: 800,
  devicePixelRatio: 1,
  window: { visualViewport: { scale: 1 } },
  screen: {
    width: 1440,
    height: 900,
    availWidth: 1440,
    availHeight: 860,
    orientation: { type: 'landscape-primary', angle: 0 },
  },
  document: { fullscreenElement: null },
  page: 3,
  formState: { calibration: {} },
  fitCalibration() {},
  invalidateCalibration() {
    display.invalidated = true;
  },
});
vm.runInContext(section('DISPLAY SNAPSHOT') + '\n' + section('DISPLAY CHECK'), display);
display.formState.calibration.snapshot = display.displaySnapshot();
for (const [target, key, changed] of [
  [display, 'devicePixelRatio', 1.25],
  [display.window.visualViewport, 'scale', 1.5],
  [display, 'innerWidth', 1199],
  [display, 'innerHeight', 799],
  [display.screen, 'availWidth', 1400],
  [display.screen, 'availHeight', 820],
  [display.screen.orientation, 'type', 'portrait-primary'],
  [display.screen.orientation, 'angle', 90],
  [display.document, 'fullscreenElement', {}],
]) {
  const original = target[key];
  display.invalidated = false;
  display.checkCalibration();
  assert.equal(display.invalidated, false, 'Stable display reset');
  target[key] = changed;
  display.checkCalibration();
  assert(display.invalidated, 'Missed display signal: ' + key);
  target[key] = original;
}
console.log('PASS: simulated viewport, DPR, zoom, orientation, available area and fullscreen changes');
