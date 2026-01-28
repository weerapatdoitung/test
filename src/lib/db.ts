// src/lib/db.ts
import sql from 'mssql';

// 1. สร้าง Config (อ่านจาก .env.local)
const dbConfig = {
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  server: process.env.DB_SERVER!,
  database: process.env.DB_DATABASE,
  port: parseInt(process.env.DB_PORT || "1433"),
  options: {
    encrypt: process.env.DB_ENCRYPT === 'true',
    trustServerCertificate: true, // ตั้งเป็น true เพื่อง่ายต่อการ dev 
  },
};

// 2. สร้าง "Pool" (บ่อเชื่อมต่อ)
//    เราสร้าง "บ่อ" นี้แค่ครั้งเดียว
const pool = new sql.ConnectionPool(dbConfig);
const poolConnect = pool.connect(); // เราสั่งให้มัน "เริ่ม" เชื่อมต่อทันที

// 3. สร้างฟังก์ชัน "getDbPool" (ที่ route.ts ของคุณเรียกหา)
export async function getDbPool() {
  await poolConnect; // "รอ" จนกว่าการเชื่อมต่อครั้งแรกจะเสร็จ
  return pool; // "ส่ง" บ่อที่เชื่อมต่อแล้วกลับไป
}

// 4. ส่งออก (export) 'sql' (ที่ route.ts ของคุณเรียกหา)
export { sql };