import React, { useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import {
    Box,
    SimpleGrid,
    VStack,
    Skeleton,
    Text,
} from '@chakra-ui/react';
import { useLazyGetActionOverviewQuery } from 'services/apis/actions.api.ts';
import { FiClock, FiCheckCircle, FiAlertTriangle, FiTrendingUp } from 'react-icons/fi';

export interface ActionOverviewProps {}

type StatCardProps = {
    label: string;
    value: string | number;
    icon: React.ReactNode;
    iconBg: string;
    iconColor: string;
};

const StatCard: React.FC<StatCardProps> = ({ label, value, icon, iconBg, iconColor }) => (
    <Box
        bg="white"
        border="1px solid"
        borderColor="#e6e6f2"
        borderRadius="16px"
        px="21px"
        py="13px"
        minH="94px"
        display="flex"
        alignItems="center"
        justifyContent="space-between"
    >
        <VStack align="start" gap={1} flex={1} minW={0}>
            <Text
                fontFamily="'Poppins', sans-serif"
                fontWeight="500"
                fontSize="13px"
                lineHeight="19.5px"
                color="#6f6fb6"
                whiteSpace="nowrap"
            >
                {label}
            </Text>
            <Text
                fontFamily="'Poppins', sans-serif"
                fontWeight="600"
                fontSize="32px"
                lineHeight="32px"
                color="#121271"
                whiteSpace="nowrap"
            >
                {value}
            </Text>
        </VStack>
        <Box
            bg={iconBg}
            color={iconColor}
            borderRadius="10px"
            boxSize="36px"
            display="flex"
            alignItems="center"
            justifyContent="center"
            flexShrink={0}
        >
            {icon}
        </Box>
    </Box>
);

export const ActionOverview: React.FC<ActionOverviewProps> = () => {
    const { t } = useTranslation();

    const [
        doGetActionOverview,
        {
            data,
            isLoading: isLoadingActionOverview,
            isFetching: isFetchingActionOverview,
        },
    ] = useLazyGetActionOverviewQuery();

    useEffect(() => {
        doGetActionOverview();
    }, [doGetActionOverview]);

    const loading = isLoadingActionOverview || isFetchingActionOverview;
    const completionRate = data?.completionRate ?? 0;
    const completionRatePct = Math.round(completionRate * 100);

    if (loading) {
        return (
            <VStack align="stretch" gap={4}>
                <Skeleton height="20px" width="260px" />
                <SimpleGrid columns={{ base: 1, md: 2, xl: 4 }} gap={3}>
                    {[...Array(4)].map((_, i) => (
                        <Skeleton key={i} height="94px" borderRadius="16px" />
                    ))}
                </SimpleGrid>
            </VStack>
        );
    }

    if (!data) {
        return (
            <Box p={6} textAlign="center" color="#6f6fb6">
                <Text fontFamily="'Poppins', sans-serif">{t('dashboard.noData')}</Text>
            </Box>
        );
    }

    return (
        <Box width="100%" height="100%" display="flex" flexDirection="column" gap={4}>
            <Text
                fontFamily="'Poppins', sans-serif"
                fontWeight="400"
                fontSize="13px"
                lineHeight="19.5px"
                color="#6f6fb6"
            >
                {t('dashboard.actionsOverview')}
            </Text>

            <SimpleGrid columns={{ base: 1, md: 2, xl: 4 }} gap={3}>
                <StatCard
                    label={t('dashboard.totalActions')}
                    value={data.total}
                    icon={<FiTrendingUp size={16} />}
                    iconBg="#f4f4fa"
                    iconColor="#5b45ff"
                />
                <StatCard
                    label={t('dashboard.completed')}
                    value={data.completed}
                    icon={<FiCheckCircle size={16} />}
                    iconBg="#e0fcf2"
                    iconColor="#83c371"
                />
                <StatCard
                    label={t('dashboard.overdueActions')}
                    value={data.overdue}
                    icon={<FiAlertTriangle size={16} />}
                    iconBg="rgba(234,94,96,0.15)"
                    iconColor="#ea5e60"
                />
                <Box
                    bg="white"
                    border="1px solid"
                    borderColor="#e6e6f2"
                    borderRadius="16px"
                    px="21px"
                    py="13px"
                    minH="94px"
                    display="flex"
                    alignItems="center"
                    justifyContent="space-between"
                    gap={4}
                >
                    <VStack align="start" gap={2} flex={1} minW={0}>
                        <Text
                            fontFamily="'Poppins', sans-serif"
                            fontWeight="500"
                            fontSize="13px"
                            lineHeight="19.5px"
                            color="#6f6fb6"
                            whiteSpace="nowrap"
                        >
                            {t('dashboard.completionRate')}
                        </Text>
                        <Text
                            fontFamily="'Poppins', sans-serif"
                            fontWeight="600"
                            fontSize="32px"
                            lineHeight="32px"
                            color="#121271"
                            whiteSpace="nowrap"
                        >
                            {completionRatePct}%
                        </Text>
                        <Box
                            bg="white"
                            borderRadius="full"
                            h="6px"
                            w="182.8px"
                            maxW="100%"
                            overflow="hidden"
                        >
                            <Box
                                bg="#ea5e60"
                                h="6px"
                                borderRadius="full"
                                w={`${completionRatePct}%`}
                                transition="width 0.3s ease"
                            />
                        </Box>
                    </VStack>
                    <Box
                        bg="#fff7ed"
                        color="#ea965e"
                        borderRadius="10px"
                        boxSize="36px"
                        display="flex"
                        alignItems="center"
                        justifyContent="center"
                        flexShrink={0}
                    >
                        <FiClock size={16} />
                    </Box>
                </Box>
            </SimpleGrid>
        </Box>
    );
};

export default ActionOverview;
