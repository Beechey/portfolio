import BoardStory from "@/components/BoardStory"
import { currentWork, person, story } from "@/lib/content"

export default function Hero() {
  return (
    <BoardStory
      stops={[
        <div key="hello" className="flex h-full flex-col justify-between gap-8">
          <h1 className="max-w-[13ch] text-[clamp(3.6rem,min(12.5vw,23svh),13rem)] leading-[0.84] tracking-[-0.03em]">{person.headline}</h1>
          <div className="max-w-sm max-lg:mb-auto">
            <p className="text-xl leading-normal">{person.intro}</p>
            <p className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3">
              <a href="#contact" className="button">
                Get in touch
              </a>
              <a href="#work" className="link">
                See the work
              </a>
            </p>
          </div>
        </div>,
        <Stop key="hardware" title={story.hardware.title}>
          <p>{story.hardware.body}</p>
        </Stop>,
        <Stop key="heat" title={story.heat.title}>
          <p>{story.heat.body}</p>
          <p className="mt-4 text-base opacity-80">
            The board is{" "}
            <a href="https://www.crowdsupply.com/lords-boards/royalblue54l-feather" className="underline underline-offset-2">
              RoyalBlue54L Feather
            </a>{" "}
            by Lord’s Boards, with made-up power figures.
          </p>
        </Stop>,
        <Stop key="now" title={currentWork.title}>
          <p>{currentWork.body}</p>
          <a href={currentWork.href} className="link mt-6 inline-block">
            Visit carneliantech.ai
          </a>
        </Stop>,
      ]}
    />
  )
}

function Stop({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="flex h-full max-w-[38rem] flex-col lg:justify-center">
      <h2 className="text-[clamp(3rem,7.4vw,7.5rem)] leading-[0.88]">{title}</h2>
      <div className="mt-6 max-w-md text-lg leading-normal lg:text-xl">{children}</div>
    </div>
  )
}
