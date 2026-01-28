//src/app/forgotpassword/page.tsx 

"use client";

import { useState } from "react";
import { TextInput, Button, Paper, Title, Container, Stack, Text } from "@mantine/core";
import { notifications } from "@mantine/notifications";
import Link from "next/link";

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState("");

  const submit = async () => {
    const res = await fetch("/api/forgotpassword", {
      method: "POST",
      body: JSON.stringify({ email }),
    });

    const data = await res.json();

    if (res.ok) {
      notifications.show({
        title: "Success",
        message: "Reset link sent to your email",
        color: "green",
      });
    } else {
      notifications.show({
        title: "Error",
        message: data.message,
        color: "red",
      });
    }
  };

  return (
    <Container size={420} my={40}>
      <Title ta="center">Forgot Password</Title>

      <Paper withBorder shadow="md" p={30} mt={30} radius="md">
        <Stack>
          <TextInput
            label="Enter your email address"
            placeholder="you@example.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

          <Button fullWidth onClick={submit}>
            Sent Reset Link
          </Button>
          <Text ta="right" size="sm">
            <Link href="/login" style={{ color: '#228be6' }}>Go back to Sing In page.</Link>
          </Text>

        </Stack>
      </Paper>
    </Container>
  );
}
