import { nav, person } from "@/lib/content"

export default function Masthead() {
  return (
    <header className="absolute inset-x-0 top-0 z-10">
      <div className="shell flex flex-wrap items-baseline justify-between gap-x-8 gap-y-1 pt-6">
        <a href="/" className="text-xl font-bold">
          {person.name}
        </a>
        <nav aria-label="Main" className="flex flex-wrap gap-x-6">
          {nav.map((item) => (
            <a key={item.hash} href={item.hash} className="py-1 font-medium decoration-2 underline-offset-4 hover:underline">
              {item.label}
            </a>
          ))}
        </nav>
      </div>
    </header>
  )
}
