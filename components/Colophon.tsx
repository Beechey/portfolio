import { person } from "@/lib/content"

export default function Colophon() {
  return (
    <footer className="bg-gold">
      <div className="shell flex flex-wrap justify-between gap-x-8 gap-y-2 pb-8 text-base">
        <p>
          © {new Date().getFullYear()} {person.name}, {person.location}
        </p>
        <a href="#" className="underline underline-offset-2">
          Back to top
        </a>
      </div>
    </footer>
  )
}
