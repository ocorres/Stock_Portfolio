import { jest, beforeEach, afterEach, test, expect } from '@jest/globals';
import { readFileSync } from 'node:fs';

const originalFetch = Object.getOwnPropertyDescriptor(globalThis, 'fetch');
const html = readFileSync(new URL('../../public/index.html', import.meta.url), 'utf8');
const prices = readFileSync(new URL('../../public/data/sample-prices.csv', import.meta.url), 'utf8');
const metadata = readFileSync(new URL('../../public/data/metadata.csv', import.meta.url), 'utf8');
const $ = id => document.getElementById(id);
const event = (element, type) => element.dispatchEvent(new Event(type, { bubbles: true, cancelable: true }));
// Wait for observable state, not a fixed delay. Fail explicitly on timeout.
async function until(predicate) {
  for (let i = 0; i < 100; i++) {
    if (predicate()) return;
    await new Promise(resolve => setTimeout(resolve, 5));
  }
  throw new Error('UI did not reach expected state within 500 ms');
}
async function sample() {
  $('sample').click();
  await until(() => $('file-label').textContent.startsWith('Sample:'));
}
async function submit() {
  event($('portfolio-form'), 'submit');
  await until(() => !$('submit').disabled);
}
function upload(id, text, name = 'test.csv', size = text.length) {
  // jsdom does not open an OS picker; inject its result at the File boundary.
  Object.defineProperty($(id), 'files', { configurable: true, value: [{ name, size, text: async () => text }] });
  event($(id), id === 'prices' ? 'change' : 'input');
}

beforeEach(async () => {
  jest.resetModules();
  document.documentElement.innerHTML = html.replace(/<!doctype html>/i, '');
  globalThis.fetch = jest.fn(async url => {
    if (url === '/data/sample-prices.csv') return { ok: true, text: async () => prices };
    if (url === '/data/metadata.csv') return { ok: true, text: async () => metadata };
    throw new Error(`Unexpected network request: ${url}`);
  });
  await import('../../src/app.js');
});
afterEach(() => {
  if (originalFetch) Object.defineProperty(globalThis, 'fetch', originalFetch);
  else delete globalThis.fetch;
  document.documentElement.innerHTML = '';
});

test.each(['', '-10', '0', 'abc', '12.345'])('invalid amount %j shows an error and hides results', async amount => {
  await sample();
  $('amount').value = amount;
  await submit();
  expect($('error').hidden).toBe(false);
  expect($('error').textContent.length).toBeGreaterThan(0);
  expect($('results').hidden).toBe(true);
});

test('missing price data reports an actionable error', async () => {
  await submit();
  expect($('error').textContent).toContain('Upload historical prices');
  expect($('error').hidden).toBe(false);
});

test.each([
  ['conservative', 'Conservative', '7.65%', '$1,076.52'],
  ['balanced', 'Balanced', '10.90%', '$1,108.97'],
  ['growth', 'Growth', '21.76%', '$1,217.62'],
])('%s renders the correct strategy, four holdings, allocations and scenario', async (profile, label, historicalReturn, finalValue) => {
  await sample();
  const radio = document.querySelector(`[value="${profile}"]`);
  radio.checked = true;
  event(radio, 'change');
  await submit();
  expect($('error').hidden).toBe(true);
  expect($('results').hidden).toBe(false);
  expect($('results').querySelector('h2').textContent).toBe(`${label} portfolio`);
  const rows = [...$('results').querySelectorAll('table')[0].querySelectorAll('tbody tr:not(.totals)')];
  expect(rows).toHaveLength(4);
  expect(new Set(rows.map(r => r.cells[0].querySelector('strong').textContent)).size).toBe(4);
  expect(new Set(rows.map(r => r.cells[1].textContent)).size).toBeGreaterThanOrEqual(3);
  expect(rows.reduce((n,r) => n + Math.round(parseFloat(r.cells[2].textContent) * 100), 0)).toBe(10000);
  expect(rows.reduce((n,r) => n + Math.round(Number(r.cells[3].textContent.replace(/[$,]/g,''))*100),0)).toBe(100000);
  const comparison = $('results').querySelectorAll('table')[1];
  expect(comparison.rows[1].cells[1].textContent).toBe(historicalReturn);
  expect(comparison.rows[1].cells[2].textContent).toBe(finalValue);
  if (profile === 'balanced') expect(comparison.rows[2].cells[2].textContent).toBe(finalValue);
  expect([...$('results').querySelectorAll('.scenario strong')].map(e => e.textContent)).toEqual(['$100.00','$900.00','−10.00%']);
  expect($('results').textContent).toContain('Why this combination?');
});

test('changing amount or profile hides stale results', async () => {
  await sample(); await submit();
  $('amount').value = '2000'; event($('amount'), 'input');
  expect($('results').hidden).toBe(true);
  await submit();
  event(document.querySelector('[value="growth"]'), 'change');
  expect($('results').hidden).toBe(true);
});

test('price-file change reads uploaded data and renders results', async () => {
  upload('prices', prices, 'prices.csv');
  await until(() => $('file-label').textContent === 'prices.csv');
  await submit();
  expect($('results').hidden).toBe(false);
  expect(fetch).not.toHaveBeenCalledWith('/data/sample-prices.csv');
});

test('malformed uploaded CSV shows error instead of results', async () => {
  upload('prices', 'wrong,headers\n1,2');
  await until(() => $('file-label').textContent === 'test.csv');
  await submit();
  expect($('error').hidden).toBe(false);
  expect($('results').hidden).toBe(true);
});

test('oversized upload is rejected before reading contents', async () => {
  upload('prices', prices, 'huge.csv', 5_000_001);
  await until(() => !$('error').hidden);
  expect($('error').textContent).toContain('5 MB');
});

test('sample HTTP failure displays a recoverable error', async () => {
  fetch.mockResolvedValueOnce({ ok: false });
  $('sample').click();
  await until(() => !$('error').hidden);
  expect($('error').textContent).toContain('Could not load');
  await sample(); await submit();
  expect($('results').hidden).toBe(false);
});

test('pending submit disables button, ignores double submit and discards stale response', async () => {
  await sample();
  let resolve;
  fetch.mockImplementationOnce(() => new Promise(r => { resolve = r; }));
  event($('portfolio-form'), 'submit');
  expect($('submit').disabled).toBe(true);
  event($('portfolio-form'), 'submit');
  expect(fetch).toHaveBeenCalledTimes(2); // sample plus one metadata request
  $('amount').value = '2000'; event($('amount'), 'input');
  resolve({ ok: true, text: async () => metadata });
  await until(() => !$('submit').disabled);
  expect($('results').hidden).toBe(true);
  await submit();
  expect($('results').hidden).toBe(false);
  expect($('results').querySelector('.stats').textContent).toContain('$2,000.00');
});

test('unknown tickers require metadata; uploaded labels render safely as text', async () => {
  const csv = 'date,ticker,adjusted_close\n' + ['2025-01-01','2025-01-02','2025-01-03'].flatMap((date,i) => ['AAA','BBB','CCC','DDD'].map(t => `${date},${t},${100+i}`)).join('\n');
  upload('prices', csv);
  await until(() => $('file-label').textContent === 'test.csv');
  await submit();
  expect($('error').hidden).toBe(false);
  upload('metadata', 'ticker,company,sector\nAAA,<img src=x onerror=alert(1)>,Technology\nBBB,Company B,Utilities\nCCC,Company C,Industrials\nDDD,Company D,Technology');
  await submit();
  expect($('results').hidden).toBe(false);
  expect($('results').textContent).toContain('<img src=x onerror=alert(1)>');
  expect($('results').querySelector('img')).toBeNull();
});
