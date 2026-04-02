import styled from 'styled-components';
import { Box, Flex, Button, Text, HStack } from '@chakra-ui/react';
import { MentionsInput } from 'react-mentions';

interface InputContainerProps {
  $isEdit?: boolean;
}

export const InputContainer = styled(Flex)<InputContainerProps>`
  width: 100%;
  flex-direction: column;
  gap: 0;
  background: ${props => props.$isEdit ? 'var(--chakra-colors-comments-editBg)' : 'var(--chakra-colors-comments-inputContainerBg)'};
  border: ${props => props.$isEdit ? '2px solid' : '1px solid'};
  border-color: ${props => props.$isEdit ? 'var(--chakra-colors-comments-editBorder)' : 'var(--chakra-colors-comments-inputContainerBorder)'};
  border-radius: ${props => props.$isEdit ? '12px' : '10px'};
  overflow: visible;
  position: relative;
`;

interface TextAreaWrapperProps {
  $isEdit?: boolean;
}

export const TextAreaWrapper = styled(Box)<TextAreaWrapperProps>`
  padding-left: 16px;
  padding-right: 16px;
  padding-top: ${props => props.$isEdit ? '12px' : '16px'};
  padding-bottom: ${props => props.$isEdit ? '8px' : '16px'};
  position: relative;
`;

interface StyledMentionsInputProps {
  $isEdit?: boolean;
}

export const StyledMentionsInput = styled(MentionsInput)<StyledMentionsInputProps>`
  width: 100%;
  font-size: ${props => props.$isEdit ? '13px' : '14px'};
  font-weight: 400;

  & [class$="__control"] {
    background-color: var(--chakra-colors-createAction-inputBg);
    border: none;
    min-height: ${props => props.$isEdit ? '60px' : '66px'};
    max-height: 200px;
    box-sizing: border-box;
    overflow: hidden;
    color: var(--chakra-colors-createAction-inputText);
  }
  &:focus-within [class$="__control"],
  &:hover [class$="__control"] {
    border-color: var(--chakra-colors-createAction-inputBorderFocus);
  }

  & [class$="__highlighter"] {
    padding: 2px 1px;
    line-height: ${props => props.$isEdit ? '1.625' : '21px'};
    min-height: 100%;
    white-space: pre-wrap;
    word-break: break-word;
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    z-index: 3;
    pointer-events: none;

    .mention {
      visibility: visible;
      color: var(--chakra-colors-brand-secondary);
      position: relative;
      top: -2px;
      left: -2px;
      border-radius: 4px;
    }
  }

  & [class$="__input"] {
    padding: 0;
    box-sizing: border-box;
    width: 100%;
    height: 100% !important;
    outline: none;
    border: none;
    background-color: transparent;
    caret-color: var(--chakra-colors-comments-inputText);
    font-family: inherit;
    font-size: inherit;
    line-height: ${props => props.$isEdit ? '1.625' : '21px'};
    overflow-y: auto !important;
    resize: none;
    color: var(--chakra-colors-comments-inputText);
    position: relative;
    z-index: 2;

    &::placeholder {
      color: var(--chakra-colors-comments-inputPlaceholder) !important;
      opacity: 1;
    }
  }

  /* Suggestions Dropdown */
  & [class$="__suggestions__list"] {
    background-color: var(--chakra-colors-createAction-inputBg);
    border: 1px solid var(--chakra-colors-createAction-inputBorder);
    border-radius: 12px;
    box-shadow: var(--chakra-colors-dropdown-shadow);
    max-height: 220px;
    width: max-content;
    overflow-y: auto;
    z-index: 1000;
    margin-top: 5px !important;
    padding: 5px !important;
    left: 0 !important;
    right: 0 !important;
    position: absolute;
    pointer-events: all;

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
  }

  & [class$="__suggestions__item"] {
    color: var(--chakra-colors-createAction-inputText);
    cursor: pointer;
    font-size: 14px;
    min-height: 30px !important;
  }

  & [class*="__suggestions__item--focused"] {
    color: var(--chakra-colors-brand-primary);
    font-weight: 500;
    font-size: 15px;
  }

  & [class$="__suggestions__item__display"] {
    display: flex;
    align-items: center;
    padding: 6px 10px;
    border-radius: 8px;
    transition: background-color 0.15s ease;
    font-weight: 500;

    &:hover {
      background-color: var(--chakra-colors-createAction-inputBorder);
      color: var(--chakra-colors-brand-primary);
    }
  }
`;

interface FooterProps {
  $isEdit?: boolean;
}

export const Footer = styled(Flex)<FooterProps>`
  background: ${props => props.$isEdit ? 'var(--chakra-colors-comments-editFooterBg)' : 'var(--chakra-colors-comments-inputFooterBg)'};
  border-top: 1px solid;
  border-color: ${props => props.$isEdit ? 'var(--chakra-colors-comments-editFooterBorder)' : 'var(--chakra-colors-comments-inputFooterBorder)'};
  padding-left: ${props => props.$isEdit ? '12px' : '16px'};
  padding-right: ${props => props.$isEdit ? '12px' : '16px'};
  height: ${props => props.$isEdit ? '49px' : '52px'};
  align-items: center;
  justify-content: space-between;
`;

export const CharacterCountText = styled(Text)`
  font-size: 11px;
  font-weight: 400;
  color: var(--chakra-colors-comments-characterCountText);
`;

export const CancelButton = styled(Button)`
  padding-left: 12px;
  padding-right: 12px;
  height: 30px;
  gap: 4px;
`;

export const CancelButtonText = styled(Text)`
  font-size: 12px;
  font-weight: 500;
  color: var(--chakra-colors-comments-cancelButtonText);
`;

export const SaveButton = styled(Button)`
  background: var(--chakra-colors-comments-saveButtonBg);
  color: var(--chakra-colors-comments-saveButtonText);
  font-size: 12px;
  font-weight: 500;
  height: 30px;
  padding-left: 12px;
  padding-right: 12px;
  gap: 4px;
  border-radius: 6px;

  &:hover {
    background: var(--chakra-colors-comments-saveButtonBgHover);
  }

  &:disabled {
    opacity: 0.5;
    cursor: not-allowed;
    background: var(--chakra-colors-comments-saveButtonBg);
  }
`;

export const MentionButton = styled(Button)`
  padding-left: 8px;
  padding-right: 8px;
  height: 28px;
  gap: 4px;
`;

export const MentionButtonText = styled(Text)`
  font-size: 12px;
  font-weight: 500;
  color: var(--chakra-colors-comments-mentionButtonText);
`;

interface PostButtonProps {
  $isDisabled?: boolean;
}

export const PostButton = styled(Button)<PostButtonProps>`
  background: var(--chakra-colors-comments-postButtonBg);
  color: var(--chakra-colors-comments-postButtonText);
  font-size: 12px;
  font-weight: 500;
  height: 32px;
  padding-left: 12px;
  padding-right: 12px;
  gap: 6px;
  border-radius: 6px;

  &:hover {
    background: var(--chakra-colors-comments-postButtonBgHover);
  }

  &:disabled {
    opacity: 0.5;
    cursor: not-allowed;
    background: var(--chakra-colors-comments-postButtonBg);
  }
`;

export const ButtonsWrapper = styled(HStack)`
  gap: 8px;
`;

export const LeftSection = styled(HStack)`
  gap: 12px;
`;
