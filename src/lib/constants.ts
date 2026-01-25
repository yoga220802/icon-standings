export type Department = {
  id: string;
  name: string;
  color: string;
  textColor: string;
  logo: string;
};

export type EventItem = {
  id: string;
  name: string;
  date: string;
  location?: string;
  category: string;
  notes?: string;
};

export const departments: Department[] = [
  {
    id: "arsitektur",
    name: "Arsitektur",
    color: "#a16207",
    textColor: "text-amber-600",
    logo: "/logos/ARSI.png",
  },
  {
    id: "sistem-informasi",
    name: "Sistem Informasi",
    color: "#f8fafc",
    textColor: "text-slate-100",
    logo: "/logos/SISFO.jpeg",
  },
  {
    id: "teknik-industri",
    name: "Teknik Industri",
    color: "#9ca3af",
    textColor: "text-zinc-200",
    logo: "/logos/INDUSTRI.png",
  },
  {
    id: "teknik-informatika",
    name: "Teknik Informatika",
    color: "#fb923c",
    textColor: "text-orange-400",
    logo: "/logos/INFORMATIKA.jpeg",
  },
  {
    id: "teknik-sipil",
    name: "Teknik Sipil",
    color: "#ef4444",
    textColor: "text-red-500",
    logo: "/logos/SIPIL.png",
  },
];

export const events: EventItem[] = [
  {
    id: "esport-mlbb",
    name: "Esport: Mobile Legends: Bang Bang",
    date: "Minggu, 25 Januari 2026",
    category: "Esport",
    notes: "Sub cabang Esport 1",
  },
  {
    id: "esport-pes",
    name: "Esport: PES",
    date: "Minggu, 25 Januari 2026",
    category: "Esport",
    notes: "Sub cabang Esport 2",
  },
  {
    id: "badminton",
    name: "Badminton: Tunggal",
    date: "Senin, 26 Januari 2026",
    category: "Olahraga",
    notes: "Sub cabang Badminton 1",
  },
  {
    id: "badminton-ganda-putra",
    name: "Badminton: Ganda Putra",
    date: "Senin, 26 Januari 2026",
    category: "Olahraga",
    notes: "Sub cabang Badminton 2",
  },
  {
    id: "badminton-ganda-campuran",
    name: "Badminton: Ganda Campuran",
    date: "Senin, 26 Januari 2026",
    category: "Olahraga",
    notes: "Sub cabang Badminton 3",
  },
  {
    id: "cerdas-cermat",
    name: "Cerdas Cermat",
    date: "Selasa, 27 Januari 2026",
    category: "Akademik",
  },
  {
    id: "futsal",
    name: "Futsal",
    date: "Rabu, 28 Januari 2026",
    category: "Olahraga",
  },
];

export const medalPoints = {
  gold: 5,
  silver: 3,
  bronze: 1,
} as const;

export type MedalKey = keyof typeof medalPoints;

export type EventResult = {
  gold?: string;
  silver?: string;
  bronze?: string;
};
