import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import bcrypt from 'bcryptjs';

export async function POST(request: NextRequest) {
  try {
    const { token, newPassword } = await request.json();

    if (!token || !newPassword) {
      return NextResponse.json({ message: "ข้อมูลไม่ครบถ้วน" }, { status: 400 });
    }

    // 1. ค้นหา Token ใน DB โดยต้องตรงกัน และ expiresAt ต้องยังไม่หมดอายุ
    const resetToken = await prisma.passwordResetToken.findFirst({
      where: {
        token,
        expiresAt: { gt: new Date() } // gt = greater than (เวลาหมดอายุ > เวลาปัจจุบัน)
      }
    });

    if (!resetToken) {
      return NextResponse.json({ message: "ลิงก์นี้หมดอายุหรือใช้งานไปแล้ว" }, { status: 400 });
    }

    // 2. Hash รหัสผ่านใหม่
    const hashedPassword = await bcrypt.hash(newPassword, 10);

    // 3. อัปเดต Password ของ User (ใช้ userId จาก token)
    await prisma.user.update({
      where: { id: resetToken.userId },
      data: { password: hashedPassword },
    });

    // 4. ลบ Token ทิ้งทันทีเพื่อไม่ให้กลับมาใช้ซ้ำได้
    await prisma.passwordResetToken.delete({
      where: { id: resetToken.id },
    });

    return NextResponse.json({ message: "เปลี่ยนรหัสผ่านสำเร็จ" });

  } catch (error) {
    console.error("Reset Password Error:", error);
    return NextResponse.json({ message: "เกิดข้อผิดพลาดจากระบบ" }, { status: 500 });
  }
}