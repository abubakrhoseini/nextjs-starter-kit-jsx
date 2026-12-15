import Link from "next/link";

export default function SiteHeader() {
  return (
    <header className="border-b border-border">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6">
        <Link href="/" className="text-lg font-bold">
          Next Starter
        </Link>

        <nav className="flex items-center gap-5 text-sm text-foreground/70">
          <Link href="/api/health" className="hover:text-foreground">
            API Example
          </Link>

          <a
            href="https://nextjs.org/docs"
            target="_blank"
            rel="noreferrer"
            className="hover:text-foreground"
          >
            Documentation
          </a>
        </nav>
      </div>
    </header>
  );
}