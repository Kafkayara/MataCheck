const { section, contextWithSession } = require('./app-context.cjs');
const vm = require('node:vm'),
  assert = require('node:assert/strict');
let time = 1000,
  attached = true;
const ctx = contextWithSession({
  performance: { now: () => time },
  formState: { directions: [[0, 1, 2], []], trialClock: { startedAt: 900, elapsed: 0, pauses: 0 } },
  page: 3,
  q: 0,
  ready: true,
  paused: false,
  answers: [[], []],
  render() {},
  go(n) {
    ctx.page = n;
  },
  main: { contains: () => attached, querySelector: () => ({ focus() {} }) },
});
const box = { left: 0, top: 0, right: 120, bottom: 120, width: 120, height: 120 };
const frame = {
  querySelector: () => ({ getBoundingClientRect: () => box }),
  getBoundingClientRect: () => box,
};
const warning = { hidden: true };
ctx.main.querySelector = (s) =>
  s === '.symbol' ? frame : s === '#symbol-error' ? warning : { focus() {} };
vm.runInContext(require('./app-context.cjs').read('stimulus.js'), ctx);
vm.runInContext(section('ANSWER INPUT'), ctx);
const button = { dataset: { answer: 'atas' }, disabled: false },
  press = (detail = 1) => ctx.submitAnswer(button, { detail });
box.height = 119;
press();
assert.equal(ctx.q, 0);
assert.equal(warning.hidden, false);
box.height = 120;
press();
assert.equal(ctx.q, 1);
assert.equal(ctx.answers[0][0].activeMs, 100);
assert.equal(ctx.answers[0][0].direction, 0);
assert.equal(ctx.answers[0][0].answer, 'atas');
assert.equal(ctx.answers[0][0].trialNumber, 1);
time += 50;
press(2);
assert.equal(ctx.q, 1);
press(1);
assert.equal(ctx.q, 1, 'Fast tap after DOM replacement counted twice');
time += 300;
attached = false;
press();
assert.equal(ctx.q, 1);
attached = true;
ctx.paused = true;
press();
assert.equal(ctx.q, 1);
ctx.paused = false;
button.dataset.answer = 'invalid';
press();
assert.equal(ctx.q, 1);
button.dataset.answer = 'atas';
press();
assert.equal(ctx.q, 2);
press(0);
assert.equal(ctx.page, 7);
assert.equal(ctx.answers[0].length, 3);
press(0);
assert.equal(ctx.answers[0].length, 3);
const state = { mode: null, setup: [false, false], distanceEditing: false, calibration: null };
ctx.formState = state;
vm.runInContext(section('PREPARATION STATUS'), ctx);
assert(ctx.preparationMessage().includes('Pilih cara'));
state.mode = 'solo';
assert(ctx.preparationMessage().includes('Centang'));
state.setup = [true, true];
state.distanceEditing = true;
assert(ctx.preparationMessage().includes('catatan jarak'));
state.distanceEditing = false;
state.calibration = { status: 'stale' };
assert(ctx.preparationMessage().includes('ukuran layar'));
state.calibration.status = 'skipped';
assert(ctx.preparationMessage().includes('siap'));
console.log(
  'PASS: pointer duplicate lock, stale/invalid/paused input, keyboard activation, actionable preparation status',
);

// Only active intervals contribute, including a valid zero on coarse clocks.
let clock = ctx.resumeTrial(null, 100);
assert.equal(ctx.resumeTrial(clock, 125), clock);
clock = ctx.pauseTrial(clock, 250);
assert.equal(ctx.pauseTrial(clock, 300), clock);
assert.equal(ctx.activeMilliseconds(clock, 350), null);
clock = ctx.resumeTrial(clock, 1250);
clock = ctx.pauseTrial(clock, 1300);
clock = ctx.resumeTrial(clock, 2000);
const record = ctx.recordResponse(1, 2, 3, 'tidak terlihat', clock, 2010);
assert.equal(record.activeMs, 210);
assert.equal(record.pauses, 2);
assert.equal(record.eye, 1);
assert.equal(record.trialNumber, 3);
assert.equal(ctx.activeMilliseconds(clock, 1999), null);
assert.equal(ctx.activeMilliseconds(clock, Infinity), null);
assert.equal(ctx.activeMilliseconds(null, 2000), null);
assert.equal(ctx.recordResponse(0, 0, 0, 'atas', ctx.resumeTrial(null, 0), 0).activeMs, 0);
const sample = [{ answer: 'atas' }, { answer: 'kiri' }, record];
assert.deepEqual(
  { ...ctx.describeEye(sample) },
  { directions: 2, unseen: 1, missing: 0, complete: true },
);
assert.deepEqual(
  { ...ctx.describeEye([record]) },
  { directions: 0, unseen: 1, missing: 2, complete: false },
);
assert.equal(ctx.describeEye([]).missing, 3);
assert.equal(ctx.describeEye([{ answer: 'invalid' }]).missing, 3);
console.log('PASS: active response timing, repeated pauses, missing clocks, unseen vs unanswered');
