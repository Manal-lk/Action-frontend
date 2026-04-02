import styled from "styled-components";
import { MentionsInput } from "react-mentions";
import { Checkmark } from "@chakra-ui/react";

export const DialogOverlay = styled.div`
  position: fixed;
  inset: 0;
  background-color: var(--chakra-colors-overlay-bg);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 50;
`;

export const DialogContainer = styled.div`
  position: relative;
  width: 95%;
  max-width: 654px;
  max-height: 90vh;
  background: white;
  border: 1px solid var(--chakra-colors-createAction-dialogBorder);
  border-radius: 30px;
  box-shadow: var(--chakra-colors-createAction-dialogShadow);
  overflow: hidden;
  display: flex;
  flex-direction: column;
`;

export const DialogContent = styled.div`
  padding: 40px 87px;
  overflow-y: auto;
  display: flex;
  flex-direction: column;
  gap: 24px;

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

export const DialogHeader = styled.div`
  display: flex;
  flex-direction: column;
  gap: 4px;
  position: relative;
  width: 100%;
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
  color: var(--chakra-colors-createAction-closeIcon);
  transition: color 0.2s ease;
  width: 24px;
  height: 24px;
  z-index: 10;

  &:hover {
    color: var(--chakra-colors-createAction-closeIconHover);
  }

  svg {
    width: 100%;
    height: 100%;
    color: currentColor;
  }
`;

export const DialogTitle = styled.h2`
  margin: 0;
  font-family: "Poppins", sans-serif;
  font-size: 24px;
  font-weight: 600;
  line-height: normal;
  letter-spacing: -0.24px;
  color: var(--chakra-colors-createAction-dialogTitle);
`;

export const DialogSubtitle = styled.p`
  margin: 0;
  font-family: "Poppins", sans-serif;
  font-size: 16px;
  font-weight: 400;
  line-height: 20px;
  letter-spacing: -0.16px;
  color: var(--chakra-colors-createAction-dialogSubtitle);
`;

export const FormFieldsContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: 14px;
  width: 100%;
`;

export const FieldWrapper = styled.div`
  display: flex;
  flex-direction: column;
  gap: 4px;
  width: 100%;

  & [class$="__suggestions"] {
    z-index: 2 !important;
  }
`;

export const TwoColumnFields = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 14px;
  width: 100%;
`;

export const FieldLabel = styled.label`
  margin: 0;
  font-size: 13px;
  font-weight: 500;
  line-height: 18px;
  color: var(--chakra-colors-createAction-formLabel);
`;

export const StyledInput = styled.input`
  width: 100%;
  height: 40px;
  padding: 8px 12px;
  font-family: "Poppins", sans-serif;
  font-size: 14px;
  font-weight: 400;
  color: var(--chakra-colors-createAction-inputText);
  background-color: var(--chakra-colors-createAction-inputBg);
  border: 1px solid var(--chakra-colors-createAction-inputBorder);
  border-radius: 10px;
  outline: none;

  &::placeholder {
    color: var(--chakra-colors-createAction-inputPlaceholder);
  }

  &:focus {
    border-color: var(--chakra-colors-createAction-inputBorderFocus);
  }

  &:hover {
    border-color: var(--chakra-colors-createAction-inputBorderFocus);
  }
`;

export const ChecklistTitleInput = styled.input`
    margin: 0;
    font-size: 13px;
    font-weight: 500;
    line-height: 18px;
    color: var(--chakra-colors-createAction-formLabel);
    border: none;
    outline: none;
    
    &:focus {
        outline: 2px solid #80808045;
        outline-offset: 2px;
        border-radius: 4px;
        padding: 2px 21px 2px 6px;
        margin-left: -6px;
    }
`

export const SelectContainer = styled.div`
  position: relative;
  width: 100%;
  display: flex;
  align-items: center;
  outline: none;
`;

export const SelectWrapper = styled.div`
  width: 100%;
  position: relative;
  display: flex;
  align-items: center;
  min-height: 40px;
  padding: 8px 14px;
  padding-right: 40px;
  font-family: "Poppins", sans-serif;
  font-size: 14px;
  font-weight: 400;
  color: var(--chakra-colors-createAction-inputText);
  background-color: var(--chakra-colors-createAction-inputBg);
  border: 1px solid var(--chakra-colors-createAction-inputBorder);
  border-radius: 10px;
  cursor: pointer;
  user-select: none;
  transition: border-color 0.2s ease;

  &:hover {
    border-color: var(--chakra-colors-createAction-inputBorderFocus);
  }

  &:focus-within {
    border-color: var(--chakra-colors-createAction-inputBorderFocus);
  }
`;

export const SelectInput = styled.input`
  width: 100%;
  height: 40px;
  padding: 8px 14px;
  padding-right: 40px;
  font-family: "Poppins", sans-serif;
  font-size: 14px;
  font-weight: 400;
  color: var(--chakra-colors-createAction-inputText);
  background-color: var(--chakra-colors-createAction-inputBg);
  border: 1px solid var(--chakra-colors-createAction-inputBorder);
  border-radius: 10px;
  outline: none;
  cursor: pointer;
  user-select: none;
  transition: border-color 0.2s ease;

  &::placeholder {
    color: var(--chakra-colors-createAction-inputPlaceholder);
  }

  &:focus {
    border-color: var(--chakra-colors-createAction-inputBorderFocus);
  }

  &:hover {
    border-color: var(--chakra-colors-createAction-inputBorderFocus);
  }
`;

export const SelectIconWrapper = styled.div`
  position: absolute;
  right: 14px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: var(--chakra-colors-createAction-dropdownIcon);
  pointer-events: none;

  svg {
    width: 24px;
    height: 24px;
    color: currentColor;
  }
`;

export const DropdownMenu = styled.div<{ $isOpen: boolean }>`
  position: absolute;
  top: calc(100% + 4px);
  left: 0;
  right: 0;
  background-color: var(--chakra-colors-createAction-inputBg);
  border: 1px solid var(--chakra-colors-createAction-inputBorder);
  border-radius: 10px;
  box-shadow: var(--chakra-colors-dropdown-shadow);
  z-index: 10;
  max-height: 250px;
  overflow-y: auto;
  display: ${(props) => (props.$isOpen ? "block" : "none")};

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

export const DropdownItem = styled.div<{ $isSelected?: boolean }>`
  padding: 10px 12px;
  font-size: 14px;
  font-weight: ${(props) => (props.$isSelected ? 600 : 400)};
  color: var(--chakra-colors-createAction-inputText);
  cursor: pointer;
  transition: background-color 0.2s ease;
  background-color: ${(props) =>
    props.$isSelected
      ? "var(--chakra-colors-dropdown-itemBgSelected)"
      : "var(--chakra-colors-dropdown-itemBg)"};

  &:hover {
    background-color: var(--chakra-colors-dropdown-itemBgHover);
  }

  &:first-child {
    border-radius: 10px 10px 0 0;
  }

  &:last-child {
    border-radius: 0 0 10px 10px;
  }
`;

export const AssigneeTag = styled.div`
  display: flex;
  align-items: center;
  gap: 4px;
  padding: 4px 8px;
  background-color: var(--chakra-colors-createAction-assigneeTagBg);
  border-radius: 4px;
  flex-shrink: 0;
  width: fit-content;
  height: fit-content;
`;

export const AssigneeTagIcon = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  color: var(--chakra-colors-createAction-assigneeTagIconColor);

  svg {
    width: 14px;
    height: 14px;
    color: currentColor;
  }
`;

export const AssigneeTagText = styled.span`
  font-family: "Poppins", sans-serif;
  font-size: 12px;
  font-weight: 400;
  line-height: 18px;
  color: var(--chakra-colors-createAction-assigneeTagText);
`;

export const AssigneeSelectContent = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  align-items: center;
  width: 100%;
  min-height: 24px;
`;

export const AssigneeSelectPlaceholder = styled.span`
  font-family: "Poppins", sans-serif;
  font-size: 14px;
  font-weight: 400;
  color: var(--chakra-colors-createAction-inputPlaceholder);
`;

export const StyledTextarea = styled(MentionsInput)`
  width: 100%;
  font-size: 14px;
  font-weight: 400;

  & [class$="__control"] {
    background-color: var(--chakra-colors-createAction-inputBg);
    border: 1px solid var(--chakra-colors-createAction-inputBorder);
    border-radius: 10px;
    height: 100px;
    box-sizing: border-box;
    overflow: hidden;
    color: var(--chakra-colors-createAction-inputText);
  }

  &:focus-within [class$="__control"],
  &:hover [class$="__control"] {
    border-color: var(--chakra-colors-createAction-inputBorderFocus);
  }

  & [class$="__highlighter"] {
    padding: 8px 12px;
    line-height: 1.5;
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
    padding: 8px 12px;
    box-sizing: border-box;
    width: 100%;
    height: 100% !important;
    outline: none;
    border: none;
    background-color: transparent;
    caret-color: var(--chakra-colors-createAction-inputText);
    font-family: inherit;
    font-size: inherit;
    line-height: 1.5;
    overflow-y: auto !important;
    resize: none;
    color: var(--chakra-colors-createAction-inputText); /* Show normal text */
    position: relative;
    z-index: 2;

    &::placeholder {
      color: var(--chakra-colors-createAction-inputPlaceholder) !important;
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

export const DialogFooter = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  padding: 24px 87px 40px 87px;
  gap: 12px;
`;

export const CreateButton = styled.button<{ disabled?: boolean }>`
  width: 100%;
  height: 40px;
  border-radius: 8px;
  background-color: ${(props) =>
    props.disabled
      ? "var(--chakra-colors-createAction-inputBorder)"
      : "var(--chakra-colors-createAction-buttonBg)"};
  border: none;
  color: ${(props) =>
    props.disabled
      ? "var(--chakra-colors-createAction-inputPlaceholder)"
      : "var(--chakra-colors-createAction-buttonText)"};
  font-family: "Poppins", sans-serif;
  font-size: 14px;
  font-weight: 500;
  line-height: normal;
  letter-spacing: -0.14px;
  cursor: ${(props) => (props.disabled ? "not-allowed" : "pointer")};
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.2s ease;
  box-shadow: var(--chakra-colors-createAction-buttonShadow);

  &:hover:not(:disabled) {
    background-color: var(--chakra-colors-createAction-buttonBgHover);
  }

  &:active:not(:disabled) {
    transform: scale(0.98);
  }

  &:disabled {
    opacity: 0.6;
  }
`;

export const DateInputWrapper = styled.div`
  position: relative;
  width: 100%;
  display: flex;
  align-items: center;
`;

export const DateInput = styled.input`
  width: 100%;
  height: 40px;
  padding: 8px 14px;
  padding-right: 40px;
  font-family: "Poppins", sans-serif;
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

  &::-webkit-datetime-edit {
    color: var(--chakra-colors-createAction-inputText);
    background-color: transparent;
    font-family: "Poppins", sans-serif;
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

export const DateIconWrapper = styled.div`
  position: absolute;
  right: 14px;
  top: 50%;
  transform: translateY(-50%);
  display: flex;
  align-items: center;
  justify-content: center;
  color: var(--chakra-colors-createAction-dropdownIcon);
  pointer-events: none;
  z-index: 2;

  svg {
    width: 18px;
    height: 18px;
    color: currentColor;
  }
`;

/* Effort Estimation Field */
export const EffortEstimationWrapper = styled.div`
  width: 100%;

  .chakra-number-input__control {
    border-radius: 0px 10px 10px 0px;
    overflow: hidden;
  }

  input {
    border-radius: 10px;
    overflow: hidden;
    transition: border-color 0.2s ease;
  }

  input:hover,
  input:focus,
  input:focus-visible {
    border-color: var(--chakra-colors-brand-secondary);
  }
`;

/* Checklist Section */
export const ChecklistWrapper = styled.div`
  display: flex;
  flex-direction: column;
  gap: 6px;
  width: 100%;
`;

export const ChecklistHeader = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 6px 0 20px;
`;

export const AddItemButton = styled.button`
  display: flex;
  align-items: center;
  gap: 8px;
  height: 32px;
  padding: 0 6px 0 20px;
  font-family: "Poppins", sans-serif;
  font-size: 13px;
  font-weight: 400;
  line-height: 19.5px;
  color: var(--chakra-colors-createBoard-tagline);
  background: transparent;
  border: none;
  border-radius: 6px;
  cursor: pointer;
  transition:
    color 0.2s ease,
    background-color 0.2s ease;

  &:hover {
    background: var(--chakra-colors-createAction-inputBg);
  }

  svg {
    width: 14px;
    height: 14px;
    color: currentColor;
  }
`;

export const StyledChecklistItems = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
  padding-left: 20px;
`;

export const StyledChecklistItem = styled.div<{ $completed: boolean }>`
  display: flex;
  align-items: center;
  gap: 10px;
  height: 32px;
  padding: 0 34px 0 20px;
  border-radius: 6px;
  overflow: hidden;
`;

export const StyledCheckmark = styled(Checkmark)`
  --checkbox-bg: var(--chakra-colors-brand-secondary);
  --checkbox-color: var(--chakra-colors-bg-surface);
  cursor: pointer;
  width: 16px;
  height: 16px;
  border-radius: 4px;

  &[data-state="unchecked"] {
    border: 2px solid var(--chakra-colors-createAction-inputBorder);
    background-color: transparent;
  }

  &[data-state="checked"] {
    background-color: var(--chakra-colors-brand-secondary);
    border: 2px solid var(--chakra-colors-brand-secondary);
  }
`;

export const ChecklistItemText = styled.span<{ $completed: boolean }>`
  flex: 1;
  font-family: "Poppins", sans-serif;
  font-size: 13px;
  font-weight: 400;
  line-height: 19.5px;
  color: ${(props) =>
    props.$completed
      ? "var(--chakra-colors-brand-primary-100)"
      : "var(--chakra-colors-brand-primary-500)"};
  text-decoration: ${(props) => (props.$completed ? "line-through" : "none")};
  transition: color 0.2s ease;
  border: none;
  outline: none;

  &:focus {
    outline: 2px solid #80808045;
    outline-offset: 2px;
    border-radius: 4px;
    padding: 2px 21px 2px 6px;
    margin-left: -6px;
  }
`;

export const ChecklistItemTextInput = styled.input<{ $completed: boolean }>`
    flex: 1;
    font-family: "Poppins", sans-serif;
    font-size: 13px;
    font-weight: 400;
    line-height: 19.5px;
    color: ${(props) =>
            props.$completed
                    ? "var(--chakra-colors-brand-primary-100)"
                    : "var(--chakra-colors-brand-primary-500)"};
    text-decoration: ${(props) => (props.$completed ? "line-through" : "none")};
    transition: color 0.2s ease;
    border: none;
    outline: none;
    &:focus {
        outline: 2px solid #80808045;
        outline-offset: 2px;
        border-radius: 4px;
        padding: 2px 21px 2px 6px;
        margin-left: -6px;
    }
`

export const ChecklistRequiredAsterisk = styled.span`
  color: var(--chakra-colors-brand-destructive);
  font-weight: 700;
`;

export const ChecklistItemInput = styled.input`
  flex: 1;
  min-width: 0;
  max-width: 100%;
  font-family: "Poppins", sans-serif;
  font-size: 13px;
  font-weight: 400;
  color: var(--chakra-colors-brand-primary);
  background: transparent;
  border: none;
  outline: none;
  padding: 0;
  line-height: 19.5px;

  &::placeholder {
    color: var(--chakra-colors-brand-primary-100);
  }
`;

export const DeleteItemButton = styled.button`
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 4px;
  background: none;
  border: none;
  cursor: pointer;
  color: var(--chakra-colors-createAction-closeIcon);
  transition: color 0.2s ease;

  &:hover {
    color: var(--chakra-colors-createAction-closeIconHover);
  }

  svg {
    width: 14px;
    height: 14px;
  }
`;
