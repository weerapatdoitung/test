// src/app/auth-actions.ts

"use server";

import { z } from "zod";


import { createSession, deleteSession } from "@/lib/session";
import { redirect } from "next/navigation";
import { cookies } from "next/headers";

const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://127.0.0.1:8080/api";

// schema for register
const registerSchema = z.object({
  name: z.string().min(1, "กรุณากรอกชื่อ"),
  email: z.string().email("รูปแบบอีเมลไม่ถูกต้อง"),
  password: z.string().min(4, "รหัสผ่านต้องมีอย่างน้อย 4 ตัวอักษร"),
  confirmPassword: z.string().min(4, "กรุณายืนยันรหัสผ่าน"),
}).refine((data) => data.password === data.confirmPassword, {
  message: "รหัสผ่านไม่ตรงกัน",
  path: ["confirmPassword"],
});

// register function
export async function registerAction(formData: any) {
  try {
    console.log("Trying to connect to:", `${API_URL}/register`);
    
    const res = await fetch(`${API_URL}/register`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        name: formData.name, 
        email: formData.email,
        password: formData.password,
      }),
    });

    const data = await res.json();

    if (!res.ok) {
      return { success: false, message: data.error || "Register failed" };
    }

    // (Optional) ถ้าอยากให้สมัครปุ๊บ Login ปั๊บ ให้เปิดโค้ดนี้
    /*
    if (data.user && (data.user.ID || data.user.id)) { 
       const uid = data.user.ID || data.user.id;
       await createSession(String(uid));
    }
    */

    return { success: true, user: data.user };

  } catch (error) {
    console.error(error);
    return { success: false, message: "Connection error" };
  }
}

// schema for login
const loginSchema = z.object({
  email: z.string().email("อีเมลไม่ถูกต้อง"),
  password: z.string().min(1, "กรุณากรอกรหัสผ่าน"),
});

// login function
export async function loginAction(formData: any) {
  try {
    console.log("Login sending to Go..."); 

    const res = await fetch(`${API_URL}/login`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        email: formData.email,
        password: formData.password,
      }),
      cache: "no-store",
    });

    const data = await res.json();

    if (!res.ok) {
      return { success: false, message: data.message || "Invalid credentials" }; // Go ส่ง message ไม่ใช่ error
    }

  

  
    const userId = data.user.id || data.user.ID;
    if (userId) {
        await createSession(String(userId));
    }


    if (data.token) {
        const cookieStore = await cookies();
        cookieStore.set("jwt", data.token, {
            httpOnly: true,
            secure: process.env.NODE_ENV === "production", // false ใน localhost
            path: "/",
            sameSite: "lax",
            maxAge: 60 * 60 * 24, // 1 วัน
        });
    }

    console.log("Login Success & Cookie Set!");
    
    return { success: true, user: data.user };

  } catch (error) {
    console.error("Login Error:", error);
    return { success: false, message: "Connection error" };
  }
}

export async function logoutAction() {
  await deleteSession();
  
  // ลบ Cookie JWT ด้วยตอนออก
  const cookieStore = await cookies();
  cookieStore.delete("jwt");

  redirect("/login");
}