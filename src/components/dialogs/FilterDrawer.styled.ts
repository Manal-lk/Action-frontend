import styled from 'styled-components';
import { Box, Flex, VStack } from '@chakra-ui/react';

export const DrawerContentWrapper = styled(Box)`
    display: flex;
    flex-direction: column;
    height: 100%;
    background: var(--chakra-colors-filterDrawer-drawerBg);
    overflow: hidden;
    border-radius: var(--chakra-radii-lg) var(--chakra-radii-lg) 0 0;
`;

export const DrawerHeaderRow = styled(Flex)`
    align-items: center;
    justify-content: space-between;
    padding: var(--chakra-spacing-6, 24px);
    flex-shrink: 0;
    background: var(--chakra-colors-filterDrawer-headerBg);
    border-bottom: 1px solid var(--chakra-colors-filterDrawer-divider);
`;

export const DrawerTitle = styled(Box)`
    font-family: var(--chakra-fonts-heading);
    font-size: 18px;
    font-weight: 600;
    color: var(--chakra-colors-filterDrawer-titleText);
    line-height: var(--chakra-lineHeights-sm);
`;

export const HeaderCloseButton = styled.button`
    display: flex;
    align-items: center;
    justify-content: center;
    width: var(--chakra-spacing-6);
    height: var(--chakra-spacing-6);
    min-width: var(--chakra-spacing-6);
    min-height: var(--chakra-spacing-6);
    padding: 0;
    border: none;
    background: none;
    cursor: pointer;
    color: var(--chakra-colors-filterDrawer-closeIcon);
    transition: color 0.2s ease;
    border-radius: var(--chakra-radii-md);
    flex-shrink: 0;

    &:hover {
        color: var(--chakra-colors-filterDrawer-titleText);
    }

    svg {
        width: 18px;
        height: 18px;
        display: block;
    }
`;

export const FilterSection = styled(VStack)`
    flex: 1;
    overflow-y: auto;
    align-items: stretch;
    gap: 24px !important;
    padding: var(--chakra-spacing-6, 24px);

    &::-webkit-scrollbar {
        width: 6px;
    }

    &::-webkit-scrollbar-track {
        background: transparent;
    }

    &::-webkit-scrollbar-thumb {
        background: var(--chakra-colors-filterDrawer-scrollbarThumb);
        border-radius: var(--chakra-radii-sm, 4px);
    }

    &::-webkit-scrollbar-thumb:hover {
        background: var(--chakra-colors-filterDrawer-scrollbarThumbHover);
    }
`;
 

export const FilterLabel = styled(Box)`
    font-family: var(--chakra-fonts-heading);
    font-size: 14px;
    font-weight: 600;
    color: var(--chakra-colors-filterDrawer-labelText);
    line-height: var(--chakra-lineHeights-sm);
`;
 
 
export const DateRangeWrapper = styled(Flex)`
    gap: var(--chakra-spacing-4, 16px);
    align-items: stretch;
`;

export const DateFieldWrapper = styled(Box)`
    flex: 1;
    display: flex;
    flex-direction: column;
    gap: var(--chakra-spacing-2, 8px);
`;

export const DateLabel = styled.span`
    font-family: var(--chakra-fonts-body);
    font-size: 12px;
    font-weight: 400;
    color: var(--chakra-colors-text-secondary);
    line-height: var(--chakra-lineHeights-sm);
`;

export const DateInputWrapper = styled.div`
    position: relative;
    width: 100%;

    .react-datepicker-wrapper {
        width: 100%;
    }

    input {
        width: 100%;
        padding: 12px 40px 12px 16px;
        font-family: var(--chakra-fonts-body);
        font-size: 14px;
        font-weight: 400;
        color: var(--chakra-colors-text-primary);
        background: var(--chakra-colors-bg-surface);
        border: 1px solid var(--chakra-colors-border-strong);
        border-radius: var(--chakra-radii-md, 8px);
        cursor: pointer;
        transition: all 0.2s ease;

        &::placeholder {
            color: var(--chakra-colors-text-secondary);
            opacity: 0.6;
        }

        &:hover {
            border-color: var(--chakra-colors-brand-primary);
        }

        &:focus {
            outline: none;
            border-color: var(--chakra-colors-brand-primary);
            box-shadow: 0 0 0 1px var(--chakra-colors-brand-primary);
        }
    }
`;

export const DateIconBox = styled.div`
    position: absolute;
    right: 12px;
    top: 50%;
    transform: translateY(-50%);
    pointer-events: none;
    display: flex;
    align-items: center;
    justify-content: center;
    color: var(--chakra-colors-text-secondary);

    svg {
        width: 16px;
        height: 16px;
        display: block;
    }
`;

export const DrawerFooter = styled(Box)`
    padding: var(--chakra-spacing-6, 24px);
    background: var(--chakra-colors-filterDrawer-footerBg);
    border-top: 1px solid var(--chakra-colors-filterDrawer-divider);
    flex-shrink: 0;
`;

export const FooterButtonGroup = styled(Flex)`
    gap: var(--chakra-spacing-3, 12px);
    align-items: center;
    justify-content: stretch;
`;

export const ApplyButton = styled.button`
    flex: 1;
    display: flex;
    align-items: center;
    justify-content: center;
    gap: var(--chakra-spacing-2, 8px);
    padding: 10px 18px;
    background: var(--chakra-colors-filterDrawer-applyButtonBg);
    border: 1px solid var(--chakra-colors-filterDrawer-applyButtonBorder);
    border-radius: var(--chakra-radii-md, 8px);
    box-shadow: 0px 1px 2px 0px rgba(10, 13, 18, 0.05);
    cursor: pointer;
    transition: all 0.2s ease;
    font-family: var(--chakra-fonts-body);
    font-size: 14px;
    font-weight: 500;
    color: var(--chakra-colors-filterDrawer-applyButtonText);
    line-height: 21px;

    &:hover {
        background: var(--chakra-colors-filterDrawer-applyButtonBgHover);
    }

    &:focus-visible {
        outline: 2px solid var(--chakra-colors-filterDrawer-applyButtonBorder);
        outline-offset: 2px;
    }
`;

export const ClearButton = styled.button`
    flex: 1;
    display: flex;
    align-items: center;
    justify-content: center;
    gap: var(--chakra-spacing-2, 8px);
    padding: 10px 18px;
    background: var(--chakra-colors-filterDrawer-clearButtonBg);
    border: 1px solid var(--chakra-colors-filterDrawer-clearButtonBorder);
    border-radius: var(--chakra-radii-md, 8px);
    cursor: pointer;
    transition: all 0.2s ease;
    font-family: var(--chakra-fonts-body);
    font-size: 14px;
    font-weight: 500;
    color: var(--chakra-colors-filterDrawer-clearButtonText);
    line-height: 21px;

    &:hover:not(:disabled) {
        background: var(--chakra-colors-filterDrawer-clearButtonBgHover);
        border-color: var(--chakra-colors-filterDrawer-clearButtonBorderHover);
    }

    &:disabled {
        opacity: 0.5;
        cursor: not-allowed;
    }

    &:focus-visible {
        outline: 2px solid var(--chakra-colors-filterDrawer-clearButtonBorder);
        outline-offset: 2px;
    }
`;


export const FieldWrapper = styled.div`
  display: flex;
  flex-direction: column;
  gap: 4px;
  width: 100%;
`;

export const DateInput = styled.input`
  width: 100%;
  height: 40px;
  padding: 8px 14px;
  padding-right: 40px;
  font-family: 'Poppins', sans-serif;
  font-size: 14px;
  font-weight: 500;
  color: var(--chakra-colors-createAction-inputText);
  background-color: var(--chakra-colors-createAction-inputBg);
  border: 1px solid var(--chakra-colors-createAction-inputBorder);
  border-radius: 10px;
  outline: none;
  cursor: pointer;
  transition: all 0.2s ease;
  position: relative;
  z-index: 2;
  display: flex;
  align-items: center;
  line-height: 1.5;
  letter-spacing: -0.14px;

  &::placeholder {
    color: var(--chakra-colors-createAction-inputPlaceholder);
    font-weight: 400;
  }

  &:focus {
    border-color: var(--chakra-colors-createAction-inputBorderFocus);
    box-shadow: 0 0 0 3px rgba(91, 69, 255, 0.1);
  }

  &:hover {
    border-color: var(--chakra-colors-createAction-inputBorderFocus);
  }

  /* 
   * SELECTOR: ::-webkit-datetime-edit
   * Controls the date preview text display in the input field
   * This is what users see after selecting a date (e.g., "01/16/2026")
   */
  &::-webkit-datetime-edit {
    color: var(--chakra-colors-createAction-inputText);
    background-color: transparent;
    font-family: 'Poppins', sans-serif;
    font-size: 14px;
    font-weight: 500;
    padding: 0;
    display: flex;
    align-items: center;
    line-height: 1.5;
    letter-spacing: -0.14px;
  }

  /* Style individual date field text (month, day, year segments) */
  &::-webkit-datetime-edit-text {
    color: var(--chakra-colors-createAction-inputText);
    font-weight: 500;
  }

  /* Style month, day, year fields with consistent weight and color */
  &::-webkit-datetime-edit-month-field,
  &::-webkit-datetime-edit-day-field,
  &::-webkit-datetime-edit-year-field {
    color: var(--chakra-colors-createAction-inputText);
    font-weight: 500;
    padding: 2px 0;
  }

  /* Enhance date fields on focus (for accessibility) */
  &::-webkit-datetime-edit-month-field:focus,
  &::-webkit-datetime-edit-day-field:focus,
  &::-webkit-datetime-edit-year-field:focus {
    background-color: rgba(91, 69, 255, 0.08);
    outline: none;
  }

  /* Calendar picker indicator (invisible click target) */
  &::-webkit-calendar-picker-indicator {
    position: absolute;
    right: 0;
    width: 100%;
    height: 100%;
    cursor: pointer;
    opacity: 0;
    z-index: 10;
  }

  /* Firefox date input styling */
  &::-moz-calendar-picker-indicator {
    cursor: pointer;
  }

  /* Ensures proper color rendering in light/dark mode */
  color-scheme: light dark;
`;

