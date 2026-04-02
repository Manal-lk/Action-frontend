import styled from 'styled-components';
import { Box, Flex, HStack, VStack } from '@chakra-ui/react';

export const DrawerContentWrapper = styled(Box)`
    display: flex;
    flex-direction: column;
    height: 100%;
    background: var(--chakra-colors-notificationDrawer-drawerBg);
    overflow: hidden;
    border-radius: var(--chakra-radii-lg) var(--chakra-radii-lg) 0 0;
`;

export const DrawerHeaderRow = styled(Flex)`
    align-items: center;
    gap: var(--chakra-spacing-3, 12px);
    padding: var(--chakra-spacing-5) var(--chakra-spacing-6, 24px);
    flex-shrink: 0;
    background: var(--chakra-colors-notificationDrawer-drawerBg);
    border-bottom: 1px solid var(--chakra-colors-notificationDrawer-divider);
`;

export const HeaderBellIconBox = styled(Box)`
    display: flex;
    align-items: center;
    justify-content: center;
    width: 20px;
    height: 20px;
    flex-shrink: 0;
    color: var(--chakra-colors-notificationDrawer-headerBellIcon);
    --fill-0: var(--chakra-colors-notificationDrawer-headerBellIcon);

    svg {
        width: 20px;
        height: 20px;
        display: block; 
    }
`;

export const DrawerTitle = styled(Box)`
    font-family: var(--chakra-fonts-heading);
    font-size: 18px;
    font-weight: 600;
    color: var(--chakra-colors-notificationDrawer-titleText);
    line-height: var(--chakra-lineHeights-sm);
`;

export const NotificationBadge = styled(Box)`
    display: inline-flex;
    align-items: center;
    justify-content: center; 
    border-radius: var(--chakra-radii-full);
    background: var(--chakra-colors-notificationDrawer-badgeBg);
    color: var(--chakra-colors-notificationDrawer-badgeText);
    font-size: 12px;
    font-weight: var(--chakra-fontWeights-semibold);
    padding: 1px 7px;
    position: absolute;
    top: 0; 
    transform: translateX(13px) scale(0.75);
    border: 1px solid white;
`;

export const HeaderCloseButton = styled.button`
    display: flex;
    align-items: center;
    justify-content: center;
    width: var(--chakra-spacing-7);
    height: var(--chakra-spacing-7);
    min-width: var(--chakra-spacing-7);
    min-height: var(--chakra-spacing-7);
    padding: 0;
    border: none;
    background: none;
    cursor: pointer;
    color: var(--chakra-colors-notificationDrawer-headerCloseIcon);
    transition: color 0.2s ease;
    border-radius: var(--chakra-radii-md);
    flex-shrink: 0;

    &:hover {
        color: var(--chakra-colors-notificationDrawer-titleText);
    }

    svg {
        width: var(--chakra-spacing-5);
        height: var(--chakra-spacing-5);
        display: block; 
    }
`;

export const DrawerDivider = styled(Box)`
    height: 1px;
    background: var(--chakra-colors-notificationDrawer-divider);
    flex-shrink: 0;
    display: none;
`;

export const ActionBar = styled(Flex)`
    align-items: center;
    justify-content: space-between;
    padding: var(--chakra-spacing-3, 12px) var(--chakra-spacing-6, 24px);
    flex-shrink: 0;
    background: var(--chakra-colors-notificationDrawer-drawerBg);
    border-bottom: 1px solid var(--chakra-colors-notificationDrawer-divider);
`;

export const ActionLink = styled.button`
    background: none;
    border: none;
    padding: 0;
    cursor: pointer;
    font-family: var(--chakra-fonts-body);
    font-size: 13px;
    font-weight: 500;
    text-decoration: none;
    transition: opacity 0.2s ease;
    line-height: var(--chakra-lineHeights-md);
    white-space: nowrap;

    &:first-child {
        color: var(--chakra-colors-notificationDrawer-actionLinkMarkRead);
    }

    &:last-child {
        color: var(--chakra-colors-notificationDrawer-actionLinkClearAll);
    }

    &:hover {
        opacity: 0.8;
    }
`;

export const NotificationList = styled(VStack)`
    flex: 1;
    overflow-y: auto;
    align-items: stretch;
    gap: 0;
    padding: 0;

    &::-webkit-scrollbar {
        width: 6px;
    }

    &::-webkit-scrollbar-track {
        background: transparent;
    }

    &::-webkit-scrollbar-thumb {
        background: var(--chakra-colors-border-strong);
        border-radius: var(--chakra-radii-sm, 4px);
    }

    &::-webkit-scrollbar-thumb:hover {
        background: var(--chakra-colors-brand-secondary);
    }
`;

/** Notification row: Part 1 = icon, Part 2 = content (flex: 1), Part 3 = close (Figma 614-633) */
export const NotificationItem = styled(Flex)<{ $alt?: boolean }>`
    display: flex;
    flex-direction: row;
    align-items: flex-start;
    gap: var(--chakra-spacing-3, 12px);
    padding: var(--chakra-spacing-4, 16px) var(--chakra-spacing-5);
    background: ${(p) =>
        p.$alt
            ? 'var(--chakra-colors-notificationDrawer-itemBgAlt)'
            : 'var(--chakra-colors-notificationDrawer-itemBgDefault)'};
    border: none;
    border-bottom: 1px solid var(--chakra-colors-notificationDrawer-divider);
    cursor: pointer;
    width: 100%;
    text-align: left;
    box-sizing: border-box;
    transition: background-color 0.15s ease-out;

    &:hover {
        background: var(--chakra-colors-notificationDrawer-itemBgHover, #f4f4fa);
    }
`;

export const ItemIconContainer = styled(Box)<{ $unread?: boolean }>`
    flex-shrink: 0;
    width: var(--chakra-spacing-10, 40px);
    height: var(--chakra-spacing-10, 40px);
    min-width: var(--chakra-spacing-10, 40px);
    min-height: var(--chakra-spacing-10, 40px);
    border-radius: var(--chakra-radii-lg);
    background: ${(p) =>
        p.$unread
            ? 'var(--chakra-colors-notificationDrawer-itemIconContainerBg)'
            : 'var(--chakra-colors-notificationDrawer-itemIconContainerBgDefault)'};
    display: flex;
    align-items: center;
    justify-content: center;
    overflow: hidden;

    svg { 
        display: block;  
    }
`;

export const ItemContent = styled(Box)`
    flex: 1;
    min-width: 0;
    display: flex;
    flex-direction: column;
    gap: var(--chakra-spacing-2, 8px);
`;

export const ItemTitleRow = styled(Flex)`
    align-items: center;
    justify-content: space-between;
    gap: var(--chakra-spacing-2, 8px);
    flex-wrap: nowrap;
    width: 100%;
    min-width: 0;
`;

export const ItemTitleGroup = styled(Flex)`
    align-items: center;
    gap: var(--chakra-spacing-2, 8px);
    min-width: 0;
    flex: 1;
`;

export const ItemTitle = styled(Box)`
    font-family: var(--chakra-fonts-heading);
    font-size: 14px;
    font-weight: 600;
    color: var(--chakra-colors-notificationDrawer-itemTitleText);
    line-height: var(--chakra-lineHeights-sm);
    overflow: hidden;
    text-overflow: ellipsis;
`;

export const UnreadIndicator = styled(Box)`
    width: var(--chakra-spacing-2, 8px);
    height: var(--chakra-spacing-2, 8px);
    border-radius: var(--chakra-radii-full);
    background: var(--chakra-colors-notificationDrawer-unreadIndicator);
    flex-shrink: 0;
`;

export const ItemDescription = styled(Box)`
    font-family: var(--chakra-fonts-body);
    font-size: 13px;
    font-weight: var(--chakra-fontWeights-regular);
    color: var(--chakra-colors-notificationDrawer-itemDescriptionText);
    line-height: var(--chakra-lineHeights-md);
    letter-spacing: -0.01em;
    word-wrap: break-word;
    overflow-wrap: break-word;
`;

export const ItemTimestamp = styled(Box)`
    font-family: var(--chakra-fonts-body);
    font-size: 12px;
    font-weight: var(--chakra-fontWeights-regular);
    color: var(--chakra-colors-notificationDrawer-itemTimestampText);
    line-height: var(--chakra-lineHeights-sm);
    white-space: nowrap;
`;

export const ItemBottomRow = styled(HStack)`
    display: flex;
    width: 100%;
    justify-content: space-between;
    align-items: center;
    gap: var(--chakra-spacing-2, 8px);
    margin-top: 0;
`;

export const ViewDetailLink = styled.button`
    background: none;
    border: none;
    padding: 0;
    cursor: pointer;
    font-family: var(--chakra-fonts-body);
    font-size: 12px;
    font-weight: var(--chakra-fontWeights-medium);
    color: var(--chakra-colors-notificationDrawer-viewDetailLinkText);
    text-decoration: none;
    transition: opacity 0.2s ease;
    line-height: var(--chakra-lineHeights-sm);
    white-space: nowrap;
    flex-shrink: 0;

    &:hover {
        opacity: 0.8;
    }
`;

export const ItemCloseButton = styled.button`
    flex-shrink: 0;
    display: flex;
    align-items: flex-start;
    justify-content: center;
    width: var(--chakra-spacing-6, 24px);
    height: var(--chakra-spacing-6, 24px);
    padding: 0;
    margin: 0;
    border: none;
    background: none;
    cursor: pointer;
    color: var(--chakra-colors-notificationDrawer-itemDismissIcon);
    transition: color 0.2s ease;
    border-radius: var(--chakra-radii-sm);

    &:hover {
        color: var(--chakra-colors-notificationDrawer-titleText);
    }

    svg {
        width: var(--chakra-spacing-4, 16px);
        height: var(--chakra-spacing-4, 16px);
        display: block;
        fill: currentColor;
        color: currentColor;
    }
`;

export const DrawerFooter = styled(Flex)`
    flex-shrink: 0;
    justify-content: center;
    align-items: center;
    padding: var(--chakra-spacing-5) var(--chakra-spacing-6, 24px);
    border-top: 1px solid var(--chakra-colors-notificationDrawer-divider);
    background: var(--chakra-colors-notificationDrawer-drawerBg);
    border-radius: 0 0 var(--chakra-radii-lg) var(--chakra-radii-lg);
`;

export const ViewAllLink = styled(HStack)`
    display: flex;
    flex-direction: row;
    cursor: pointer;
    gap: var(--chakra-spacing-2, 8px);
    color: var(--chakra-colors-notificationDrawer-footerLinkText);
    color: var(--chakra-colors-notificationDrawer-footerLinkText);
    font-size: 14px;
    font-weight: 500;
    transition: opacity 0.2s ease;
    border-radius: var(--chakra-radii-md); 
    justify-content: center;
    align-items: center;
    line-height: 1.5;

    &:hover {
        opacity: 0.8;
    }

    svg {    
        width: 20px;
        height: 20px;
    }
`;
