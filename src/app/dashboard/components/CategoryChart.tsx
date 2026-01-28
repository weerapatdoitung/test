// src/app/dashboard/components/CategoryChart.tsx

import { Paper, Title, Center } from "@mantine/core";
import { DonutChart } from "@mantine/charts";
import { Product } from "../types";

interface Props {
    data: Product[];
    size?: number;
    thickness?: number;
    hideLabel?: boolean;
}


export default function CategoryChart({ data, size = 200, thickness = 20, hideLabel = false }: Props) {

    const categoryCount: Record<string, number> = {}; // string number

    data.forEach((item) => {
        const catName = item.category?.name || "Uncategorized";
        categoryCount[catName] = (categoryCount[catName] || 0) + 1;
    });

    const COLORS = ['indigo.6', 'violet.6', 'grape.6', 'pink.6', 'red.6', 'orange.6', 'yellow.6', 'lime.6', 'teal.6', 'cyan.6'];

    const chartData = Object.keys(categoryCount).map((key, index) => ({
        name: key,
        value: categoryCount[key],
        color: COLORS[index % COLORS.length]
    }));

    return (
        <Paper withBorder={size > 100} p={size > 100 ? "md" : 0} radius="md" shadow={size > 100 ? "sm" : undefined} h="100%" style={{ backgroundColor: 'transparent', border: size < 100 ? 'none' : undefined }}>


            <Center>
                <DonutChart
                    withLabelsLine={!hideLabel}
                    withLabels={!hideLabel}
                    data={chartData}

                    size={size}
                    thickness={thickness}

                    withTooltip
                    tooltipDataSource="segment"
                />
            </Center>
        </Paper>
    );
}