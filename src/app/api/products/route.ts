// src/app/api/products/route.ts

import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

// GET: ดึงสินค้าทั้งหมด
export async function GET() {
  try {
    // สั่ง Prisma ให้ไปหา Product ทั้งหมด (findMany)
    const products = await prisma.product.findMany({
      orderBy: {
        id: 'desc', // เรียงจาก id มากไปน้อย
      },
    });

    return NextResponse.json(products);
    } catch (error) {
      return NextResponse.json({ message: "Error fetching data", error }, { status: 500 });
  }
}

// POST: เพิ่มสินค้าใหม่
export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { name, description, price } = body;

    // สั่ง Prisma ให้สร้างข้อมูลใหม่ (create)
    const newProduct = await prisma.product.create({
      data: {
        name: name,
        description: description,
        price: Number(price), // แปลงเป็นตัวเลขก่อนส่ง (สำคัญ!)
        // created_at ไม่ต้องใส่ เพราะเราตั้ง @default(now()) ไว้แล้ว
      },
    });

    return NextResponse.json(newProduct, { status: 201 });
  } catch (error) {
    return NextResponse.json({ message: "Error creating product", error }, { status: 500 });
  }
}