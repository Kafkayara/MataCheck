const PageId = Object.freeze({
  HOME: 0,
  SCREENING: 1,
  SETUP: 2,
  RIGHT: 3,
  LEFT: 4,
  REPORT: 5,
  PRACTICE: 6,
  SWITCH: 7,
  CALIBRATION: 8,
});
function newSessionId() {
  try {
    const bytes = globalThis.crypto.getRandomValues(new Uint8Array(12));
    return 'mc-' + Array.from(bytes, (value) => value.toString(16).padStart(2, '0')).join('');
  } catch {
    // Local TXT and print remain usable without a random identifier.
    return null;
  }
}
function createSession() {
  return {
    sessionId: null,
    calibration: null,
    screeningStopped: false,
    age: null,
    ageInput: '',
    ageInvalid: false,
    condition: null,
    consent: false,
    mode: null,
    setup: [false, false],
    practiced: false,
    practiceInterrupted: false,
    switched: false,
    interruptions: [0, 0],
    qualityResets: { display: 0, position: 0, correction: 0 },
    directions: [[], []],
    trialClock: null,
    distance: null,
    distanceEditing: false,
    correction: 'unrecorded',
    endedEarly: false,
    startedAt: null,
    completedAt: null,
  };
}
function parseAge(input) {
  const text = input.trim(),
    value = Number(text);
  const ageInvalid = text !== '' && (!/^\d+$/.test(text) || !Number.isSafeInteger(value));
  return { ageInput: input, ageInvalid, age: text !== '' && !ageInvalid ? value : null };
}
function parseDistanceCm(value) {
  const text = String(value).trim().replace(',', '.');
  if (!/^\d+(?:\.\d+)?$/.test(text)) return null;
  const mm = Number(text) * 10;
  return Number.isFinite(mm) && mm > 0 ? mm : null;
}
function canVisit(n, formState, answers) {
  if (!Number.isInteger(n) || n < PageId.HOME || n > PageId.CALIBRATION) return false;
  if (n <= PageId.SCREENING)
    return n === PageId.HOME || (!formState.completedAt && !formState.endedEarly);
  if (
    formState.screeningStopped ||
    formState.condition !== 'no' ||
    !formState.consent ||
    formState.ageInvalid
  )
    return false;
  if (formState.endedEarly || formState.completedAt) return n === PageId.REPORT;
  if (n === PageId.SETUP) return true;
  if (n === PageId.CALIBRATION) return !!formState.calibration;
  if (formState.distanceEditing) return false;
  if (!['solo', 'helper'].includes(formState.mode) || !formState.setup.every(Boolean)) return false;
  if (formState.calibration && !['valid', 'skipped'].includes(formState.calibration.status))
    return false;
  if (n === PageId.PRACTICE) return true;
  if (!formState.practiced) return false;
  if (n === PageId.RIGHT) return true;
  if (answers[0].length !== 3) return false;
  if (n === PageId.SWITCH) return true;
  if (!formState.switched) return false;
  if (n === PageId.LEFT) return true;
  return answers[1].length === 3;
}

// Times describe browser interaction only. No wall clock, timeout or clinical threshold.
function resumeTrial(clock, now) {
  if (clock && clock.startedAt !== null) return clock;
  return { elapsed: clock ? clock.elapsed : 0, pauses: clock?.pauses ?? 0, startedAt: now };
}

function activeMilliseconds(clock, now) {
  if (
    !clock ||
    !Number.isFinite(clock.startedAt) ||
    !Number.isFinite(clock.elapsed) ||
    !Number.isFinite(now) ||
    now < clock.startedAt
  )
    return null;
  const elapsed = clock.elapsed + (now - clock.startedAt);
  return Number.isFinite(elapsed) && elapsed >= 0 ? elapsed : null;
}

function pauseTrial(clock, now) {
  if (!clock || clock.startedAt === null) return clock;
  return { elapsed: activeMilliseconds(clock, now), pauses: clock.pauses + 1, startedAt: null };
}

function recordResponse(eye, index, direction, answer, clock, now) {
  const elapsed = activeMilliseconds(clock, now);
  return {
    eye,
    trialNumber: index + 1,
    direction,
    answer,
    activeMs: elapsed === null ? null : Math.round(elapsed),
    pauses: clock?.pauses ?? 0,
  };
}

function describeEye(records) {
  const unseen = records.filter((record) => record.answer === 'tidak terlihat').length;
  const directions = records.filter((record) =>
    ['atas', 'kanan', 'bawah', 'kiri'].includes(record.answer),
  ).length;
  const missing = 3 - directions - unseen;
  return { directions, unseen, missing, complete: missing === 0 };
}
