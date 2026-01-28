// src/lib/session.ts


import "server-only";
import { cookies } from "next/headers";

// create session (cookies)
export async function createSession(userId: string) {
  const expiresAt = new Date(Date.now() + 24 * 60 * 60 * 1000); // 1 วัน
  
  
  const cookieStore = await cookies();
  
  cookieStore.set("session", userId, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    expires: expiresAt,
    sameSite: "lax",
    path: "/",
  });
}



// session login

export async function getSession() {
  const cookieStore = await cookies();
  const session = cookieStore.get("session")?.value;
  if (!session) return null;
  return { userId: session };
}




// session logout

export async function deleteSession() {
  const cookieStore = await cookies();
  cookieStore.delete("session");
}