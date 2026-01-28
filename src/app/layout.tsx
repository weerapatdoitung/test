// src/app/layout.tsx
import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

// 🔹 Mantine Styles
import "@mantine/core/styles.css";
import "@mantine/notifications/styles.css";
import "@mantine/dates/styles.css";
import "mantine-react-table/styles.css";

import { ColorSchemeScript } from "@mantine/core";
import { Providers } from "./providers";

// ⛔ ผิด:  "../components/..."
// ✅ ถูก:   "@/components/..."
import { Navbar } from "@/components/Navbar";

import { getSession } from "@/lib/session";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Stock Manager",
  description: "Stock Management System",
};

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const session = await getSession();

  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <ColorSchemeScript />
      </head>
      <body className={inter.className}>
        <Providers>
          <Navbar user={session} />
          {children}
        </Providers>
      </body>
    </html>
  );
}
