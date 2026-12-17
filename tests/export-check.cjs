const { section, contextWithSession } = require('./app-context.cjs');
const vm = require('node:vm'),
  assert = require('node:assert/strict');
const block = section('SUMMARY EXPORT');
let blob,
  clicked = 0,
  removed = 0,
  revoked = 0,
  printed = 0,
  allowed = true,
  fail = false;
const status = { textContent: '' },
  report = {
    innerText: 'Pengamatan\nMata kanan\nTidak terlihat\nKualitas sesi\nMakna catatan\nTindak lanjut',
  },
  timers = [];
const ctx = contextWithSession({
  page: 5,
  canEnter: () => allowed,
  Blob,
  URL: {
    createObjectURL(value) {
      blob = value;
      return 'blob:report';
    },
    revokeObjectURL(value) {
      assert.equal(value, 'blob:report');
      revoked++;
    },
  },
  root: { addEventListener() {} },
  main: { querySelector: (s) => (s === '#export-status' ? status : report) },
  document: {
    body: { append() {} },
    createElement() {
      return {
        click() {
          assert.equal(this.download, 'MataCheck-catatan-simulasi.txt');
          if (fail) throw Error('blocked');
          clicked++;
        },
        remove() {
          removed++;
        },
      };
    },
  },
  window: {
    print() {
      printed++;
    },
  },
  setTimeout(fn) {
    timers.push(fn);
  },
});
vm.runInContext(block, ctx);
(async () => {
  for (const page of [0, 1, 2, 3, 4, 6, 7, 8]) {
    ctx.page = page;
    ctx.exportSummary('text');
    ctx.exportSummary('print');
    ctx.exportSummary('csv');
    ctx.exportSummary('json');
  }
  assert.equal(clicked, 0);
  assert.equal(printed, 0);
  ctx.page = 5;
  Object.assign(ctx, { evaluationData: () => null, formState: {}, answers: [], APP_VERSION: '0.22.0' });
  ctx.exportSummary('json');
  ctx.exportSummary('csv');
  assert.equal(clicked, 0);
  assert(status.textContent.includes('tidak konsisten'));
  allowed = false;
  ctx.exportSummary('text');
  assert.equal(clicked, 0);
  allowed = true;
  ctx.exportSummary('text');
  assert.equal(clicked, 1);
  assert.equal(removed, 1);
  assert.equal(blob.type, 'text/plain;charset=utf-8');
  assert.equal(
    await blob.text(),
    'MataCheck - Catatan simulasi\nBukan pemeriksaan mata atau resep.\n\n' + report.innerText,
  );
  assert.equal(revoked, 0);
  timers.shift()();
  assert.equal(revoked, 1);
  ctx.exportSummary('print');
  assert.equal(printed, 1);
  fail = true;
  ctx.exportSummary('text');
  assert(status.textContent.includes('belum berhasil'));
  assert.equal(removed, 2);
  timers.shift()();
  assert.equal(revoked, 2);
  ctx.window.print = () => {
    throw Error('blocked');
  };
  ctx.exportSummary('print');
  assert(status.textContent.includes('tidak dapat'));
  fail = false;
  report.innerText =
    'Sesi dihentikan / Belum lengkap\nSesi belum lengkap.\nMata kanan: 3 dari 3 respons\nMata kiri: 1 dari 3 respons';
  ctx.exportSummary('text');
  assert((await blob.text()).includes('Sesi belum lengkap.'));
  timers.shift()();
  console.log(
    'PASS: export uses visible report including partial-session warning, guards access, releases URL and handles errors',
  );
})().catch((e) => {
  console.error(e);
  process.exitCode = 1;
});
