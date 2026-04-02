import { useEffect, useState } from "react";
import {
    Box,
    Text,
    VStack,
    HStack,
    Flex,
    Skeleton,
} from "@chakra-ui/react";
import { useLazyGetActionAverageResolutionTimeQuery } from "services/apis/actions.api.ts";
import { useLazyGetActionOverviewQuery } from "services/apis/actions.api.ts";
import { useTranslation } from "react-i18next";

type Props = {};

export default function AverageResolutionTime({}: Props) {
    const { t } = useTranslation();

    const [avgDays, setAvgDays] = useState(0);
    const [closedCount, setClosedCount] = useState<number | null>(null);
    const [openCount, setOpenCount] = useState<number | null>(null);

    const [doGetAvg, { data: avgData, isLoading: avgLoading, isFetching: avgFetching }] =
        useLazyGetActionAverageResolutionTimeQuery();

    const [doGetOverview, { data: overviewData, isLoading: ovLoading, isFetching: ovFetching }] =
        useLazyGetActionOverviewQuery();

    useEffect(() => {
        doGetAvg();
        doGetOverview();
    }, [doGetAvg, doGetOverview]);

    useEffect(() => {
        setAvgDays(avgData?.averageResolutionTime ?? 0);
    }, [avgData]);

    useEffect(() => {
        if (overviewData) {
            setClosedCount(overviewData.completed ?? null);
            setOpenCount(
                overviewData.total != null && overviewData.completed != null
                    ? overviewData.total - overviewData.completed
                    : null
            );
        }
    }, [overviewData]);

    const loading = avgLoading || avgFetching || ovLoading || ovFetching;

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
                {t("dashboard.avgResolutionTime")}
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
                {t("dashboard.basedOnCompletedActions")}
            </Text>

            {/* Metric area */}
            <Flex flex={1} direction="column" align="center" justify="center" gap="12px">
                {loading ? (
                    <Skeleton h="96px" w="96px" borderRadius="full" />
                ) : (
                    <>
                        {/* Circle */}
                        <Flex
                            w="96px"
                            h="96px"
                            borderRadius="full"
                            border="5.6px solid"
                            borderColor="#f4f4fa"
                            align="center"
                            justify="center"
                        >
                            <VStack gap={0}>
                                <Text
                                    fontFamily="'Poppins', sans-serif"
                                    fontWeight="600"
                                    fontSize="28px"
                                    lineHeight="28px"
                                    color="#121271"
                                    textAlign="center"
                                >
                                    {Math.round(avgDays)}
                                </Text>
                                <Text
                                    fontFamily="'Poppins', sans-serif"
                                    fontWeight="400"
                                    fontSize="11px"
                                    lineHeight="16.5px"
                                    color="#6f6fb6"
                                    textAlign="center"
                                >
                                    {t("dashboard.days")}
                                </Text>
                            </VStack>
                        </Flex>

                        {/* Closed / Open stats */}
                        <HStack gap="24px" align="stretch">
                            {/* Closed */}
                            <VStack gap={0} align="center">
                                <Text
                                    fontFamily="'Poppins', sans-serif"
                                    fontWeight="600"
                                    fontSize="16px"
                                    lineHeight="24px"
                                    color="#ea965e"
                                    textAlign="center"
                                >
                                    {closedCount ?? "–"}
                                </Text>
                                <Text
                                    fontFamily="'Poppins', sans-serif"
                                    fontWeight="400"
                                    fontSize="11px"
                                    lineHeight="16.5px"
                                    color="#6f6fb6"
                                    textAlign="center"
                                >
                                    {t("dashboard.closed")}
                                </Text>
                            </VStack>

                            {/* Divider */}
                            <Box w="1px" bg="#e6e6f2" alignSelf="stretch" />

                            {/* Open */}
                            <VStack gap={0} align="center">
                                <Text
                                    fontFamily="'Poppins', sans-serif"
                                    fontWeight="600"
                                    fontSize="16px"
                                    lineHeight="24px"
                                    color="#5b45ff"
                                    textAlign="center"
                                >
                                    {openCount ?? "–"}
                                </Text>
                                <Text
                                    fontFamily="'Poppins', sans-serif"
                                    fontWeight="400"
                                    fontSize="11px"
                                    lineHeight="16.5px"
                                    color="#6f6fb6"
                                    textAlign="center"
                                >
                                    {t("dashboard.open")}
                                </Text>
                            </VStack>
                        </HStack>
                    </>
                )}
            </Flex>
        </Box>
    );
}