import styled from 'styled-components';
import { Box, Button, Input, HStack, VStack } from '@chakra-ui/react';

/* Ensures dialog appears above the app header (header z-index: 40) */
export const DialogPortalLayer = styled(Box)`
    position: fixed;
    inset: 0;
    z-index: var(--chakra-zIndices-modal, 1400);
`;

export const DialogContainer = styled(Box)`
    position: relative;
    width: 95%;
    max-width: 750px;
    max-height: 90vh;
    background: var(--chakra-colors-shareDialog-dialogBg);
    border: 1px solid var(--chakra-colors-shareDialog-dialogBorder);
    border-radius: 24px;
    box-shadow: var(--chakra-colors-shareDialog-dialogShadow);
    overflow: hidden;
    display: flex;
    flex-direction: column;
`;

export const DialogContent = styled(VStack)`
    padding: 40px 70px;
    overflow-y: auto;
    overflow-x: hidden;
    gap: 24px !important;
    align-items: stretch;
    width: 100%;

    &::-webkit-scrollbar {
        width: 6px;
    }

    &::-webkit-scrollbar-track {
        background: transparent;
    }

    &::-webkit-scrollbar-thumb {
        background: var(--chakra-colors-shareDialog-scrollbarThumb);
        border-radius: var(--chakra-radii-sm);
    }
`;

export const DialogHeader = styled(Box)`
    display: flex;
    flex-direction: column;
    gap: 4px;
    position: relative;
    width: 100%;
    margin-bottom: 0;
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
    color: var(--chakra-colors-shareDialog-closeIcon);
    transition: color 0.2s ease;
    width: 24px;
    height: 24px;
    z-index: 10;

    &:hover {
        color: var(--chakra-colors-shareDialog-closeIconHover);
    }

    svg {
        width: 100%;
        height: 100%;
        color: currentColor;
    }
`;

export const DialogTitle = styled.h2`
    margin: 0;
    font-size: 24px;
    font-weight: 600;
    line-height: normal;
    letter-spacing: -0.24px;
    color: var(--chakra-colors-shareDialog-title);
    font-family: 'Poppins', sans-serif;
`;

export const DialogSubtitle = styled.p`
    margin: 0;
    font-size: 16px;
    font-weight: 400;
    line-height: 20px;
    letter-spacing: -0.16px;
    color: var(--chakra-colors-shareDialog-subtitle);
    font-family: 'Poppins', sans-serif;
`;

export const InvitationSection = styled(Box)`
    display: flex;
    flex-direction: column;
    gap: 4px;
    width: 100%;

    .chakra-combobox__positioner {
    --x: 0 !important;
    }
`;

export const EmailLabel = styled.label`
    font-size: 12px;
    font-weight: 500;
    line-height: 18px;
    color: var(--chakra-colors-shareDialog-emailLabel);
    font-family: 'Poppins', sans-serif;
`;

export const ComboboxLabelWrapper = styled(Box)`
    font-size: 12px;
    font-weight: 500;
    line-height: 18px;
    color: var(--chakra-colors-shareDialog-emailLabel);
    font-family: 'Poppins', sans-serif;

    & [data-part="label"] {
        font-size: inherit;
        font-weight: inherit;
        line-height: inherit;
        color: inherit;
        font-family: inherit;
    }
`;

export const InputWrapper = styled(HStack)`
    width: 100%;
    gap: 12px;
    align-items: flex-start !important;
    position: relative;
`;

export const ComboboxInputWrapper = styled(Box)`
    flex: 1;
    min-width: 0;
`;

export const ShareButton = styled(Button)`
    margin-top: 30px !important;
    background: var(--chakra-colors-shareDialog-shareButtonBg) !important;
    color: var(--chakra-colors-shareDialog-shareButtonText) !important;
    border-radius: 8px !important;
    padding: 8px 16px !important;
    font-size: 14px !important;
    font-weight: 500 !important;
    line-height: normal !important;
    letter-spacing: -0.14px !important;
    text-transform: lowercase !important;
    flex-shrink: 0;
    box-shadow: var(--chakra-colors-shareDialog-shareButtonShadow) !important;
    height: 40px !important;
    min-height: 40px !important;
    font-family: 'Poppins', sans-serif;
    transition: all 0.2s ease;

    &:hover:not(:disabled) {
        background: var(--chakra-colors-shareDialog-shareButtonBg) !important;
        opacity: 0.9;
        transform: translateY(-1px);
    }

    &:active:not(:disabled) {
        transform: translateY(0);
        opacity: 0.95;
    }
`;

export const TabsContainer = styled(Box)`
    width: 100%;

    /* Custom styling for pill-style tabs */
    [data-part="list"] {
        display: flex;
        gap: 0;
        background: white;
        border: 1px solid var(--chakra-colors-shareDialog-dialogBorder);
        border-radius: 8px;
        padding: 4px;
        margin-top: 0;
        margin-bottom: 15px;
    }

    /* Content area background */
    [data-part="content"] {
        background:  var(--chakra-colors-nav-bg);
        border: 1px solid var(--chakra-colors-brand-primarySubtle);
        border-radius: 8px;
        padding: 16px;
        margin-top: 0;
        min-height: 200px;
    }

    /* Pill-style trigger - target only triggers inside list */
    [data-part="list"] > [data-part="trigger"] {
        flex: 1;
        padding: 8px 16px;
        border-radius: 6px;
        font-size: 14px;
        font-weight: 500;
        font-family: 'Poppins', sans-serif;
        transition: all 0.2s ease;
        cursor: pointer;
        position: relative;
    }

    [data-part="list"] > [data-part="trigger"][data-state="active"] {
        background: var(--chakra-colors-brand-secondary) !important;
        color: white !important;
        font-weight: 500 !important;
        z-index: 1;
    }

    [data-part="list"] > [data-part="trigger"][data-state="active"]:hover {
        background: var(--chakra-colors-brand-secondary) !important;
        opacity: 0.9;
    }

    [data-part="list"] > [data-part="trigger"][data-state="active"]:active {
        background: var(--chakra-colors-brand-secondary) !important;
        opacity: 0.95;
    }

    [data-part="list"] > [data-part="trigger"][data-state="inactive"] {
        background: transparent !important;
        color: var(--chakra-colors-shareDialog-tabInactiveText) !important;
        border: 1px solid transparent !important;
        font-weight: 500 !important;
    }

    [data-part="list"] > [data-part="trigger"][data-state="inactive"]:hover {
        background: var(--chakra-colors-shareDialog-tabInactiveHoverBg) !important;
    }

    [data-part="list"] > [data-part="trigger"][data-state="inactive"]:active {
        background: var(--chakra-colors-shareDialog-tabInactiveActiveBg) !important;
    }

    /* Indicator for pill animation */
    [data-part="indicator"] {
        background: var(--chakra-colors-brand-secondary) !important;
        border-radius: 6px;
        transition: all 0.2s ease;
    }
`;

/* Wrapper so dropdown position is fixed to combobox left, not to scrolled tags */
export const ComboboxInputAndListWrapper = styled(Box)`
    position: relative;
    width: 100%;
    flex: 1;
    min-width: 0;

    /* Fix dropdown list to left edge of combobox; ignore scroll position of tags */
    & [data-part="positioner"] {
        left: 0 !important;
        right: auto !important;
    }
`;

/* Combobox empty state when no items match or all are selected */
export const ComboboxEmptyMessage = styled(Box)`
    padding: var(--chakra-spacing-3) var(--chakra-spacing-4);
    color: var(--chakra-colors-shareDialog-subtitle);
    font-size: var(--chakra-fontSizes-sm);
    font-family: var(--chakra-fonts-body);
`;

/* Combobox dropdown: fixed width so list does not expand/shrink with input */
export const ComboboxDropdownWrapper = styled(Box)`
    width: 475px;
    min-width: 475px;
    max-width: 475px;
    z-index: 1000;
`;

/* Combobox multiple: wrapper for control (tags + input), same look as email input */
export const ComboboxControlWrapper = styled(Box)`
    flex: 1;
    min-width: 0;
    height: 40px;
    min-height: 40px;
    max-height: 40px;
    background: var(--chakra-colors-shareDialog-inputBg);
    border: 1px solid var(--chakra-colors-shareDialog-inputBorder);
    border-radius: 8px;
    transition: border-color 0.2s ease, box-shadow 0.2s ease;
    overflow-x: auto;
    overflow-y: hidden;
    cursor: text; 

    &:focus-within {
        border-color: var(--chakra-colors-shareDialog-inputBorderFocus);
        outline: none; 
    }

    &:hover:not(:focus-within) {
        border-color: var(--chakra-colors-shareDialog-inputBorderFocus);
    }

    &::-webkit-scrollbar {
        height: 6px;
    }

    &::-webkit-scrollbar-track {
        background: var(--chakra-colors-shareDialog-scrollbarTrack);
        border-radius: var(--chakra-radii-sm);
        margin: 0 var(--chakra-spacing-1);
    }

    &::-webkit-scrollbar-thumb {
        background: var(--chakra-colors-shareDialog-scrollbarThumb);
        border-radius: var(--chakra-radii-sm);
    }

    &::-webkit-scrollbar-thumb:hover {
        background: var(--chakra-colors-shareDialog-scrollbarThumbHover);
    }

    /* Style the Combobox.Control to display tags inline */
    & [data-part="control"] {
        display: inline-flex;
        flex-wrap: nowrap;
        align-items: center;
        gap: 8px;
        min-width: 100%;
        height: 38px;
        padding: 0 12px;
        border: none;
        background: transparent;
    }

    /* Style the input */
    & [data-part="input"] {
        flex: 1 1 auto;
        min-width: 100px;
        height: 28px;
        padding: 0;
        border: none;
        background: transparent;
        font-size: 14px;
        font-weight: 400;
        color: var(--chakra-colors-shareDialog-inputText);
        font-family: 'Poppins', sans-serif;
        outline: none;
        caret-color: var(--chakra-colors-shareDialog-inputText);
        cursor: text;
    }

    & [data-part="input"]:focus {
        outline: none;
    }

    & [data-part="input"]::placeholder {
        color: var(--chakra-colors-shareDialog-inputPlaceholder);
        opacity: 1;
    }

    /* Style the indicator group (dropdown trigger) */
    & [data-part="indicator-group"] {
        flex-shrink: 0;
        display: flex;
        align-items: center;
    }

    & [data-part="trigger"] {
        background: transparent;
        border: none;
        padding: 0;
        cursor: pointer;
        color: var(--chakra-colors-shareDialog-inputPlaceholder);
    }

    /* Style the tags to show full names - no ellipsis */
    & [data-scope="tag"],
    & .chakra-tag,
    & [class*="tag"] {
        flex-shrink: 0 !important;
        white-space: nowrap !important;
        max-width: none !important;
        overflow: visible !important;
    }

    & [data-scope="tag"] [data-part="label"],
    & [data-scope="tag"] span,
    & .chakra-tag span,
    & .chakra-tag__label {
        max-width: none !important;
        overflow: visible !important;
        text-overflow: clip !important;
        white-space: nowrap !important;
    }
`;

export const ComboboxTagsWrap = styled(Box)`
    display: flex;
    flex-wrap: nowrap;
    align-items: center;
    gap: 8px;
    flex-shrink: 0;

    & > * {
        white-space: nowrap;
        max-width: none;
    }
`;

/* Email input: whole input scrolls horizontally, tags show full names (legacy) */
export const EmailInputContainer = styled(Box)`
    flex: 1;
    min-width: 0;
    padding: 6px 12px;
    min-height: 40px;
    background: var(--chakra-colors-shareDialog-inputBg);
    border: 1px solid var(--chakra-colors-shareDialog-inputBorder);
    border-radius: 8px;
    transition: border-color 0.2s ease, box-shadow 0.2s ease;
    overflow-x: auto;
    overflow-y: hidden;
    scrollbar-width: thin;

    &:focus-within {
        border-color: var(--chakra-colors-shareDialog-inputBorderFocus);
        outline: none;
        box-shadow: 0 0 0 3px var(--chakra-colors-shareDialog-inputFocusRing);
    }

    &:hover:not(:focus-within) {
        border-color: var(--chakra-colors-shareDialog-inputBorderFocus);
    }

    &::-webkit-scrollbar {
        height: 6px;
    }

    &::-webkit-scrollbar-track {
        background: var(--chakra-colors-shareDialog-scrollbarTrack);
        border-radius: var(--chakra-radii-sm);
        margin: 0 var(--chakra-spacing-1);
    }

    &::-webkit-scrollbar-thumb {
        background: var(--chakra-colors-shareDialog-scrollbarThumb);
        border-radius: var(--chakra-radii-sm);
    }

    &::-webkit-scrollbar-thumb:hover {
        background: var(--chakra-colors-shareDialog-scrollbarThumbHover);
    }

    & [data-part="close-trigger"],
    & [data-part="closeTrigger"],
    & .chakra-tag__closeTrigger {
        cursor: pointer;
    }
`;

/* Inner row: tags + input, grows with content so container scrolls */
export const EmailInputScrollRow = styled(Box)`
    display: inline-flex;
    align-items: center;
    gap: 8px;
    min-width: 100%;
    height: 28px;
`;

export const TagsWrap = styled(Box)`
    display: flex;
    flex-wrap: nowrap;
    align-items: center;
    gap: 8px;
    flex-shrink: 0;

    /* Tags show full text, no truncation */
    & > * {
        white-space: nowrap;
        max-width: none;
    }
`;

export const EmailInputField = styled.input`
    flex: 1;
    min-width: 120px;
    height: 28px;
    padding: 0 4px;
    border: none;
    background: transparent;
    font-size: 14px;
    font-weight: 400;
    color: var(--chakra-colors-shareDialog-inputText);
    font-family: 'Poppins', sans-serif;
    outline: none;
    box-sizing: border-box;

    &::placeholder {
        color: var(--chakra-colors-shareDialog-inputPlaceholder);
        font-weight: 400;
        opacity: 1;
    }
`;

export const MembersList = styled(VStack)`
    width: 100%;
    gap: var(--chakra-spacing-3);
    max-height: var(--chakra-sizes-75);
    overflow-y: auto;
    align-items: stretch;
    margin-top: 0;
    padding-right: var(--chakra-spacing-1);

    &::-webkit-scrollbar {
        width: var(--chakra-spacing-2);
    }

    &::-webkit-scrollbar-track {
        background: transparent;
    }

    &::-webkit-scrollbar-thumb {
        background: var(--chakra-colors-dropdown-scrollbarThumb);
        border-radius: var(--chakra-radii-sm);
    }
`;

export const MemberRow = styled(HStack)`
    width: 100%;
    align-items: center;
    justify-content: space-between;
    gap: var(--chakra-spacing-3);
`;

export const AvatarRoot = styled(Box)<{ $isPlaceholder?: boolean }>`
    width: var(--chakra-sizes-11);
    height: var(--chakra-sizes-11);
    flex-shrink: 0;
    border-radius: var(--chakra-radii-full);
    background: ${(p) =>
        p.$isPlaceholder ? 'transparent' : 'var(--chakra-colors-shareDialog-avatarBg)'};
    border: ${(p) =>
        p.$isPlaceholder
            ? '2px dashed var(--chakra-colors-shareDialog-avatarPlaceholderBorder)'
            : 'none'};
    display: flex;
    align-items: center;
    justify-content: center;
    overflow: hidden;

    & [data-scope="avatar"] {
        width: 100% !important;
        height: 100% !important;
        min-width: 0;
        background: transparent !important;
        border: none !important;
    }

    & [data-part="fallback"] {
        display: flex;
        align-items: center;
        justify-content: center;
        width: 100%;
        height: 100%;
        color: var(--chakra-colors-shareDialog-avatarFallbackText);
        font-size: var(--chakra-fontSizes-sm);
        font-weight: var(--chakra-fontWeights-semibold);
        font-family: var(--chakra-fonts-body);
    }

    & [data-part="icon"] {
        color: var(--chakra-colors-shareDialog-avatarPlaceholderIcon);
        width: var(--chakra-sizes-5);
        height: var(--chakra-sizes-5);
    }
`;

export const MemberItem = styled(Box)`
    width: 100%;
    padding: var(--chakra-spacing-4) var(--chakra-spacing-5);
    background: var(--chakra-colors-shareDialog-memberCardBg);
    border-radius: var(--chakra-radii-md);
    border: 1px solid var(--chakra-colors-shareDialog-memberCardBorder);
    box-shadow: var(--chakra-colors-shareDialog-memberCardShadow);
    transition: all 0.2s ease;

    &:hover {
        border-color: var(--chakra-colors-shareDialog-memberCardBorderHover);
        box-shadow: var(--chakra-colors-shareDialog-memberCardShadowHover);
    }
`;

/* Wrapper for avatar + name + email; opacity when pending (placeholder) */
export const MemberAvatarAndInfo = styled.div<{ $isPlaceholder?: boolean }>`
    display: flex;
    align-items: center;
    gap: var(--chakra-spacing-3);
    flex: 1;
    min-width: 0;

    ${({ $isPlaceholder }) => $isPlaceholder && 'opacity: 0.6;'}
`;

export const MemberInfo = styled(VStack)`
    align-items: flex-start;
    gap: 0 !important;
    flex: 1;
    min-width: 0; /* Allow text truncation */
    overflow: hidden;
    justify-content: center;
`;

export const MemberName = styled.p`
    margin: 0;
    font-size: 14px;
    font-weight: var(--chakra-fontWeights-semibold);
    line-height: 1.5;
    color: var(--chakra-colors-shareDialog-memberName);
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
    width: 100%;
`;

export const MemberEmail = styled.p`
    margin: 0;
    font-size: 14px;
    font-weight: var(--chakra-fontWeights-regular);
    line-height: 1.5;
    color: var(--chakra-colors-shareDialog-memberEmail);
    font-family: var(--chakra-fonts-body);
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
    width: 100%;
`;

export const RoleMenuTrigger = styled(Button)`
    background: transparent !important;
    border: none !important;
    border-radius: 0 !important;
    padding: 0 !important;
    font-size: var(--chakra-fontSizes-sm) !important;
    font-weight: var(--chakra-fontWeights-medium) !important;
    color: var(--chakra-colors-shareDialog-roleMenuText) !important;
    height: auto !important;
    min-height: auto !important;
    flex-shrink: 0;
    display: flex;
    align-items: center;
    gap: var(--chakra-spacing-3);
    font-family: var(--chakra-fonts-body);
    transition: all 0.2s ease;
    white-space: nowrap;
    cursor: pointer;
    line-height: 1.5;
    justify-content: flex-end;

    svg {
        color: var(--chakra-colors-shareDialog-roleMenuIcon);
        flex-shrink: 0;
    }
`;

export const RoleMenuText = styled.span`
    font-size: 14px;
    font-weight: var(--chakra-fontWeights-medium);
    color: var(--chakra-colors-shareDialog-roleMenuText);
    font-family: var(--chakra-fonts-body);
    line-height: 1.5;
`;

/* Wrapper so menu dropdown appears above dialog (zIndex.modal = 1400) */
export const MemberMenuPositionerWrapper = styled(Box)`
    position: relative;
    z-index: var(--chakra-zIndices-popover, 1500);
`;

/* Member actions menu (Figma 492-841): content, items, separator, destructive */
export const MemberMenuContent = styled(Box)`
    background: var(--chakra-colors-shareDialog-memberMenuContentBg);
    border: 1px solid var(--chakra-colors-shareDialog-memberMenuContentBorder);
    border-radius: var(--chakra-radii-md);
    box-shadow: var(--chakra-colors-shareDialog-memberMenuContentShadow);
    padding: var(--chakra-spacing-1);
    min-width: var(--chakra-sizes-40);

    & .chakra-menu__itemText {
        font-size: 14px;
    }

    /* Radio items: default text color; only the checked one gets selected color */
    & [data-part="radio-item"] {
        display: flex;
        align-items: center;
        justify-content: space-between;
        color: var(--chakra-colors-shareDialog-memberMenuItemText);
    }

    & [data-part="radio-item"][data-state="checked"] {
        color: var(--chakra-colors-shareDialog-memberMenuSelectedItemText);
    }

    /* Hide indicator on radio items unless selected */
    & [data-part="radio-item"] .chakra-menu__itemIndicator,
    & [data-part="radio-item"] [data-part="item-indicator"],
    & [data-part="radio-item"] [data-part="indicator"] {
        visibility: hidden;
    }

    & [data-part="radio-item"][data-state="checked"] .chakra-menu__itemIndicator,
    & [data-part="radio-item"][data-state="checked"] [data-part="item-indicator"],
    & [data-part="radio-item"][data-state="checked"] [data-part="indicator"] {
        visibility: visible;
        color: var(--chakra-colors-shareDialog-memberMenuSelectedItemIcon);
    }

    & .chakra-menu__itemIndicator,
    & [data-part="item-indicator"],
    & [data-part="indicator"] {
        position: absolute;
        inset-inline-start: auto;
        inset-inline-end: var(--chakra-spacing-2, 8px);
        transform: translateY(-50%);
        top: 50%;
    }

    & [data-part="item"] {
        color: var(--chakra-colors-shareDialog-memberMenuItemText);
        font-size: 14px;
        font-weight: var(--chakra-fontWeights-regular);
        font-family: var(--chakra-fonts-body);
        padding: var(--chakra-spacing-2) var(--chakra-spacing-3);
        border-radius: var(--chakra-radii-sm);
    }

    & [data-part="item"]:hover {
        background: var(--chakra-colors-shareDialog-memberItemBg);
    }

    & [data-part="item"][data-highlighted] {
        background: var(--chakra-colors-shareDialog-memberItemBg);
    }

    & [data-part="item"][data-state="checked"] {
        color: var(--chakra-colors-shareDialog-memberMenuSelectedItemText);
    }

    & [data-part="separator"] {
        border-color: var(--chakra-colors-shareDialog-memberMenuSeparatorBorder);
        margin: var(--chakra-spacing-1) 0;
    }
`;

export const MemberMenuDestructiveItem = styled(Box)`
    & [data-part="item"] {
        color: var(--chakra-colors-shareDialog-memberMenuDestructiveItemText) !important;
    }
`;

export const ClipboardSection = styled(Box)`
    width: 100%; 
    margin-top: 0; 
`;

export const ClipboardContainer = styled(Box)`
    display: flex;
    align-items: center; 
    border: 1px solid var(--chakra-colors-shareDialog-clipboardInputBorder);
    border-radius: 8px;
    padding: 0;
    overflow: hidden;
    gap: 0;
`;

export const ClipboardInput = styled(Input)`
    background: transparent !important;
    border: none !important;
    border-radius: 0 !important;
    color: var(--chakra-colors-shareDialog-clipboardInputText) !important;
    flex: 1;
    padding: 8px 12px !important;
    font-size: 14px !important;

    &:focus {
        outline: none;
        box-shadow: none;
    }
`;

export const CopyLinkButton = styled(Button)`
    background: var(--chakra-colors-shareDialog-copyLinkButtonBg) !important;
    color: var(--chakra-colors-shareDialog-copyLinkButtonText) !important;
    border-left: 1px solid var(--chakra-colors-shareDialog-clipboardInputBorder) !important;
    padding: 7px 12px !important;
    font-size: 14px !important;
    flex-shrink: 0;
    display: flex;
    align-items: center;
    gap: 6px;
    height: auto !important;
    min-height: auto !important;
    transition: all 0.2s ease;
    border-radius: 8px !important;
    margin-right: 3px;


    &:hover:not(:disabled) {
        background: var(--chakra-colors-shareDialog-copyLinkButtonBg) !important;
        opacity: 0.9;
    }

    &:active:not(:disabled) {
        opacity: 0.95;
    }
`;

export const CopyLinkIcon = styled(Box)`
    display: flex;
    align-items: center;
    justify-content: center;

    svg {
        width: 16px;
        height: 16px;
        color: var(--chakra-colors-shareDialog-copyLinkIcon);
    }
`;
