import {
    Box,
    VStack,
    HStack,
    Text,
    Flex,
    Spinner,
} from "@chakra-ui/react";
import { useLazyGetActionUpcomingDeadlineQuery } from "services/apis/actions.api.ts";
import { useEffect } from "react";
import { useTranslation } from "react-i18next";
import { FiCalendar } from "react-icons/fi";

type Props = {};

const getBadgeColors = (days: number) => {
    if (days <= 1) return { bg: "#fff7ed", color: "#ea965e" };
    if (days <= 3) return { bg: "#e0fcf2", color: "#83c371" };
    return { bg: "#e0fcf2", color: "#83c371" };
};

const UpcomingDeadlines: React.FC<Props> = ({}) => {
    const [
        doGetActionUpcomingDeadline,
        {
            data,
            isLoading,
            isFetching,
        },
    ] = useLazyGetActionUpcomingDeadlineQuery();

    const { t } = useTranslation();

    useEffect(() => {
        doGetActionUpcomingDeadline();
    }, [doGetActionUpcomingDeadline]);

    const upcoming = data
        ?.filter((a) => a.daysRemaining >= 0 && a.daysRemaining <= 7)
        ?.sort((a, b) => a.daysRemaining - b.daysRemaining);

    const loading = isLoading || isFetching;

    return (
        <Box
            bg="white"
            border="0.8px solid"
            borderColor="#e6e6f2"
            borderRadius="16px"
            p="21px"
            w="100%"
            h="100%"
            display="flex"
            flexDirection="column"
        >
            {/* Header */}
            <VStack align="stretch" gap="10px" mb="10px" flexShrink={0}>
                <Text
                    fontFamily="'Poppins', sans-serif"
                    fontWeight="600"
                    fontSize="15px"
                    lineHeight="22.5px"
                    color="#121271"
                >
                    {t('dashboard.upcomingDeadlines')}
                </Text>
                <Text
                    fontFamily="'Poppins', sans-serif"
                    fontWeight="400"
                    fontSize="12px"
                    lineHeight="18px"
                    color="#6f6fb6"
                >
                    {t('dashboard.actionsDueInNext7Days')}
                </Text>
            </VStack>

            {/* Loading */}
            {loading && (
                <Flex justify="center" align="center" flex={1}>
                    <Spinner />
                </Flex>
            )}

            {/* List */}
            {!loading && (
                <VStack gap="10px" align="stretch" flex={1}>
                    {(!upcoming || upcoming.length === 0) && (
                        <Flex justify="center" align="center" flex={1}>
                            <Text
                                fontFamily="'Poppins', sans-serif"
                                fontSize="12px"
                                color="#6f6fb6"
                            >
                                {t('dashboard.noData')}
                            </Text>
                        </Flex>
                    )}

                    {upcoming?.map((action, index) => {
                        const badgeColors = getBadgeColors(action.daysRemaining);
                        return (
                            <Box
                                key={index}
                                bg="#f4f4fa"
                                border="0.8px solid"
                                borderColor="#e6e6f2"
                                borderRadius="10px"
                                px="12.8px"
                                py="0.8px"
                                minH="50px"
                                display="flex"
                                alignItems="center"
                                justifyContent="space-between"
                            >
                                <HStack gap="10px" flex={1} minW={0}>
                                    <Box color="#121271" flexShrink={0}>
                                        <FiCalendar size={16} />
                                    </Box>
                                    <Text
                                        fontFamily="'Poppins', sans-serif"
                                        fontWeight="500"
                                        fontSize="13px"
                                        lineHeight="19.5px"
                                        color="#121271"
                                        overflow="hidden"
                                        textOverflow="ellipsis"
                                        whiteSpace="nowrap"
                                    >
                                        {action.actionName}
                                    </Text>
                                </HStack>

                                <Box
                                    bg={badgeColors.bg}
                                    borderRadius="6px"
                                    px="10px"
                                    py="4px"
                                    flexShrink={0}
                                >
                                    <Text
                                        fontFamily="'Poppins', sans-serif"
                                        fontWeight="600"
                                        fontSize="11px"
                                        lineHeight="16.5px"
                                        color={badgeColors.color}
                                        whiteSpace="nowrap"
                                    >
                                        {action.daysRemaining === 0
                                            ? t('dashboard.today')
                                            : t('dashboard.daysLeft', { days: action.daysRemaining })}
                                    </Text>
                                </Box>
                            </Box>
                        );
                    })}
                </VStack>
            )}
        </Box>
    );
};

export default UpcomingDeadlines;

