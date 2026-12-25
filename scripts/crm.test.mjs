import test from 'node:test'
import assert from 'node:assert/strict'
import { istDate, addDaysIST, daysBetween } from '../src/lib/crm/dates.ts'
import { cell, toCsv } from '../src/lib/crm/csv.ts'

test('follow-ups change day at midnight in India', () => {
  assert.equal(istDate('2026-12-31T18:29:59Z'), '2026-12-31')
  assert.equal(istDate('2026-12-31T18:30:00Z'), '2027-01-01')
})
test('follow-ups count leap day in both directions', () => {
  assert.equal(addDaysIST('2028-02-28', 1), '2028-02-29')
  assert.equal(daysBetween('2028-03-01', '2028-02-28'), -2)
})
test('CSV preserves Hindi text, quotes and line breaks', () => {
  assert.equal(toCsv([['लखनऊ', 'A, "B"', 'a\nb']]), '\uFEFFलखनऊ,"A, ""B""","a\nb"\r\n')
})
test('spreadsheet formula prefixes are treated as text', () => {
  for (const prefix of ['=', '+', '-', '@']) assert.equal(cell(prefix + '1'), "'" + prefix + '1')
})
