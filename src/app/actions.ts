"use server";

import { revalidatePath } from "next/cache";
import { getSession } from "@/lib/session"; // ใช้ session เดิมที่มีอยู่

// 🎯 ชี้เป้าไปที่ Go Backend (ถ้าเปลี่ยน Port ต้องแก้ตรงนี้)
const GO_API_URL = "http://localhost:8080/api";

// ------------------------------------------------------------------
// 1. GET PRODUCTS (ดึงข้อมูล)
// ------------------------------------------------------------------
export async function getProductsAction(
  globalFilter: string = "",
  columnFiltersString: string = "[]",
  sortBy: string = "id",
  sortOrder: "asc" | "desc" = "desc",
  page: number = 1,
  pageSize: number = 5
) {
  try {
    const session = await getSession();
    if (!session) return { data: [], total: 0 };

    // แปลงพารามิเตอร์ทั้งหมดเป็น Query String
    const params = new URLSearchParams({
      search: globalFilter || "",
      filters: columnFiltersString, // ส่งก้อน JSON ไปให้ Go แกะเอง
      sortBy: sortBy,
      sortOrder: sortOrder,
      page: String(page),
      pageSize: String(pageSize),
    });

    // ยิงไปหา Go Backend
    const res = await fetch(`${GO_API_URL}/products?${params.toString()}`, {
      cache: "no-store", // ห้ามจำค่าเก่า (สำคัญมาก)
    });

    if (!res.ok) {
        // ถ้า Go ตอบกลับมาว่า Error
        console.error("Go Backend Error:", await res.text());
        return { data: [], total: 0 };
    }

    // Go จะส่งกลับมาเป็น { "data": [...], "total": 100 }
    return await res.json();

  } catch (error) {
    console.error("Connection Error:", error);
    return { data: [], total: 0 };
  }
}

// ------------------------------------------------------------------
// 2. CREATE PRODUCT (เพิ่มสินค้า)
// ------------------------------------------------------------------
export async function createProductAction(formData: FormData) {
  const session = await getSession();
  if (!session) throw new Error("Unauthorized");

  try {
    // ส่ง FormData (ที่มีรูปภาพ) ไปให้ Go ตรงๆ
    const res = await fetch(`${GO_API_URL}/products`, {
      method: "POST",
      body: formData, 
    });

    if (!res.ok) {
        const errorText = await res.text();
        throw new Error(`Failed to create: ${errorText}`);
    }

    // สั่งให้หน้าเว็บโหลดข้อมูลใหม่
    revalidatePath("/dashboard");
    return await res.json();
  } catch (error) {
    console.error(error);
    throw new Error("Failed to create product");
  }
}

// ------------------------------------------------------------------
// 3. UPDATE PRODUCT (แก้ไขสินค้า)
// ------------------------------------------------------------------
export async function updateProductAction(id: number, formData: FormData) {
  const session = await getSession();
  if (!session) throw new Error("Unauthorized");

  try {
    const res = await fetch(`${GO_API_URL}/products/${id}`, {
      method: "PUT", // Go เราจะใช้ PUT สำหรับแก้ไข
      body: formData,
    });

    if (!res.ok) throw new Error("Failed to update product");

    revalidatePath("/dashboard");
  } catch (error) {
    console.error(error);
    throw new Error("Failed to update product");
  }
}

// ------------------------------------------------------------------
// 4. DELETE PRODUCT (ลบสินค้า)
// ------------------------------------------------------------------
export async function deleteProductAction(id: number) {
  const session = await getSession();
  if (!session) throw new Error("Unauthorized");

  try {
    const res = await fetch(`${GO_API_URL}/products/${id}`, {
      method: "DELETE",
    });

    if (!res.ok) throw new Error("Failed to delete");

    revalidatePath("/dashboard");
  } catch (error) {
    console.error("Error deleting product:", error);
  }
}

// ------------------------------------------------------------------
// 5. GET CATEGORIES (ดึงหมวดหมู่)
// ------------------------------------------------------------------
export async function getCategoriesAction() {
  const session = await getSession();
  if (!session) return [];

  try {
    const res = await fetch(`${GO_API_URL}/categories`, { cache: "no-store" });
    if (!res.ok) return [];
    return await res.json();
  } catch (error) {
    console.error("Error fetching categories:", error);
    return [];
  }
}

// ------------------------------------------------------------------
// 6. CREATE CATEGORY (เพิ่มหมวดหมู่)
// ------------------------------------------------------------------
export async function createCategoryAction(name: string) {
  const session = await getSession();
  if (!session) throw new Error("Unauthorized");

  try {
    // ส่ง JSON ปกติ
    const res = await fetch(`${GO_API_URL}/categories`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name }),
    });

    if (!res.ok) throw new Error("Failed to create category");

    return await res.json();
  } catch (error) {
    throw new Error("Failed to create category");
  }
}