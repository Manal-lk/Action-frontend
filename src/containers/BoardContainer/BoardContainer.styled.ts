import styled from "styled-components";
import {Box, Flex, Grid, IconButton, Text} from "@chakra-ui/react";

export const BoardLayout = styled(Grid)`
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

interface PaginationPageButtonProps {
    $isActive: boolean;
}

export const PaginationPageButton = styled(IconButton)<PaginationPageButtonProps>`
    background: ${({$isActive}) => (
            $isActive
                    ? "var(--chakra-colors-brand-secondary, var(--colors-brand-secondary))"
                    : "white"
    )};
    border-radius: 10px;
`;

export const PaginationPageLabel = styled(Text)<PaginationPageButtonProps>`
    font-size: 16px;
    color: ${({$isActive}) => (
            $isActive
                    ? "white"
                    : "var(--chakra-colors-brand-secondary, var(--colors-brand-secondary))"
    )};
`;
