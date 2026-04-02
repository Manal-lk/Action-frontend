import styled from "styled-components";
import { Box, Button, Flex, HStack, Input, InputGroup } from "@chakra-ui/react";

export const HeaderContainer = styled(Box)`
    background: var(--chakra-colors-header-bg, var(--colors-header-bg));
    border-bottom-width: 1px;
    border-bottom-color: var(--chakra-colors-header-border, var(--colors-header-border));
    box-shadow: var(--chakra-colors-header-shadow, 0px 1px 2px 0px rgba(0, 0, 0, 0.1));
    padding-inline: 50px;
    padding-block: 15px;
    position: sticky;
    top: 0;
    z-index: 40;
`;

export const HeaderContent = styled(Flex)`
    align-items: center;
    justify-content: space-between;
    gap: 113px;
`;

export const HeaderTitle = styled(Box)`
    font-size: 24px;
    font-weight: 600;
    color: var(--chakra-colors-header-title, var(--colors-header-title));
    white-space: nowrap;
    letter-spacing: -0.24px;
`;

export const RightSection = styled(Flex)`
    align-items: center;
    gap: 24px;
    justify-content: flex-end;
`;

export const SearchFilterGroup = styled(HStack)`
    gap: 12px;
`;

export const SearchContainer = styled(Box)`
    position: relative;
    width: 280px;
`;

export const SearchIconWrapper = styled(Box)`
    position: absolute;
    left: 14px;
    top: 50%;
    transform: translateY(-50%);
    pointer-events: none;
`;

export const SearchIconBox = styled(Box)`
    width: 20px;
    height: 20px;
    color: var(--chakra-colors-header-placeholderText, var(--colors-header-placeholderText));
`;

export const SearchInputGroup = styled(InputGroup)`
    flex: 1;
`;

export const SearchInput = styled(Input)`
    background: var(--chakra-colors-header-inputBg, var(--colors-header-inputBg));
    border-color: var(--chakra-colors-header-inputBorder, var(--colors-header-inputBorder));
    border-width: 1px;
    color: var(--chakra-colors-header-placeholderText, var(--colors-header-placeholderText));
    padding-left: 40px;
    height: 40px;
    border-radius: 8px;
    font-size: 16px;
    font-family: Poppins, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;

    &::placeholder {
        color: var(--chakra-colors-header-placeholderText, var(--colors-header-placeholderText));
    }

    &:focus {
        border-color: var(--chakra-colors-header-inputFocusBorder, var(--colors-header-inputFocusBorder));
        outline: none;
    }
`;

export const FilterButton = styled(Button)`
    border-color: var(--chakra-colors-header-secondaryButtonBorder, var(--colors-header-secondaryButtonBorder));
    border-width: 1px;
    background: var(--chakra-colors-header-secondaryButtonBg, var(--colors-header-secondaryButtonBg));
    color: var(--chakra-colors-header-secondaryButtonText, var(--colors-header-secondaryButtonText));
    border-radius: 8px;
    box-shadow: 0px 1px 2px 0px rgba(10, 13, 18, 0.05);
    height: 40px;
    width: 40px;
    min-width: 40px;
    padding-inline: 18px;
    padding-block: 10px;
    display: flex;
    align-items: center;
    justify-content: center;

    &:hover {
        opacity: 0.9;
    }
`;

export const FilterIconBox = styled(Box)`
    width: 20px;
    height: 20px;
`;

export const NewItemButton = styled(Button)`
    background: var(--chakra-colors-header-primaryButtonBg, var(--colors-header-primaryButtonBg));
    border-color: var(--chakra-colors-header-primaryButtonBg, var(--colors-header-primaryButtonBg));
    border-width: 1px;
    height: 40px;
    padding-inline: 18px;
    padding-block: 10px;
    border-radius: 8px;
    box-shadow: 0px 1px 2px 0px rgba(10, 13, 18, 0.05);
    font-size: 16px;
    font-weight: 500;
    display: flex;
    gap: 8px;
    align-items: center;
    color: white;

    &:hover {
        opacity: 0.9;
    }
`;

export const AddIconBox = styled(Box)`
    width: 24px;
    height: 24px;
`;

export const ShareIconBox = styled(Box)`
    width: 24px;
    height: 24px;
`;

export const NotificationButton = styled(Button)`
    background: var(--chakra-colors-header-inputBg, var(--colors-header-inputBg));
    height: 40px;
    width: 40px;
    min-width: 40px;
    padding-inline: 18px;
    padding-block: 10px;
    border-radius: 8px;
    display: flex;
    align-items: center;
    justify-content: center;

    &:hover {
        opacity: 0.9;
    }
`;

export const BellIconBox = styled(Box)`
    width: 17px;
    height: 19px;
    color: var(--chakra-colors-header-title, var(--colors-header-title));
`;


export const SelectWrapper = styled.div`
    position: relative;
    width: 100%;
`;

export const SelectInputWrapper = styled.div`
    position: relative;
    width: 100%;
`;

export const SelectInput = styled.input`
    min-width: 300px;
    width: 100%;
    height: 3em;
    padding: 0.8em 1em;
    padding-right: 3.2em;
    background: var(--chakra-colors-createWorkspace-inputBg);
    border: 1px solid var(--chakra-colors-createWorkspace-inputBorder);
    border-radius: 0.7em;
    font-family: 'Poppins', sans-serif;
    font-weight: 400;
    font-size: clamp(13px, 1.5vw, 14px);
    line-height: 1.4;
    letter-spacing: -0.01em;
    color: var(--chakra-colors-createWorkspace-inputText);
    outline: none;
    cursor: pointer;
    user-select: none;
    transition: border-color 0.2s ease;

    &::placeholder {
        color: var(--chakra-colors-createWorkspace-inputPlaceholder);
    }

    &:focus {
        border-color: var(--chakra-colors-createWorkspace-inputBorderFocus);
    }
`;

export const SelectIconWrapper = styled.div<{ $isOpen: boolean }>`
    position: absolute;
    right: 1em;
    top: 50%;
    transform: translateY(-50%) rotate(${(props) => (props.$isOpen ? '180deg' : '0deg')});
    width: 1.5em;
    height: 1.5em;
    display: flex;
    align-items: center;
    justify-content: center;
    pointer-events: none;
    color: var(--chakra-colors-createWorkspace-dropdownIconColor);

    svg {
        width: 100%;
        height: 100%;
    }
`;

export const DropdownMenu = styled.div<{ $isOpen: boolean }>`
    position: absolute;
    top: calc(100% + 4px);
    left: 0;
    width: 100%;
    max-height: 200px;
    overflow-y: auto;
    background: var(--chakra-colors-createWorkspace-inputBg);
    border: 1px solid var(--chakra-colors-createWorkspace-inputBorder);
    border-radius: 0.7em;
    box-shadow: 0px 4px 12px rgba(0, 0, 0, 0.1);
    z-index: 10;
    display: ${(props) => (props.$isOpen ? 'block' : 'none')};
`;

export const DropdownItem = styled.div`
    padding: 0.7em 1em;
    font-family: 'Poppins', sans-serif;
    font-weight: 400;
    font-size: clamp(13px, 1.5vw, 14px);
    color: var(--chakra-colors-createWorkspace-inputText);
    cursor: pointer;
    transition: background-color 0.2s ease;

    &:hover {
        background: var(--chakra-colors-createWorkspace-inputBorder);
    }

    &:first-child {
        border-radius: 0.7em 0.7em 0 0;
    }

    &:last-child {
        border-radius: 0 0 0.7em 0.7em;
    }
`;