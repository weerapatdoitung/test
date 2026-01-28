// src/app/profile/page.tsx

"use client";

import {
    Container,
    Paper,
    Title,
    Text,
    Avatar,
    Group,
    Button,
    TextInput,
    Textarea,
    Stack,
    Divider,
    FileButton,
} from "@mantine/core";
import { useForm, Controller } from "react-hook-form";
import { notifications } from "@mantine/notifications";
import { IconDeviceFloppy, IconCamera, IconAt, IconUser } from "@tabler/icons-react";
import { useState } from "react";

const MOCK_USER = {
    name: "..................",
    email: ".................",
    bio: "........................",
    avatar: null,
};

type ProfileFormValues = {
    name: string;
    email: string;
    bio: string;
};

export default function ProfilePage() {
    const [file, setFile] = useState<File | null>(null);

    // Setup Form
    const { control, handleSubmit, formState: { isSubmitting } } = useForm<ProfileFormValues>({
        defaultValues: {
            name: MOCK_USER.name,
            email: MOCK_USER.email,
            bio: MOCK_USER.bio,
        },
    });

    // Mock Submit (แค่โชว์ Notification)
    const onSubmit = async (data: ProfileFormValues) => {

        await new Promise((resolve) => setTimeout(resolve, 1000));

        console.log("Saved Data:", data);
        console.log("New Avatar File:", file);

        notifications.show({
            title: "บันทึกเรียบร้อย",
            message: "อัปเดตข้อมูลโปรไฟล์ของคุณแล้ว",
            color: "green",
        });
    };

    return (
        <Container size="sm" py="xl">
            <Paper shadow="md" radius="md" p="xl" withBorder>

                {/* หัวข้อ */}
                <Title order={2} mb="sm">Profile Settings</Title>
                <Text c="dimmed" size="sm" mb="xl">
                    จัดการข้อมูลส่วนตัวของคุณ
                </Text>

                <Divider mb="xl" />

                <form onSubmit={handleSubmit(onSubmit)}>
                    <Stack gap="lg">

                        {/* ส่วนรูปโปรไฟล์ */}
                        <Group justify="center" align="center" direction="column">
                            <Avatar
                                src={file ? URL.createObjectURL(file) : MOCK_USER.avatar}
                                size={120}
                                radius={120}
                                color="blue"
                            >
                                {/* ถ้าไม่มีรูป ให้ขึ้นตัวอักษรย่อ */}
                                {MOCK_USER.name.slice(0, 2).toUpperCase()}
                            </Avatar>

                            <FileButton onChange={setFile} accept="image/png,image/jpeg">
                                {(props) => (
                                    <Button {...props} variant="light" size="xs" leftSection={<IconCamera size={16} />}>
                                        Change Avatar
                                    </Button>
                                )}
                            </FileButton>
                        </Group>

                        {/* ส่วนกรอกข้อมูล */}
                        <Controller
                            name="name"
                            control={control}
                            rules={{ required: "กรุณากรอกชื่อ" }}
                            render={({ field, fieldState }) => (
                                <TextInput
                                    label="Display Name"
                                    placeholder="ชื่อที่ใช้แสดง"
                                    leftSection={<IconUser size={16} />}
                                    error={fieldState.error?.message}
                                    {...field}
                                />
                            )}
                        />

                        <Controller
                            name="email"
                            control={control}
                            rules={{ required: "กรุณากรอกอีเมล", pattern: { value: /^\S+@\S+$/i, message: "อีเมลไม่ถูกต้อง" } }}
                            render={({ field, fieldState }) => (
                                <TextInput
                                    label="Email"
                                    placeholder="your@email.com"
                                    leftSection={<IconAt size={16} />}
                                    error={fieldState.error?.message}
                                    {...field}
                                />
                            )}
                        />

                        <Controller
                            name="bio"
                            control={control}
                            render={({ field }) => (
                                <Textarea
                                    label="Bio"
                                    placeholder="แนะนำตัวสั้นๆ..."
                                    minRows={3}
                                    autosize
                                    {...field}
                                />
                            )}
                        />

                        {/* ปุ่ม Save */}
                        <Group justify="flex-end" mt="md">
                            <Button type="submit" loading={isSubmitting} leftSection={<IconDeviceFloppy size={18} />}>
                                Save Changes
                            </Button>
                        </Group>
                    </Stack>
                </form>
            </Paper>
        </Container>
    );
}