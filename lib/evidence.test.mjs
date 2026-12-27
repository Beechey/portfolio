import assert from "node:assert/strict"
import { test } from "node:test"
import { samples, tally } from "./evidence.ts"

test("a limit of 1 answers everything and a stricter one is never wrong more often", () => {
  assert.equal(tally(1).declined, 0)
  let last = tally(1)
  assert.ok(last.wrong > 0)
  for (const limit of [0.8, 0.6, 0.4, 0.2, 0]) {
    const now = tally(limit)
    assert.equal(now.answered + now.declined, samples.length)
    assert.ok(now.answered <= last.answered && now.wrong <= last.wrong)
    last = now
  }
  assert.deepEqual(tally(0), { answered: 0, declined: samples.length, wrong: 0 })
})
