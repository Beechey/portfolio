/** The made-up sample behind the research figure: two overlapping classes and a model that may decline. */

export type Sample = { x: number; y: number; actual: boolean; guess: boolean; doubt: number }

/** Seeded, so the sample is the same on the server, in the browser and on every visit. */
function mulberry(seed: number) {
  return () => {
    seed = (seed + 0x6d2b79f5) | 0
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

export const boundary = (x: number) => 0.5 + 0.26 * Math.tanh((x - 0.5) * 5.2)

const rand = mulberry(19940909)

export const samples: Sample[] = Array.from({ length: 160 }, () => {
  const x = rand()
  const y = rand()
  const d = y - boundary(x)
  const pUpper = 1 / (1 + Math.exp(-d / 0.05))
  return { x, y, actual: rand() < pUpper, guess: d > 0, doubt: Math.min(pUpper, 1 - pUpper) * 2 }
})

/** Doubt runs from 0 (certain) to 1 (a coin toss). The model declines anything above the limit. */
export function tally(limit: number) {
  const answered = samples.filter((s) => s.doubt <= limit)
  return {
    answered: answered.length,
    declined: samples.length - answered.length,
    wrong: answered.filter((s) => s.actual !== s.guess).length,
  }
}
