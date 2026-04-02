import React, { useState, useRef, useEffect } from 'react';
import ChevronDownIcon from '@/assets/icons/chevron-down.svg?react';
import {
    Root,
    Label,
    SelectContainer,
    SelectInput,
    SelectIconWrapper,
    DropdownMenu,
    DropdownItem,
} from './Select.styled';

export interface SelectOption {
    id: string;
    label: string;
}

export interface SelectProps {
    /** Unique id for the select (e.g. for aria / htmlFor) */
    id?: string;
    /** Label shown above the control */
    label: string;
    /** Options for the dropdown */
    options: SelectOption[];
    /** Selected value id (controlled) */
    value: string | undefined;
    /** Called when selection changes */
    onValueChange: (value: string | undefined) => void;
    /** Placeholder when no selection */
    placeholder?: string;
}

export const Select: React.FC<SelectProps> = ({
    id,
    label,
    options,
    value,
    onValueChange,
    placeholder = 'Select…',
}) => {
    const [open, setOpen] = useState(false);
    const containerRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
                setOpen(false);
            }
        };
        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);

    const selectedLabel = value ? options.find((opt) => opt.id === value)?.label ?? '' : '';

    return (
        <Root id={id}>
            <Label htmlFor={id ? `${id}-input` : undefined}>{label}</Label>
            <SelectContainer ref={containerRef}>
                <SelectInput
                    id={id ? `${id}-input` : undefined}
                    type="text"
                    value={selectedLabel}
                    readOnly
                    placeholder={placeholder}
                    onClick={() => setOpen((prev) => !prev)}
                    aria-haspopup="listbox"
                    aria-expanded={open}
                />
                <SelectIconWrapper>
                    <ChevronDownIcon />
                </SelectIconWrapper>
                <DropdownMenu $isOpen={open}>
                    {options.map((option) => (
                        <DropdownItem
                            key={option.id}
                            $isSelected={value === option.id}
                            onClick={() => {
                                onValueChange(option.id);
                                setOpen(false);
                            }}
                            role="option"
                            aria-selected={value === option.id}
                        >
                            {option.label}
                        </DropdownItem>
                    ))}
                </DropdownMenu>
            </SelectContainer>
        </Root>
    );
};

export default Select;
