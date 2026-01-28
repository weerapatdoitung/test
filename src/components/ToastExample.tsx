// // src/components/ToastExample.tsx


// "use client";

// import { Button, Group, Stack, Title } from '@mantine/core';
// import { notifications } from '@mantine/notifications';
// import { IconCheck, IconX, IconInfoCircle, IconAlertTriangle } from '@tabler/icons-react';

// export default function ToastExample() {

//   // ฟังก์ชันรวมศูนย์สำหรับเรียก Toast (เลียนแบบฟังก์ชัน showToast เดิมของคุณ)
//   const showToast = (type: 'success' | 'error' | 'info' | 'warning') => {

//     // กำหนดค่าตามประเภท (สี, ไอคอน, ข้อความ)
//     const config = {
//       success: {
//         title: 'Success',
//         message: 'Operation completed successfully!',
//         color: 'green',
//         icon: <IconCheck size="1.1rem" />,
//       },
//       error: {
//         title: 'Error',
//         message: 'An error occurred. Please try again.',
//         color: 'red',
//         icon: <IconX size="1.1rem" />,
//       },
//       info: {
//         title: 'Info',
//         message: 'Here is some useful information.',
//         color: 'blue',
//         icon: <IconInfoCircle size="1.1rem" />,
//       },
//       warning: {
//         title: 'Warning',
//         message: 'Please review your input.',
//         color: 'yellow',
//         icon: <IconAlertTriangle size="1.1rem" />,
//       },
//     }[type];

//     // 🚀 คำสั่งเรียก Toast ของ Mantine
//     notifications.show({
//       title: config.title,
//       message: config.message,
//       color: config.color,
//       icon: config.icon,
//       autoClose: 5000, // ปิดเองใน 5 วิ (เหมือนโค้ด JS เดิม)
//       withCloseButton: true, // มีปุ่มกากบาทปิด
//     });
//   };

//   return (
//     <Stack align="flex-start" gap="md" p="xl">
//       <Title order={3}>Toast Notification Examples</Title>

//       <Group>
//         <Button
//           color="green"
//           onClick={() => showToast('success')}
//         >
//           Show Success Toast
//         </Button>

//         <Button
//           color="red"
//           onClick={() => showToast('error')}
//         >
//           Show Error Toast
//         </Button>

//         <Button
//           color="blue"
//           onClick={() => showToast('info')}
//         >
//           Show Info Toast
//         </Button>

//         <Button
//           color="yellow"
//           onClick={() => showToast('warning')}
//         >
//           Show Warning Toast
//         </Button>
//       </Group>
//     </Stack>
//   );
// }