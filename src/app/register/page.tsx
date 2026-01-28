// src/app/register/page.tsx


"use client";

import { useForm, Controller } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { TextInput, PasswordInput, Button, Paper, Title, Container, Stack, Text } from "@mantine/core"; // ✅ เพิ่ม Text ตรงนี้
import { notifications } from "@mantine/notifications";
import { useRouter } from "next/navigation";
import { registerAction } from "../auth-actions";
import Link from "next/link";


const registerSchema = z.object({
  name: z.string().min(1, "กรุณากรอกชื่อ"),
  email: z.string().email("อีเมลไม่ถูกต้อง"),
  password: z.string().min(6, "รหัสผ่านต้องมีอย่างน้อย 6 ตัวอักษร"),
  confirmPassword: z.string().min(6, "กรุณายืนยันรหัสผ่าน"),
}).refine((data) => data.password === data.confirmPassword, {
  message: "รหัสผ่านไม่ตรงกัน",
  path: ["confirmPassword"],
});

type RegisterFormValues = z.infer<typeof registerSchema>;

export default function RegisterPage() {
  const router = useRouter();

  const { control, handleSubmit, formState: { errors, isSubmitting } } = useForm<RegisterFormValues>({
    resolver: zodResolver(registerSchema),
    defaultValues: { name: "", email: "", password: "", confirmPassword: "" },
  });

  const onSubmit = async (data: RegisterFormValues) => {
    const result = await registerAction(data);

    if (result.success) {
      notifications.show({ title: "สำเร็จ", message: "สมัครสมาชิกเรียบร้อย", color: "green" });
      router.push("/login"); // ✅ สมัครเสร็จแล้วให้ไปหน้า Login
    } else {
      notifications.show({ title: "ผิดพลาด", message: result.message, color: "red" });
    }
  };

  return (
    <Container size={420} my={40}>
      <Title ta="center" mb="lg">Register</Title>

      <Paper withBorder shadow="md" p={30} radius="md">
        <form onSubmit={handleSubmit(onSubmit)}>
          <Stack>
            <Controller
              name="name"
              control={control}
              render={({ field }) => (
                <TextInput label="Name" placeholder="Enter Your Name" error={errors.name?.message} {...field} />
              )}
            />

            <Controller
              name="email"
              control={control}
              render={({ field }) => (
                <TextInput label="Email" placeholder="you@email.com" error={errors.email?.message} {...field} />
              )}
            />

            <Controller
              name="password"
              control={control}
              render={({ field }) => (
                <PasswordInput label="Password" placeholder="******" error={errors.password?.message} {...field} />
              )}
            />

            <Controller
              name="confirmPassword"
              control={control}
              render={({ field }) => (
                <PasswordInput label="Confirm Password" placeholder="******" error={errors.confirmPassword?.message} {...field} />
              )}
            />

            <Button fullWidth mt="xl" type="submit" loading={isSubmitting}>
              Create Account
            </Button>
          </Stack>
        </form>


        <Text ta="center" mt="md" size="sm">
          Already have an account?{' '}
          <Link href="/login" style={{ color: '#228be6', textDecoration: 'none' }}>
            Sign In.
          </Link>
        </Text>

      </Paper>
    </Container>
  );
}