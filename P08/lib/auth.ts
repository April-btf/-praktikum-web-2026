"use server"

import bcrypt from "bcryptjs"
import { prisma } from "./prisma"
import { redirect } from "next/navigation"
import { cookies } from "next/headers"
import { encodeSession, SESSION_COOKIE, SESSION_DURATION } from "./session"

export async function getUserByEmail(prevState: { error?: string } | undefined, formData: FormData) {
    const name = formData.get("name") as string
    const nim = String(formData.get("nim") ?? "").trim()
    const email = formData.get("email") as string
    const password = formData.get("password") as string

    if (!name || !email || !password) {
        return {
            error: "Nama, email, dan password wajib diisi"
        }
    }

    if (password.length < 6) {
        return {
            error: "Password minimal 6 karakter"
        }
    }

    const existUser = await prisma.user.findUnique({ where: { email } })
    if (existUser) {
        return {
            error: "Email sudah terdaftar di sistem! silahkan login"
        }
    }

    const hashPassword = await bcrypt.hash(password, 10)

    await prisma.user.create({
    data: {
        name,
        nim: nim || null,
        email,
        password: hashPassword
        }
    })

    redirect("/login")
}

export async function loginAction(prevState: { error?: string } | undefined, formData: FormData) {
    const email = formData.get("email") as string;
    const password = formData.get("password") as string;
    if (!email || !password) {
        return { error: "Email dan password wajib diisi!" };
    }
    const user = await prisma.user.findUnique({ where: { email } });
    if (!user) {
        return { error: "Email tidak ditemukan dalam sistem!" };
    }
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
        return { error: "Password yang Anda masukkan salah!" };
    }
    const sessionPayload = encodeSession({
        id: user.id,
        name: user.name,
        email: user.email,
        nim: user.nim,
        role: user.role,
        loginAt: new Date().toISOString(),
    });
    const cookieStore = await cookies();
    cookieStore.set(SESSION_COOKIE, sessionPayload, {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite: "lax",
        maxAge: SESSION_DURATION,
        path: "/",
    });
    redirect("/dashboard");
}

export async function logoutAction() {
    const cookieStore = await cookies()
    cookieStore.delete(SESSION_COOKIE)
    redirect("/login")
}

