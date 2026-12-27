"use client"

import { type ComponentProps, useEffect, useRef } from "react"

/** Plays while it's on screen and rests when it isn't. The native controls let people stop it. */
export default function AutoVideo(props: ComponentProps<"video">) {
  const ref = useRef<HTMLVideoElement>(null)

  useEffect(() => {
    const video = ref.current!
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return
    let ours = false // Whether we paused it, rather than the visitor.
    const watcher = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && (ours || video.currentTime === 0)) {
          video.play().catch(() => {}) // Refused autoplay leaves the poster and the play button.
          ours = false
        } else if (!entry.isIntersecting && !video.paused) {
          video.pause()
          ours = true
        }
      },
      { threshold: 0.35 },
    )
    watcher.observe(video)
    return () => watcher.disconnect()
  }, [])

  return <video ref={ref} controls muted loop playsInline preload="none" {...props} />
}
