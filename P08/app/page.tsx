import Link from "next/link";

export default function Home() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-slate-100 p-4">
      <div className="w-full max-w-md rounded-xl border border-slate-200 bg-white p-8 shadow-md">
        <h1 className="mb-3 text-2xl font-bold text-slate-800">
          {process.env.APP_NAME || "Portal Praktikum Web"}
        </h1>
        <p className="mb-6 text-slate-600">Buat akun atau masuk untuk melihat profil.</p>
        <nav className="flex flex-wrap gap-3">
          <Link href="/register" className="rounded-lg bg-emerald-700 px-4 py-2 text-white">
            Daftar Akun
          </Link>
          <Link href="/login" className="rounded-lg bg-blue-700 px-4 py-2 text-white">
            Login
          </Link>
        </nav>
      </div>
    </main>
  );
}
