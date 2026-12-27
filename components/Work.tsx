import Image from "next/image"
import type { CSSProperties, ReactNode } from "react"
import AutoVideo from "@/components/AutoVideo"
import Panels from "@/components/Panels"
import { type Project, projects as p } from "@/lib/content"

export default function Work() {
  return (
    <section id="work" aria-label="Work">
      <Panels>
        <Panel project={p.kestrel} back="#f2b93b" ink="#17130a">
          <AutoVideo
            poster="/kestrel-poster.webp"
            src="/kestrel-assistant.mp4"
            width={1240}
            height={776}
            aria-label="Kestrel’s assistant designing a circuit board, without sound"
            className="tip fit h-auto w-full rounded-xl bg-[#111317]"
          />
        </Panel>

        <Panel project={p.seam} back="#a5f1de" ink="#05352d">
          <div className="fit relative">
            <Image
              src="/seam.webp"
              alt="Seam’s window on a Mac, showing text conversations from the phone"
              width={2000}
              height={1280}
              sizes="(min-width: 1024px) 60vw, 100vw"
              className="from-right h-auto w-full rounded-xl drop-shadow-2xl"
            />
            <Image
              src="/seam-phone.webp"
              alt="Seam on the phone, connected to a MacBook Pro"
              width={386}
              height={826}
              sizes="20vw"
              className="from-below absolute bottom-[-7%] left-[-5%] h-auto w-[25%] drop-shadow-2xl max-lg:left-[-2%]"
            />
          </div>
        </Panel>

        <Panel project={p.aptiq} back="#2f4fa8" ink="#ffffff">
          <Receipt />
        </Panel>

        <Panel project={p.traffic} back="#22301c" ink="#e3f2b4" bleed>
          <Junction />
        </Panel>

        <Panel project={p.bus} back="#d3f3ff" ink="#0a1c66">
          <Bus />
        </Panel>

        <Panel project={p.relay} back="#ff7452" ink="#230a04">
          <div className="reel">
            {[
              { src: "/relay-movies.webp", alt: "Relay’s films page on a TV" },
              { src: "/relay-guide.webp", alt: "Relay’s TV guide, channels down and time across" },
              { src: "/relay-live.webp", alt: "Relay’s live TV page with a preview playing" },
            ].map((shot) => (
              <Image key={shot.src} {...shot} width={1600} height={900} sizes="(min-width: 1024px) 50vw, 90vw" className="rounded-xl" />
            ))}
          </div>
        </Panel>
      </Panels>
    </section>
  )
}

function Panel({ project, back, ink, bleed, children }: { project: Project; back: string; ink: string; bleed?: boolean; children: ReactNode }) {
  return (
    <>
      <div aria-hidden />
      <article className="panel" style={{ "--back": back, "--ink": ink } as CSSProperties}>
        <div className="panel-inner shell">
          <h2 className={bleed ? "panel-title panel-title-narrow" : "panel-title"}>{project.title}</h2>
          <div className="panel-copy">
            <p className="text-2xl leading-tight font-semibold">{project.blurb}</p>
            <p className="mt-4">{project.detail}</p>
            <p className="mt-4 text-base">
              {project.year}. {project.builtWith}
            </p>
            <a href={project.link.href} className="link mt-4 inline-block">
              {project.link.label}
            </a>
          </div>
          <div className={bleed ? "panel-media panel-bleed" : "panel-media"}>{children}</div>
        </div>
      </article>
    </>
  )
}

/** Aptiq has no public screenshots, so this shows the idea: the answer lands, then the query behind it writes itself out. */
function Receipt() {
  const query = [
    "SELECT junction_id, COUNT(*) AS incidents",
    "FROM incidents  -- as loaded on 30 June 2025",
    "WHERE occurred_on >= '2025-04-01'",
    "GROUP BY junction_id",
    "ORDER BY incidents DESC",
    "LIMIT 1",
  ]
  return (
    <figure>
      <p className="arrive ml-auto w-fit rounded-3xl rounded-br-md bg-white/15 px-6 pt-4 pb-3 text-xl">Which junction had the most incidents last quarter?</p>
      <p className="arrive mt-6 text-[clamp(2.25rem,4.6vw,4.5rem)] leading-none font-bold [--at:0.12]">
        Junction 14, with <span className="text-gold">41 incidents</span>
      </p>
      <pre className="mt-8 overflow-x-auto rounded-xl bg-[#0f1a45] p-5 text-sm leading-relaxed sm:p-7 sm:text-lg">
        <code>
          {query.map((line, i) => (
            <span key={line} className="typed" style={{ "--at": 0.2 + i * 0.12 } as CSSProperties}>
              {line}
              {"\n"}
            </span>
          ))}
        </code>
      </pre>
      <figcaption className="mt-3 text-base opacity-85">Where 41 comes from. An illustration with made-up data, not a screenshot.</figcaption>
    </figure>
  )
}

/** The project's own output frame, with the two tracks it found drawn over it again as you scroll. */
function Junction() {
  return (
    <div className="relative h-full">
      <svg
        viewBox="0 0 1510 994"
        preserveAspectRatio="xMidYMid slice"
        role="img"
        aria-label="A roundabout from above, with two vans boxed and numbered and their paths drawn behind them"
        className="block h-full w-full"
      >
        <image href="/traffic-insight.webp" width="1510" height="994" />
        <g className="fill-none stroke-gold" strokeWidth="9" strokeLinecap="round" strokeLinejoin="round">
          <path className="track" pathLength={1} d="M505 740 480 680 455 590 440 480 436 380 422 290 410 215 401 170" />
          <path className="track [--at:0.25]" pathLength={1} d="M612 985 598 905 575 865 545 810 505 752 465 712 432 668 418 632" />
        </g>
        <g className="fill-none stroke-gold" strokeWidth="6">
          <rect className="box" x="366" y="130" width="68" height="76" />
          <rect className="box [--at:0.25]" x="378" y="580" width="82" height="104" />
        </g>
      </svg>
    </div>
  )
}

function Bus() {
  const readings = ["Location", "Speed", "Temperature", "Humidity", "Air pressure", "Seats taken", "Door state", "Driving style"]
  return (
    <div className="bus-stage">
      <ul className="flex flex-wrap justify-end gap-x-6 gap-y-1 text-[clamp(1.5rem,3.2vw,3rem)] leading-tight font-semibold" aria-label="What it measures">
        {readings.map((reading, i) => (
          <li key={reading} className="arrive" style={{ "--at": i * 0.08 } as CSSProperties}>
            {reading}
          </li>
        ))}
      </ul>
      <div className="road">
        <Image src="/bus.webp" alt="The BusMONITOR trial bus, in Vectare’s navy and blue" width={507} height={155} className="bus h-auto" />
      </div>
    </div>
  )
}
