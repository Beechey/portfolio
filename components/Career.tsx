import Toolkit from "@/components/Toolkit"
import { career, education } from "@/lib/content"

export default function Career() {
  return (
    <section id="career" className="overflow-x-clip bg-[#0d1336] py-24 text-white [--color-soft:#c3c9e8] lg:py-36">
      <div className="shell">
        <h2 className="section-title stretch text-gold">Where I’ve worked</h2>
        <ol className="mt-16 space-y-20 lg:mt-28 lg:space-y-28">
          {career.map((post) => (
            <li key={post.org + post.from}>
              <h3 className="post text-[clamp(2.25rem,6.2vw,6rem)] leading-[0.9] text-gold">{post.role}</h3>
              <div className="mt-5 grid gap-x-16 gap-y-4 lg:grid-cols-[minmax(0,24rem)_minmax(0,1fr)]">
                <p className="text-2xl leading-tight font-semibold">
                  {post.org}
                  <span className="block font-normal text-soft">
                    {post.from} to {post.to}
                  </span>
                </p>
                <div className="max-w-2xl space-y-3 text-soft">
                  {post.lines.map((line) => (
                    <p key={line}>{line}</p>
                  ))}
                </div>
              </div>
            </li>
          ))}
        </ol>

        <h2 className="mt-32 text-5xl">Education</h2>
        <ul className="mt-8 grid gap-x-16 gap-y-8 lg:grid-cols-3">
          {education.map((e) => (
            <li key={e.award}>
              <h3 className="text-2xl leading-tight">{e.award}</h3>
              <p className="mt-2 text-soft">
                {e.school}, {e.years}
              </p>
            </li>
          ))}
        </ul>
        <Toolkit />
      </div>
    </section>
  )
}
