import {
    Box,
    Flex,
    Text,
    VStack,
    HStack,
    Skeleton,
} from "@chakra-ui/react";
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from "recharts";
import { useLazyGetActionStatusBreakdownQuery } from "services/apis/actions.api.ts";
import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";

type Props = {};

export default function ActionStatusBreakdown({}: Props) {
    const [chartData, setChartData] = useState<{ name: string; rate: number; count: number; color: string }[]>([]);

    const { t } = useTranslation();

    const [
        doGetActionStatusBreakdown,
        {
            data,
            isLoading,
            isFetching,
            isSuccess,
        },
    ] = useLazyGetActionStatusBreakdownQuery();

    useEffect(() => {
        doGetActionStatusBreakdown();
    }, [doGetActionStatusBreakdown]);

    useEffect(() => {
        if (isSuccess && data) {
            setChartData([
                {
                    name: t("dashboard.completed"),
                    rate: data.completedRate ?? 0,
                    count: data.completedCount ?? 0,
                    color: "#83c371",
                },
                {
                    name: t("dashboard.open"),
                    rate: data.openRate ?? 0,
                    count: data.openCount ?? 0,
                    color: "#ea965e",
                },
            ]);
        }
    }, [isSuccess, data, t]);

    const loading = isLoading || isFetching;
    const totalCount = chartData.reduce((sum, d) => sum + d.count, 0) || 1;

    return (
        <Box
            bg="white"
            borderRadius="16px"
            border="0.8px solid"
            borderColor="#e6e6f2"
            pt="20.8px"
            px="20.8px"
            pb="20.8px"
            width="100%"
            height="100%"
            display="flex"
            flexDirection="column"
        >
            {/* Title */}
            <Text
                fontFamily="'Poppins', sans-serif"
                fontWeight="600"
                fontSize="15px"
                lineHeight="22.5px"
                color="#121271"
                mb={4}
            >
                {t('dashboard.actionStatusBreakdown')}
            </Text>

            {loading ? (
                <Flex align="center" justify="center" flex={1}>
                    <Skeleton height="160px" width="100%" borderRadius="lg" />
                </Flex>
            ) : !data || chartData.length === 0 ? (
                <Flex align="center" justify="center" flex={1}>
                    <Text color="#6f6fb6" fontSize="12px">{t('dashboard.noData')}</Text>
                </Flex>
            ) : (
                <Flex direction="row" align="center" height="160px" gap={0}>
                    {/* Pie Chart — driven by count */}
                    <Box width="160px" height="160px" flexShrink={0}>
                        <ResponsiveContainer width="100%" height="100%">
                            <PieChart>
                                <Pie
                                    data={chartData}
                                    innerRadius={50}
                                    outerRadius={72}
                                    paddingAngle={3}
                                    dataKey="count"
                                    startAngle={90}
                                    endAngle={-270}
                                >
                                    {chartData.map((entry, index) => (
                                        <Cell key={`cell-${index}`} fill={entry.color} />
                                    ))}
                                </Pie>
                                <Tooltip
                                    formatter={(value: any, _name: any, props: any) => [
                                        `${value} (${Math.round((value / totalCount) * 100)}%)`,
                                        props.payload.name,
                                    ]}
                                />
                            </PieChart>
                        </ResponsiveContainer>
                    </Box>

                    {/* Legend */}
                    <VStack align="stretch" gap="8px" ml="16px" flex={1} justify="center">
                        {chartData.map((item) => {
                            const pct = Math.round((item.count / totalCount) * 100);
                            return (
                                <HStack key={item.name} justify="space-between" width="100%">
                                    {/* Left: dot + label */}
                                    <HStack gap="8px">
                                        <Box
                                            width="10px"
                                            height="10px"
                                            borderRadius="full"
                                            bg={item.color}
                                            flexShrink={0}
                                        />
                                        <Text
                                            fontFamily="'Poppins', sans-serif"
                                            fontWeight="400"
                                            fontSize="12px"
                                            lineHeight="18px"
                                            color="#6f6fb6"
                                            whiteSpace="nowrap"
                                        >
                                            {item.name}
                                        </Text>
                                    </HStack>
                                    {/* Right: count + percentage */}
                                    <HStack gap="6px">
                                        <Text
                                            fontFamily="'Poppins', sans-serif"
                                            fontWeight="600"
                                            fontSize="12px"
                                            lineHeight="18px"
                                            color="#121271"
                                            whiteSpace="nowrap"
                                        >
                                            {item.count}
                                        </Text>
                                        <Text
                                            fontFamily="'Poppins', sans-serif"
                                            fontWeight="400"
                                            fontSize="11px"
                                            lineHeight="16.5px"
                                            color="#c7c7e3"
                                            whiteSpace="nowrap"
                                        >
                                            ({pct}%)
                                        </Text>
                                    </HStack>
                                </HStack>
                            );
                        })}
                    </VStack>
                </Flex>
            )}
        </Box>
    );
}