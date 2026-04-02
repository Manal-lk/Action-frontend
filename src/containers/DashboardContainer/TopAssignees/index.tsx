import {
    Box,
    VStack,
    HStack,
    Text,
    Progress,
    Badge,
    Flex,
    Center,
    Spinner,
} from "@chakra-ui/react";
import {useLazyGetActionTopActionQuery} from "services/apis/actions.api.ts";
import {useEffect} from "react";
import {useTranslation} from "react-i18next";

export type TopAssigneeDto = {
    assigneeName: string;
    completedCount: number;
};

type Props = {
};

const TopAssignees = ({}: Props) => {
    const [
        doGetActionTopAction,
        {
            data,
            isLoading,
            isFetching
        },
    ] = useLazyGetActionTopActionQuery();

    const { t } = useTranslation();

    useEffect(() => {
        doGetActionTopAction();
    }, [doGetActionTopAction]);

    // Extract the array from the response
    // The API might return { data: [...] } or just the array directly
    const getAssigneesArray = (): TopAssigneeDto[] => {
        if (!data) return [];

        // If data is already an array
        if (data  && Array.isArray(data)) {
            return data;
        }
        return [];
    };

    const assignees = getAssigneesArray();

    // Calculate max safely
    const max = assignees.length > 0
        ? Math.max(...assignees.map((a) => a.completedCount ?? 0), 1)
        : 1;

    // Show loading state
    if (isLoading || isFetching) {
        return (
            <Box p={5} bg="white" borderRadius="lg" boxShadow="sm" w="100%">
                <Center h="200px">
                    <Spinner />
                </Center>
            </Box>
        );
    }

    // Show empty state if no data
    if (assignees.length === 0) {
        return (
            <Box p={5} bg="white" borderRadius="lg" boxShadow="sm" w="100%">
                <VStack align="stretch" gap={5}>
                    <Box>
                        <Text fontSize="lg" fontWeight="bold">
                            {t('dashboard.topAssignees', 'Top Assignees')}
                        </Text>
                        <Text fontSize="sm" color="gray.500">
                            {t('dashboard.topContributorsWorkloadDistribution')}
                        </Text>
                    </Box>
                    <Center h="100px">
                        <Text color="gray.500">{t('dashboard.noData')}</Text>
                    </Center>
                </VStack>
            </Box>
        );
    }

    // Sort assignees by completedCount
    const sortedAssignees = [...assignees].sort((a, b) => b.completedCount - a.completedCount);

    console.log({data});

    return (
        <Box
            p={5}
            bg="white"
            borderRadius="lg"
            boxShadow="sm"
            w="100%"
        >
            <VStack align="stretch" gap={5}>
                {/* Header */}
                <Box>
                    <Text fontSize="lg" fontWeight="bold">
                        {t('dashboard.topAssignees', 'Top Assignees')}
                    </Text>
                    <Text fontSize="sm" color="gray.500">
                        {t('dashboard.topContributorsWorkloadDistribution')}
                    </Text>
                </Box>

                {/* Ranking List */}
                <VStack gap={4} align="stretch">
                    {sortedAssignees.map((assignee, index) => (
                        <Box key={index}>
                            <Flex justify="space-between" mb={1}>
                                <HStack>
                                    <Badge
                                        colorScheme="blue"
                                        borderRadius="full"
                                        px={2}
                                    >
                                        #{index + 1}
                                    </Badge>

                                    <Text fontWeight="medium">
                                        {assignee.assigneeName}
                                    </Text>
                                </HStack>

                                <Text fontWeight="bold">
                                    {assignee.completedCount}
                                </Text>
                            </Flex>

                            <Progress.Root
                                value={(assignee.completedCount / max) * 100}
                                size="sm"
                                borderRadius="md"
                            >
                                <Progress.Track>
                                    <Progress.Range/>
                                </Progress.Track>
                            </Progress.Root>
                        </Box>
                    ))}
                </VStack>
            </VStack>
        </Box>
    );
};

export default TopAssignees;