// src/app/api/products/[id]/route.ts

import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

// PUT: แก้ไขข้อมูล
export async function PUT(
  request: Request,
  context: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await context.params;
    const body = await request.json();
    const { name, description, price } = body;

    // สั่ง Prisma อัปเดต (update)
    const updatedProduct = await prisma.product.update({
      where: {
        id: Number(id), // ระบุตัวตน (ต้องแปลงเป็นตัวเลข)
      },
      data: {
        name: name,
        description: description,
        price: Number(price),
      },
    });

    return NextResponse.json(updatedProduct);
  } catch (error) {
    return NextResponse.json({ message: "Error updating product", error }, { status: 500 });
  }
}

// DELETE: ลบข้อมูล
export async function DELETE(
  request: Request,
  context: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await context.params;

    // สั่ง Prisma ลบ (delete)
    await prisma.product.delete({
      where: {
        id: Number(id), // ระบุตัวตน
      },
    });

    return NextResponse.json({ message: "Deleted successfully" });
  } catch (error) {
    return NextResponse.json({ message: "Error deleting product", error }, { status: 500 });
  }
}