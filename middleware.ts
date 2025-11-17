import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

export function middleware(req: NextRequest) {
  const token = req.cookies.get("token")?.value;

  // kalau belum login dan akses admin → balikin ke /Admin/login_adm
  if (!token && req.nextUrl.pathname.startsWith("/Admin")) {
    return NextResponse.redirect(new URL("/Admin/login_adm", req.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/Admin/:path*"],
};
