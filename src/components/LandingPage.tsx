// src/components/landingpage.tsx

"use client";

import { Container, Title, Text, Button, Paper, Stack, ThemeIcon } from "@mantine/core";
import Link from "next/link";
import { IconPackage } from "@tabler/icons-react";

export function LandingPage() {
    return (
        <div style={{
            background: 'linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%)',
            minHeight: '100vh',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center'
        }}>
            <Container size="xs">
                <Paper shadow="xl" p={50} radius="md" withBorder style={{ textAlign: 'center' }}>

                    <ThemeIcon size={100} radius={100} color="blue" variant="light" mb="xl" mx="auto">
                        <IconPackage size={50} />
                    </ThemeIcon>

                    <Title order={1} mb="xs" c="blue">test</Title>
                    <Text c="dimmed" size="lg" mb="xl">
                        test landing page
                    </Text>

                    <Stack gap="md">
                        {/* ตอนนี้ใช้ component={Link} ได้แล้ว ไม่ Error! */}
                        <Button
                            component={Link}
                            href="/login"
                            size="xl"
                            fullWidth
                            variant="gradient"
                            gradient={{ from: 'blue', to: 'cyan' }}
                        >
                            Login
                        </Button>

                        <Button
                            component={Link}
                            href="/register"
                            size="lg"
                            variant="default"
                            fullWidth
                        >
                            Register
                        </Button>
                    </Stack>

                </Paper>

                <Text ta="center" c="dimmed" size="sm" mt="md">
                    tag test
                </Text>
            </Container>
        </div>
    );
}