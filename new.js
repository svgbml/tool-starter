// Starts a new tool from template/. Usage:
//   node new.js <folder> "Dutch name" "English name" [--connect https://api.example.org/]
// The last part of <folder> becomes the name of the repository.
//   --connect   an address the tool needs for its data; can be given more than once.
//               Without it, the browser blocks all internet as soon as a file is open.
const fs = require('node:fs');
const path = require('node:path');
const { parseArgs } = require('node:util');
const stop = (why) => { console.error(why); process.exit(1); };
let args;
try { args = parseArgs({ allowPositionals: true, options: { connect: { type: 'string', multiple: true, default: [] } } }); } catch (e) { stop(e.message); }
const { values: { connect }, positionals: [dir, nl, en] } = args;
if (!dir || !nl || !en) stop('Usage: node new.js <folder> "Dutch name" "English name" [--connect https://...]');
const target = path.resolve(dir), id = path.basename(target);
if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(id)) stop(`"${id}" must be lowercase words with hyphens, such as rain-window.`);
if (/['"<>&\\]/.test(nl + en)) stop('A name cannot contain quotes, <, >, & or \\.');
for (const u of connect) if (!/^https:\/\/[\w.-]+(\/[\w./-]*)?$/.test(u)) stop(`Not a plain https address: ${u}`);
if (fs.existsSync(target) && fs.readdirSync(target).some((f) => f !== '.git')) stop(`${target} is not empty.`);

const file = id.split('-').map((w) => w[0].toUpperCase() + w.slice(1)).join('-') + '.html';
const internet = `${connect.length ? `Het programma haalt gegevens op bij ${connect.map((u) => new URL(u).host).join(', ')}.` : 'Je bestanden blijven op je eigen computer. Zodra je een bestand opent, blokkeert de browser elke verbinding.'} Het kijkt hoogstens één keer per dag bij GitHub of er een nieuwe versie is; uitzetten kan bij *Uitleg*. Met *Bijwerken* vervangt het zichzelf in Chrome en Edge. In andere browsers download je zo het nieuwe bestand.`;
const fill = { ID: id, NL: nl, EN: en, FILE: file, CONNECT: JSON.stringify(connect), INTERNET: internet };
const template = path.join(__dirname, 'template');
for (const f of fs.readdirSync(template, { recursive: true, withFileTypes: true })) {
  if (!f.isFile()) continue;
  const from = path.join(f.parentPath, f.name), rel = path.relative(template, from);
  const to = path.join(target, rel === 'gitignore' ? '.gitignore' : rel);
  fs.mkdirSync(path.dirname(to), { recursive: true });
  fs.writeFileSync(to, fs.readFileSync(from, 'utf8').replace(/__([A-Z]+)__/g, (all, k) => fill[k] ?? all));
}
console.log(`${id} is ready in ${target}. Replace everything marked EXAMPLE, then run node --test and node look.js.`);
