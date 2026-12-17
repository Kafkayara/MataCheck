const { read, contextWithSession } = require('./app-context.cjs');
const vm = require('node:vm'),
  assert = require('node:assert/strict');
const block = read('stimulus.js');
const values = [0, 0.25, 0.5, 0.75, 0.999999, 0];
let index = 0;
const math = Object.create(Math);
math.random = () => values[index++];
const ctx = contextWithSession({ Math: math });
vm.runInContext(block, ctx);
assert.deepEqual(Array.from(ctx.newDirections()), [0, 1, 2]);
assert.deepEqual(Array.from(ctx.newDirections()), [3, 3, 0]);
for (let i = 0; i < 4; i++) {
  const svg = ctx.demoSymbol(i);
  assert(svg.includes('viewBox="0 0 5 5"'));
  assert(svg.includes(`rotate(${i * 90}deg)`));
  assert(svg.includes('M0 0H5V1H1V2H5V3H1V4H5V5H0Z'));
  assert(svg.includes('aria-hidden="true"'));
}
for (const value of [-1, 4, NaN, undefined, '0']) assert.equal(ctx.demoSymbol(value), '');
console.log(
  'PASS: independent demo directions, fixed E geometry, four rotations, invalid values rejected',
);
ctx.formState = {
  directions: [
    [0, 1, 2, 3],
    [3, 0, 1],
  ],
};
ctx.answers = [['kanan', 'bawah', 'kiri', 'atas'], ['tidak terlihat']];
let log = ctx.trialLog(0, ctx.answers, ctx.formState);
for (const label of ['Kanan', 'Bawah', 'Kiri', 'Atas'])
  assert(log.includes('Simbol: <strong>' + label + '</strong>'));
assert.equal((log.match(/<li>/g) || []).length, 4);
log = ctx.trialLog(1, ctx.answers, ctx.formState);
assert.equal((log.match(/<li>/g) || []).length, 1, 'Unanswered trials must not appear');
assert(log.includes('Simbol: <strong>Atas'));
assert(log.includes('Respons: <strong>Tidak terlihat'));
ctx.formState.directions[1] = [];
ctx.answers[1] = ['<script>'];
log = ctx.trialLog(1, ctx.answers, ctx.formState);
assert(!log.includes('<script>'));
assert(log.includes('Tidak tercatat'));
ctx.answers[1] = [];
assert.equal(ctx.trialLog(1, ctx.answers, ctx.formState), '');
console.log(
  'PASS: displayed directions match recorded rotation, partial logs exclude unanswered trials, unknown values are not guessed',
);

vm.runInContext(read('calibration.js'), ctx);
const calibration = ctx.newCalibration();
ctx.recordMatch(calibration, 380);
ctx.recordMatch(calibration, 384);
assert.equal(ctx.rulerSide(calibration), null);
ctx.verifyCalibration(calibration, 50, 50);
assert.equal(ctx.rulerSide(calibration), 191);
for (const status of ['pending', 'stale', 'skipped', 'blocked']) {
  assert.equal(ctx.rulerSide({ ...calibration, status }), null);
}
for (const scale of [0, NaN, Infinity, 3.8, '3.82'])
  assert.equal(ctx.rulerSide({ ...calibration, scale }), null);
assert.equal(ctx.rulerSide({ ...calibration, verification: null }), null);
assert.equal(ctx.symbolSvg(0, '<script>', true), '');
for (const direction of [0, 1, 2, 3]) {
  const record = ctx.previewRecord(191, { width: 191, height: 191 }, 191, 191, direction);
  assert.equal(record.direction, direction);
  assert(ctx.symbolSvg(direction, 191, true).includes('width="191" height="191"'));
  assert(ctx.demoSymbol(direction).includes('width="120" height="120"'));
}
assert.equal(ctx.previewRecord(191, { width: 191, height: 191 }, 190, 500, 0), null);
assert.equal(ctx.previewRecord(191, { width: 191, height: 191 }, 500, 190, 0), null);
assert.equal(ctx.previewRecord(191, { width: 0, height: 191 }, 500, 500, 0), null);
assert.equal(ctx.demoFits(null), false);
assert.equal(ctx.demoFits({ querySelector: () => null }), false);
assert.equal(
  ctx.demoFits({
    querySelector: () => ({
      getBoundingClientRect: () => ({
        width: 120,
        height: 120,
        left: -1,
        top: 0,
        right: 119,
        bottom: 120,
      }),
    }),
    getBoundingClientRect: () => ({ left: 0, top: 0, right: 130, bottom: 130 }),
  }),
  false,
);
console.log('PASS: verified ruler preview, viewport limits, demo geometry and clipping');
