'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const os = require('node:os');
const run = require('./record.cjs');

function fixture(t) {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'daily-report-'));
  t.after(() => fs.rmSync(dir, {recursive:true, force:true}));
  const input = path.join(dir, 'input.json');
  const file = path.join(dir, '2027-01.json');
  const day = {};
  for (const [site, {keywords}] of Object.entries(require('./queries.json'))) {
    const results = Object.fromEntries(Object.keys(keywords).map(id => [id, {n:10, url:null, citation:null}]));
    day[site] = {time:'11:55', note:'테스트용 표본', home:200, robots:200, sitemap:50, results};
  }
  Object.assign(day.terracle.results.q1, {url:'https://terracle.im/about.html', legacy:['kr.terracle.im']});
  const save = (row, date = '2027-01-02', today = date) => {
    fs.writeFileSync(input, JSON.stringify({[date]:row}));
    run(input, dir, today);
  };
  return {dir, day, file, save, read:() => JSON.parse(fs.readFileSync(file))};
}

test('creates a month, preserves prior days and merges retries idempotently', t => {
  const {dir, day, save, read} = fixture(t);
  day.s2h.results.q1.citation = false;
  save(day, '2027-01-01');
  save(day);
  const retry = structuredClone(day);
  retry.s2h.time = '15:00';
  retry.s2h.home = null;
  retry.s2h.results.q1 = {n:0, url:null, citation:null};
  retry.terracle.results.q1 = {n:3, url:null, citation:'https://terracle.im/'};
  retry.s2h.results.q2.url = 'https://www.s2hcorp.com/';
  save(retry);
  const data = read(), updated = data['2027-01-02'];
  assert.deepEqual(data['2027-01-01'], day);
  assert.deepEqual(updated.s2h.results.q1, day.s2h.results.q1);
  assert.deepEqual(updated.terracle.results.q1, {...day.terracle.results.q1, citation:'https://terracle.im/'});
  assert.equal(updated.s2h.home, 200);
  assert.equal(updated.s2h.results.q2.url, retry.s2h.results.q2.url);
  save(retry);
  assert.deepEqual(read(), data);
  run(null, dir);
});

test('invalid data cannot replace a valid day', t => {
  const {day, save, read} = fixture(t);
  save(day);
  const before = read();
  for (const change of [
    s => delete s.results.brand, s => s.time = '25:05', s => s.robots = 0,
    s => s.results.q1.n = 11, s => s.results.q1.citation = true,
    s => s.results.q1.url = 'https://s2hcorp.com.example.org/',
    s => s.results.q1.url = 'https://user:pass@s2hcorp.com/',
    s => s.results.q1.url = 'https://terracle.im/', s => s.visits = 100,
    s => s.results.q1 = {n:0, url:'https://s2hcorp.com/', citation:null}
  ]) {
    const bad = structuredClone(day);
    change(bad.s2h);
    assert.throws(() => save(bad));
  }
  assert.throws(() => save(day, '2027-01-01', '2027-01-02'));
  assert.deepEqual(read(), before);
});

test('refuses damaged archives and simultaneous writes', t => {
  const {dir, day, file, save} = fixture(t);
  fs.writeFileSync(file, '{"2027-01-01":{}}');
  assert.throws(() => run(null, dir));
  assert.throws(() => save(day));
  assert.deepEqual(fs.readdirSync(dir).sort(), ['2027-01.json', 'input.json']);
  fs.writeFileSync(file + '.tmp', 'in use');
  assert.throws(() => save(day), {code:'EEXIST'});
  assert.equal(fs.readFileSync(file, 'utf8'), '{"2027-01-01":{}}');
  assert.equal(fs.readFileSync(file + '.tmp', 'utf8'), 'in use');
});
