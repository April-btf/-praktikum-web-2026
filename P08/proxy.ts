import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { decodeSession, SESSION_COOKIE } from "@/lib/session";
export function proxy(request: NextRequest) {
    const session = decodeSession(request.cookies.get(SESSION_COOKIE)?.value);
    const { pathname } = request.nextUrl;
    if (pathname.startsWith("/dashboard") && !session) {
        return NextResponse.redirect(new URL("/login", request.url));
    }
    if ((pathname.startsWith("/login") || pathname.startsWith("/register")) && session) {
        return NextResponse.redirect(new URL("/dashboard", request.url));
    }
    return NextResponse.next();
}
export const config = {
    matcher: ["/dashboard/:path*", "/login", "/register"],
};