// src/app/login/page.tsx

"use client";

import { useForm, Controller } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { TextInput, PasswordInput, Button, Paper, Title, Container, Stack, Text } from "@mantine/core";
import { notifications } from "@mantine/notifications";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { loginAction } from "../auth-actions";
import { IconCheck, IconX } from "@tabler/icons-react";

// Schema หน้าบ้าน
const loginSchema = z.object({
  email: z.string().email("Email is not valid"),
  password: z.string().min(1, "Please enter your password"),
});

type LoginFormValues = z.infer<typeof loginSchema>;

export default function LoginPage() {
  const router = useRouter();

  const { control, handleSubmit, formState: { isSubmitting } } = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: { email: "", password: "" },
  });

  const onSubmit = async (data: LoginFormValues) => {
    // เรียกใช้ Server Action
    const result = await loginAction(data);

    if (result.success) {
      notifications.show({
        title: 'Login Successful',
        message: 'Welcome back! you will be redirected to dashboard.',
        color: 'green',
        icon: <IconCheck size="1.1rem" />,
        autoClose: 3000,
        withCloseButton: true,

      });


      router.push("/dashboard");

    } else {
      notifications.show({ title: "Cannot Login", message: result.message, color: "red" });
    }
  };

  return (
    <Container size={420} my={40}>
      <Title ta="center" mb="lg">Login</Title>

      <Paper withBorder shadow="md" p={30} mt={30} radius="md">
        <form onSubmit={handleSubmit(onSubmit)}>
          <Stack>

            <Controller
              name="email"
              control={control}
              render={({ field }) => (
                <TextInput label="Email" placeholder="you@email.com" {...field} />
              )}
            />

            <Controller
              name="password"
              control={control}
              render={({ field }) => (
                <PasswordInput label="Password" placeholder="******" {...field} />
              )}
            />
            <Text ta="right" size="sm">
              <Link href="/forgotpassword" style={{ color: '#228be6' }}>Forgot Password?</Link>
            </Text>

            <Button fullWidth type="submit" loading={isSubmitting}>
              Login
            </Button>
          </Stack>
        </form>

        <Text ta="center" mt="md" size="sm">
          No Account? <Link href="/register" style={{ color: '#228be6' }}>Register</Link>
        </Text>
      </Paper>
    </Container>
  );
}