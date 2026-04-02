import styled from 'styled-components';
import { Box } from '@chakra-ui/react';

export const MenuContainer = styled.div`
  background: white;
  border: 1px solid var(--chakra-colors-kanban-columnBorder);
  border-radius: 10px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
  min-width: 180px;
  padding: 8px;
  z-index: 1000;
  animation: fadeIn 0.15s ease-out;

  @keyframes fadeIn {
    from {
      opacity: 0;
      transform: translateY(-4px);
    }
    to {
      opacity: 1;
      transform: translateY(0);
    }
  }
`;

interface MenuItemProps {
  $variant: 'default' | 'danger';
}

export const MenuItem = styled.button<MenuItemProps>`
  width: 100%;
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 10px 12px;
  background: transparent;
  border: none;
  border-radius: 6px;
  cursor: pointer;
  transition: background-color 0.2s ease;
  text-align: left;

  &:hover {
    background-color: ${({ $variant }) =>
      $variant === 'danger'
        ? 'rgba(234, 94, 96, 0.1)'
        : 'var(--chakra-colors-kanban-columnPadding)'};
  }

  &:active {
    transform: scale(0.98);
  }
`;

export const MenuItemIcon = styled(Box)<MenuItemProps>`
  width: 20px;
  height: 20px;
  flex-shrink: 0;
  color: ${({ $variant }) =>
    $variant === 'danger'
      ? 'var(--chakra-colors-kanban-priorityHighBg)'
      : 'var(--chakra-colors-kanban-headerText)'};
`;

export const MenuItemText = styled.span<MenuItemProps>`
  font-family: Poppins, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
  font-size: 14px;
  font-weight: 400;
  color: ${({ $variant }) =>
    $variant === 'danger'
      ? 'var(--chakra-colors-kanban-priorityHighBg)'
      : 'var(--chakra-colors-kanban-cardText)'};
  line-height: 1.4;
`;

export const MenuDivider = styled.div`
  height: 1px;
  background-color: var(--chakra-colors-kanban-columnBorder);
  margin: 4px 0;
`;
