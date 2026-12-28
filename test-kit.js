// node test-kit.js    (needs Playwright)
// Makes a tool with new.js, then runs its tests, look.js and a full update in a real browser, with invented answers from GitHub.
const assert = require('node:assert');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const crypto = require('node:crypto');
const { execFileSync, spawnSync } = require('node:child_process');
const { chromium } = require('playwright');
const run = (cwd, ...args) => execFileSync(process.execPath, args, { cwd, encoding: 'utf8' });
(async () => {
  const work = fs.mkdtempSync(path.join(os.tmpdir(), 'kit-')), dir = path.join(work, 'table-check');
  run(__dirname, 'new.js', dir, 'Tabelcheck', 'Table check');
  assert.notEqual(spawnSync(process.execPath, ['new.js', dir, 'a', 'b'], { cwd: __dirname }).status, 0, 'must not overwrite');
  for (const f of fs.readdirSync(dir, { recursive: true })) if (fs.statSync(path.join(dir, f)).isFile()) assert.doesNotMatch(fs.readFileSync(path.join(dir, f), 'utf8'), /__[A-Z]+__/, f);
  run(dir, '--test');
  run(dir, 'look.js');

  const file = path.join(work, 'Mijn programma.html'), url = 'file://' + encodeURI(file); // a renamed copy, as people do
  const old = fs.readFileSync(path.join(dir, 'dist/Table-Check.html'));
  fs.writeFileSync(path.join(dir, 'tool.js'), fs.readFileSync(path.join(dir, 'tool.js'), 'utf8').replace("'0.1.0'", "'0.2.0'"));
  run(dir, 'build.js');
  const fresh = fs.readFileSync(path.join(dir, 'dist/Table-Check.html'));
  const browser = await chromium.launch();
  // picker: 'replace' writes to the program itself, 'elsewhere' to another place, 'none' is a browser without the picker
  async function session(picker, sha256 = crypto.createHash('sha256').update(fresh).digest('hex')) {
    fs.writeFileSync(file, old);
    const context = await browser.newContext({ locale: 'en-GB', acceptDownloads: true }), asked = [];
    await context.route(/^https?:/, (r) => {
      asked.push(r.request().url());
      const headers = { 'access-control-allow-origin': '*' };
      return r.request().url().endsWith('latest.json') ? r.fulfill({ headers, json: { version: '0.2.0', sha256 } }) : r.fulfill({ headers, body: fresh });
    });
    await context.exposeFunction('write', (b64) => { if (picker === 'replace') fs.writeFileSync(file, Buffer.from(b64, 'base64')); });
    await context.addInitScript((kind) => {
      if (kind === 'none') { delete globalThis.showSaveFilePicker; return; }
      globalThis.showSaveFilePicker = async (options) => {
        globalThis.name = options.suggestedName;
        let bytes;
        return { createWritable: async () => ({ write: async (b) => { bytes = new Uint8Array(b); }, close: () => globalThis.write(btoa(Array.from(bytes, (x) => String.fromCharCode(x)).join(''))) }) };
      };
    }, picker);
    const page = await context.newPage();
    await page.goto(url);
    return { page, asked, context };
  }

  let s = await session('replace');
  await s.page.click('#updateInstall');
  await s.page.waitForFunction(() => document.getElementById('status').textContent.includes('0.2.0'));
  assert.equal(await s.page.textContent('#status'), 'Updated to version 0.2.0.');
  assert.equal(await s.page.evaluate(() => name), 'Mijn programma.html');
  assert.ok(fs.readFileSync(file).equals(fresh));
  assert.ok(await s.page.isHidden('#update'));
  await s.context.close();

  s = await session('elsewhere');
  await s.page.click('#updateInstall');
  await s.page.waitForFunction(() => document.getElementById('status').textContent.includes('still the old file'));
  await s.context.close();

  s = await session('none');
  const [d] = await Promise.all([s.page.waitForEvent('download'), s.page.click('#updateInstall')]);
  assert.ok(fs.readFileSync(await d.path()).equals(fresh));
  assert.match(await s.page.textContent('#updateText'), /in your downloads/);
  await s.context.close();

  s = await session('replace', 'wrong');
  await s.page.waitForFunction(() => document.getElementById('updateState').textContent.includes('failed'));
  assert.ok(await s.page.isHidden('#update'), 'a damaged download is not offered');
  // With a file open, the browser itself refuses the address that was allowed before.
  const reach = () => s.page.evaluate(() => fetch('https://raw.githubusercontent.com/svgbml/table-check/program/latest.json').then(() => true, () => false));
  assert.equal(await reach(), true);
  assert.equal(await s.page.evaluate(() => fetch('https://raw.githubusercontent.com/svgbml/other/program/latest.json').then(() => true, () => false)), false, 'only its own updates');
  await s.page.setInputFiles('#files', { name: 'a.csv', mimeType: 'text/csv', buffer: Buffer.from('a;b\n1;2\n') });
  await s.page.waitForSelector('#rows tr');
  const before = s.asked.length;
  assert.equal(await reach(), false);
  assert.equal(s.asked.length, before);
  assert.ok(await s.page.isDisabled('#updateCheck'));
  // With a file open, feedback still opens, and holds nothing from that file.
  await s.page.click('#help');
  const [issue] = await Promise.all([s.context.waitForEvent('page'), s.page.click('#feedback a')]);
  await issue.waitForURL(/github\.com/);
  const asks = new URL(issue.url());
  assert.equal(asks.origin + asks.pathname, 'https://github.com/svgbml/table-check/issues/new');
  assert.deepEqual([...asks.searchParams.keys()], ['body']);
  assert.match(asks.searchParams.get('body'), /---\ntable-check 0\.1\.0\nChrome \d+, \w+\nEnglish\nopened as a file\n$/);
  assert.doesNotMatch(asks.searchParams.get('body'), /a\.csv|Mijn programma/);
  await issue.close();
  // The progress link: hidden without results, and readable by the portal.
  const code = await s.page.evaluate(() => {
    showProgress(document.getElementById('limits'), [['x', 'x', 0, 0]]);
    if (!document.getElementById('progressLink').hidden) return 'not hidden';
    showProgress(document.getElementById('limits'), [['Één', 'One', 3, 4], ['Leeg', 'Empty', 0, 0]]);
    return document.querySelector('#progressLink a').href.split('#voortgang=')[1];
  });
  assert.deepEqual(JSON.parse(Buffer.from(code, 'base64url').toString()), { v: 1, t: 'table-check', k: 'n', p: [['Één', 'One', 3, 4]] });
  await s.page.click('#about form button');
  await s.page.click('#clear');
  await s.page.waitForSelector('#start:not([hidden])');
  assert.equal(await reach(), true);
  await s.context.close();
  await browser.close();

  // The release workflow, without GitHub: the same commands up to the push.
  const yml = fs.readFileSync(path.join(dir, '.github/workflows/release.yml'), 'utf8').split('- run: |')[1].split('        env:')[0];
  const script = yml.split('\n').filter((l) => !/gh release create/.test(l)).join('\n');
  const remote = path.join(work, 'remote.git');
  execFileSync('bash', ['-ec', `git init -q --bare ${remote}; git init -q; git config user.name t; git config user.email t@example.org; git add .; git commit -qm x; git remote add origin ${remote}; ${script}`], { cwd: dir, stdio: 'pipe' });
  const show = (f) => execFileSync('git', ['-C', remote, 'show', `program:${f}`]);
  const latest = JSON.parse(show('latest.json'));
  assert.equal(latest.version, '0.2.0');
  assert.equal(crypto.createHash('sha256').update(show('v0.2.0.html')).digest('hex'), latest.sha256);
  assert.equal(execFileSync('git', ['-C', remote, 'ls-tree', '--name-only', 'program'], { encoding: 'utf8' }).trim(), 'latest.json\nv0.2.0.html');
  fs.rmSync(work, { recursive: true });
  console.log('The kit works.');
})().catch((e) => { console.error(e.stdout?.toString() || '', e); process.exit(1); });
