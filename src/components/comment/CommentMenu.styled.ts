import styled from 'styled-components';
import { Box, VStack, Button } from '@chakra-ui/react';

export const MenuBackdrop = styled(Box)`
  position: fixed;
  inset: 0;
  z-index: 10;
`;

interface MenuContainerProps {
  $top: number;
  $right: number;
}

export const MenuContainer = styled(VStack)<MenuContainerProps>`
  position: absolute;
  top: ${props => props.$top}px;
  right: ${props => props.$right}px;
  background: var(--chakra-colors-comments-menuBg);
  border: 1px solid;
  border-color: var(--chakra-colors-comments-menuBorder);
  border-radius: 8px;
  box-shadow: var(--chakra-colors-comments-menuShadow);
  padding-top: 4px;
  padding-bottom: 4px;
  min-width: 120px;
  z-index: 20;
  gap: 0;
`;

export const MenuEditButton = styled(Button)`
  width: 100%;
  justify-content: flex-start;
  padding-left: 12px;
  padding-right: 12px;
  padding-top: 8px;
  padding-bottom: 8px;
  height: auto;
  font-size: 13px;
  font-weight: 400;
  color: var(--chakra-colors-comments-menuItemText);
  border-radius: 0;

  &:hover {
    background: var(--chakra-colors-comments-menuItemBgHover);
  }
`;

export const MenuDeleteButton = styled(Button)`
  width: 100%;
  justify-content: flex-start;
  padding-left: 12px;
  padding-right: 12px;
  padding-top: 8px;
  padding-bottom: 8px;
  height: auto;
  font-size: 13px;
  font-weight: 400;
  color: var(--chakra-colors-comments-menuItemTextDelete);
  border-radius: 0;

  &:hover {
    background: var(--chakra-colors-comments-menuItemBgHover);
  }
`;
