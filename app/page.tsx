import Career from "@/components/Career"
import Contact from "@/components/Contact"
import Hero from "@/components/Hero"
import Masthead from "@/components/Masthead"
import Papers from "@/components/Papers"
import Work from "@/components/Work"
import Colophon from "@/components/Colophon"

export default function Home() {
  return (
    <>
      <Masthead />
      <main>
        <Hero />
        <Work />
        <Papers />
        <Career />
        <Contact />
      </main>
      <Colophon />
    </>
  )
}
