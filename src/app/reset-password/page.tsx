"use client";

import { useState, Suspense } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { PasswordInput, Button, Paper, Title, Container, Stack } from "@mantine/core";
import { notifications } from "@mantine/notifications";

function ResetPasswordContent() {
    const searchParams = useSearchParams();
    const token = searchParams.get("token"); // ดึง token จาก URL
    const router = useRouter();

    const [password, setPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");
    const [loading, setLoading] = useState(false);

    const submit = async () => {
        if (password !== confirmPassword) {
            notifications.show({ title: "ข้อผิดพลาด", message: "รหัสผ่านไม่ตรงกัน", color: "red" });
            return;
        }

        if (!token) {
            notifications.show({ title: "ข้อผิดพลาด", message: "ไม่พบ Token หรือลิงก์ไม่ถูกต้อง", color: "red" });
            return;
        }

        setLoading(true);
        try {
            const res = await fetch("/api/resetpassword", {
                method: "POST",
                body: JSON.stringify({ token, newPassword: password }),
            });

            const data = await res.json();

            if (res.ok) {
                notifications.show({ title: "สำเร็จ", message: "เปลี่ยนรหัสผ่านเรียบร้อย", color: "green" });
                router.push("/login"); // ส่งกลับไปหน้า Login
            } else {
                notifications.show({ title: "ผิดพลาด", message: data.message, color: "red" });
            }
        } catch (error) {
            notifications.show({ title: "ผิดพลาด", message: "เกิดข้อผิดพลาดในการเชื่อมต่อ", color: "red" });
        } finally {
            setLoading(false);
        }
    };

    if (!token) {
        return <Title ta="center" c="red" mt={50}>ลิงก์ไม่ถูกต้อง (ไม่มี Token)</Title>;
    }

    return (
        <Container size={420} my={40}>
            <Title ta="center">ตั้งรหัสผ่านใหม่</Title>
            <Paper withBorder shadow="md" p={30} mt={30} radius="md">
                <Stack>
                    <PasswordInput
                        label="รหัสผ่านใหม่"
                        placeholder="ตั้งรหัสผ่านใหม่ของคุณ"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                    />
                    <PasswordInput
                        label="ยืนยันรหัสผ่าน"
                        placeholder="กรอกรหัสผ่านอีกครั้ง"
                        value={confirmPassword}
                        onChange={(e) => setConfirmPassword(e.target.value)}
                    />
                    <Button fullWidth onClick={submit} loading={loading}>
                        ยืนยันการเปลี่ยนรหัสผ่าน
                    </Button>
                </Stack>
            </Paper>
        </Container>
    );
}

// ใน Next.js การใช้ useSearchParams ควรหุ้มด้วย Suspense เพื่อป้องกัน error เวลา build
export default function ResetPasswordPage() {
    return (
        <Suspense fallback={<div>Loading...</div>}>
            <ResetPasswordContent />
        </Suspense>
    );
}