import Link from "next/link";
import ThemeToggle from "@/components/ThemeToggle";

export default function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 w-full border-b border-slate-200/60 bg-white/80 backdrop-blur dark:border-white/10 dark:bg-black/40">
      <div className="mx-auto flex w-full max-w-6xl items-center justify-between px-6 py-4">
        <div>
          <p className="text-xs uppercase tracking-[0.3em] text-slate-500 dark:text-white/60">
            ITG Campus Olympic Network
          </p>
          <Link
            href="/"
            className="text-xl font-semibold text-slate-900 dark:text-white"
          >
            ICON 2026
          </Link>
        </div>
        <nav className="flex items-center gap-6 text-sm font-medium text-slate-600 dark:text-white/70">
          <Link className="transition hover:text-slate-900 dark:hover:text-white" href="/">
            Standings
          </Link>
          <Link
            className="transition hover:text-slate-900 dark:hover:text-white"
            href="/champion"
          >
            Juara Umum
          </Link>
          <Link
            className="transition hover:text-slate-900 dark:hover:text-white"
            href="/admin"
          >
            Admin
          </Link>
          <ThemeToggle />
        </nav>
      </div>
    </header>
  );
}
