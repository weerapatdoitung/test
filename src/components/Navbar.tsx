// src/components/Navbar.tsx

"use client";

import { Burger, Drawer, Button, Stack, Group, Title, Text, Avatar, Menu, Divider } from "@mantine/core";
import { useDisclosure } from "@mantine/hooks";
import Link from "next/link";
import { IconLogout, IconUser, IconSettings, IconDashboard } from "@tabler/icons-react";
import { logoutAction } from "@/app/auth-actions"; // เรียกฟังก์ชัน Logout


export function Navbar({ user }: { user: any }) {
  const [opened, { toggle, close }] = useDisclosure(false);

  return (
    <>
      <div style={{ padding: "1rem", borderBottom: "1px solid #eee", backgroundColor: 'white' }}>
        <Group justify="space-between">

          {/* โลโก้เว็บ */}
          <Title
            order={3}
            component={Link}
            href="/"
            style={{ textDecoration: 'none', color: 'inherit', cursor: 'pointer' }}
          >
            Stock System
          </Title>


          <Group visibleFrom="sm">

            {user ? (

              <Menu shadow="md" width={200} trigger="hover">
                <Menu.Target>
                  <Group gap="xs" style={{ cursor: 'pointer' }}>

                    <Avatar color="blue" radius="xl">
                      {user.name?.charAt(0).toUpperCase()}
                    </Avatar>
                    <div style={{ flex: 1 }}>
                      <Text size="sm" fw={500}>{user.name}</Text>
                      <Text c="dimmed" size="xs">User</Text>
                    </div>
                  </Group>
                </Menu.Target>

                <Menu.Dropdown>
                  <Menu.Label>Menu</Menu.Label>
                  <Menu.Item leftSection={<IconDashboard size={14} />} component={Link} href="/dashboard">
                    Dashboard
                  </Menu.Item>
                  <Menu.Item leftSection={<IconUser size={14} />} component={Link} href="/profile">
                    Profile
                  </Menu.Item>
                  <Menu.Item leftSection={<IconUser size={14} />} component={Link} href="http://localhost:8080/golang-page">
                    GolangtestPage
                  </Menu.Item>

                  <Menu.Divider />

                  {/* ปุ่มออกจากระบบ */}
                  <Menu.Item
                    color="red"
                    leftSection={<IconLogout size={14} />}
                    onClick={async () => await logoutAction()} // เรียก Server Action
                  >
                    Logout
                  </Menu.Item>
                </Menu.Dropdown>
              </Menu>
            ) : (

              <Group>
                <Button variant="default" component={Link} href="/login">เข้าสู่ระบบ</Button>
                <Button component={Link} href="/register">สมัครสมาชิก</Button>
              </Group>
            )}
          </Group>

          {/* Burger Dropdown */}
          <Burger opened={opened} onClick={toggle} hiddenFrom="sm" />

        </Group>
      </div>


      <Drawer
        opened={opened}
        onClose={close}
        title={<Text fw={700} size="lg">{user ? `หวัดดี, ${user.name}` : 'เมนูหลัก'}</Text>}
        position="right"
      >
        <Stack>
          <Button component={Link} href="/" variant="subtle" onClick={close}>หน้าแรก</Button>

          {user && (
            <>
              <Button component={Link} href="/dashboard" variant="subtle" onClick={close} leftSection={<IconDashboard size={16} />}>
                Dashboard (จัดการสินค้า)
              </Button>
              <Button variant="light" color="red" onClick={async () => { await logoutAction(); close(); }}>
                ออกจากระบบ
              </Button>
            </>
          )}

          {!user && (
            <>
              <Button component={Link} href="/login" variant="default" onClick={close}>เข้าสู่ระบบ</Button>
              <Button component={Link} href="/register" onClick={close}>สมัครสมาชิก</Button>
            </>
          )}
        </Stack>
      </Drawer>
    </>
  );
}
