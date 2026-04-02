import styled from 'styled-components';
import {
  Box,
  Input as ChakraInput,
  HStack,
  Text,
  IconButton,
} from '@chakra-ui/react';

export const DatePickerRoot = styled(Box)`
  display: flex;
  flex-direction: column;
  gap: var(--chakra-spacing-2, 8px);
  width: 100%;
`;

export const DatePickerFieldLabel = styled.label`
  font-family: var(--chakra-fonts-heading);
  font-size: var(--chakra-fontSizes-sm, 14px);
  font-weight: 600;
  color: var(--chakra-colors-datePicker-headerText);
  line-height: var(--chakra-lineHeights-sm);
`;

export const DatePickerWrapper = styled(Box)`
  .react-datepicker-wrapper {
    width: 100%;
  }

  .react-datepicker-popper {
    z-index: 10;
    margin-top: 4px !important;
  }

  .react-datepicker {
    padding: var(--chakra-spacing-3, 12px);
    background: var(--chakra-colors-datePicker-calendarBg);
    border: 1px solid var(--chakra-colors-datePicker-calendarBorder);
    box-shadow: var(--chakra-colors-datePicker-calendarShadow);
    border-radius: var(--chakra-radii-lg, 12px);
    font-family: var(--chakra-fonts-body);
  }

  .react-datepicker__header {
    background: none;
    border-bottom: none;
    padding: 0;
    padding-bottom: var(--chakra-spacing-2, 8px);
  }

  .react-datepicker__header--custom {
    background: none;
    border-bottom: none;
    padding: 0;
  }

  .react-datepicker__month {
    margin-top: 0;
  }

  .react-datepicker__day-names {
    display: flex;
    justify-content: space-between;
    margin-bottom: 4px;
  }

  .react-datepicker__day-name {
    color: var(--chakra-colors-datePicker-dayName);
    font-weight: 500;
    font-size: var(--chakra-fontSizes-xs, 12px);
    width: 32px;
    line-height: 32px;
    margin: 0;
  }

  .react-datepicker__week {
    display: flex;
    justify-content: space-between;
  }

  .react-datepicker__day {
    line-height: 32px;
    color: var(--chakra-colors-datePicker-dayText);
    width: 32px;
    height: 32px;
    border-radius: 50%;
    background: var(--chakra-colors-datePicker-dayBg);
    margin: 0;
    font-size: var(--chakra-fontSizes-sm, 14px);
    font-weight: 400;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    cursor: pointer;
    transition: all 0.2s ease;
  }

  .react-datepicker__day:not(.react-datepicker__day--selected):not(.react-datepicker__day--keyboard-selected):hover {
    background: var(--chakra-colors-datePicker-dayHoverBg);
    border-radius: 50%;
  }

  .react-datepicker__day--today {
    background: var(--chakra-colors-datePicker-dayTodayBg);
    font-weight: 500;
  }

  .react-datepicker__day--selected,
  .react-datepicker__day--keyboard-selected {
    background: var(--chakra-colors-datePicker-daySelectedBg);
    color: var(--chakra-colors-datePicker-daySelectedText);
    font-weight: 500;
  }

  .react-datepicker__day--disabled {
    color: var(--chakra-colors-datePicker-dayDisabledText);
    cursor: not-allowed;
  }

  .react-datepicker__navigation {
    top: var(--chakra-spacing-3, 12px);
  }

  .react-datepicker__navigation--previous {
    left: var(--chakra-spacing-3, 12px);
  }

  .react-datepicker__navigation--next {
    right: var(--chakra-spacing-3, 12px);
  }
`;

export const InputWrapper = styled(Box)`
  position: relative;
  width: 100%;
`;

export const CalendarIconWrapper = styled(Box)`
  position: absolute;
  right: var(--chakra-spacing-3-5, 14px);
  top: 50%;
  transform: translateY(-50%);
  pointer-events: none;
  display: flex;
  align-items: center;
  width: 24px;
  height: 24px;

  svg {
    width: 100%;
    height: 100%;
    color: var(--chakra-colors-datePicker-iconColor);
  }
`;

export const StyledInput = styled(ChakraInput)`
  background: var(--chakra-colors-datePicker-inputBg);
  border-color: var(--chakra-colors-datePicker-inputBorder);
  color: var(--chakra-colors-datePicker-inputText);
  font-size: var(--chakra-fontSizes-sm, 14px);
  font-weight: 400;
  letter-spacing: -0.15px;
  padding-left: var(--chakra-spacing-3-5, 14px);
  padding-right: 48px;
  padding-top: var(--chakra-spacing-2, 8px);
  padding-bottom: var(--chakra-spacing-2, 8px);
  border-radius: 10px;
  height: auto;
  outline: none;

  &::placeholder {
    color: var(--chakra-colors-datePicker-inputPlaceholder);
  }

  &:hover {
    border-color: var(--chakra-colors-datePicker-inputBorderFocus);
  }

  &:focus {
    border-color: var(--chakra-colors-datePicker-inputBorderFocus);
    box-shadow: none;
    outline: none;
  }
`;

export const HeaderStack = styled(HStack)`
  padding-bottom: var(--chakra-spacing-2, 8px);
  align-items: center;
  text-align: left;
  padding-left: var(--chakra-spacing-3, 12px);
  padding-right: var(--chakra-spacing-3, 12px);
`;

export const HeaderText = styled(Text)`
  color: var(--chakra-colors-datePicker-daySelectedBg);
  flex: 1;
  font-size: var(--chakra-fontSizes-sm, 14px);
  font-weight: 600;
  text-align: center;
`;

export const NavigationButton = styled(IconButton)`
  border-radius: 50%;
  min-width: 32px;
  height: 32px;
`;
