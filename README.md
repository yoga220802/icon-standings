# ICON 2026 Standings (ITG Campus Olympic Network)

Website resmi ICON 2026 untuk menampilkan standings perolehan medali, jadwal pertandingan, dan juara umum antar program studi di ITG.

## 1. Clone Repository

```bash
git clone <URL_REPOSITORY_ANDA>
cd icon-standings
```

## 2. Install Dependencies

Pastikan sudah terpasang Node.js 18+.

```bash
npm install
```

## 3. Setup Firebase (Free Tier)

### A. Buat Project Firebase
1. Masuk ke [Firebase Console](https://console.firebase.google.com/).
2. Klik **Add project** → isi nama project → lanjutkan sampai selesai.
3. Setelah project terbentuk, masuk ke **Project Settings** → **General**.
4. Scroll ke bagian **Your apps** → pilih **Web App** → beri nama app.
5. Catat konfigurasi `firebaseConfig` yang muncul.

### B. Aktifkan Authentication
1. Di Firebase Console, buka menu **Authentication** → **Get started**.
2. Pilih **Sign-in method** → aktifkan **Email/Password**.
3. Tambahkan user admin di tab **Users** (contoh: admin@itg.ac.id).

### C. Aktifkan Firestore Database
1. Buka menu **Firestore Database** → **Create database**.
2. Pilih **Start in production mode** (lebih aman untuk publik).
3. Pilih region terdekat.

### D. Atur Rules (contoh sederhana)
Atur rules Firestore agar hanya admin yang login bisa menulis data:

```text
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /results/{document} {
      allow read: if true;
      allow write: if request.auth != null;
    }
  }
}
```

## 4. Setup Environment Variables

Buat file `.env.local` di root project:

```bash
NEXT_PUBLIC_FIREBASE_API_KEY=xxx
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=xxx
NEXT_PUBLIC_FIREBASE_PROJECT_ID=xxx
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=xxx
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=xxx
NEXT_PUBLIC_FIREBASE_APP_ID=xxx
```

Isi nilai di atas sesuai `firebaseConfig` dari Firebase Console.

## 5. Jalankan Secara Lokal

```bash
npm run dev
```

Buka di browser: [http://localhost:3000](http://localhost:3000).

## 6. Deploy ke Vercel (Step-by-step)

1. Login/daftar di [Vercel](https://vercel.com/).
2. Klik **New Project** → pilih repository GitHub/GitLab/Bitbucket Anda.
3. Vercel otomatis mendeteksi Next.js.
4. Masukkan **Environment Variables** sesuai `.env.local`:
   - `NEXT_PUBLIC_FIREBASE_API_KEY`
   - `NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN`
   - `NEXT_PUBLIC_FIREBASE_PROJECT_ID`
   - `NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET`
   - `NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID`
   - `NEXT_PUBLIC_FIREBASE_APP_ID`
5. Klik **Deploy**.
6. Setelah build sukses, akses URL yang diberikan Vercel.

## 7. Struktur Data Firestore

Collection: `results`

Dokumen disimpan per cabang pertandingan (contoh `esport-mlbb`, `futsal`).

Field:
- `gold`: string (id prodi)
- `silver`: string (id prodi)
- `bronze`: string (id prodi)
- `updatedAt`: timestamp

Contoh:

```json
{
  "gold": "teknik-informatika",
  "silver": "sistem-informasi",
  "bronze": "arsitektur",
  "updatedAt": "2026-01-27T10:00:00Z"
}
```

## 8. Akun Admin

Gunakan user yang dibuat di Firebase Authentication untuk login di halaman `/admin`.
