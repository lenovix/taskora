import React from "react";

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col bg-gray-50 text-gray-900">
      {/* Navbar */}
      <nav className="flex items-center justify-between px-8 py-4 bg-white shadow-sm">
        <h1 className="text-2xl font-bold text-blue-600">Taskora</h1>
        <div className="space-x-4">
          <button className="text-gray-600 hover:text-blue-600">Login</button>
          <button className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700">
            Daftar
          </button>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="flex flex-col items-center justify-center flex-1 text-center px-6 py-16">
        <h2 className="text-4xl md:text-5xl font-extrabold mb-4">
          Kelola Proyek dan Tim dengan Mudah
        </h2>
        <p className="text-lg text-gray-600 max-w-2xl mb-8">
          Taskora membantu kamu dan tim mengatur tugas, memantau progres, dan
          berkolaborasi secara efisien dalam satu platform.
        </p>
        <button className="bg-blue-600 text-white px-8 py-3 rounded-xl font-medium hover:bg-blue-700 transition">
          Mulai Sekarang
        </button>
      </section>

      {/* Features Section */}
      <section className="bg-white py-20">
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8 px-8">
          {[
            {
              title: "Manajemen Proyek",
              desc: "Buat, lacak, dan atur proyek dengan progress bar yang jelas.",
            },
            {
              title: "Kolaborasi Tim",
              desc: "Undang anggota, bagikan tugas, dan pantau performa tim.",
            },
            {
              title: "Statistik Real-time",
              desc: "Dapatkan insight visual tentang produktivitas dan deadline.",
            },
          ].map((f, i) => (
            <div
              key={i}
              className="bg-gray-50 p-8 rounded-2xl border hover:shadow-lg transition"
            >
              <h3 className="text-xl font-semibold mb-3 text-blue-600">
                {f.title}
              </h3>
              <p className="text-gray-600">{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="text-center py-6 bg-gray-100 text-sm text-gray-500">
        © {new Date().getFullYear()} Taskora. All rights reserved.
      </footer>
    </div>
  );
}
