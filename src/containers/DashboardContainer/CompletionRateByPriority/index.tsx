import { useEffect } from "react";
import {
    Box,
    Flex,
    Text,
    VStack,
    HStack,
    Skeleton,
} from "@chakra-ui/react";
import { useLazyGetActionCompletionRateByPriorityQuery } from "services/apis/actions.api.ts";
import { useTranslation } from "react-i18next";

export default function CompletionRateByPriority() {
    const [
        doGetCompletionRateByPriority,
        { data, isLoading, isFetching },
    ] = useLazyGetActionCompletionRateByPriorityQuery();

    const { t } = useTranslation();

    const priorityConfig = {
        HIGH: {
            label: t("dashboard.priorityHigh"),
            barColor: "#ea5e60",
            badgeBg: "#f4f4fa",
            badgeColor: "#ea5e60",
        },
        MEDIUM: {
            label: t("dashboard.priorityMedium"),
            barColor: "#ea965e",
            badgeBg: "#fff7ed",
            badgeColor: "#ea965e",
        },
        LOW: {
            label: t("dashboard.priorityLow"),
            barColor: "#83c371",
            badgeBg: "#e0fcf2",
            badgeColor: "#83c371",
        },
    };

    useEffect(() => {
        doGetCompletionRateByPriority();
    }, [doGetCompletionRateByPriority]);

    const loading = isLoading || isFetching;

    return (
        <Box
            bg="#fff5f5"
            borderRadius="16px"
            border="1px solid"
            borderColor="#ffd4d5"
            boxShadow="0px 1px 4px 0px rgba(91,69,255,0.04)"
            pt="21px"
            pl="21px"
            pr="4px"
            pb="21px"
            w="100%"
            h="100%"
            display="flex"
            flexDirection="column"
        >
            {/* Header */}
            <Box mb="20px">
                <Text
                    fontFamily="'Poppins', sans-serif"
                    fontWeight="600"
                    fontSize="14px"
                    lineHeight="21px"
                    color="#121271"
                >
                    {t("dashboard.completionByPriority")}
                </Text>
                <Text
                    fontFamily="'Poppins', sans-serif"
                    fontWeight="400"
                    fontSize="12px"
                    lineHeight="18px"
                    color="#6f6fb6"
                >
                    {t("dashboard.doneTotalPriorityLevel")}
                </Text>
            </Box>

            {loading ? (
                <VStack align="stretch" gap="16px">
                    {[1, 2, 3].map((i) => (
                        <VStack key={i} align="stretch" gap="6px">
                            <HStack justify="space-between">
                                <Skeleton height="20px" width="90px" borderRadius="5px" />
                                <Skeleton height="19px" width="36px" />
                            </HStack>
                            <Skeleton height="8px" borderRadius="full" />
                        </VStack>
                    ))}
                </VStack>
            ) : !data || data.length === 0 ? (
                <Flex justify="center" py={10}>
                    <Text fontFamily="'Poppins', sans-serif" fontSize="12px" color="#6f6fb6">
                        {t("dashboard.noDataAvailable")}
                    </Text>
                </Flex>
            ) : (
                <VStack align="stretch" gap="16px" flex={1}>
                    {data.map((item) => {
                        const config = priorityConfig[item.priority.toUpperCase() as keyof typeof priorityConfig];
                        if (!config) return null;
                        const pct = Math.round(item.completionRate);

                        return (
                            <VStack key={item.priority} align="stretch" gap="6px">
                                {/* Top row: badge + count/total | percentage */}
                                <HStack justify="space-between">
                                    <HStack gap="8px">
                                        {/* Priority pill badge */}
                                        <Box
                                            bg={config.badgeBg}
                                            borderRadius="5px"
                                            px="8px"
                                            py="2px"
                                            display="inline-flex"
                                        >
                                            <Text
                                                fontFamily="'Poppins', sans-serif"
                                                fontWeight="600"
                                                fontSize="11px"
                                                lineHeight="16.5px"
                                                color={config.badgeColor}
                                                whiteSpace="nowrap"
                                            >
                                                {config.label}
                                            </Text>
                                        </Box>
                                        <Text
                                            fontFamily="'Poppins', sans-serif"
                                            fontWeight="400"
                                            fontSize="12px"
                                            lineHeight="18px"
                                            color="#6f6fb6"
                                            whiteSpace="nowrap"
                                        >
                                            {item.completed}/{item.total}
                                        </Text>
                                    </HStack>
                                    {/* Percentage */}
                                    <Text
                                        fontFamily="'Poppins', sans-serif"
                                        fontWeight="600"
                                        fontSize="13px"
                                        lineHeight="19.5px"
                                        color={config.barColor}
                                        whiteSpace="nowrap"
                                    >
                                        {pct}%
                                    </Text>
                                </HStack>

                                {/* Progress bar */}
                                <Box
                                    bg="white"
                                    borderRadius="full"
                                    h="8px"
                                    w="100%"
                                    boxShadow="0px 1px 1px 0px rgba(0,0,0,0.1)"
                                    overflow="hidden"
                                >
                                    <Box
                                        bg={config.barColor}
                                        borderRadius="full"
                                        h="8px"
                                        w={`${pct}%`}
                                        transition="width 0.3s ease"
                                    />
                                </Box>
                            </VStack>
                        );
                    })}
                </VStack>
            )}
        </Box>
    );
}