"use client";

import { useEffect, useMemo, useState } from "react";
import {
  onAuthStateChanged,
  signInWithEmailAndPassword,
  signOut,
  type User,
} from "firebase/auth";
import {
  collection,
  doc,
  onSnapshot,
  serverTimestamp,
  setDoc,
} from "firebase/firestore";
import SiteHeader from "@/components/SiteHeader";
import { auth, db } from "@/lib/firebase";
import {
  departments,
  events,
  medalPoints,
  type EventResult,
  type MedalKey,
} from "@/lib/constants";

const medalLabels: Record<MedalKey, string> = {
  gold: "Emas",
  silver: "Perak",
  bronze: "Perunggu",
};

export default function AdminPage() {
  const [user, setUser] = useState<User | null>(null);
  const [authLoading, setAuthLoading] = useState(true);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [results, setResults] = useState<Record<string, EventResult>>({});
  const [saving, setSaving] = useState<Record<string, boolean>>({});

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      setAuthLoading(false);
    });

    return () => unsubscribe();
  }, []);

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

  const completion = useMemo(() => {
    const completed = events.filter((event) => {
      const result = results[event.id];
      return result?.gold && result?.silver && result?.bronze;
    }).length;

    return { completed, total: events.length };
  }, [results]);

  const handleLogin = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError(null);
    try {
      await signInWithEmailAndPassword(auth, email, password);
    } catch (loginError) {
      if (loginError instanceof Error) {
        setError(loginError.message);
      } else {
        setError("Login gagal. Periksa kembali kredensial Anda.");
      }
    }
  };

  const handleSave = async (eventId: string, payload: EventResult) => {
    setSaving((prev) => ({ ...prev, [eventId]: true }));
    await setDoc(
      doc(db, "results", eventId),
      {
        ...payload,
        updatedAt: serverTimestamp(),
      },
      { merge: true }
    );
    setSaving((prev) => ({ ...prev, [eventId]: false }));
  };

  const handleLogout = async () => {
    await signOut(auth);
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 dark:bg-slate-950 dark:text-white">
      <SiteHeader />
      <main className="gradient-hero">
        <section className="mx-auto w-full max-w-5xl px-6 pb-24 pt-16">
          <div className="glass-card rounded-3xl p-8">
            <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
              <div>
                <h1 className="text-2xl font-semibold text-slate-900 dark:text-white">
                  Admin Dashboard ICON 2026
                </h1>
                <p className="text-sm text-slate-600 dark:text-white/60">
                  Kelola perolehan medali untuk setiap cabang.
                </p>
              </div>
              {user ? (
                <button
                  onClick={handleLogout}
                  className="rounded-full border border-slate-200/60 bg-white/70 px-5 py-2 text-sm text-slate-600 transition hover:border-slate-300 dark:border-white/20 dark:bg-white/10 dark:text-white/80"
                >
                  Logout
                </button>
              ) : null}
            </div>

            {authLoading ? (
              <p className="mt-10 text-sm text-slate-600 dark:text-white/60">Memuat autentikasi...</p>
            ) : user ? (
              <div className="mt-8 space-y-6">
                <div className="rounded-2xl border border-slate-200/60 bg-white/60 p-4 text-sm text-slate-600 dark:border-white/10 dark:bg-white/5 dark:text-white/70">
                  Progres input medali: {completion.completed} / {completion.total}
                </div>
                <div className="space-y-5">
                  {events.map((event) => {
                    const existing = results[event.id] ?? {};
                    return (
                      <div
                        key={event.id}
                        className="rounded-2xl border border-slate-200/60 bg-white/60 p-5 dark:border-white/10 dark:bg-white/5"
                      >
                        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
                          <div>
                            <h2 className="text-base font-semibold text-slate-900 dark:text-white">
                              {event.name}
                            </h2>
                            <p className="text-xs text-slate-500 dark:text-white/60">
                              {event.date} • {event.category}
                            </p>
                          </div>
                          <button
                            onClick={() => handleSave(event.id, existing)}
                            className="rounded-full border border-slate-200/60 bg-white/70 px-4 py-2 text-xs text-slate-600 transition hover:border-slate-300 disabled:cursor-not-allowed dark:border-white/20 dark:bg-white/10 dark:text-white/80 dark:hover:border-white/40"
                            disabled={saving[event.id]}
                          >
                            {saving[event.id] ? "Menyimpan..." : "Simpan hasil"}
                          </button>
                        </div>
                        <div className="mt-4 grid gap-4 md:grid-cols-3">
                          {(Object.keys(medalPoints) as MedalKey[]).map(
                            (medal) => (
                              <label
                                key={medal}
                                className="flex flex-col gap-2 text-xs text-slate-500 dark:text-white/70"
                              >
                                {medalLabels[medal]}
                                <select
                                  className="rounded-xl border border-slate-200/60 bg-white/70 px-3 py-2 text-sm text-slate-700 dark:border-white/10 dark:bg-slate-950/60 dark:text-white"
                                  value={existing[medal] ?? ""}
                                  onChange={(changeEvent) => {
                                    const value = changeEvent.target.value;
                                    setResults((prev) => ({
                                      ...prev,
                                      [event.id]: {
                                        ...prev[event.id],
                                        [medal]: value,
                                      },
                                    }));
                                  }}
                                >
                                  <option value="">Pilih prodi</option>
                                  {departments.map((department) => (
                                    <option
                                      key={department.id}
                                      value={department.id}
                                    >
                                      {department.name}
                                    </option>
                                  ))}
                                </select>
                              </label>
                            )
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            ) : (
              <form
                onSubmit={handleLogin}
                className="mt-10 grid gap-4 rounded-2xl border border-slate-200/60 bg-white/70 p-6 md:max-w-md dark:border-white/10 dark:bg-white/5"
              >
                <div>
                  <label className="text-xs text-slate-500 dark:text-white/60">Email admin</label>
                  <input
                    type="email"
                    value={email}
                    onChange={(event) => setEmail(event.target.value)}
                    className="mt-2 w-full rounded-xl border border-slate-200/60 bg-white px-4 py-2 text-sm text-slate-700 dark:border-white/10 dark:bg-slate-950/60 dark:text-white"
                    placeholder="admin@itg.ac.id"
                    required
                  />
                </div>
                <div>
                  <label className="text-xs text-slate-500 dark:text-white/60">Password</label>
                  <input
                    type="password"
                    value={password}
                    onChange={(event) => setPassword(event.target.value)}
                    className="mt-2 w-full rounded-xl border border-slate-200/60 bg-white px-4 py-2 text-sm text-slate-700 dark:border-white/10 dark:bg-slate-950/60 dark:text-white"
                    placeholder="••••••••"
                    required
                  />
                </div>
                {error ? (
                  <p className="text-xs text-red-500">{error}</p>
                ) : null}
                <button
                  type="submit"
                  className="rounded-full border border-slate-200/60 bg-white/70 px-5 py-2 text-sm text-slate-600 transition hover:border-slate-300 dark:border-white/20 dark:bg-white/10 dark:text-white/80 dark:hover:border-white/40"
                >
                  Login Admin
                </button>
              </form>
            )}
          </div>
        </section>
      </main>
    </div>
  );
}
