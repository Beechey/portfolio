"use client"

import { useEffect, useRef, useState } from "react"
import { boundary, samples, tally } from "@/lib/evidence"

const SIZE = 500
const at = (v: number) => (v * SIZE).toFixed(1)
const line = Array.from({ length: 51 }, (_, i) => `${at(i / 50)},${at(1 - boundary(i / 50))}`).join(" ")

/** A two-class sample and a classifier that declines any point it doubts more than the limit allows. */
export default function DoubtFigure() {
  const [limit, setLimit] = useState(1)
  const { answered, declined, wrong } = tally(limit)
  const figure = useRef<HTMLElement>(null)
  const touched = useRef(false)
  const [driving, setDriving] = useState(false)

  // Shows how it works once, when first seen, unless the visitor gets there first.
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return
    let timer = 0
    const watcher = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return
        watcher.disconnect()
        let step = 1
        timer = window.setInterval(() => {
          step = Math.round((step - 0.05) * 100) / 100
          if (touched.current || step < 0.3) return clearInterval(timer)
          setLimit(step)
        }, 130)
      },
      { threshold: 0.6 },
    )
    watcher.observe(figure.current!)
    return () => {
      watcher.disconnect()
      clearInterval(timer)
    }
  }, [])

  return (
    <figure ref={figure} className="grid gap-x-16 gap-y-8 lg:grid-cols-2 lg:items-center">
      <svg
        viewBox={`-10 -10 ${SIZE + 20} ${SIZE + 20}`}
        role="img"
        aria-label="Circles and squares either side of a curved boundary, mixing where they meet"
        className="w-full rounded-lg bg-white [&_:is(circle,rect)]:transition-[fill,stroke] [&_:is(circle,rect)]:duration-300"
      >
        <polyline points={line} className="fill-none stroke-navy stroke-2" />
        {samples.map((s) => {
          const colour = s.doubt > limit ? "fill-white stroke-soft/50" : s.actual === s.guess ? "fill-mask stroke-mask" : "fill-heat stroke-heat"
          const x = s.x * SIZE
          const y = (1 - s.y) * SIZE
          return s.actual ? (
            <circle key={s.x} cx={x.toFixed(1)} cy={y.toFixed(1)} r="6" strokeWidth="1.5" className={colour} />
          ) : (
            <rect key={s.x} x={(x - 5.5).toFixed(1)} y={(y - 5.5).toFixed(1)} width="11" height="11" strokeWidth="1.5" className={colour} />
          )
        })}
      </svg>

      <figcaption>
        <output htmlFor="limit" aria-live={driving ? "polite" : "off"} className="block text-[clamp(1.75rem,3vw,2.5rem)] leading-tight font-semibold">
          {declined === 0 ? "It answers every time" : `It answers ${answered} of ${samples.length}`} and gets{" "}
          <span className="text-heat">{wrong} wrong</span>.
          {declined > 0 && ` It declines ${declined}.`}
        </output>
        <label htmlFor="limit" className="mt-8 block font-semibold">
          How much doubt will you accept?
        </label>
        <input
          id="limit"
          type="range"
          min={0.05}
          max={1}
          step={0.05}
          value={limit}
          onChange={(e) => {
            touched.current = true
            setDriving(true)
            setLimit(e.target.valueAsNumber)
          }}
          aria-valuetext={`${Math.round(limit * 100)}%`}
          className="mt-3 w-full max-w-md accent-navy"
        />
        <span className="flex max-w-md justify-between text-base text-soft">
          <span>Hardly any</span>
          <span>Any amount</span>
        </span>
        <p className="mt-8 max-w-md text-base text-soft">
          The model tells circles from squares by which side of the line they fall. Red points are wrong answers, hollow points are ones it
          declined. The sample is simulated.
        </p>
      </figcaption>
    </figure>
  )
}
