// src/app/dashboard/components/DashboardChart.tsx

import { Paper, Title } from "@mantine/core";
import { BarChart } from "@mantine/charts";
import { Product } from "../types";

interface Props {
    data: Product[];
}

export default function DashboardChart({ data }: Props) {


    const chartData = [...data]
        .sort((a, b) => b.price - a.price)
        .slice(0, 5)
        .map((item) => ({
            name: item.name,
            price: item.price,
            color: "teal.6"
        }));

    return (
        <Paper withBorder p="md" radius="md" shadow="sm" h="100%">
            <Title order={3} mb="md" c="dimmed">Top 5 Expensive</Title>

            <BarChart
                h={300}
                data={chartData}
                dataKey="name"
                series={[
                    { name: 'price', color: 'teal.6', label: 'Price (THB)' },
                ]}
                tickLine="y"
                gridAxis="y"
                withTooltip
            />
        </Paper>
    );
}