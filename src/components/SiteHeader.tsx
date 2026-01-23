"use client";

import Link from "next/link";
import { useState } from "react";

export default function SiteHeader() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 w-full border-b border-white/10 bg-black/40 backdrop-blur">
      <div className="mx-auto flex w-full max-w-6xl items-center justify-between px-6 py-4">
        <div>
          <p className="whitespace-nowrap text-xs uppercase tracking-[0.3em] text-white/60">
            ITG Campus Olympic Network
          </p>
          <Link href="/" className="text-xl font-semibold text-white">
            ICON 2026
          </Link>
        </div>
        <nav className="hidden items-center gap-6 text-sm font-medium text-white/70 md:flex">
          <Link
            className="transition hover:text-white"
            href="/"
          >
            Standings
          </Link>
          <Link
            className="transition hover:text-white"
            href="/champion"
          >
            Juara Umum
          </Link>
          <Link
            className="transition hover:text-white"
            href="/admin"
          >
            Admin
          </Link>
        </nav>
        <div className="flex items-center gap-3 md:hidden">
          <button
            type="button"
            aria-label="Toggle menu"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/5 text-white transition hover:border-white/30"
            onClick={() => setOpen((prev) => !prev)}
          >
            <span className="text-lg">{open ? "✕" : "☰"}</span>
          </button>
        </div>
      </div>
      {open ? (
        <div className="border-t border-white/10 bg-black/60 px-6 py-4 text-sm text-white/80 md:hidden">
          <div className="flex flex-col gap-3">
            <Link
              className="transition hover:text-white"
              href="/"
              onClick={() => setOpen(false)}
            >
              Standings
            </Link>
            <Link
              className="transition hover:text-white"
              href="/champion"
              onClick={() => setOpen(false)}
            >
              Juara Umum
            </Link>
            <Link
              className="transition hover:text-white"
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
