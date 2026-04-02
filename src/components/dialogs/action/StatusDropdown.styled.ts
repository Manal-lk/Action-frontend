import { chakra } from "@chakra-ui/react";

// Status Dropdown Items (inline dans le dialog)
export const StatusDropdownContainer = chakra("div", {
  base: {
    display: "none",
    position: "absolute",
    top: "100%",
    left: 0,
    mt: "4px",
    bg: "white",
    borderRadius: "8px",
    boxShadow: "0px 4px 12px rgba(0, 0, 0, 0.1)",
    zIndex: 10,
    minW: "160px",
    maxH: "200px",
    overflowY: "auto",
    py: "4px",
  },
  variants: {
    $isOpen: {
      true: {
        display: "block",
      },
    },
  },
});

export const StatusDropdownItem = chakra("div", {
  base: {
    display: "flex",
    alignItems: "center",
    gap: "8px",
    px: "12px",
    py: "8px",
    cursor: "pointer",
    transition: "background-color 0.2s",
    _hover: {
      bg: "rgba(18, 18, 113, 0.05)",
    },
  },
  variants: {
    $isSelected: {
      true: {
        bg: "rgba(18, 18, 113, 0.08)",
      },
    },
  },
});

export const StatusDot = chakra("div", {
  base: {
    w: "8px",
    h: "8px",
    borderRadius: "50%",
    flexShrink: 0,
  },
});

export const StatusLabel = chakra("span", {
  base: {
    fontSize: "12px",
    fontWeight: 500,
    color: "updateAction.title",
    lineHeight: "16.5px",
  },
});
