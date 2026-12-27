import { toolkit } from "@/lib/content"

export default function Toolkit() {
  return (
    <div className="mt-24">
      <h2 className="text-5xl">What I work with</h2>
      <dl className="mt-8 grid gap-x-16 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
        {toolkit.map((t) => (
          <div key={t.group}>
            <dt className="text-xl font-semibold">{t.group}</dt>
            <dd className="mt-1 text-soft">{t.items}</dd>
          </div>
        ))}
      </dl>
    </div>
  )
}
