import test from 'node:test'
import assert from 'node:assert/strict'
import { estimate, formatMoney } from '../src/lib/leads/estimate.ts'

const rates = {
  rates: [{ service: 'house-construction', tier: 'standard', rate: 2000 }],
  breakdown: [], rangePercent: 10,
  extras: [{ key: 'basement', label: 'Basement', pricing: 'perSqft', value: 500 }],
}
const input = { service: 'new-construction', tier: 'standard', area: 1000, floors: 2, extras: [] }

test('two floors give the range in the README', () => {
  const { low, total, high } = estimate(rates, input)
  assert.deepEqual([low, total, high], [3600000, 4000000, 4400000])
})
test('basement pricing counts the footprint only once', () => {
  assert.equal(estimate(rates, { ...input, extras: ['basement'] }).total, 4500000)
})
test('zero area cannot produce a quote', () => {
  assert.equal(estimate(rates, { ...input, area: 0 }), null)
})
test('Hindi switches from lakh to crore at ten million', () => {
  assert.equal(formatMoney(4000000, 'hi'), '₹40 लाख')
  assert.equal(formatMoney(10000000, 'hi'), '₹1 करोड़')
})
