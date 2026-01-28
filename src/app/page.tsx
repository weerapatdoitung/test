// src/app/page.tsx

import { getSession } from "@/lib/session"; // นำเข้าตัวตรวจบัตรผ่าน
import { redirect } from "next/navigation"; // ตัวสั่งเปลี่ยนหน้า
import { LandingPage } from "@/components/LandingPage"; // นำเข้า Client Component

export default async function HomePage() {

  const session = await getSession();


  if (session) {
    redirect("/dashboard");
  }
  return <LandingPage />;
}
