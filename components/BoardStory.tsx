"use client"

import { type ReactNode, useEffect, useRef, useState } from "react"
import type { BoardScene } from "@/lib/board-scene"

const STOPS = 4

/**
 * Scrolls a real circuit board through four stops, with one block of copy each. The section is tall and its
 * contents stick; how far it has scrolled is the stage. With reduced motion, or no WebGL, the copy simply stacks.
 */
export default function BoardStory({ stops }: { stops: ReactNode[] }) {
  const section = useRef<HTMLElement>(null)
  const canvas = useRef<HTMLCanvasElement>(null)
  const [state, setState] = useState<"loading" | "ready" | "failed">("loading")

  useEffect(() => {
    const el = section.current!
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return

    let board: BoardScene | undefined
    let gone = false
    let queued = 0

    const update = () => {
      queued = 0
      const { top, height } = el.getBoundingClientRect()
      const stage = Math.min(1, Math.max(0, -top / (height - innerHeight))) * (STOPS - 1)
      el.style.setProperty("--stage", stage.toFixed(3))
      el.querySelectorAll<HTMLElement>("[data-stop]").forEach((stop, i) => stop.toggleAttribute("data-on", Math.round(stage) === i))
      board?.setStage(stage)
    }
    const onScroll = () => {
      queued ||= requestAnimationFrame(update)
    }
    const onPointer = (e: PointerEvent) => {
      if (e.pointerType === "mouse") board?.setPointer((e.clientX / innerWidth) * 2 - 1, (e.clientY / innerHeight) * 2 - 1)
    }
    const onResize = () => {
      board?.resize()
      onScroll()
    }
    addEventListener("scroll", onScroll, { passive: true })
    addEventListener("resize", onResize)
    el.addEventListener("pointermove", onPointer)
    update()

    import("@/lib/board-scene")
      .then((m) => m.createBoardScene(canvas.current!))
      .then((made) => {
        if (gone) return made.dispose()
        board = made
        update()
        setState("ready")
      })
      .catch((error) => {
        console.error("The 3D board didn't load", error)
        if (!gone) setState("failed")
      })

    return () => {
      gone = true
      cancelAnimationFrame(queued)
      removeEventListener("scroll", onScroll)
      removeEventListener("resize", onResize)
      el.removeEventListener("pointermove", onPointer)
      board?.dispose()
    }
  }, [])

  /** A link in a stop that's scrolled away still takes keyboard focus, so bring its stop into view. */
  const reveal = (i: number) => {
    const el = section.current!
    if (el.querySelectorAll("[data-stop]")[i].hasAttribute("data-on")) return
    scrollTo({ top: el.offsetTop + ((el.offsetHeight - innerHeight) * i) / (STOPS - 1), behavior: "instant" })
  }

  return (
    <section ref={section} className="story">
      <div className="story-view">
        <canvas ref={canvas} aria-hidden className="story-canvas" data-ready={state === "ready" || undefined} />
        {/* Stands in with reduced motion, or when the canvas can't draw. */}
        <img src="/board.webp" alt="" width={1270} height={700} loading="lazy" className="story-still" data-on={state === "failed" || undefined} />
        {stops.map((stop, i) => (
          <div key={i} data-stop={i} data-on={i === 0 || undefined} className="story-stop shell" onFocus={() => reveal(i)}>
            {stop}
          </div>
        ))}
      </div>
    </section>
  )
}
