import Link from "next/link"

import { buttonClassName } from "@/components/ui/button"

const features = [
  {
    title: "Clean Structure",
    description: "Organize pages, components, hooks, and utilities properly.",
  },
  {
    title: "Reusable Components",
    description: "Build UI components that you can reuse across your projects.",
  },
  {
    title: "API Ready",
    description: "Start building backend endpoints with Next.js Route Handlers.",
  },
]

export default function HomePage() {
  return (
    <section className="mx-auto max-w-6xl px-6 py-24">
      <div className="max-w-3xl">
        <p className="mb-4 text-sm font-semibold uppercase tracking-widest text-primary">Next.js Starter Kit</p>

        <h1 className="text-4xl font-bold tracking-tight sm:text-6xl">A clean starting point for your next project.</h1>

        <p className="mt-6 max-w-2xl text-lg leading-8 text-foreground/60">A simple and maintainable foundation built with Next.js, JavaScript, and Tailwind CSS.</p>

        <div className="mt-8 flex flex-wrap gap-3">
          <Link href="/api/health" className={buttonClassName()}>
            Test API
          </Link>

          <a href="https://nextjs.org/docs" target="_blank" rel="noreferrer" className={buttonClassName({ variant: "outline" })}>
            Next.js Docs
          </a>
        </div>
      </div>

      <div className="mt-20 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {features.map((feature) => (
          <div key={feature.title} className="rounded-xl border border-border p-6">
            <h2 className="text-lg font-semibold">{feature.title}</h2>

            <p className="mt-3 text-sm leading-6 text-foreground/60">{feature.description}</p>
          </div>
        ))}
      </div>
    </section>
  )
}
