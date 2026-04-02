import React, { FC, forwardRef } from 'react';
import 'react-datepicker/dist/react-datepicker.css';
import ReactDatePicker from 'react-datepicker';
import type { ReactDatePickerCustomHeaderProps } from 'react-datepicker';
import CalendarIcon from '@/assets/icons/action-calendar.svg?react';
import PaginationArrowLeft from '@/assets/icons/pagination-arrow-left.svg?react';
import PaginationArrowRight from '@/assets/icons/pagination-arrow-right.svg?react';
import {
  DatePickerRoot,
  DatePickerFieldLabel,
  DatePickerWrapper,
  InputWrapper,
  CalendarIconWrapper,
  StyledInput,
  HeaderStack,
  HeaderText,
  NavigationButton,
} from './DatePicker.styled';

/** Props passed by react-datepicker to custom input (value, onClick, etc.) */
export interface DatePickerCustomInputProps
  extends React.InputHTMLAttributes<HTMLInputElement> {
  value?: string;
  onClick?: () => void;
}

const CustomInput = forwardRef<HTMLInputElement, DatePickerCustomInputProps>(
  (props, ref) => (
    <InputWrapper>
      <StyledInput {...props} ref={ref} />
      <CalendarIconWrapper>
        <CalendarIcon />
      </CalendarIconWrapper>
    </InputWrapper>
  )
);

CustomInput.displayName = 'DatePickerCustomInput';

const CustomHeader: FC<ReactDatePickerCustomHeaderProps> = ({
  date,
  decreaseMonth,
  increaseMonth,
  prevMonthButtonDisabled,
  nextMonthButtonDisabled,
}) => (
  <HeaderStack>
    <NavigationButton
      size="sm"
      variant="ghost"
      aria-label="Previous Month"
      onClick={decreaseMonth}
      disabled={prevMonthButtonDisabled}
    >
      <PaginationArrowLeft />
    </NavigationButton>
    <HeaderText>
      {date
        ? new Intl.DateTimeFormat('en-US', {
            year: 'numeric',
            month: 'long',
          }).format(new Date(date))
        : ''}
    </HeaderText>
    <NavigationButton
      size="sm"
      variant="ghost"
      aria-label="Next Month"
      onClick={increaseMonth}
      disabled={nextMonthButtonDisabled}
    >
      <PaginationArrowRight />
    </NavigationButton>
  </HeaderStack>
);

export interface DatePickerProps {
  /** Controlled value */
  value: Date | undefined;
  /** Called when the selected date changes */
  onChange: (date: Date | null) => void;
  /** Input id (for label association) */
  id?: string;
  /** Input name (for forms) */
  name?: string;
  /** Display format (e.g. "dd MMMM, yyyy") */
  dateFormat?: string;
  /** Placeholder when no date selected */
  placeholder?: string;
  /** Earliest selectable date */
  minDate?: Date | null;
  /** Latest selectable date */
  maxDate?: Date | null;
  /** Disable the input and calendar */
  disabled?: boolean;
  /** Optional label rendered above the picker */
  label?: string;
  /** Wrapper className */
  className?: string;
  /** aria-label for the input */
  'aria-label'?: string;
  /** aria-describedby for the input */
  'aria-describedby'?: string;
}

const DEFAULT_DATE_FORMAT = 'dd MMMM, yyyy';

export const DatePicker: FC<DatePickerProps> = ({
  value,
  onChange,
  id = 'date-picker',
  name = 'date-picker',
  dateFormat = DEFAULT_DATE_FORMAT,
  placeholder,
  minDate,
  maxDate,
  disabled = false,
  label,
  className,
  'aria-label': ariaLabel,
  'aria-describedby': ariaDescribedBy,
}) => {
  const picker = (
    <DatePickerWrapper className={className}>
      <ReactDatePicker
        id={id}
        name={name}
        dateFormat={dateFormat}
        placeholderText={placeholder}
        showPopperArrow={false}
        selected={value}
        onChange={(date) => {
          const resolved = Array.isArray(date) ? date[0] : date;
          onChange(resolved ?? null);
        }}
        minDate={minDate ?? undefined}
        maxDate={maxDate ?? undefined}
        disabled={disabled}
        customInput={<CustomInput />}
        renderCustomHeader={(props) => <CustomHeader {...props} />}
        aria-label={ariaLabel}
        aria-describedby={ariaDescribedBy}
      />
    </DatePickerWrapper>
  );

  if (label) {
    return (
      <DatePickerRoot>
        <DatePickerFieldLabel htmlFor={id}>{label}</DatePickerFieldLabel>
        {picker}
      </DatePickerRoot>
    );
  }

  return picker;
};
