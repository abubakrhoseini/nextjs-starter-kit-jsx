import Link from "next/link"

export default function NotFound() {
  return (
    <div className="flex min-h-[60vh] flex-col items-center justify-center px-6 text-center">
      <h1 className="text-7xl font-bold">404</h1>

      <p className="mt-4 text-foreground/60">The page you're looking for doesn't exist.</p>

      <Link href="/" className="mt-6 rounded-lg bg-primary px-5 py-2.5 text-sm font-medium text-white hover:bg-primary/90">
        Back to homepage
      </Link>
    </div>
  )
}
