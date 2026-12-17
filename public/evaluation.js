// Explicit allowlist: do not serialize the form, timestamps, or display snapshot.
function evaluationData(state, answers, version) {
  const count = (value) => Number.isSafeInteger(value) && value >= 0;
  const directions = ['kanan', 'bawah', 'kiri', 'atas'];
  const modes = ['solo', 'helper'];
  const resets = state.qualityResets;
  if (
    !/^mc-[a-f0-9]{24}$/.test(state.sessionId) ||
    !/^\d+\.\d+\.\d+$/.test(version) ||
    typeof state.sessionId !== 'string' ||
    typeof version !== 'string' ||
    !Number.isFinite(Date.parse(state.startedAt)) ||
    !Number.isFinite(Date.parse(state.completedAt)) ||
    state.condition !== 'no' ||
    state.consent !== true ||
    (state.distance !== null && (!Number.isFinite(state.distance?.mm) || state.distance.mm <= 0)) ||
    (state.calibration !== null &&
      state.calibration?.status !== 'skipped' &&
      !hasVerifiedScale(state.calibration)) ||
    state.screeningStopped ||
    !modes.includes(state.mode) ||
    !Array.isArray(answers) ||
    answers.length !== 2 ||
    !Array.isArray(answers[0]) ||
    !Array.isArray(answers[1]) ||
    !Array.isArray(state.interruptions) ||
    state.interruptions.length !== 2 ||
    ![...state.interruptions, resets?.display, resets?.position, resets?.correction].every(count)
  )
    return null;

  const total = answers[0].length + answers[1].length;
  const incomplete = total < 6;
  if (state.endedEarly !== incomplete || (answers[1].length && answers[0].length !== 3)) return null;
  const eyes = [];
  for (const [eye, records] of answers.entries()) {
    if (records.length > 3) return null;
    const trials = [];
    for (const [index, record] of records.entries()) {
      if (
        !record ||
        record.eye !== eye ||
        record.trialNumber !== index + 1 ||
        !Number.isInteger(record.direction) ||
        record.direction < 0 ||
        record.direction > 3 ||
        state.directions?.[eye]?.[index] !== record.direction ||
        !(directions.includes(record.answer) || record.answer === 'tidak terlihat') ||
        !(record.activeMs === null || count(record.activeMs)) ||
        !count(record.pauses)
      )
        return null;
      trials.push({
        number: record.trialNumber,
        symbol: directions[record.direction],
        response: record.answer,
        activeMs: record.activeMs,
        pauses: record.pauses,
      });
    }
    eyes.push({
      eye: eye === 0 ? 'kanan' : 'kiri',
      interruptions: state.interruptions[eye],
      ...describeEye(records),
      trials,
    });
  }
  return {
    schemaVersion: 1,
    appVersion: version,
    sessionId: state.sessionId,
    purpose: 'Simulasi tanpa penilaian klinis',
    mode: state.mode,
    status: state.endedEarly ? 'partial' : 'complete',
    totalResponses: total,
    rulerMatched: state.calibration?.status === 'valid',
    distanceRecorded: !!state.distance,
    resets: { display: resets.display, position: resets.position, correction: resets.correction },
    eyes,
  };
}

// Validated fields contain no CSV delimiters. Each eye gets a summary even with zero responses.
function evaluationCsv(data) {
  const common = {
    schema_version: data.schemaVersion,
    app_version: data.appVersion,
    session_id: data.sessionId,
    purpose: data.purpose,
    mode: data.mode,
    status: data.status,
    total_responses: data.totalResponses,
    ruler_matched: data.rulerMatched,
    distance_recorded: data.distanceRecorded,
    resets_display: data.resets.display,
    resets_position: data.resets.position,
    resets_correction: data.resets.correction,
  };
  const rows = [];
  for (const eye of data.eyes) {
    const summary = {
      ...common,
      eye: eye.eye,
      interruptions: eye.interruptions,
      directions: eye.directions,
      unseen: eye.unseen,
      missing: eye.missing,
      complete: eye.complete,
    };
    rows.push({
      ...summary,
      row_type: 'eye',
      trial: null,
      symbol: null,
      response: null,
      active_ms: null,
      pauses: null,
    });
    for (const trial of eye.trials) {
      rows.push({
        ...summary,
        row_type: 'trial',
        trial: trial.number,
        symbol: trial.symbol,
        response: trial.response,
        active_ms: trial.activeMs,
        pauses: trial.pauses,
      });
    }
  }
  const keys = Object.keys(rows[0]);
  return (
    [keys.join(','), ...rows.map((row) => keys.map((key) => row[key] ?? '').join(','))].join('\r\n') +
    '\r\n'
  );
}
