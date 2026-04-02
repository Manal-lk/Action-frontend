import styled from 'styled-components';
import {Box, Button, Flex, Heading, Text} from '@chakra-ui/react';

export const DeleteDialogOverlay = styled(Box)`
  position: fixed;
  inset: 0;
  background-color: var(--chakra-colors-overlay-bg);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 60;
`;

export const DeleteDialogContainer = styled(Box)`
  width: 100%;
  max-width: 454px;
  background: var(--chakra-colors-bg-surface);
  border-radius: 16px;
  box-shadow: 0px 25px 50px 0px rgba(0, 0, 0, 0.25);
  padding: 24px;
  display: flex;
  flex-direction: column;
  gap: 12px;
`;

export const DeleteDialogContent = styled(Box)`
  display: flex;
  flex-direction: column;
  gap: 12px;
`;

export const DeleteDialogTitle = styled(Heading)`
  margin: 0;
  font-family: 'Poppins', sans-serif;
  font-size: 20px;
  font-weight: 600;
  line-height: 30px;
  color: var(--chakra-colors-brand-primary);
`;

export const DeleteDialogDescription = styled(Text)`
  margin: 0;
  font-family: 'Poppins', sans-serif;
  font-size: 14px;
  font-weight: 400;
  line-height: 21px;
  color: var(--chakra-colors-brand-primary-300);
`;

export const DeleteDialogActions = styled(Flex)`
  display: flex;
  align-items: center;
  justify-content: flex-end;
  gap: 12px;
`;

export const DeleteDialogCancelButton = styled(Button)`
  height: 40px;
  padding: 10px 20px;
  border-radius: 8px;
  background: var(--chakra-colors-bg-surface);
  border: none;
  cursor: pointer;
  font-size: 14px;
  font-weight: 500;
  color: var(--chakra-colors-brand-primary);
`;

export const DeleteDialogDeleteButton = styled(Button)`
  height: 40px;
  padding: 10px 20px;
  border-radius: 8px;
  background-color: var(--chakra-colors-brand-destructive);
  cursor: pointer;
  font-size: 14px;
  font-weight: 500;
  color: var(--chakra-colors-bg-surface);
`;
