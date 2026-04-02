import { chakra } from "@chakra-ui/react";
import React from "react";

// ===========================
// ICON BUTTON COMPONENT
// ===========================

interface IconButtonProps {
  icon: React.ReactNode;
  onClick?: () => void;
  ariaLabel?: string;
}

const StyledIconButton = chakra("button", {
  base: {
    w: "22.19px",
    h: "22.19px",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    borderRadius: "4px",
    color: "updateAction.toolbarIconButton",
    cursor: "pointer",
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

export const IconButton: React.FC<IconButtonProps> = ({
  icon,
  onClick,
  ariaLabel,
}) => {
  return (
    <StyledIconButton onClick={onClick} aria-label={ariaLabel}>
      {icon}
    </StyledIconButton>
  );
};
