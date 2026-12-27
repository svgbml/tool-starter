'use strict';
// EXAMPLE: the screen of the new tool. kit.js supplies $, el, t, num, download, readText, onFiles, seal, recall and remember.
// Its Clear button loads the page again.
let table = null, message = null;

function render() { // called at the start and after a change of language
  $('start').hidden = !!table;
  $('work').hidden = !table;
  $('clear').disabled = !table;
  $('status').textContent = message ? t(...message) : '';
  if (!table) return;
  $('verdict').textContent = t('result', { rows: num(table.length - 1), cols: num(table[0].length) });
  $('rows').replaceChildren(...Calc.summary(table).map((c) => el('tr', {}, el('th', { scope: 'row' }, c.name),
    ...[c.filled, c.missing, c.min, c.mean, c.max].map((n) => el('td', { className: 'n' }, num(n))))));
}
function open(name, text) {
  const rows = Kit.parseCsv(text);
  if (rows.length > 1) { table = rows; message = ['opened', { name }]; } else message = ['bad', { name }];
  render();
}
$('example').onclick = () => open(Example.name, Example.text);
$('save').onclick = () => download(t('outFile'), Kit.toCsv([['column', 'filled', 'missing', 'min', 'mean', 'max'].map((k) => t(k)),
  ...Calc.summary(table).map((c) => [c.name, c.filled, c.missing, c.min, c.mean, c.max])], lang));
onFiles(async ([file]) => open(file.name, await readText(file)));
start();
