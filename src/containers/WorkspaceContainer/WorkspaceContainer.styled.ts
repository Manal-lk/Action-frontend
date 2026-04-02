import styled from "styled-components";
import {
  Box,
  Flex,
  Grid,
  HStack,
  IconButton,
  SimpleGrid,
  Text,
} from "@chakra-ui/react";

export const WorkspaceLayout = styled(Grid)`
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

export const WorkspacesGrid = styled(SimpleGrid)`
  width: 100%;
  gap: 24px;
  grid-template-columns: repeat(1, minmax(0, 1fr));

  @media (min-width: 48em) {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  @media (min-width: 62em) {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
`;

export const FooterBar = styled(Flex)`
  justify-content: space-between;
  align-items: center;
  padding-inline: 20px;
  padding-block: 24px;
  border-top-width: 1px;
  border-top-style: solid;
  border-top-color: var(--chakra-colors-footer-border);
  background: var(--chakra-colors-BoardManagementPage-bg, var(--colors-BoardManagementPage-bg));
  position: sticky;
  bottom: 0;

  @media (min-width: 48em) {
    padding-inline: 32px;
  }
`;

export const WorkspacesCounter = styled(HStack)``;

export const WorkspaceCountValue = styled(Text)`
  font-size: 16px;
  font-weight: bold;
  color: var(--chakra-colors-brand-secondary, var(--colors-brand-secondary));
`;

export const WorkspaceCountLabel = styled(Text)`
  font-size: 14px;
  color: var(--chakra-colors-text-primary, var(--colors-text-primary));
  font-family: Poppins;
`;

export const PaginationNavButton = styled(IconButton)`
  background: white;
  border-radius: 10px;
`;

interface PaginationPageButtonProps {
  $isActive: boolean;
}

export const PaginationPageButton = styled(
  IconButton,
)<PaginationPageButtonProps>`
  background: ${({ $isActive }) =>
    $isActive
      ? "var(--chakra-colors-brand-secondary, var(--colors-brand-secondary))"
      : "white"};
  border-radius: 10px;
`;

export const PaginationPageLabel = styled(Text)<PaginationPageButtonProps>`
  font-size: 16px;
  color: ${({ $isActive }) =>
    $isActive
      ? "white"
      : "var(--chakra-colors-brand-secondary, var(--colors-brand-secondary))"};
`;
