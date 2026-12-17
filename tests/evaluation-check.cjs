const assert = require('node:assert/strict');
const { contextWithSession, read } = require('./app-context.cjs');
const vm = require('node:vm');
const { webcrypto } = require('node:crypto');
const ctx = contextWithSession({ crypto: webcrypto });
vm.runInContext(read('calibration.js'), ctx);
vm.runInContext(read('evaluation.js'), ctx);
const version = require('../package.json').version;
const id = ctx.newSessionId();
assert.match(id, /^mc-[a-f0-9]{24}$/);
assert.notEqual(ctx.newSessionId(), id);
ctx.crypto = null;
assert.equal(ctx.newSessionId(), null);
const state = {
  ...ctx.createSession(),
  sessionId: id,
  startedAt: '2026-12-17T09:55:00Z',
  condition: 'no',
  consent: true,
  completedAt: '2026-12-17T10:00:00Z',
  mode: 'solo',
  age: 42,
  ageInput: 'private-age',
  distance: { mm: 1234 },
  calibration: {
    status: 'valid',
    snapshot: 'private-screen',
    first: 380,
    second: 380,
    scale: 3.8,
    verification: { horizontalMm: 50, verticalMm: 50 },
  },
  directions: [
    [0, 1, 2],
    [3, 0, 2],
  ],
};
const answers = state.directions.map((list, eye) =>
  list.map((d, i) => ({
    ...ctx.recordResponse(eye, i, d, i === 1 ? 'tidak terlihat' : 'atas', null, 0),
    activeMs: i === 0 ? 0 : null,
    private: 'private-trial',
  })),
);
const build = (s = state, a = answers) => ctx.evaluationData(s, a, version);
for (let n = 0; n <= 6; n++) {
  const partial = { ...state, endedEarly: n < 6 };
  const data = build(partial, [answers[0].slice(0, n), answers[1].slice(0, Math.max(0, n - 3))]);
  assert.equal(data.totalResponses, n);
  assert.equal(data.rulerMatched, true);
  assert.equal(data.distanceRecorded, true);
  assert.equal(data.status, n < 6 ? 'partial' : 'complete');
  const json = JSON.stringify(data);
  assert(!/private|ageInput|completedAt|startedAt|snapshot|1234/.test(json));
  const csv = ctx.evaluationCsv(data);
  const [header, ...rows] = csv
    .trimEnd()
    .split('\r\n')
    .map((line) => line.split(','));
  assert.equal(rows.length, n + 2);
  assert(rows.every((row) => row.length === header.length && row[header.indexOf('session_id')] === id));
  const trials = rows.filter((row) => row[header.indexOf('row_type')] === 'trial');
  assert.equal(trials.length, n);
  if (n) assert.equal(trials[0][header.indexOf('active_ms')], '0');
  if (n >= 2) assert.equal(trials[1][header.indexOf('active_ms')], '');
}
for (const changes of [
  { eye: 1 },
  { trialNumber: 2 },
  { direction: 3 },
  { answer: '=1+2' },
  { activeMs: -1 },
  { activeMs: NaN },
  { pauses: 0.5 },
]) {
  const copy = structuredClone(answers);
  Object.assign(copy[0][0], changes);
  assert.equal(build(state, copy), null);
}
for (const changes of [
  { sessionId: null },
  { distance: { mm: -1 } },
  { calibration: { status: 'valid' } },
  { calibration: { status: 'stale' } },
  { consent: false },
  { condition: 'yes' },
  { startedAt: 'invalid' },
  { sessionId: '=1+2' },
  { mode: 'bad' },
  { endedEarly: true },
  { completedAt: null },
  { screeningStopped: true },
  { interruptions: [-1, 1] },
]) {
  assert.equal(build({ ...state, ...changes }), null);
}
assert.equal(build({ ...state, endedEarly: true }, [[], answers[1]]), null);
assert.equal(build(state, [answers[0], []]), null);
assert.equal(
  build({ ...state, calibration: { status: 'skipped' }, distance: null }).rulerMatched,
  false,
);
assert.equal(build({ ...state, calibration: null, distance: null }).distanceRecorded, false);
console.log(
  'PASS: random session IDs, 0-6 response exports, missing vs zero time, privacy allowlist and consistency checks',
);
