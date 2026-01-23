"use client";

import Link from "next/link";
import { useState } from "react";
import ThemeToggle from "@/components/ThemeToggle";

export default function SiteHeader() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 w-full border-b border-slate-200/60 bg-white/80 backdrop-blur dark:border-white/10 dark:bg-black/40">
      <div className="mx-auto flex w-full max-w-6xl items-center justify-between px-6 py-4">
        <div>
          <p className="whitespace-nowrap text-xs uppercase tracking-[0.3em] text-slate-500 dark:text-white/60">
            ITG Campus Olympic Network
          </p>
          <Link
            href="/"
            className="text-xl font-semibold text-slate-900 dark:text-white"
          >
            ICON 2026
          </Link>
        </div>
        <nav className="hidden items-center gap-6 text-sm font-medium text-slate-600 dark:text-white/70 md:flex">
          <Link
            className="transition hover:text-slate-900 dark:hover:text-white"
            href="/"
          >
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
        <div className="flex items-center gap-3 md:hidden">
          <ThemeToggle />
          <button
            type="button"
            aria-label="Toggle menu"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-slate-200/60 bg-white/70 text-slate-700 transition hover:border-slate-300 dark:border-white/10 dark:bg-white/5 dark:text-white"
            onClick={() => setOpen((prev) => !prev)}
          >
            <span className="text-lg">{open ? "✕" : "☰"}</span>
          </button>
        </div>
      </div>
      {open ? (
        <div className="border-t border-slate-200/60 bg-white/90 px-6 py-4 text-sm text-slate-700 dark:border-white/10 dark:bg-black/60 dark:text-white/80 md:hidden">
          <div className="flex flex-col gap-3">
            <Link
              className="transition hover:text-slate-900 dark:hover:text-white"
              href="/"
              onClick={() => setOpen(false)}
            >
              Standings
            </Link>
            <Link
              className="transition hover:text-slate-900 dark:hover:text-white"
              href="/champion"
              onClick={() => setOpen(false)}
            >
              Juara Umum
            </Link>
            <Link
              className="transition hover:text-slate-900 dark:hover:text-white"
              href="/admin"
              onClick={() => setOpen(false)}
            >
              Admin
            </Link>
          </div>
        </div>
      ) : null}
    </header>
  );
}
