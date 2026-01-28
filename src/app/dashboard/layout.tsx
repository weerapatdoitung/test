// src/app/dashboard/layout.tsx


import { redirect } from "next/navigation";
import "@mantine/charts/styles.css";

export default async function DashboardLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <section>
            {children}
        </section>
    );
}