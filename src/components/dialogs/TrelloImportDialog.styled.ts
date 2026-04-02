import styled from "styled-components";
import { Box, Button, VStack } from "@chakra-ui/react";

export const DialogPortalLayer = styled(Box)`
  position: fixed;
  inset: 0;
  z-index: var(--chakra-zIndices-modal, 1400);
`;

export const DialogContainer = styled(Box)`
  position: relative;
  width: 95%;
  max-width: 600px;
  max-height: 80vh;
  background: var(--chakra-colors-shareDialog-dialogBg);
  border: 1px solid var(--chakra-colors-shareDialog-dialogBorder);
  border-radius: 24px;
  box-shadow: var(--chakra-colors-shareDialog-dialogShadow);
  overflow: hidden;
  display: flex;
  flex-direction: column;
`;

export const DialogContent = styled(VStack)`
  padding: 40px;
  overflow-y: auto;
  overflow-x: hidden;
  gap: 24px !important;
  align-items: stretch;
  width: 100%;

  &::-webkit-scrollbar {
    width: 6px;
  }

  &::-webkit-scrollbar-track {
    background: transparent;
  }

  &::-webkit-scrollbar-thumb {
    background: var(--chakra-colors-shareDialog-scrollbarThumb);
    border-radius: var(--chakra-radii-sm);
  }
`;

export const DialogHeader = styled(Box)`
  display: flex;
  flex-direction: column;
  gap: 8px;
  position: relative;
  width: 100%;
  margin-bottom: 0;
`;

export const CloseButton = styled.button`
  position: absolute;
  right: 0;
  top: 0;
  background: none;
  border: none;
  padding: 0;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  color: var(--chakra-colors-shareDialog-closeIcon);
  transition: color 0.2s ease;
  width: 24px;
  height: 24px;
  z-index: 10;

  &:hover {
    color: var(--chakra-colors-shareDialog-closeIconHover);
  }

  svg {
    width: 100%;
    height: 100%;
    color: currentColor;
  }
`;

export const DialogTitle = styled.h2`
  margin: 0;
  font-size: 24px;
  font-weight: 600;
  line-height: normal;
  letter-spacing: -0.24px;
  color: var(--chakra-colors-shareDialog-title);
  font-family: "Poppins", sans-serif;
`;

export const DialogSubtitle = styled.p`
  margin: 0;
  font-size: 16px;
  font-weight: 400;
  line-height: 20px;
  letter-spacing: -0.16px;
  color: var(--chakra-colors-shareDialog-subtitle);
  font-family: "Inter", sans-serif;
`;

export const TrelloList = styled(Box)`
  display: flex;
  flex-direction: column;
  gap: 12px;
  width: 100%;
`;

export const TrelloItem = styled(Box)<{ $selected?: boolean }>`
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 16px;
  border: 2px solid
    ${(props) =>
      props.$selected
        ? "var(--chakra-colors-brand-secondary)"
        : "var(--chakra-colors-shareDialog-dialogBorder)"};
  border-radius: 12px;
  cursor: pointer;
  transition: all 0.2s ease;
  background: ${(props) =>
    props.$selected
      ? "var(--chakra-colors-brand-secondary-subtle)"
      : "transparent"};

  &:hover {
    border-color: var(--chakra-colors-brand-secondary);
    background: var(--chakra-colors-brand-secondary-subtle);
  }
`;

export const TrelloItemInfo = styled(Box)`
  display: flex;
  flex-direction: column;
  gap: 4px;
  flex: 1;
`;

export const TrelloItemName = styled.span`
  font-size: 16px;
  font-weight: 500;
  color: var(--chakra-colors-shareDialog-title);
  font-family: "Inter", sans-serif;
`;

export const TrelloItemDesc = styled.span`
  font-size: 14px;
  font-weight: 400;
  color: var(--chakra-colors-shareDialog-subtitle);
  font-family: "Inter", sans-serif;
`;

export const BoardCount = styled.span`
  font-size: 14px;
  font-weight: 500;
  color: var(--chakra-colors-brand-secondary);
  font-family: "Inter", sans-serif;
  padding: 4px 12px;
  background: var(--chakra-colors-brand-secondary-subtle);
  border-radius: 8px;
`;

export const LoadingContainer = styled(Box)`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 16px;
  padding: 32px;
  text-align: center;
`;

export const LoadingText = styled.span`
  font-size: 16px;
  font-weight: 400;
  color: var(--chakra-colors-shareDialog-subtitle);
  font-family: "Inter", sans-serif;
`;

export const ErrorContainer = styled(Box)`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 16px;
  padding: 24px;
  background: var(--chakra-colors-red-50);
  border: 1px solid var(--chakra-colors-red-200);
  border-radius: 12px;
`;

export const ErrorText = styled.span`
  font-size: 14px;
  font-weight: 400;
  color: var(--chakra-colors-red-700);
  font-family: "Inter", sans-serif;
  text-align: center;
`;

export const ButtonGroup = styled(Box)`
  display: flex;
  gap: 12px;
  justify-content: flex-end;
  width: 100%;
  margin-top: 8px;
`;

export const ActionButton = styled(Button)<{
  $variant?: "primary" | "secondary";
}>`
  padding: 12px 24px;
  border-radius: 8px;
  font-size: 16px;
  font-weight: 500;
  font-family: "Inter", sans-serif;
  transition: all 0.2s ease;

  ${(props) =>
    props.$variant === "primary"
      ? `
    background: var(--chakra-colors-brand-secondary);
    color: white;
    border: none;
    
    &:hover:not(:disabled) {
      opacity: 0.9;
    }
  `
      : `
    background: transparent;
    color: var(--chakra-colors-shareDialog-title);
    border: 1px solid var(--chakra-colors-shareDialog-dialogBorder);
    
    &:hover:not(:disabled) {
      opacity: 0.9;
    }
  `}

  &:disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }
`;

export const EmptyState = styled(Box)`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 12px;
  padding: 48px 24px;
  text-align: center;
`;

export const EmptyStateText = styled.span`
  font-size: 16px;
  font-weight: 400;
  color: var(--chakra-colors-shareDialog-subtitle);
  font-family: "Inter", sans-serif;
`;
