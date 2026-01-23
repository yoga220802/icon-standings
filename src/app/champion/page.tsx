"use client";

import { collection, onSnapshot } from "firebase/firestore";
import { useEffect, useMemo, useState } from "react";
import Image from "next/image";
import SiteHeader from "@/components/SiteHeader";
import { db } from "@/lib/firebase";
import { departments, events, medalPoints, type EventResult } from "@/lib/constants";

export default function ChampionPage() {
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

  const isComplete = useMemo(() => {
    return events.every((event) => {
      const result = results[event.id];
      return result?.gold && result?.silver && result?.bronze;
    });
  }, [results]);

  const champion = useMemo(() => {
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

    const sorted = [...totals].sort((a, b) => {
      if (b.points !== a.points) return b.points - a.points;
      if (b.gold !== a.gold) return b.gold - a.gold;
      if (b.silver !== a.silver) return b.silver - a.silver;
      return b.bronze - a.bronze;
    });

    return sorted[0];
  }, [results]);

  const championStyle = champion
    ? {
        background: `radial-gradient(circle at top, ${champion.color}33, transparent 55%), linear-gradient(135deg, rgba(15, 23, 42, 0.92), rgba(15, 23, 42, 0.7))`,
      }
    : undefined;

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 dark:bg-slate-950 dark:text-white">
      <SiteHeader />
      <main className="gradient-hero" style={isComplete ? championStyle : undefined}>
        <section className="mx-auto w-full max-w-5xl px-6 pb-24 pt-16">
          <div className="glass-card rounded-3xl p-10 text-center">
            <p className="text-xs uppercase tracking-[0.4em] text-slate-500 dark:text-white/60">
              Juara Umum ICON 2026
            </p>
            {isComplete && champion ? (
              <div className="mt-8 space-y-6">
                <div
                  className="mx-auto flex h-28 w-28 items-center justify-center rounded-full border border-slate-200/60 dark:border-white/20"
                  style={{ backgroundColor: champion.color }}
                >
                  <Image
                    src={champion.logo}
                    alt={`${champion.name} logo`}
                    width={60}
                    height={60}
                  />
                </div>
                <h1 className="text-3xl font-semibold text-slate-900 dark:text-white md:text-4xl">
                  {champion.name}
                </h1>
                <p className="text-lg text-slate-600 dark:text-white/70">
                  Mengumpulkan total {champion.points} poin dengan {champion.gold}
                  {" "}emas, {champion.silver} perak, dan {champion.bronze} perunggu.
                </p>
                <p className="text-sm text-slate-500 dark:text-white/60">
                  Selamat! Program studi ini resmi menjadi juara umum ICON 2026.
                </p>
              </div>
            ) : (
              <div className="mt-8 space-y-6">
                <h1 className="text-3xl font-semibold text-slate-900 dark:text-white md:text-4xl">
                  Menunggu Semua Hasil Pertandingan
                </h1>
                <p className="text-lg text-slate-600 dark:text-white/70">
                  Juara umum hanya diumumkan jika seluruh cabang sudah diinput.
                  Selama proses berlangsung, berikut sistem penentuan juara umum.
                </p>
                <div className="grid gap-4 text-left md:grid-cols-2">
                  <div className="rounded-2xl border border-slate-200/60 bg-white/60 p-5 dark:border-white/10 dark:bg-white/5">
                    <h2 className="text-base font-semibold text-slate-900 dark:text-white">
                      Akumulasi Poin
                    </h2>
                    <p className="mt-2 text-sm text-slate-600 dark:text-white/70">
                      Emas = 5 poin, Perak = 3 poin, Perunggu = 1 poin. Total poin
                      dari semua cabang menentukan posisi akhir.
                    </p>
                  </div>
                  <div className="rounded-2xl border border-slate-200/60 bg-white/60 p-5 dark:border-white/10 dark:bg-white/5">
                    <h2 className="text-base font-semibold text-slate-900 dark:text-white">
                      Aturan Tie-breaker
                    </h2>
                    <p className="mt-2 text-sm text-slate-600 dark:text-white/70">
                      Jika poin sama, jumlah emas, perak, dan perunggu terbanyak
                      menjadi penentu.
                    </p>
                  </div>
                </div>
                <p className="text-sm text-slate-500 dark:text-white/60">
                  Admin akan mengumumkan juara umum segera setelah semua hasil
                  resmi masuk.
                </p>
              </div>
            )}
          </div>
        </section>
      </main>
    </div>
  );
}
