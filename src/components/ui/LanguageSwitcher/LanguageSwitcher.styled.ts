import styled from 'styled-components';
import { Box, Flex, Text } from '@chakra-ui/react';

export const LanguageSwitcherWrapper = styled(Flex)`
  position: relative;
  align-items: center;
  justify-content: center;
`;

export const Control = styled(Box)`
  position: relative;
`;

export const Trigger = styled(Flex)<{ $isOpen?: boolean }>`
  align-items: center;
  justify-content: center;
  gap: var(--action-plan-spacing-2xs, 6px);
  padding: var(--action-plan-spacing-sm, 10px);
  min-width: 44px;
  border-radius: var(--action-plan-radius-md, 8px);
  border: 1px solid var(--action-plan-color-border, #e2e8f0);
  background: var(--action-plan-color-surface, #ffffff);
  cursor: pointer;
  transition: border-color 0.2s ease, box-shadow 0.2s ease, background 0.2s ease;
  box-shadow: ${props => props.$isOpen ? '0 8px 24px rgba(0, 0, 0, 0.08)' : '0 1px 2px rgba(0, 0, 0, 0.04)'};

  &:hover {
    border-color: var(--action-plan-color-border-strong, #cbd5e0);
    background: var(--action-plan-color-surface-hover, #f7fafc);
  }
`;

export const Globe = styled(Text)`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  color: var(--action-plan-color-text-secondary, #4a5568);

  svg {
    width: 18px;
    height: 18px;
    display: block;
  }
`;

export const SelectedValue = styled(Text)`
  font-size: var(--action-plan-font-size-xs, 12px);
  font-weight: var(--action-plan-font-weight-semibold, 600);
  color: var(action-plan-color-text-primary, #1a202c);
  text-transform: uppercase;
`;

export const ChevronIconBox = styled(Box)<{ $isOpen?: boolean }>`
  display: flex;
  align-items: center;
  justify-content: center;
  transition: transform 0.2s ease;
  transform: rotate(${props => props.$isOpen ? '180deg' : '0deg'});
  color: var(--action-plan-color-text-secondary, #4a5568);
`;

export const Options = styled(Box)<{ $isOpen?: boolean }>`
  position: absolute;
  top: calc(100% + 4px);
  right: 0;
  z-index: 10;
  border-radius: var(--action-plan-radius-md, 8px);
  border: 1px solid var(--action-plan-color-border, #e2e8f0);
  background: var(--action-plan-color-surface, #ffffff);
  min-width: 160px;
  max-height: 220px;
  overflow-y: auto;
  display: ${props => props.$isOpen ? 'block' : 'none'};
`;

export const OptionItem = styled(Box)<{ $isActive?: boolean }>`
  padding: var(--action-plan-spacing-sm, 12px) var(--action-plan-spacing-md, 16px);
  cursor: pointer;
  font-size: var(--action-plan-font-size-sm, 14px);
  font-weight: var(--action-plan-font-weight-medium, 500);
  color: ${props => props.$isActive
    ? 'var(--chakra-colors-brand-primary, #1e3a8a)'
    : 'var(--chakra-colors-brand-secondary, #1a202c)'};
  background: ${props => props.$isActive
    ? 'var(--chakra-colors-brand-primarySubtle, #ebf8ff)'
    : 'transparent'};

  &:hover {
    background: var(--chakra-colors-brand-secondarySubtle, #f7fafc);
  }
`;
