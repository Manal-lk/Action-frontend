import styled from "styled-components";
import {Box, Flex, Grid, HStack, IconButton, SimpleGrid, Text} from "@chakra-ui/react";

export const DashboardLayout = styled(Grid)`
    grid-template-columns: 82px 1fr;
    width: 100vw;
    height: 100vh;
    background: var(--chakra-colors-BoardManagementPage-bg, var(--colors-BoardManagementPage-bg));
`;

export const SidebarSlot = styled(Box)`
    grid-column: 1;
    grid-row: 1;
    height: 100vh;
`;

export const ContentSlot = styled(Box)`
    grid-column: 2;
    grid-row: 1;
    overflow: hidden;
`;

export const ContentWrapper = styled(Flex)`
    flex-direction: column;
    background: var(--chakra-colors-BoardManagementPage-bg, var(--colors-BoardManagementPage-bg));
    width: 100%;
    height: 100%;
`;

export const ScrollableArea = styled(Box)`
    flex: 1;
    padding-inline: 20px;
    padding-block: 32px;
    overflow-y: auto;

    @media (min-width: 48em) {
        padding-inline: 32px;
    }
`;

export const BoardManagementsGrid = styled(SimpleGrid)`
    width: 100%;
    gap: 24px;
    grid-template-columns: repeat(1, minmax(0, 1fr));

    @media (min-width: 48em) {
        grid-template-columns: repeat(2, minmax(0, 1fr));
    }

    @media (min-width: 62em) {
        grid-template-columns: repeat(3, minmax(0, 1fr));
    }
`;
 
 