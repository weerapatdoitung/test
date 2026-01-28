// src/app/providers.tsx
"use client";

import { MantineProvider, createTheme } from "@mantine/core";
import { Notifications } from "@mantine/notifications";
import { ModalsProvider } from "@mantine/modals";

// ⚠️ สำคัญมาก: ใน v7 ต้อง import styles.css ด้วย
import '@mantine/core/styles.css';
import '@mantine/notifications/styles.css';

// สร้าง theme (Optional)
const theme = createTheme({
  /** Put your mantine theme override here */
});

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <MantineProvider theme={theme}>
      <Notifications position="bottom-right" />

      <ModalsProvider>
        {children}
      </ModalsProvider>
    </MantineProvider>
  );
}