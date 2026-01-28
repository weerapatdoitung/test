// src/lib/prisma.ts

import { PrismaClient } from '@prisma/client';

// สร้างตัวแปร global เพื่อกันไม่ให้สร้าง Connection เยอะเกินไปตอน Dev (Hot Reload)
const globalForPrisma = global as unknown as { prisma: PrismaClient };

export const prisma = globalForPrisma.prisma || new PrismaClient();

if (process.env.NODE_ENV !== 'production') globalForPrisma.prisma = prisma;