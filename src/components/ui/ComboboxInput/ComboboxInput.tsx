import React, {type KeyboardEvent, useEffect, useMemo, useRef, useState} from 'react';
import {Combobox, Tag, useFilter, useListCollection} from '@chakra-ui/react';
import TagUserIcon from '@/assets/icons/share-dialog-tag-user.svg?react';
import TagCloseIcon from '@/assets/icons/action-close.svg?react';
import {
  ControlWrapper,
  DropdownWrapper,
  EmptyMessage,
  InputAndListWrapper,
  LabelWrapper,
  SectionRoot,
} from './ComboboxInput.styled';

/** Option shape: either { id, label } or { id, name, ... } */
export type ComboboxInputOption = { id: string; label?: string; name?: string; [key: string]: unknown };

type InputValueChangeReason = "input-change" | "item-select" | "clear-trigger" | "script" | "interact-outside";

interface InputValueChangeDetails {
  inputValue: string;
  reason?: InputValueChangeReason;
}

export interface ComboboxInputProps {
  /** Unique id for the combobox (e.g. for aria) */
  id?: string;
  /** Label shown above the control */
  label: string;
  /** Options for the list (id required; display text from label or name) */
  options: ComboboxInputOption[];
  /** Selected value ids (controlled) */
  value: string[];
  /** Called when selection changes */
  onValueChange: (value: string[]) => void;
  /** Called when input value changes (for search/debouncing) */
  onInputChange?: (inputValue: string) => void;
  /** Called when user presses Enter with a custom email (not in options) */
  onAddCustomEmail?: (email: string) => void;
  /** Placeholder when no selection */
  placeholder?: string;
  /** Message when no options match or all selected */
  emptyMessage?: string;
  /** Chakra color palette for Tag and combobox */
  colorPalette?: 'purple' | 'blue' | 'gray';
  /** Allow multiple selection (defaults to true) */
  multiple?: boolean;
}

export const ComboboxInput: React.FC<ComboboxInputProps> = ({
                                                              id,
                                                              label,
                                                              options,
                                                              value,
                                                              onValueChange,
                                                              onInputChange,
                                                              onAddCustomEmail,
                                                              placeholder = 'Select…',
                                                              emptyMessage = 'No results found',
                                                              colorPalette = 'purple',
                                                              multiple = true,
                                                            }) => {

  const [open, setOpen] = useState(false);
  const [inputValue, setInputValue] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);
  const controlRef = useRef<HTMLDivElement>(null);

  const items = useMemo(
      () =>
          options.map((opt) => ({
            label: 'label' in opt && opt.label != null ? opt.label : (opt as { name?: string }).name ?? '',
            value: opt.id,
          })),
      [options]
  );

  const { contains } = useFilter({ sensitivity: 'base' });
  const { collection, filter, set } = useListCollection({
    initialItems: items,
    filter: contains,
  });

  // Update collection when items change (new API results arrive)
  useEffect(() => {
    set(items);
    // Always re-apply current filter when new items arrive
    // This ensures the filter matches the current input value
    filter(inputValue || '');
    // Open dropdown when new items arrive and there's input
    if (items.length > 0 && inputValue) {
      setOpen(true);
    }
  }, [items, set, filter, inputValue]);

  const getOption = (optionId: string): ComboboxInputOption | undefined =>
      options.find((opt) => opt.id === optionId);

  const getOptionLabel = (opt: ComboboxInputOption): string =>
      'label' in opt && opt.label != null ? opt.label : (opt as { name?: string }).name ?? '';

  const handleValueChange = (details: { value: string[] }) => {
    onValueChange(details.value);
    inputRef.current?.blur();
    setOpen(false);
    // Clear input value after selection so user can continue typing
    setInputValue('');
    filter('');
    // Notify parent to clear search input
    onInputChange?.('');

  };

  const handleInputValueChange = (details: InputValueChangeDetails) => {
    if (details.reason === "input-change") {
      setInputValue(details.inputValue);
      filter(details.inputValue);
      onInputChange?.(details.inputValue);
    }
  };

  // Email validation regex
  const isValidEmail = (email: string): boolean => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email.trim());
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Backspace' && inputValue === '' && value.length > 0) {
      e.preventDefault();
      onValueChange(value.slice(0, -1));
    } else if (e.key === 'Enter' && inputValue.trim()) {
      e.preventDefault();
      const trimmedInput = inputValue.trim();

      // Check if input is a valid email
      if (isValidEmail(trimmedInput)) {
        // Check if email already exists in options
        const existingOption = options.find(
            (opt) => opt.label?.toLowerCase() === trimmedInput.toLowerCase() ||
                (opt as { email?: string }).email?.toLowerCase() === trimmedInput.toLowerCase()
        );

        if (!existingOption) {
          // Email doesn't exist in options, add it as custom email
          onAddCustomEmail?.(trimmedInput);
          setInputValue('');
          filter('');
          onInputChange?.('');
        } else {
          // Email exists in options, select it
          if (!value.includes(existingOption.id)) {
            onValueChange([...value, existingOption.id]);
          }
          setInputValue('');
          filter('');
          onInputChange?.('');
        }
      }
    }
  };

  const handleRemoveTag = (optionId: string) => {
    onValueChange(value.filter((v) => v !== optionId));
  };

  const handleControlClick = () => {
    setOpen(true);
    inputRef.current?.focus();
  };

  const visibleItems = collection.items.filter((item) => !value.includes(item.value));

  return (
      <SectionRoot id={id}>
        <Combobox.Root
            collection={collection}
            multiple={multiple}
            closeOnSelect={false}
            value={value}
            inputValue={inputValue}
            onValueChange={handleValueChange}
            onInputValueChange={handleInputValueChange}
            onOpenChange={(e) => setOpen(e.open)}
            open={open}
            colorPalette={colorPalette}
        >
          <LabelWrapper>
            <Combobox.Label>{label}</Combobox.Label>
          </LabelWrapper>
          <InputAndListWrapper>
            <ControlWrapper ref={controlRef} onClick={handleControlClick}>
              <Combobox.Control>
                {value.map((optionId) => {
                  const option = getOption(optionId);
                  if (!option) return null;
                  const displayLabel = getOptionLabel(option);
                  return (
                      <Tag.Root
                          key={option.id}
                          size="md"
                          variant="subtle"
                          colorPalette={colorPalette}
                      >
                        <Tag.StartElement>
                          <TagUserIcon />
                        </Tag.StartElement>
                        <Tag.Label>{displayLabel}</Tag.Label>
                        <Tag.CloseTrigger
                            onClick={(e) => {
                              e.preventDefault();
                              e.stopPropagation();
                              handleRemoveTag(option.id);
                            }}
                            aria-label={`Remove ${displayLabel}`}
                        >
                          <TagCloseIcon width={14} height={14} />
                        </Tag.CloseTrigger>
                      </Tag.Root>
                  );
                })}
                <Combobox.Input
                    ref={inputRef}
                    placeholder={placeholder}
                    onKeyDown={handleKeyDown}
                />
              </Combobox.Control>
            </ControlWrapper>
            {open && (
                <Combobox.Positioner>
                  <DropdownWrapper>
                    <Combobox.Content>
                      <Combobox.ItemGroup>
                        {visibleItems.length === 0 ? (
                            <EmptyMessage role="presentation">{emptyMessage}</EmptyMessage>
                        ) : (
                            visibleItems.map((item) => (
                                <Combobox.Item key={item.value} item={item}>
                                  <Combobox.ItemText>{item.label}</Combobox.ItemText>
                                  <Combobox.ItemIndicator />
                                </Combobox.Item>
                            ))
                        )}
                      </Combobox.ItemGroup>
                    </Combobox.Content>
                  </DropdownWrapper>
                </Combobox.Positioner>
            )}
          </InputAndListWrapper>
        </Combobox.Root>
      </SectionRoot>
  );
};
