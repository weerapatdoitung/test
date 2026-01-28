// src/middleware.ts

import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

export function middleware(request: NextRequest) {
  // 1. ดึง Cookie ชื่อ "session" ออกมาเช็ค (บัตรผ่าน)
  const session = request.cookies.get("session")?.value;

  // 2. ดูว่า User กำลังจะไปหน้าไหน
  const path = request.nextUrl.pathname;


  // after login
  const isProtectedRoute = path.startsWith("/dashboard");

  if (isProtectedRoute && !session) {
    
    return NextResponse.redirect(new URL("/login", request.url));
  }

  // -----------------------------------------------------------
  // 🚪 โซน 2: พื้นที่คนนอก (Public Routes)
  // ถ้า Login แล้ว ไม่ควรกลับมาหน้านี้อีก (เช่น /login, /register)
  // -----------------------------------------------------------
  const isPublicRoute = path === "/login" || path === "/register";

  if (isPublicRoute && session) {
    // ถ้ามีบัตรแล้ว แต่อยากเข้าหน้า Login -> ดีดไป Dashboard เลย
    return NextResponse.redirect(new URL("/dashboard", request.url));
  }

  // ถ้าทุกอย่างปกติ ให้ผ่านไปได้
  return NextResponse.next();
}

// กำหนดขอบเขตงานของ Middleware (ไม่ให้ไปยุ่งกับไฟล์รูปภาพ หรือ API)
export const config = {
  matcher: [
    /*
     * Match all request paths except for the ones starting with:
     * - api (API routes)
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico (favicon file)
     */
    "/((?!api|_next/static|_next/image|favicon.ico).*)",
  ],
};