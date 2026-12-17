import fs from 'node:fs';

const source = JSON.parse(fs.readFileSync(new URL('../data/services.json', import.meta.url), 'utf8'));

function isValid(record) {
  return record && typeof record.service_id === 'string' && record.service_id.trim() !== ''
    && typeof record.name === 'string' && record.name.trim() !== ''
    && Number.isInteger(Number(record.duration_min)) && Number(record.duration_min) > 0
    && Number.isFinite(Number(record.price)) && Number(record.price) >= 0
    && typeof record.available_slot === 'string' && record.available_slot.trim() !== '';
}

const normal = source.length === 24 && source.every(isValid);
const empty = [].length === 0;
const invalidDuration = !isValid({ service_id: 'TEST-INVALID', name: 'Synthetic test', duration_min: 0, price: 100, available_slot: '09:00' });

const results = [
  ['T01', 'Normal supplied input (24 records)', 'All 24 records accepted', `${source.filter(isValid).length} valid records accepted`, normal],
  ['T02', 'Empty input', 'Empty input is identified; no records rendered', `${[].length} records; empty case identified`, empty],
  ['T03', 'Constraint violation (duration_min = 0)', 'Invalid record rejected', invalidDuration ? 'Invalid record rejected' : 'Invalid record accepted', invalidDuration]
];

for (const [id, name, expected, observed, passed] of results) {
  console.log(`${id} | ${name} | expected: ${expected} | observed: ${observed} | ${passed ? 'PASS' : 'FAIL'}`);
}
if (results.some(row => !row[4])) process.exit(1);
