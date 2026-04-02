import { useEffect, useState } from "react";
import { Box, Text } from "@chakra-ui/react";
import {
    BarChart,
    Bar,
    XAxis,
    YAxis,
    Tooltip,
    CartesianGrid,
    ResponsiveContainer,
} from "recharts";
import { useLazyGetActionOverdueBreakdownQuery } from "services/apis/actions.api.ts";
import { useTranslation } from "react-i18next";

type ChartItem = {
    label: string;
    value: number;
};

export default function OverdueActionsBreakdown() {
    const [chartData, setChartData] = useState<ChartItem[]>([]);
    const { t } = useTranslation();

    const [
        doGetActionOverdueBreakdown,
        { data, isSuccess }
    ] = useLazyGetActionOverdueBreakdownQuery();

    useEffect(() => {
        doGetActionOverdueBreakdown();
    }, [doGetActionOverdueBreakdown]);

    useEffect(() => {
        if (isSuccess && data) {
            setChartData([
                { label: t('dashboard.oneTo3Days'), value: data.oneToThreeDays ?? 0 },
                { label: t('dashboard.fourTo7Days'), value: data.fourToSevenDays ?? 0 },
                { label: t('dashboard.eightTo14Days'), value: data.eightToFourteenDays ?? 0 },
                { label: t('dashboard.fifteenPlusDays'), value: data.fifteenPlusDays ?? 0 },
            ]);
        }
    }, [data, isSuccess, t]);

    return (
        <Box
            bg="white"
            borderRadius="16px"
            border="0.8px solid"
            borderColor="#e6e6f2"
            pt="20px"
            px="20px"
            pb="20px"
            w="100%"
            h="100%"
            display="flex"
            flexDirection="column"
        >
            {/* Header */}
            <Text
                fontFamily="'Poppins', sans-serif"
                fontWeight="600"
                fontSize="15px"
                lineHeight="22.5px"
                color="#121271"
            >
                {t("dashboard.overdueActionsBreakdown")}
            </Text>
            <Text
                fontFamily="'Poppins', sans-serif"
                fontWeight="400"
                fontSize="12px"
                lineHeight="18px"
                color="#6f6fb6"
                mt="4px"
                mb="12px"
            >
                {t("dashboard.overdueActionsByDuration")}
            </Text>

            {/* Chart */}
            <Box w="100%" h="150px">
                <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={chartData} margin={{ top: 4, right: 4, left: -16, bottom: 0 }}>
                        <CartesianGrid
                            stroke="#e6e6f2"
                            vertical={false}
                            strokeDasharray="3 3"
                        />
                        <XAxis
                            dataKey="label"
                            axisLine={false}
                            tickLine={false}
                            tick={{ fill: "#6f6fb6", fontSize: 10, fontFamily: "Poppins" }}
                        />
                        <YAxis
                            allowDecimals={false}
                            axisLine={false}
                            tickLine={false}
                            tick={{ fill: "#6f6fb6", fontSize: 11, fontFamily: "Poppins" }}
                        />
                        <Tooltip
                            cursor={{ fill: "rgba(230,230,242,0.3)" }}
                            contentStyle={{
                                borderRadius: "8px",
                                border: "0.8px solid #e6e6f2",
                                fontSize: "12px",
                                fontFamily: "Poppins",
                            }}
                        />
                        <Bar
                            dataKey="value"
                            radius={[4, 4, 0, 0]}
                            fill="#5B45FF"
                            maxBarSize={40}
                        />
                    </BarChart>
                </ResponsiveContainer>
            </Box>
        </Box>
    );
}