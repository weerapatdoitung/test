// src/app/about/page.tsx

export default function AboutPage() {
  return (
    <main className="flex min-h-screen flex-col items-center p-12 bg-gray-100">
      <div className="w-full max-w-lg bg-white p-6 rounded-lg shadow-md">

        {/* ส่วนหัวข้อ */}
        <h1 className="text-4xl font-bold text-blue-600 mb-6 text-center">
          About Page
        </h1>

        {/* เนื้อหา 1: ใช้ text-center จัดกลาง */}
        <div className="text-lg text-gray-700 mb-4 text-center">
          this is about page
        </div>

        {/* เนื้อหา 2: ใช้ text-center จัดกลาง */}
        <div className="text-gray-600 text-center">
          description
        </div>

      </div>
    </main>
  );
}