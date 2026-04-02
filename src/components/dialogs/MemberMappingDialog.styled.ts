import styled from "styled-components";
import { Box } from "@chakra-ui/react";

export const DialogOverlay = styled.div`
  position: fixed;
  inset: 0;
  background-color: var(--chakra-colors-overlay-bg);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 50;
`;

export const DialogContent = styled.div`
  position: relative;
  width: 95%;
  max-width: 800px;
  max-height: 90vh;
  background: white;
  border: 1px solid var(--chakra-colors-createAction-dialogBorder);
  border-radius: 30px;
  box-shadow: var(--chakra-colors-createAction-dialogShadow);
  overflow: hidden;
  display: flex;
  flex-direction: column;
`;

export const DialogHeader = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 32px 40px 20px;
  border-bottom: 1px solid var(--chakra-colors-createAction-dialogBorder);
  position: relative;
`;

export const DialogTitle = styled.h2`
  margin: 0;
  font-size: 24px;
  font-weight: 600;
  color: var(--chakra-colors-shareDialog-title);
  font-family: "Poppins", sans-serif;
`;

export const CloseButton = styled.button`
  position: absolute;
  right: 32px;
  top: 32px;
  background: none;
  border: none;
  font-size: 32px;
  cursor: pointer;
  color: var(--chakra-colors-dropdown-closeIcon);
  transition: color 0.2s ease;
  line-height: 1;
  padding: 0;
  width: 32px;
  height: 32px;
  display: flex;
  align-items: center;
  justify-content: center;

  &:hover {
    color: var(--chakra-colors-dropdown-closeIconHover);
  }
`;

export const DialogBody = styled.div`
  padding: 24px 40px;
  overflow-y: auto;
  flex: 1;

  &::-webkit-scrollbar {
    width: 6px;
  }

  &::-webkit-scrollbar-track {
    background: transparent;
  }

  &::-webkit-scrollbar-thumb {
    background: var(--chakra-colors-dropdown-scrollbarThumb);
    border-radius: 3px;
  }
`;

export const DialogFooter = styled.div`
  display: flex;
  justify-content: flex-end;
  padding: 20px 40px 32px;
  border-top: 1px solid var(--chakra-colors-createAction-dialogBorder);
`;

export const ButtonGroup = styled.div`
  display: flex;
  gap: 12px;
`;

export const InfoText = styled.p`
  margin: 0 0 24px;
  font-size: 14px;
  font-weight: 400;
  color: var(--chakra-colors-shareDialog-subtitle);
  font-family: "Inter", sans-serif;
  line-height: 1.5;
`;

export const ItemMappingList = styled.div`
  display: flex;
  flex-direction: column;
  gap: 16px;
`;

export const ItemMappingRow = styled(Box)`
  display: grid;
  grid-template-columns: 1fr 48px 1fr;
  align-items: center;
  gap: 16px;
  padding: 16px;
  border: 1px solid var(--chakra-colors-createAction-dialogBorder);
  border-radius: 12px;
  background: var(--chakra-colors-shareDialog-dialogBg);
  transition: all 0.2s ease;

  &:hover {
    border-color: var(--chakra-colors-brand-secondary);
    background: var(--chakra-colors-brand-secondary-subtle);
  }
`;

export const TrelloItemInfo = styled.div`
  display: flex;
  flex-direction: column;
  gap: 4px;
`;

export const MemberUsername = styled.span`
  font-size: 14px;
  font-weight: 600;
  color: var(--chakra-colors-shareDialog-title);
  font-family: "Inter", sans-serif;
`;

export const MemberFullName = styled.span`
  font-size: 13px;
  font-weight: 400;
  color: var(--chakra-colors-shareDialog-subtitle);
  font-family: "Inter", sans-serif;
`;

export const ArrowIcon = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  color: var(--chakra-colors-shareDialog-subtitle);

  svg {
    width: 24px;
    height: 24px;
  }
`;

export const PlatformItemWrapper = styled.div`
  width: 100%;
`;

export const ErrorText = styled.span`
  font-size: 12px;
  font-weight: 400;
  color: var(--chakra-colors-red-500);
  font-family: "Inter", sans-serif;
  margin-top: 4px;
`;
