import styled from 'styled-components';
import { Box } from '@chakra-ui/react';

export const SectionRoot = styled(Box)`
    display: flex;
    flex-direction: column;
    gap: var(--chakra-spacing-1, 4px);
    width: 100%;

    .chakra-combobox__positioner {
        --x: 0 !important;
    }

    /* Hide positioner and its border when combobox is closed (no line under input) */
    & [data-state="closed"] .chakra-combobox__positioner,
    & [data-state="closed"] [data-part="positioner"] {
        display: none !important;
        visibility: hidden !important;
        height: 0 !important;
        min-height: 0 !important;
        overflow: hidden !important;
        border: none !important;
        margin: 0 !important;
        padding: 0 !important;
    }
`;

export const LabelWrapper = styled(Box)`
    font-family: var(--chakra-fonts-heading);
    font-size: var(--chakra-fontSizes-sm);
    font-weight: 600;
    line-height: var(--chakra-lineHeights-sm);
    color: var(--chakra-colors-text-primary);

    & [data-part="label"] {
        font-size: inherit;
        font-weight: inherit;
        line-height: inherit;
        color: inherit;
        font-family: inherit;
    }
`;

export const InputAndListWrapper = styled(Box)`
    position: relative;
    width: 100%;

    & [data-part="positioner"] {
        left: 0 !important;
        right: auto !important;
    }
`;

export const ControlWrapper = styled(Box)`
    width: 100%;
    min-height: 40px;
    overflow-x: auto;
    overflow-y: auto;
    background: transparent;
    border: 1px solid var(--chakra-colors-filterDrawer-optionBorder);
    border-radius: 10px;
    transition: border-color 0.2s ease, box-shadow 0.2s ease;
    cursor: pointer;

    &:focus-within {
        border-color: var(--chakra-colors-brand-secondary);
        outline: none;
    }

    &:hover:not(:focus-within) {
        border-color: var(--chakra-colors-brand-secondary);
    }

    &::-webkit-scrollbar {
        height: 6px;
        width: 6px;
    }

    &::-webkit-scrollbar-track {
        background: transparent;
    }

    &::-webkit-scrollbar-thumb {
        background: var(--chakra-colors-border-strong);
        border-radius: var(--chakra-radii-sm);
    }

    & [data-part="control"] {
        display: flex;
        align-items: center;
        gap: var(--chakra-spacing-2, 8px);
        flex-wrap: wrap;
        min-width: min-content;
        min-height: 38px;
        padding: 6px 12px;
        border: none;
        background: transparent;
    }

    & [data-part="input"] {
        flex: 1;
        min-width: 0;
        height: auto;
        padding: 0;
        border: none;
        background: transparent;
        font-family: var(--chakra-fonts-body); 
        font-weight: 400;
        color: var(--chakra-colors-text-primary);
        outline: none;
        cursor: pointer;
        min-height: 20px;
        height: 20px;
    }

    & [data-part="input"]::placeholder {
        color: var(--chakra-colors-text-secondary);
        opacity: 0.6;
    }
`;

export const DropdownWrapper = styled(Box)`
    width: 100%;
    min-width: 100%;
    max-height: 240px;
    overflow-y: auto;
    background: var(--chakra-colors-bg-surface);
    border: 1px solid var(--chakra-colors-border-subtle);
    border-radius: var(--chakra-radii-md);
    box-shadow: var(--chakra-colors-dropdown-shadow);
    z-index: 10;

    &::-webkit-scrollbar {
        width: 6px;
    }

    &::-webkit-scrollbar-track {
        background: transparent;
    }

    &::-webkit-scrollbar-thumb {
        background: var(--chakra-colors-border-strong);
        border-radius: var(--chakra-radii-sm);
    }
`;

export const EmptyMessage = styled(Box)`
    padding: var(--chakra-spacing-3) var(--chakra-spacing-4);
    color: var(--chakra-colors-text-secondary);
    font-size: var(--chakra-fontSizes-sm);
    font-family: var(--chakra-fonts-body);
`;
