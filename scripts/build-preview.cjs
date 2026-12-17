const fs = require('node:fs');
const path = require('node:path');
const assert = require('node:assert/strict');
const root = path.join(__dirname, '..');
const read = (name) => fs.readFileSync(path.join(root, 'public', name), 'utf8');
let source = read('index.html');
const scripts = ['session.js', 'calibration.js', 'stimulus.js', 'evaluation.js', 'views.js', 'app.js'];
const tags = scripts.map((name) => '<script src="' + name + '" defer></script>');
for (const anchor of ['<link rel="stylesheet" href="styles.css" />', ...tags, '</body>']) {
  assert.equal(source.split(anchor).length, 2, 'Template preview harus memuat tepat satu: ' + anchor);
}
let previous = -1;
for (const tag of tags) {
  const index = source.indexOf(tag);
  assert(index > previous, 'Urutan script tidak sesuai');
  previous = index;
}
for (const tag of tags) source = source.replace(tag, '');
source = source.replace(/^[ \t]+$/gm, '');
const html = source
  .replace(
    '<link rel="stylesheet" href="styles.css" />',
    () => '<style>' + read('styles.css') + '</style>',
  )
  .replace('</body>', () => '<script>' + scripts.map(read).join('\n;\n') + '</script></body>');
if (process.argv.includes('--check')) {
  if (html !== fs.readFileSync(path.join(root, 'MataCheck-Preview.html'), 'utf8')) {
    console.error('Preview tidak sinkron. Jalankan npm run build:preview.');
    process.exit(1);
  }
  console.log('PASS: preview sesuai sumber utama');
} else {
  fs.writeFileSync(path.join(root, 'MataCheck-Preview.html'), html, 'utf8');
  console.log('Preview diperbarui dari public/');
}
