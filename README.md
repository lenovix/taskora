# 🧭 Taskora --- Project Management Web App

Taskora adalah aplikasi manajemen proyek berbasis web yang dibangun
menggunakan **Next.js**, **TypeScript**, **TailwindCSS**, dan
**SQLite**.\
Aplikasi ini dirancang untuk membantu tim mengelola proyek, tugas, dan
anggota tim secara efisien.

------------------------------------------------------------------------

## 🚀 Fitur Utama

### 🌟 Versi 1.0 (Web MVP)

-   **Dashboard** --- menampilkan ringkasan proyek dan progres tim.
-   **Project Management** --- membuat, melihat, dan melacak proyek
    beserta tugasnya.
-   **Task Board** --- status tugas (To Do, In Progress, Done) dengan
    progress bar.
-   **Team Management** --- daftar anggota tim, status online/offline,
    dan jumlah tugas.
-   **Settings Page** --- pengaturan profil dan sistem.
-   **UI Components** --- reusable komponen: Button, Card, Progress,
    Sidebar, HeaderBar, dll.

### 📈 Versi 2.0 (Rencana)

-   Integrasi autentikasi (login/logout dengan SQLite).
-   Manajemen peran (Admin, Project Manager, Member).
-   Komentar & aktivitas real-time (WebSocket).
-   Export laporan proyek (PDF/CSV).
-   Notifikasi in-app dan email.

------------------------------------------------------------------------

## 🧱 Teknologi yang Digunakan

  -----------------------------------------------------------------------------------
  Teknologi                                       Deskripsi
  ----------------------------------------------- -----------------------------------
  [Next.js](https://nextjs.org/)                  Framework React modern untuk web
                                                  app.

  [TypeScript](https://www.typescriptlang.org/)   Superset JavaScript dengan tipe
                                                  statis.

  [TailwindCSS](https://tailwindcss.com/)         Utility-first CSS framework untuk
                                                  styling cepat.

  [SQLite](https://www.sqlite.org/)               Database ringan yang mudah
                                                  digunakan untuk prototipe.

  [Lucide Icons](https://lucide.dev/)             Ikon SVG modern dan ringan.
  -----------------------------------------------------------------------------------

------------------------------------------------------------------------

## ⚙️ Instalasi & Menjalankan Proyek

### 1. Clone repository

``` bash
git clone https://github.com/username/taskora.git
cd taskora
```

### 2. Install dependencies

``` bash
npm install
```

### 3. Jalankan server pengembangan

``` bash
npm run dev
```

Buka <http://localhost:3000> di browser.

### 4. Build untuk produksi

``` bash
npm run build
npm start
```

------------------------------------------------------------------------

## 📁 Struktur Folder

    taskora/
    ├── src/
    │   ├── pages/
    │   │   ├── index.tsx
    │   │   ├── projects/
    │   │   ├── team/
    │   │   └── settings/
    │   ├── components/
    │   │   ├── layout/
    │   │   └── ui/
    │   └── lib/
    ├── public/
    ├── package.json
    ├── tailwind.config.ts
    └── tsconfig.json

------------------------------------------------------------------------

## 👥 Kontributor

  Nama              Peran
  ----------------- -----------------------------
  Ichsanul Kamil    Project Manager / Developer
  ChatGPT (GPT-5)   Asisten Teknis / PM Virtual

------------------------------------------------------------------------

## 📜 Lisensi

Proyek ini menggunakan lisensi **MIT**.\
Silakan gunakan, ubah, dan kembangkan sesuai kebutuhan.

------------------------------------------------------------------------

✨ *Taskora - Build. Manage. Grow.*
