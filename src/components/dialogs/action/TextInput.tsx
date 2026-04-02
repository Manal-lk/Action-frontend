import { chakra } from "@chakra-ui/react";
import React from "react";

// ===========================
// INPUT TEXT COMPONENT
// ===========================

interface TextInputProps {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  className?: string;
}

const StyledTextInput = chakra("input", {
  base: {
    bg: "updateAction.titleInputBg",
    border: "1px solid",
    borderColor: "updateAction.titleInputBorder",
    borderRadius: "6px",
    px: "10px",
    py: "4px",
    fontSize: "14px",
    lineHeight: "30px",
    color: "updateAction.titleInputText",
    fontFamily: "display",
    fontWeight: "regular",
    letterSpacing: "-0.2px",
    outline: "none",
    w: "65%",
    _placeholder: {
      color: "updateAction.titleInputPlaceholder",
    },
    _focus: {
      borderColor: "brand.secondary",
    },
  },
});

export const TextInput: React.FC<TextInputProps> = ({
  value,
  onChange,
  placeholder,
  className,
}) => {
  return (
    <StyledTextInput
      value={value}
      onChange={(e) => onChange(e.target.value)}
      placeholder={placeholder}
      className={className}
    />
  );
};
