import styled from 'styled-components';

export const Root = styled.div`
    display: flex;
    flex-direction: column;
    gap: 4px;
    width: 100%;
`;

export const Label = styled.label`
    font-family: var(--chakra-fonts-heading);
    font-size: var(--chakra-fontSizes-sm);
    font-weight: 600;
    line-height: var(--chakra-lineHeights-sm);
    color: var(--chakra-colors-text-primary);
`;

export const SelectContainer = styled.div`
    position: relative;
    width: 100%;
    display: flex;
    align-items: center;
`;

export const SelectInput = styled.input`
    width: 100%;
    height: 40px;
    padding: 8px 14px;
    padding-right: 40px;
    font-family: var(--chakra-fonts-body);
    font-size: var(--chakra-fontSizes-sm);
    font-weight: 400;
    color: var(--chakra-colors-text-primary);
    background-color: white;
    border: 1px solid var(--chakra-colors-filterDrawer-optionBorder);
    border-radius: 10px;
    outline: none;
    cursor: pointer;
    user-select: none;
    transition: border-color 0.2s ease;

    &::placeholder {
        color: var(--chakra-colors-text-secondary);
    }

    &:focus {
        border-color: var(--chakra-colors-brand-secondary);
    }

    &:hover {
        border-color: var(--chakra-colors-brand-secondary);
    }
`;

export const SelectIconWrapper = styled.div`
    position: absolute;
    right: 14px;
    display: flex;
    align-items: center;
    justify-content: center;
    color: var(--chakra-colors-text-secondary);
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
    background-color: white;
    border: 1px solid var(--chakra-colors-filterDrawer-optionBorder);
    border-radius: var(--chakra-radii-md);
    box-shadow: var(--chakra-colors-dropdown-shadow);
    z-index: 10;
    max-height: 250px;
    overflow-y: auto;
    display: ${(props) => (props.$isOpen ? 'block' : 'none')};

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

export const DropdownItem = styled.div<{ $isSelected?: boolean }>`
    padding: 10px 12px;
    font-family: var(--chakra-fonts-body);
    font-size: var(--chakra-fontSizes-sm);
    font-weight: ${(props) => (props.$isSelected ? 600 : 400)};
    color: var(--chakra-colors-text-primary);
    cursor: pointer;
    transition: background-color 0.2s ease;
    background-color: ${(props) =>
        props.$isSelected
            ? 'var(--chakra-colors-bg-subtle)'
            : 'white'};

    &:hover {
        background-color: var(--chakra-colors-bg-subtle);
    }

    &:first-child {
        border-radius: var(--chakra-radii-md) var(--chakra-radii-md) 0 0;
    }

    &:last-child {
        border-radius: 0 0 var(--chakra-radii-md) var(--chakra-radii-md);
    }
`;
