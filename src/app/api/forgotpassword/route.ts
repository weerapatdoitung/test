// src/app/api/forgotpassword/route.ts
import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma"; // สมมติคุณใช้ Prisma
import { sendEmail } from "@/lib/email"; // ฟังก์ชันส่งอีเมล
import crypto from "crypto";

export async function POST(request: NextRequest) {
  try {
    const { email } = await request.json();

    if (!email) {
      return NextResponse.json({ message: "กรุณากรอกอีเมล" }, { status: 400 });
    } 

    // ตรวจสอบว่ามี user อยู่ใน DB หรือไม่
    const user = await prisma.user.findUnique({ where: { email } });

    if (!user) {
      return NextResponse.json({ message: "ไม่พบอีเมลนี้ในระบบ" }, { status: 404 });
    }

    // สร้าง token สำหรับ reset password
    const token = crypto.randomBytes(32).toString("hex");
    const expires = new Date(Date.now() + 1000 * 60 * 60); // 1 ชั่วโมง

    // บันทึก token ลง DB
    await prisma.passwordResetToken.create({
      data: {
        token,
        userId: user.id,
        expiresAt: expires,
      },
    });

    // ลิงก์ reset password (สมมติ front-end route /reset-password)
    const resetUrl = `${process.env.NEXT_PUBLIC_BASE_URL}/reset-password?token=${token}`;

    // ส่งอีเมล
    await sendEmail({
      to: email,
      subject: "รีเซ็ตรหัสผ่านของคุณ",
      text: `คลิกที่นี่เพื่อรีเซ็ตรหัสผ่าน: ${resetUrl}`,
    });

    return NextResponse.json({ message: "ส่งลิงก์รีเซ็ตรหัสผ่านเรียบร้อย" });
  } catch (error) {
    console.error(error);
    return NextResponse.json({ message: "เกิดข้อผิดพลาด" }, { status: 500 });
  }
}
