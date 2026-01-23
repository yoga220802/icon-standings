"use client";

import Image from "next/image";
import { useEffect, useMemo, useState } from "react";
import { collection, onSnapshot } from "firebase/firestore";
import SiteHeader from "@/components/SiteHeader";
import { db } from "@/lib/firebase";
import { departments, events, medalPoints, type EventResult } from "@/lib/constants";

const medalLabels = {
  gold: "Emas",
  silver: "Perak",
  bronze: "Perunggu",
};

export default function HomePage() {
  const [results, setResults] = useState<Record<string, EventResult>>({});

  useEffect(() => {
    const unsubscribe = onSnapshot(collection(db, "results"), (snapshot) => {
      const data: Record<string, EventResult> = {};
      snapshot.forEach((docSnap) => {
        data[docSnap.id] = docSnap.data() as EventResult;
      });
      setResults(data);
    });

    return () => unsubscribe();
  }, []);

  const standings = useMemo(() => {
    const totals = departments.map((department) => ({
      ...department,
      points: 0,
      gold: 0,
      silver: 0,
      bronze: 0,
    }));

    const totalsById = new Map(totals.map((item) => [item.id, item]));

    Object.values(results).forEach((result) => {
      (Object.keys(medalPoints) as Array<keyof typeof medalPoints>).forEach(
        (medal) => {
          const winner = result[medal];
          if (!winner) return;
          const entry = totalsById.get(winner);
          if (!entry) return;
          entry.points += medalPoints[medal];
          entry[medal] += 1;
        }
      );
    });

    return [...totals].sort((a, b) => {
      if (b.points !== a.points) return b.points - a.points;
      if (b.gold !== a.gold) return b.gold - a.gold;
      if (b.silver !== a.silver) return b.silver - a.silver;
      return b.bronze - a.bronze;
    });
  }, [results]);

  return (
    <div className="min-h-screen bg-slate-950 text-white">
      <SiteHeader />
      <main className="gradient-hero">
        <section className="mx-auto w-full max-w-6xl px-6 pb-12 pt-16">
          <div className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr]">
            <div className="space-y-6">
              <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-xs uppercase tracking-[0.35em] text-white/70">
                ICON 2026
              </span>
              <h1 className="text-4xl font-semibold leading-tight md:text-5xl">
                Standings Olimpiade Antar Prodi ITG dalam satu dashboard modern.
              </h1>
              <p className="text-lg text-white/70">
                ITG Campus Olympic Network (ICON) menyatukan 5 program studi
                dengan 5 cabang lomba. Semua perolehan medali diperbarui real-time
                agar publik selalu mendapatkan informasi terbaru.
              </p>
              <div className="flex flex-wrap gap-4">
                <div className="glass-card rounded-2xl px-6 py-4">
                  <p className="text-xs uppercase tracking-[0.25em] text-white/60">
                    Total Cabang
                  </p>
                  <p className="text-2xl font-semibold text-white">{events.length}</p>
                </div>
                <div className="glass-card rounded-2xl px-6 py-4">
                  <p className="text-xs uppercase tracking-[0.25em] text-white/60">
                    Total Prodi
                  </p>
                  <p className="text-2xl font-semibold text-white">5</p>
                </div>
                <div className="glass-card rounded-2xl px-6 py-4">
                  <p className="text-xs uppercase tracking-[0.25em] text-white/60">
                    Poin Medali
                  </p>
                  <p className="text-sm text-white/80">
                    Emas 5 • Perak 3 • Perunggu 1
                  </p>
                </div>
              </div>
            </div>
            <div className="glass-card floaty rounded-3xl p-8">
              <h2 className="text-lg font-semibold text-white">
                Identitas Program Studi
              </h2>
              <p className="mt-2 text-sm text-white/60">
                Warna identitas prodi untuk memudahkan pembacaan standings.
              </p>
              <div className="mt-6 space-y-4">
                {departments.map((department) => (
                  <div
                    key={department.id}
                    className="flex items-center justify-between rounded-2xl border border-white/10 bg-white/5 px-4 py-3"
                    style={{ borderLeftColor: department.color, borderLeftWidth: 5 }}
                  >
                    <div className="flex items-center gap-4">
                      <span
                        className="pulse-ring relative h-14 w-14 shrink-0 rounded-full overflow-hidden p-1 aspect-square"
                        style={{ backgroundColor: department.color }}
                      >
                        <Image
                          src={department.logo}
                          alt={`${department.name} logo`}
                          fill
                          className="object-cover object-center scale-[0.90]"
                          sizes="56px"
                          priority={false}
                        />
                      </span>
                      <div className="min-w-0">
                        <p className="text-sm font-semibold text-white break-words leading-tight">{department.name}</p>
                      </div>
                    </div>
                    <span className="text-xs uppercase tracking-[0.25em] text-white/60">
                      ICON
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
        <section className="mx-auto w-full max-w-6xl px-6 pb-20">
          <div className="grid gap-8 lg:grid-cols-[1.2fr_0.8fr]">
            <div className="glass-card rounded-3xl p-6">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-xl font-semibold text-white">
                    Standings Medali
                  </h2>
                  <p className="text-sm text-white/60">
                    Poin dihitung otomatis dari seluruh cabang yang sudah
                    selesai.
                  </p>
                </div>
                <span className="rounded-full border border-white/20 bg-white/10 px-4 py-2 text-xs text-white/70">
                  Live Update
                </span>
              </div>
              <div className="mt-6 space-y-4">
                {standings.map((department, index) => (
                  <div
                    key={department.id}
                    className="flex flex-col gap-4 rounded-2xl border border-white/10 bg-white/5 px-5 py-4 md:flex-row md:items-center md:justify-between"
                    style={{ borderLeftColor: department.color, borderLeftWidth: 5 }}
                  >
                    <div className="flex items-center gap-4">
                      <div
                        className="flex h-10 w-10 items-center justify-center rounded-full border border-white/20 text-sm font-semibold text-white"
                        style={{ backgroundColor: `${department.color}33` }}
                      >
                        {index + 1}
                      </div>
                      <div>
                        <p className="text-base font-semibold text-white">{department.name}</p>
                        <p className="text-xs text-white/60">
                          Poin total: {department.points}
                        </p>
                      </div>
                    </div>
                    <div className="flex flex-wrap gap-3 text-xs text-white/70">
                      <span className="rounded-full bg-yellow-500/20 px-3 py-1">
                        Emas {department.gold}
                      </span>
                      <span className="rounded-full bg-slate-400/30 px-3 py-1">
                        Perak {department.silver}
                      </span>
                      <span className="rounded-full bg-amber-700/30 px-3 py-1">
                        Perunggu {department.bronze}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="space-y-6">
              <div className="glass-card rounded-3xl p-6">
                <h2 className="text-xl font-semibold text-white">
                  Jadwal & Juara Cabang
                </h2>
                <p className="text-sm text-white/60">
                  Cek jadwal pertandingan dan pemenang setiap cabang.
                </p>
                <div className="mt-6 space-y-4">
                  {events.map((event) => {
                    const result = results[event.id];
                    return (
                      <div
                        key={event.id}
                        className="rounded-2xl border border-white/10 bg-white/5 p-4"
                      >
                        <div className="flex items-center justify-between">
                          <div>
                            <p className="text-sm font-semibold text-white">{event.name}</p>
                            <p className="text-xs text-white/60">{event.date}</p>
                          </div>
                          <span className="rounded-full border border-white/10 px-3 py-1 text-xs text-white/60">
                            {event.category}
                          </span>
                        </div>
                        <div className="mt-4 grid gap-2 text-xs text-white/70">
                          {(Object.keys(medalLabels) as Array<keyof typeof medalLabels>).map(
                            (medal) => (
                              <div
                                key={medal}
                                className="flex items-center justify-between"
                              >
                                <span>{medalLabels[medal]}</span>
                                <span className="font-semibold text-white">
                                  {result?.[medal]
                                    ? departments.find(
                                        (department) =>
                                          department.id === result[medal]
                                      )?.name
                                    : "Belum ditentukan"}
                                </span>
                              </div>
                            )
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
              <div className="glass-card rounded-3xl p-6">
                <h2 className="text-xl font-semibold text-white">
                  Cara Penghitungan Poin
                </h2>
                <ul className="mt-4 space-y-3 text-sm text-white/70">
                  <li>
                    <span className="font-semibold text-white">Emas</span> = 5 poin
                  </li>
                  <li>
                    <span className="font-semibold text-white">Perak</span> = 3 poin
                  </li>
                  <li>
                    <span className="font-semibold text-white">Perunggu</span> = 1 poin
                  </li>
                  <li>
                    Standings diurutkan dari poin tertinggi, lalu jumlah emas,
                    perak, dan perunggu.
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
