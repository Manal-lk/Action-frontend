import { chakra } from "@chakra-ui/react";
import { MentionsInput } from "react-mentions";
import styled from "styled-components";

// ===========================
// DIALOG CONTAINER LAYERS
// ===========================

export const DialogOverlay = chakra("div", {
  base: {
    position: "fixed",
    inset: 0,
    bg: "overlay.bg",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    zIndex: 1000,
  },
});

export const DialogOuterContainer = chakra("div", {
  base: {
    bg: "updateAction.containerOuterBg",
    borderRadius: "30px",
    border: "1px solid",
    borderColor: "updateAction.containerBorder",
    p: "5px",
    maxW: "700px",
    w: "full",
    mx: 4,
  },
});

export const DialogMiddleContainer = chakra("div", {
  base: {
    bg: "updateAction.containerMiddleBg",
    borderRadius: "25px",
    border: "1px solid",
    borderColor: "updateAction.containerBorder",
    p: "8px",
  },
});

export const DialogInnerContainer = chakra("div", {
  base: {
    bg: "white",
    borderRadius: "16px",
    border: "1px solid",
    borderColor: "updateAction.containerBorder",
    display: "flex",
    flexDirection: "column",
    gap: "12px",
    pt: "17px",
    px: "1px",
    pb: "90px", // Space for footer
    position: "relative",
    maxH: "90vh",
    maxW: "700px",
    w: "full",
    mx: 4,
    overflow: "hidden",
    boxShadow: "0px 4px 12px rgba(18, 18, 113, 0.1)",
    _dark: {
      bg: "updateAction.containerInnerBg",
      boxShadow: "0px 4px 12px rgba(0, 0, 0, 0.3)",
    },
  },
});

export const DialogScrollContent = chakra("div", {
  base: {
    overflowY: "visible",
    px: "43px",
    display: "flex",
    flexDirection: "column",
    gap: "12px",
    pb: "12px",
    "&::-webkit-scrollbar": {
      width: "6px",
    },
    "&::-webkit-scrollbar-track": {
      bg: "transparent",
    },
    "&::-webkit-scrollbar-thumb": {
      bg: "updateAction.metadataFieldBorder",
      borderRadius: "3px",
    },
  },
});

// ===========================
// HEADER SECTION
// ===========================

export const HeaderContainer = chakra("div", {
  base: {
    px: "43px",
    display: "flex",
    flexDirection: "column",
    gap: "12px",
  },
});

export const HeaderTopRow = chakra("div", {
  base: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    w: "full",
  },
});

export const TitleInput = chakra("input", {
  base: {
    bg: "updateAction.titleInputBg",
    border: "1px solid",
    borderColor: "updateAction.titleInputBorder",
    borderRadius: "6px",
    px: "14px",
    py: "4px",
    fontSize: "xl",
    lineHeight: "30px",
    color: "updateAction.titleInputText",
    fontFamily: "display",
    fontWeight: "regular",
    letterSpacing: "-0.2px",
    outline: "none",
    _placeholder: {
      color: "updateAction.titleInputPlaceholder",
    },
    _focus: {
      borderColor: "brand.secondary",
    },
  },
});

export const HeaderRightGroup = chakra("div", {
  base: {
    display: "flex",
    alignItems: "center",
    gap: "20px",
  },
});

export const DatePickerButton = chakra("button", {
  base: {
    display: "flex",
    alignItems: "center",
    gap: "6px",
    border: "1px solid",
    borderColor: "updateAction.metadataFieldBorder",
    borderRadius: "6px",
    px: "12px",
    h: "24px",
    fontSize: "m",
    fontFamily: "display",
    fontWeight: "medium",
    color: "updateAction.dateText",
    _hover: {
      borderColor: "updateAction.metadataFieldBorderHover",
    },
  },
});

export const CloseButton = chakra("button", {
  base: {
    w: "19px",
    h: "20px",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    color: "updateAction.closeIcon",
    cursor: "pointer",
    _hover: {
      color: "updateAction.closeIconHover",
    },
  },
});

// ===========================
// METADATA ROW (Status, Priority, etc.)
// ===========================

export const MetadataRow = chakra("div", {
  base: {
    display: "flex",
    flexDirection: "column",
    gap: "8px",
    pl: "14px",
  },
});

export const MetadataTopRow = chakra("div", {
  base: {
    display: "flex",
    alignItems: "center",
    gap: "6px",
    flexWrap: "wrap",
  },
});

export const MetadataBottomRow = chakra("div", {
  base: {
    display: "flex",
    alignItems: "center",
    gap: "4px",
  },
});

export const StatusBadge = chakra("div", {
  base: {
    display: "flex",
    alignItems: "center",
    gap: "4px",
    bg: "updateAction.statusBadgeBg",
    borderRadius: "6px",
    px: "8px",
    h: "24px",
  },
});

export const StatusDot = chakra("div", {
  base: {
    w: "8px",
    h: "8px",
    borderRadius: "full",
    bg: "updateAction.statusBadgeDot",
  },
});

export const StatusText = chakra("span", {
  base: {
    fontSize: "m",
    fontFamily: "display",
    fontWeight: "medium",
    color: "updateAction.statusBadgeText",
    lineHeight: "16.5px",
  },
});

export const MetadataFieldButton = chakra("button", {
  base: {
    display: "flex",
    alignItems: "center",
    gap: "6px",
    border: "1px solid",
    borderColor: "updateAction.metadataFieldBorder",
    borderRadius: "6px",
    px: "12px",
    h: "24px",
    fontSize: "m",
    fontFamily: "display",
    fontWeight: "medium",
    color: "updateAction.metadataFieldText",
    lineHeight: "16.5px",
    _hover: {
      borderColor: "updateAction.metadataFieldBorderHover",
    },
  },
});

export const MetadataIcon = chakra("div", {
  base: {
    w: "16px",
    h: "16px",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    color: "updateAction.metadataFieldIcon",
    "& svg": {
      w: "full",
      h: "full",
    },
  },
});

// ===========================
// DESCRIPTION SECTION
// ===========================

export const DescriptionContainer = chakra("div", {
  base: {
    display: "flex",
    flexDirection: "column",
    gap: "4px",
  },
});

export const DescriptionLabel = chakra("p", {
  base: {
    fontSize: "m",
    fontFamily: "display",
    fontWeight: "medium",
    color: "updateAction.descriptionLabel",
    lineHeight: "18px",
  },
});

export const DescriptionBox = chakra("div", {
  base: {
    bg: "updateAction.descriptionContainerBg",
    border: "1px solid",
    borderColor: "updateAction.descriptionContainerBorder",
    borderRadius: "10px",
    display: "flex",
    flexDirection: "column",
  },
});

export const DescriptionToolbar = chakra("div", {
  base: {
    bg: "updateAction.toolbarBg",
    borderBottom: "1px solid",
    borderColor: "updateAction.toolbarBorder",
    px: "15px",
    py: "9px",
    h: "38px",
    display: "flex",
    alignItems: "center",
    gap: "24.96px",
  },
});

export const ToolbarIconButton = chakra("button", {
  base: {
    w: "22.19px",
    h: "22.19px",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    borderRadius: "4px",
    color: "updateAction.toolbarIconButton",
    _hover: {
      color: "updateAction.toolbarIconButtonHover",
      bg: "updateAction.metadataFieldBorder",
    },
    "& svg": {
      w: "16px",
      h: "16px",
    },
  },
});

export const ToolbarDivider = chakra("div", {
  base: {
    w: "0.693px",
    h: "13.869px",
    bg: "updateAction.toolbarDivider",
  },
});

export const DescriptionTextarea = chakra("textarea", {
  base: {
    bg: "updateAction.descriptionTextBg",
    color: "updateAction.descriptionText",
    fontSize: "sm",
    fontFamily: "display",
    fontWeight: "regular",
    lineHeight: "normal",
    letterSpacing: "-0.1504px",
    px: "15px",
    py: "15px",
    h: "92px",
    border: "none",
    outline: "none",
    resize: "none",
    _placeholder: {
      color: "updateAction.descriptionPlaceholder",
    },
  },
});

// ===========================
// TAB NAVIGATION
// ===========================

export const TabContainer = chakra("div", {
  base: {
    bg: "updateAction.tabContainerBg",
    border: "1px solid",
    borderColor: "updateAction.tabContainerBorder",
    borderRadius: "10px",
    p: "5px",
    h: "43px",
    display: "flex",
    gap: "6px",
  },
});

export const TabButton = chakra("button", {
  base: {
    flex: 1,
    px: "40px",
    py: "7px",
    borderRadius: "8px",
    fontSize: "13px",
    fontFamily: "display",
    fontWeight: "medium",
    lineHeight: "19.5px",
    textAlign: "center",
    transition: "all 0.2s",
    whiteSpace: "nowrap",
    _disabled: {
      opacity: 0.5,
      cursor: "not-allowed",
      _hover: {
        bg: "updateAction.tabInactiveBg",
      },
    },
  },
  variants: {
    active: {
      true: {
        bg: "updateAction.tabActiveBg",
        color: "updateAction.tabActiveText",
      },
      false: {
        bg: "updateAction.tabInactiveBg",
        color: "updateAction.tabInactiveText",
        _hover: {
          bg: "updateAction.tabInactiveHoverBg",
        },
      },
    },
  },
});

// ===========================
// CHECKLIST SECTION
// ===========================

export const ChecklistContainer = chakra("div", {
  base: {
    bg: "updateAction.containerInnerBg",
    border: "1px solid",
    borderColor: "updateAction.containerInnerBg",
    borderRadius: "10px",
    px: "0px",
    py: "11px",
    display: "flex",
    flexDirection: "column",
    gap: "6px",
  },
});

export const ChecklistHeader = chakra("div", {
  base: {
    display: "flex",
    alignItems: "center",
  },
});

export const ChecklistLabel = chakra("p", {
  base: {
    fontSize: "m",
    fontFamily: "display",
    fontWeight: "medium",
    color: "updateAction.checklistLabel",
    lineHeight: "18px",
  },
});

export const ChecklistItems = chakra("div", {
  base: {
    display: "flex",
    flexDirection: "column",
    gap: "8px",
  },
});

export const AddItemButton = chakra("button", {
  base: {
    display: "flex",
    alignItems: "center",
    gap: "8px",
    border: "1px solid",
    borderColor: "updateAction.checklistAddItemBorder",
    borderRadius: "6px",
    px: "7px",
    py: "8px",
    minH: "31.5px",
    bg: "transparent",
    cursor: "pointer",
    w: "full",
    maxW: "594px",
    _hover: {
      borderColor: "updateAction.metadataFieldBorderHover",
    },
  },
});

export const AddItemIcon = chakra("div", {
  base: {
    w: "14px",
    h: "14px",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    color: "updateAction.checklistAddItemIcon",
    "& svg": {
      w: "full",
      h: "full",
    },
  },
});

export const AddItemText = chakra("span", {
  base: {
    fontSize: "13px",
    fontFamily: "display",
    fontWeight: "regular",
    color: "updateAction.checklistAddItemText",
    lineHeight: "19.5px",
  },
});

export const ChecklistItem = chakra("div", {
  base: {
    display: "flex",
    alignItems: "center",
    gap: "8px",
    borderRadius: "6px",
    pl: "6px",
    pr: "34px",
    minH: "32px",
    py: "6px",
    w: "full",
    maxW: "594px",
  },
});

export const ChecklistCheckbox = chakra("button", {
  base: {
    w: "16px",
    h: "16px",
    bg: "updateAction.checklistCheckboxBg",
    border: "2px solid",
    borderColor: "updateAction.checklistCheckboxBorder",
    borderRadius: "4px",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    cursor: "pointer",
    _hover: {
      borderColor: "brand.secondary",
    },
  },
  variants: {
    checked: {
      true: {
        bg: "updateAction.checklistCheckboxCheckedBg",
        borderColor: "updateAction.checklistCheckboxCheckedBorder",
      },
    },
  },
});

export const ChecklistItemText = chakra("p", {
  base: {
    flex: 1,
    fontSize: "13px",
    fontFamily: "display",
    fontWeight: "regular",
    color: "updateAction.checklistItemText",
    lineHeight: "19.5px",
    wordBreak: "break-word",
  },
});

// ===========================
// FOOTER
// ===========================

export const DialogFooter = chakra("div", {
  base: {
    position: "absolute",
    bottom: "-1px",
    left: 0,
    w: "680px",
    h: "81px",
    bg: "updateAction.footerBg",
    borderTop: "1px solid",
    borderColor: "updateAction.footerBorder",
    display: "flex",
    alignItems: "center",
    gap: "16px",
    px: "43px",
    pt: "1px",
  },
});

export const CancelButton = chakra("button", {
  base: {
    flex: 1,
    h: "40px",
    bg: "updateAction.cancelButtonBg",
    border: "1px solid",
    borderColor: "updateAction.cancelButtonBorder",
    borderRadius: "8px",
    fontSize: "sm",
    fontFamily: "display",
    fontWeight: "medium",
    color: "updateAction.cancelButtonText",
    lineHeight: "21px",
    textAlign: "center",
    cursor: "pointer",
    _hover: {
      bg: "updateAction.cancelButtonHoverBg",
    },
  },
});

export const SaveButton = chakra("button", {
  base: {
    flex: 1,
    h: "40px",
    bg: "updateAction.saveButtonBg",
    borderRadius: "8px",
    fontSize: "sm",
    fontFamily: "display",
    fontWeight: "medium",
    color: "updateAction.saveButtonText",
    lineHeight: "21px",
    textAlign: "center",
    cursor: "pointer",
    boxShadow: "updateAction.saveButtonShadow",
    _hover: {
      bg: "updateAction.saveButtonBgHover",
    },
  },
});

// ===========================
// MENTIONS TEXTAREA
// ===========================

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
    z-index: 0;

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
    cursor: pointer;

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
      background-color: var(--chakra-colors-updateAction-descriptionTextBorder);
      color: var(--chakra-colors-brand-primary);
    }
  }
`;

// ===========================
// TABS CONTAINER
// ===========================

export const TabsContainer = chakra("div", {
  base: {
    pl: "43px",
    pr: "43px",
    pt: "12px",
    display: "flex",
    flexDirection: "column",
    overflow: "hidden",
  },
});

// ===========================
// CHECKLIST SCROLL CONTAINER
// ===========================

export const ChecklistScrollContainer = chakra("div", {
  base: {
    maxH: "220px",
    overflowY: "auto",
    overflowX: "hidden",
    pr: "4px",
    pb: "16px", // Padding at bottom of scrollable content

    // Custom scrollbar
    "&::-webkit-scrollbar": {
      w: "6px",
    },
    "&::-webkit-scrollbar-track": {
      bg: "transparent",
    },
    "&::-webkit-scrollbar-thumb": {
      bg: "gray.300",
      borderRadius: "3px",
      _hover: {
        bg: "gray.400",
      },
    },
  },
});

// ===========================
// DISCUSSION SCROLL CONTAINER
// ===========================

export const DiscussionScrollContainer = chakra("div", {
  base: {
    maxH: "190px",
    overflowY: "auto",
    overflowX: "hidden",
    pr: "4px",
    mt: "12px",
    pb: "16px", // Padding at bottom of scrollable content

    // Custom scrollbar
    "&::-webkit-scrollbar": {
      w: "6px",
    },
    "&::-webkit-scrollbar-track": {
      bg: "transparent",
    },
    "&::-webkit-scrollbar-thumb": {
      bg: "gray.300",
      borderRadius: "3px",
      _hover: {
        bg: "gray.400",
      },
    },
  },
});
