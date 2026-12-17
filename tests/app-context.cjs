const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const read = (file) => fs.readFileSync(path.join(__dirname, '..', 'public', file), 'utf8');
const source = read('app.js');
function section(name) {
  const start = '// ' + name + ' START';
  const end = '// ' + name + ' END';
  const from = source.indexOf(start);
  const to = source.indexOf(end, from);
  if (from < 0 || to < 0) throw new Error('Missing application section: ' + name);
  return source.slice(from + start.length, to).trim();
}
function contextWithSession(values) {
  const context = vm.createContext(values);
  vm.runInContext(read('session.js'), context);
  vm.runInContext(section('PROGRESS'), context);
  return context;
}
module.exports = { section, read, contextWithSession };
