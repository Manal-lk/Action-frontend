import styled from "styled-components";
import { Box, Flex, IconButton, VStack } from "@chakra-ui/react";
import { Avatar } from "@chakra-ui/react/avatar";

export const SidebarContainer = styled(Box)`
    background: var(--chakra-colors-sidebar-bg, var(--colors-sidebar-bg));
    width: 82px;
    height: 100vh;
    border-top-right-radius: 20px;
    border-bottom-right-radius: 20px;
    position: relative;
    padding-block: 20px;
    padding-inline: 20px;
    display: flex;
    flex-direction: column;
`;

export const TopSection = styled(VStack)`
    && {
        gap: 96px;
    }
    align-items: flex-start;
    flex: 0;
    width: 42px;
`;

export const LogoWrapper = styled(Flex)`
    width: 45px;
    height: 45px;
    border-radius: 9999px;
    align-items: center;
    justify-content: center;
    flex-shrink: 0;
`;

export const LogoBox = styled(Box)`
    width: 45px;
    height: 45px;
`;

export const MenuItemsContainer = styled(VStack)`
    && {
        gap: 24px;
    }
    width: 100%;
    align-items: flex-start;
`;

interface MenuItemButtonProps {
    $isActive: boolean;
}

export const MenuItemButton = styled(IconButton)<MenuItemButtonProps>`
    width: 42px;
    height: 42px;
    min-width: 42px;
    border-radius: 30px;
    background: ${({ $isActive }) =>
            $isActive
                    ? "var(--chakra-colors-sidebar-menuItemBgActive, var(--colors-sidebar-menuItemBgActive))"
                    : "var(--chakra-colors-sidebar-menuItemBg, var(--colors-sidebar-menuItemBg))"
    };
    padding: 2px;

    &:hover {
        background: ${({ $isActive }) =>
                $isActive
                        ? "var(--chakra-colors-sidebar-menuItemBgActive, var(--colors-sidebar-menuItemBgActive))"
                        : "var(--chakra-colors-sidebar-menuItemBgHover, var(--colors-sidebar-menuItemBgHover))"
        };
    }

    &:active {
        background: var(--chakra-colors-sidebar-menuItemBgActive, var(--colors-sidebar-menuItemBgActive));
    }
`;

export const MenuItemIcon = styled(Box)<MenuItemButtonProps>`
    width: 24px;
    height: 24px;
    color: ${({ $isActive }) =>
            $isActive
                    ? "var(--chakra-colors-sidebar-iconColorActive, var(--colors-sidebar-iconColorActive))"
                    : "var(--chakra-colors-sidebar-iconColor, var(--colors-sidebar-iconColor))"
    };

    & path {
        stroke: currentColor;
    }
`;

export const AvatarSection = styled(Box)`
    position: absolute;
    bottom: 20px;
    left: 20px;
    flex-shrink: 0;
`;

export const AvatarRoot = styled(Avatar.Root)`
    width: 42px;
    height: 42px;
    border-width: 2px;
    border-color: var(--chakra-colors-sidebar-avatarBorder, var(--colors-sidebar-avatarBorder));
`;

export const AvatarFallback = styled(Avatar.Fallback)``;
