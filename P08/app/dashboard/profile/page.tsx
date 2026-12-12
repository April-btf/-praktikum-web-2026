import Link from "next/link";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { decodeSession, SESSION_COOKIE } from "@/lib/session";

export default async function ProfilePage() {
  const cookieStore = await cookies();
  const userData = decodeSession(cookieStore.get(SESSION_COOKIE)?.value);
  if (!userData) redirect("/login");

  const user = await prisma.user.findUnique({
    where: { id: userData.id },
    select: { name: true, nim: true, email: true, role: true },
  });

  if (!user) redirect("/login");

  return (
    <main className="min-h-screen bg-slate-50 p-6">
      <div className="max-w-3xl mx-auto bg-white rounded-xl shadow-sm border border-slate-200 p-8">
        <h1 className="text-2xl font-bold text-slate-800 mb-6">
          Profil Pengguna
        </h1>

        <div className="space-y-4 text-sm text-slate-700">
          <p>
            <strong>Nama Lengkap:</strong> {user.name}
          </p>
          <p>
            <strong>NIM:</strong> {user.nim || "Belum diisi"}
          </p>
          <p>
            <strong>Email:</strong> {user.email}
          </p>
          <p>
            <strong>Hak Akses:</strong> {user.role}
          </p>
        </div>

        <Link
          href="/dashboard"
          className="inline-block mt-6 bg-emerald-600 hover:bg-emerald-700 text-white px-4 py-2 rounded-lg"
        >
          Kembali ke Dashboard
        </Link>
      </div>
    </main>
  );
}
