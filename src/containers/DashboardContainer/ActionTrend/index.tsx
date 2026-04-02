import { useEffect, useState } from "react";
import { Box, Text } from "@chakra-ui/react";
import {
    LineChart,
    Line,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    Legend,
    ResponsiveContainer,
} from "recharts";
import { useLazyGetActionsTrendQuery } from "services/apis/actions.api.ts";
import type { TActionTrend } from "types/kpis.type.ts";
import { useTranslation } from "react-i18next";

export default function ActionsTrend() {
    const [data, setData] = useState<TActionTrend[]>([]);
    const { t } = useTranslation();

    const [doGetActionsTrend, { data: apiData, isSuccess }] = useLazyGetActionsTrendQuery();

    useEffect(() => {
        doGetActionsTrend();
    }, [doGetActionsTrend]);

    useEffect(() => {
        if (isSuccess && apiData) {
            setData(apiData);
        }
    }, [apiData, isSuccess]);

    return (
        <Box
            bg="white"
            borderRadius="16px"
            border="0.8px solid"
            borderColor="#e6e6f2"
            pt="20.8px"
            px="20.8px"
            pb="0.8px"
            width="100%"
            height="100%"
            display="flex"
            flexDirection="column"
            gap="16px"
        >
            {/* Title */}
            <Text
                fontFamily="'Poppins', sans-serif"
                fontWeight="600"
                fontSize="15px"
                lineHeight="22.5px"
                color="#121271"
                flexShrink={0}
            >
                {t("dashboard.actionsTrend")} ({t("dashboard.monthly")})
            </Text>

            {/* Chart */}
            <Box w="100%" h="160px" flexShrink={0}>
                <ResponsiveContainer width="100%" height="100%">
                    <LineChart
                        data={data}
                        margin={{ top: 4, right: 2, left: -18, bottom: 0 }}
                    >
                        <CartesianGrid
                            strokeDasharray="3 3"
                            stroke="#e6e6f2"
                            vertical={false}
                        />
                        <XAxis
                            dataKey="monthName"
                            axisLine={false}
                            tickLine={false}
                            tick={{
                                fill: "#6f6fb6",
                                fontSize: 11,
                                fontFamily: "Poppins",
                            }}
                        />
                        <YAxis
                            axisLine={false}
                            tickLine={false}
                            tick={{
                                fill: "#6f6fb6",
                                fontSize: 11,
                                fontFamily: "Poppins",
                            }}
                        />
                        <Tooltip
                            contentStyle={{
                                borderRadius: "8px",
                                border: "0.8px solid #e6e6f2",
                                fontSize: "12px",
                                fontFamily: "Poppins",
                            }}
                        />
                        <Legend
                            verticalAlign="bottom"
                            height={28}
                            iconType="square"
                            iconSize={14}
                            wrapperStyle={{
                                fontFamily: "Poppins",
                                fontSize: "12px",
                                paddingTop: "4px",
                            }}
                            formatter={(value) => (
                                <span style={{
                                    color: value === t("dashboard.actionsCreated") ? "#5b45ff" : "#83c371",
                                    fontFamily: "Poppins",
                                    fontSize: "12px",
                                }}>
                                    {value}
                                </span>
                            )}
                        />
                        <Line
                            type="monotone"
                            dataKey="createdCount"
                            name={t("dashboard.actionsCreated")}
                            stroke="#5b45ff"
                            strokeWidth={2}
                            dot={false}
                            activeDot={{ r: 4, fill: "#5b45ff" }}
                        />
                        <Line
                            type="monotone"
                            dataKey="completedCount"
                            name={t("dashboard.actionsCompleted")}
                            stroke="#83c371"
                            strokeWidth={2}
                            dot={false}
                            activeDot={{ r: 4, fill: "#83c371" }}
                        />
                    </LineChart>
                </ResponsiveContainer>
            </Box>
        </Box>
    );
}