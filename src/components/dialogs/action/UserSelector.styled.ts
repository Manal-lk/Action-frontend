import { chakra } from "@chakra-ui/react";

// ===========================
// POPOVER CONTAINER
// ===========================

export const PopoverContainer = chakra("div", {
  base: {
    position: "fixed",
    top: "50%",
    left: "50%",
    transform: "translate(-50%, -50%)",
    bg: "white",
    borderRadius: "14px",
    boxShadow: "0px 8px 24px rgba(0, 0, 0, 0.15)",
    w: "400px",
    maxH: "500px",
    display: "flex",
    flexDirection: "column",
    zIndex: 1001,
    overflow: "hidden",
  },
});

// ===========================
// HEADER
// ===========================

export const PopoverHeader = chakra("div", {
  base: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    px: "20px",
    py: "16px",
    borderBottom: "1px solid",
    borderColor: "membersPopover.searchBorder",
  },
});

export const PopoverTitle = chakra("h3", {
  base: {
    fontSize: "lg",
    fontWeight: "semibold",
    color: "membersPopover.titleText",
    fontFamily: "display",
  },
});

export const CloseButton = chakra("button", {
  base: {
    w: "24px",
    h: "24px",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    cursor: "pointer",
    borderRadius: "4px",
    color: "membersPopover.closeIcon",
    _hover: {
      bg: "membersPopover.closeIconHoverBg",
    },
    "& svg": {
      w: "16px",
      h: "16px",
    },
  },
});

// ===========================
// SEARCH SECTION
// ===========================

export const SearchContainer = chakra("div", {
  base: {
    px: "20px",
    py: "12px"
  },
});

export const SearchInput = chakra("div", {
  base: {
    position: "relative",
    display: "flex",
    alignItems: "center",
  },
});

export const SearchIcon = chakra("div", {
  base: {
    position: "absolute",
    left: "12px",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    color: "membersPopover.searchIcon",
    "& svg": {
      w: "16px",
      h: "16px",
    },
  },
});

export const SearchPlaceholder = chakra("input", {
  base: {
    w: "full",
    h: "36px",
    pl: "40px",
    pr: "12px",
    fontSize: "sm",
    fontFamily: "body",
    color: "membersPopover.searchText",
    bg: "membersPopover.searchBg",
    border: "1px solid",
    borderColor: "membersPopover.searchBorder",
    borderRadius: "6px",
    outline: "none",
    _placeholder: {
      color: "membersPopover.searchPlaceholder",
    },
    _focus: {
      borderColor: "brand.secondary",
    },
  },
});

// ===========================
// CONTENT
// ===========================

export const ContentContainer = chakra("div", {
  base: {
    flex: 1,
    overflowY: "auto",
    px: "20px",
    py: "16px",
  },
});

export const MembersSection = chakra("div", {
  base: {
    display: "flex",
    flexDirection: "column",
    gap: "12px",
  },
});

export const SectionLabel = chakra("div", {
  base: {
    fontSize: "xs",
    fontWeight: "semibold",
    color: "membersPopover.sectionLabel",
    textTransform: "uppercase",
    letterSpacing: "0.5px",
    fontFamily: "display",
  },
});

export const MemberList = chakra("div", {
  base: {
    display: "flex",
    flexDirection: "column",
    gap: "4px",
  },
});

export const MemberItem = chakra("div", {
  base: {
    display: "flex",
    alignItems: "center",
    gap: "12px",
    px: "12px",
    py: "8px",
    borderRadius: "6px",
    cursor: "pointer",
    transition: "background-color 0.2s",
    position: "relative",
    _hover: {
      bg: "membersPopover.memberItemHoverBg",
    },
  },
  variants: {
    selected: {
      true: {
        bg: "membersPopover.memberItemSelectedBg",
        _hover: {
          bg: "membersPopover.memberItemSelectedBg",
        },
      },
    },
  },
});

export const Avatar = chakra("div", {
  base: {
    w: "32px",
    h: "32px",
    borderRadius: "50%",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontSize: "sm",
    fontWeight: "semibold",
    color: "white",
    fontFamily: "display",
    flexShrink: 0,
  },
});

export const MemberName = chakra("span", {
  base: {
    fontSize: "sm",
    color: "membersPopover.memberName",
    fontFamily: "body",
    flex: 1,
  },
});

export const SelectedIndicator = chakra("div", {
  base: {
    w: "20px",
    h: "20px",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    color: "brand.secondary",
    "& svg": {
      w: "16px",
      h: "16px",
    },
  },
});
