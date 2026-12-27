"use client"

import { type ReactNode, useEffect, useRef } from "react"

/**
 * Full-screen panels that slide over one another. Each gets --t: 0 as it appears, 1 when it fills the screen,
 * and on past 1.5 as the next one covers it. Without this script, or with reduced motion, --t stays at its
 * finished value from the stylesheet.
 */
export default function Panels({ children }: { children: ReactNode }) {
  const root = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return
    const pinned = matchMedia("(min-width: 1024px) and (min-height: 660px)")
    const panels = [...root.current!.querySelectorAll<HTMLElement>(".panel")]
    let queued = 0

    const update = () => {
      queued = 0
      // Read everything before writing anything, so the browser lays out once.
      const progress = panels.map((panel) => {
        // A stuck panel's own position stops changing, so follow the marker before it.
        const mark = pinned.matches ? panel.previousElementSibling! : panel.querySelector(".panel-media")!
        return (innerHeight - mark.getBoundingClientRect().top) / innerHeight
      })
      panels.forEach((panel, i) => panel.style.setProperty("--t", Math.min(2.6, Math.max(0, progress[i])).toFixed(3)))
    }
    const onScroll = () => {
      queued ||= requestAnimationFrame(update)
    }
    // A covered panel still counts as on screen, so the browser won't scroll to a link inside it.
    // Only for keyboards: a click has already landed on something visible.
    let pressed = 0
    const onPress = () => {
      pressed = performance.now()
    }
    const onFocus = (e: FocusEvent) => {
      const panel = (e.target as HTMLElement).closest(".panel")
      if (!panel || !pinned.matches || performance.now() - pressed < 1000) return
      const top = panel.previousElementSibling!.getBoundingClientRect().top
      if (top > 1 || top < -innerHeight * 0.55) scrollBy({ top: top + innerHeight * 0.35, behavior: "instant" })
    }
    const el = root.current!
    el.addEventListener("pointerdown", onPress)
    el.addEventListener("focusin", onFocus)
    addEventListener("scroll", onScroll, { passive: true })
    addEventListener("resize", onScroll)
    update()
    return () => {
      cancelAnimationFrame(queued)
      el.removeEventListener("pointerdown", onPress)
      el.removeEventListener("focusin", onFocus)
      removeEventListener("scroll", onScroll)
      removeEventListener("resize", onScroll)
    }
  }, [])

  return <div ref={root}>{children}</div>
}
