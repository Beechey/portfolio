import type { Metadata } from "next"
import { Anek_Latin } from "next/font/google"
import { person } from "@/lib/content"
import "./globals.css"

const anek = Anek_Latin({ subsets: ["latin"], axes: ["wdth"], variable: "--font-anek", display: "swap" })

const title = `Dr ${person.name}, lead AI engineer`

export const metadata: Metadata = {
  metadataBase: new URL(`https://www.${person.site}`),
  title,
  description: person.intro,
  openGraph: { title, description: person.intro, type: "profile" },
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en-GB" className={anek.variable}>
      <body>{children}</body>
    </html>
  )
}
