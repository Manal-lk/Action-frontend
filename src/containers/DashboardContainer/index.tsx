import React from "react";
import { useTranslation } from 'react-i18next';
import Sidebar from "components/layout/Sidebar";
import {PageWithHeader} from "@/shared/Layout/PageWithHeader";
import ActionOverview from "containers/DashboardContainer/ActionOverview";
import {
    ContentSlot,
    ContentWrapper,
    ScrollableArea,
    SidebarSlot,
    DashboardLayout,
} from "./DashboardContainer.styled";
import {Box, Flex} from "@chakra-ui/react";
import ActionStatusBreakdown from "containers/DashboardContainer/ActionStatusBreakdown";
import ActionsTrend from "containers/DashboardContainer/ActionTrend";
import OverdueActionsBreakdown from "containers/DashboardContainer/OverdueActionsBreakdown";
import AverageResolutionTime from "containers/DashboardContainer/AverageResolutionTime";
import CompletionRateByPriority from "containers/DashboardContainer/CompletionRateByPriority";
import TopAssignees from "containers/DashboardContainer/TopAssignees";
import UpcomingDeadlines from "containers/DashboardContainer/UpcomingDeadlines";


export const DashboardContainer: React.FC = () => {
    const { t } = useTranslation();

    return (
        <DashboardLayout className="Dashboard-page">
            <SidebarSlot>
                <Sidebar activeItem="" />
            </SidebarSlot>

            <ContentSlot>
                <PageWithHeader title={t('dashboard.title')} newItemLabel={t('dashboard.new')}>
                    <ContentWrapper>
                        <ScrollableArea>
                            {/* Top KPI Row */}
                            <Box mb={{ base: 6, md: 8 }}>
                                <ActionOverview />
                            </Box>

                            {/* Second Row: Status Breakdown + Trend */}
                            <Flex direction={{ base: 'column', lg: 'row' }} gap={{ base: 4, lg: 6 }} mb={{ base: 6, md: 8 }} align="stretch">
                                <Box flex={{ base: 'unset', lg: 1 }} minW={0} mb={{ base: 4, lg: 0 }}>
                                    <ActionStatusBreakdown />
                                </Box>
                                <Box flex={{ base: 'unset', lg: 2 }} minW={0}>
                                    <ActionsTrend />
                                </Box>
                            </Flex>

                            {/* Third Row: 3 KPI Cards */}
                            <Flex direction={{ base: 'column', lg: 'row' }} gap={{ base: 4, lg: 6 }} mb={{ base: 6, md: 8 }}>
                                <Box flex={1} minW={0} mb={{ base: 4, lg: 0 }}>
                                    <OverdueActionsBreakdown />
                                </Box>
                                <Box flex={1} minW={0} mb={{ base: 4, lg: 0 }}>
                                    <AverageResolutionTime />
                                </Box>
                                <Box flex={1} minW={0}>
                                    <CompletionRateByPriority />
                                </Box>
                            </Flex>

                            {/* Bottom Row: Assignees + Deadlines */}
                            <Flex direction={{ base: 'column', lg: 'row' }} gap={{ base: 4, lg: 6 }}>
                                <Box flex={1} minW={0} mb={{ base: 4, lg: 0 }}>
                                    <TopAssignees />
                                </Box>
                                <Box flex={1} minW={0}>
                                    <UpcomingDeadlines />
                                </Box>
                            </Flex>
                        </ScrollableArea>
                    </ContentWrapper>
                </PageWithHeader>
            </ContentSlot>
        </DashboardLayout>
    );
};

export default DashboardContainer;