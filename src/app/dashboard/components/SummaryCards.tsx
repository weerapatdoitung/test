// src/app/dashboard/components/SummaryCards.tsx

import { Group, Paper, Text, ThemeIcon, Box } from "@mantine/core";
import { IconReceipt2, IconCoin, IconArrowUpRight } from "@tabler/icons-react";

import CategoryChart from "./CategoryChart";
import { Product } from "../types";

interface Props {
    totalProducts: number;
    averagePrice: number;
    maxPrice: number;
    data: Product[];
}

export default function SummaryCards({ totalProducts, averagePrice, maxPrice, data }: Props) {
    const safeTotal = Number(totalProducts || 0);
    const safeAverage = Number(averagePrice || 0);
    const safeMax = Number(maxPrice || 0);

    return (
        <Group grow mb="xl">

            {/* CARD 1: Total Products */}
            <Paper withBorder p="md" radius="md" shadow="sm">
                <Group justify="space-between">
                    <div>
                        <Text c="dimmed" tt="uppercase" fw={700} fz="xs">Total Products</Text>
                        <Text fw={700} fz="xl">{safeTotal} Items</Text>
                    </div>
                    <Box w={60} h={60} style={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                        <CategoryChart

                            data={data}
                            size={60}
                            thickness={8}
                            hideLabel={true}
                        />
                    </Box>
                </Group>
            </Paper>

            {/* CARD 2: Average Price */}
            <Paper withBorder p="md" radius="md" shadow="sm">
                <Group justify="space-between">
                    <div>
                        <Text c="dimmed" tt="uppercase" fw={700} fz="xs">Average Price</Text>
                        <Text fw={700} fz="xl">

                            {safeAverage.toLocaleString(undefined, { minimumFractionDigits: 0, maximumFractionDigits: 2 })} ฿
                        </Text>
                    </div>


                </Group>
            </Paper>

            {/* CARD 3: Max Price */}
            <Paper withBorder p="md" radius="md" shadow="sm">
                <Group justify="space-between">
                    <div>
                        <Text c="dimmed" tt="uppercase" fw={700} fz="xs">Most Expensive</Text>
                        <Text fw={700} fz="xl">
                            {safeMax.toLocaleString(undefined, { minimumFractionDigits: 0, maximumFractionDigits: 2 })} ฿
                        </Text>
                    </div>
                    <ThemeIcon color="pink" variant="light" size={38} radius="md">
                        <IconArrowUpRight size="1.8rem" stroke={1.5} />
                    </ThemeIcon>
                </Group>
            </Paper>

        </Group>
    );
}