'use strict';
// No arguments: validate all archives. One file: merge today's KST report.
const fs = require('node:fs');
const path = require('node:path');
const assert = require('node:assert/strict');
const queries = require('./queries.json');
const read = file => JSON.parse(fs.readFileSync(file, 'utf8'));
const int = (n, lo, hi) => Number.isSafeInteger(n) && n >= lo && n <= hi;
const status = n => n === null || int(n, 100, 599);
const isObject = x => x && typeof x === 'object' && !Array.isArray(x);

function fields(obj, required, label, optional = []) {
  assert(isObject(obj) && required.every(k => Object.hasOwn(obj, k)) &&
    Object.keys(obj).every(k => required.includes(k) || optional.includes(k)), label);
}

function official(value, domain) {
  if (typeof value !== 'string' || !/^https:\/\/[^\s\\]+$/i.test(value)) return false;
  try {
    const u = new URL(value);
    return [domain, 'www.' + domain].includes(u.hostname) && !u.username && !u.password && !u.port &&
      !/^\/(admin|backend|login|logout)([/.]|$)/i.test(decodeURIComponent(u.pathname)) &&
      ![...u.searchParams.keys()].some(k => /token|password|secret|session|email|api_key/i.test(k));
  } catch { return false; }
}

function validate(data, month, writing = false) {
  assert(isObject(data) && Object.keys(data).length, month);
  for (const [date, sites] of Object.entries(data)) {
    assert(/^\d{4}-\d\d-\d\d$/.test(date) && date.slice(0, 7) === month &&
      new Date(date).toISOString().slice(0, 10) === date, month + ' 날짜 오류');
    const imported = date === '2026-12-31';
    // On Jan 1 the first report predates AM. Accept partial retries on input,
    // but only persist a complete day after merging the existing measurements.
    const siteIds = Object.keys(queries);
    if (imported) fields(sites, ['s2h'], date);
    else if (writing) {
      fields(sites, [], date, siteIds);
      assert(Object.keys(sites).length, date + ' 측정 사이트 없음');
    } else if (date === '2027-01-01') fields(sites, ['s2h','terracle'], date, ['aminter']);
    else fields(sites, siteIds, date);
    for (const [site, row] of Object.entries(sites)) {
      const key = date + ' ' + site;
      const {domain, keywords} = queries[site];
      fields(row, imported ? ['results','note','time'] : ['results','note','time','home','robots','sitemap'], key);
      assert(typeof row.time === 'string' && /^(?:[01]\d|2[0-3]):[0-5]\d$/.test(row.time), key + ' time');
      assert(typeof row.note === 'string' && row.note.trim() && row.note.length <= 500 && !/[<>]/.test(row.note), key + ' note');
      if (!imported) {
        assert(status(row.home) && status(row.robots), key + ' HTTP');
        assert(row.sitemap === null || int(row.sitemap, 0, Number.MAX_SAFE_INTEGER), key + ' sitemap');
      }
      // Preserve both original S2H samples in the archive only. New reports use active keys.
      const retired = !writing && site === 's2h' && (imported || date === '2027-01-01') ? ['q8','q9'] : [];
      fields(row.results, Object.keys(keywords).filter(id => !imported || id !== 'brand'), key + ' results', retired);
      for (const [id, r] of Object.entries(row.results)) {
        const label = key + ' ' + id;
        fields(r, imported ? ['n','url'] : ['n','url','citation'], label, site === 'terracle' ? ['legacy'] : []);
        assert(int(r.n, 0, 10) && (r.url === null || (r.n > 0 && official(r.url, domain))), label + ' web');
        assert(imported || r.citation === null || r.citation === false || official(r.citation, domain), label + ' citation');
        if ('legacy' in r) assert(Array.isArray(r.legacy) && r.legacy.length <= r.n &&
          r.legacy.every(h => ['kr.terracle.im','cn.terracle.im','en.terracle.im'].includes(h)), label + ' legacy');
      }
    }
  }
}

function mergeSite(a, b) {
  const [old, latest] = a.time <= b.time ? [a, b] : [b, a];
  const row = {...latest, results:{...a.results}};
  for (const key of ['home','robots','sitemap']) row[key] ??= old[key];
  let webUpdated = false;
  for (const id of Object.keys(b.results)) {
    const r = latest.results[id];
    const prev = old.results[id];
    // Keep each web sample intact. A failed retry must not erase a hit.
    const useNew = r.n > 0 && r.n >= prev.n && (r.n === 10 || r.url || !prev.url);
    webUpdated ||= !!useNew;
    row.results[id] = {...(useNew ? r : prev), citation:r.citation ?? prev.citation};
  }
  if (!webUpdated) { row.note = old.note; row.time = old.time; }
  return row;
}

function run(input, dir = __dirname, today = new Date().toLocaleDateString('sv-SE', {timeZone:'Asia/Seoul'})) {
  if (!input) {
    const months = fs.readdirSync(dir).filter(f => /^\d{4}-\d\d\.json$/.test(f));
    assert(months.length, '일일 기록 없음');
    for (const file of months) validate(read(path.join(dir, file)), file.slice(0, 7));
    return '월별 기록 검증 완료 ' + months.length;
  }
  const report = read(input);
  fields(report, [today], '오늘 한국 날짜의 기록 한 건만 입력하세요.');
  assert(today > '2026-12-31', '이전 자료는 읽기 전용입니다.');
  const month = today.slice(0, 7);
  validate(report, month, true);
  const file = path.join(dir, month + '.json');
  const tmp = file + '.tmp';
  const fd = fs.openSync(tmp, 'wx');
  let renamed = false;
  try {
    const exists = fs.existsSync(file);
    const data = exists ? read(file) : {};
    if (exists) validate(data, month);
    const day = data[today] || {};
    for (const [id, next] of Object.entries(report[today])) {
      day[id] = day[id] ? mergeSite(day[id], next) : next;
    }
    data[today] = day;
    validate(data, month);
    const output = JSON.stringify(Object.fromEntries(Object.keys(data).sort().reverse().map(k => [k, data[k]])), null, 2) + '\n';
    fs.writeFileSync(fd, output);
    fs.fsyncSync(fd);
    fs.renameSync(tmp, file);
    renamed = true;
    return 'daily/' + month + '.json ' + today;
  } finally {
    fs.closeSync(fd);
    if (!renamed) fs.rmSync(tmp, {force:true});
  }
}
if (require.main === module) {
  try { console.log(run(process.argv[2])); }
  catch (err) { console.error(err.message); process.exitCode = 1; }
}
module.exports = run;
