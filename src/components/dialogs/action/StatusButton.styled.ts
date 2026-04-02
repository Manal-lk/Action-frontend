import { chakra } from "@chakra-ui/react";

// Bouton de status simple comme dans l'image (juste point + texte)
export const StatusButtonContainer = chakra("button", {
  base: {
    display: "flex",
    alignItems: "center",
    gap: "4px",
    border: "1px solid",
    borderColor: "updateAction.metadataFieldBorder",
    borderRadius: "6px",
    px: "8px",
    h: "24px",
    fontSize: "14px",
    fontFamily: "display",
    fontWeight: "medium",
    color: "updateAction.metadataFieldText",
    lineHeight: "16.5px",
    cursor: "pointer",
    backgroundColor: "transparent",
    transition: "all 0.2s",
    
    _hover: {
      borderColor: "updateAction.metadataFieldBorderHover",
      backgroundColor: "updateAction.hover",
    },
  },
  variants: {
    $isOpen: {
      true: {
        borderColor: "updateAction.borderActive",
        backgroundColor: "updateAction.hover",
      },
    },
    $hasValue: {
      true: {
        border: "none",
      },
    },
  },
});

export const StatusButtonDot = chakra("div", {
  base: {
    width: "6px",
    height: "6px",
    borderRadius: "50%",
    flexShrink: 0,
  },
  variants: {
    $hasValue: {
      true: {
        width: "8px",
        height: "8px",
      },
    },
  },
});

export const StatusButtonLabel = chakra("span", {
  base: {
    fontSize: "14px",
    fontWeight: "medium",
    color: "inherit",
  },
});
