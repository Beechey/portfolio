import DoubtFigure from "@/components/DoubtFigure"
import { papers, thesis } from "@/lib/content"

export default function Papers() {
  return (
    <section id="research" className="bg-tint py-24 lg:py-36">
      <div className="shell">
        <h2 className="max-w-[14ch] text-[clamp(3rem,8vw,8rem)] leading-[0.88]">Teaching a model to say it doesn’t know</h2>
        <p className="mt-6 max-w-2xl text-xl leading-normal text-soft">
          Most classifiers always give an answer, even when they’re guessing. My doctoral research at Loughborough gave them another option.
          Try it: lower the doubt you’ll accept, and watch the wrong answers go.
        </p>
        <div className="mt-14">
          <DoubtFigure />
        </div>

        <div className="mt-24 grid gap-x-16 gap-y-14 lg:grid-cols-2">
          {papers.map((paper) => (
            <article key={paper.href}>
              <h3 className="text-3xl leading-[1.05]">
                <a href={paper.href} className="decoration-2 underline-offset-4 hover:underline">
                  {paper.title}
                </a>
              </h3>
              <p className="mt-4 font-medium">{paper.venue}</p>
              <p className="text-base text-soft">{paper.authors}</p>
              <p className="mt-4 max-w-2xl text-soft">{paper.abstract}</p>
              <a href={paper.href} className="link mt-4 inline-block" aria-label={`Read the paper: ${paper.title}`}>
                Read the paper
              </a>
            </article>
          ))}
        </div>
        <p className="mt-16 max-w-3xl">
          Both papers come from my thesis,{" "}
          <a href={thesis.href} className="link">
            {thesis.title}
          </a>{" "}
          ({thesis.school}, {thesis.year}), which is free to read.
        </p>
      </div>
    </section>
  )
}
