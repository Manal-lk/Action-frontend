import { chakra } from "@chakra-ui/react";
import React from "react";

// ===========================
// METADATA FIELD BUTTON COMPONENT
// ===========================

interface MetadataFieldProps {
  icon: React.ReactNode;
  label: string;
  onClick?: () => void;
}

const StyledMetadataButton = chakra("button", {
  base: {
    display: "flex",
    alignItems: "center",
    gap: "6px",
    border: "1px solid",
    borderColor: "updateAction.metadataFieldBorder",
    borderRadius: "6px",
    px: "12px",
    h: "24px",
    fontSize: "14px",
    fontFamily: "display",
    fontWeight: "medium",
    color: "updateAction.metadataFieldText",
    lineHeight: "16.5px",
    cursor: "pointer",
    _hover: {
      borderColor: "updateAction.metadataFieldBorderHover",
    },
  },
});

const IconWrapper = chakra("div", {
  base: {
    w: "14px",
    h: "14px",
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

export const MetadataField: React.FC<MetadataFieldProps> = ({
  icon,
  label,
  onClick,
}) => {
  return (
    <StyledMetadataButton onClick={onClick}>
      <IconWrapper>{icon}</IconWrapper>
      <span>{label}</span>
    </StyledMetadataButton>
  );
};
