import { chakra } from "@chakra-ui/react";
import React from "react";

interface NumberInputFieldProps {
  icon: React.ReactNode;
  value?: number;
  onChange: (value: number) => void;
  placeholder?: string;
  suffix?: string;
}

const NumberInputContainer = chakra("div", {
  base: {
    position: "relative",
    display: "flex",
    alignItems: "center",
    gap: "6px",
    border: "1px solid",
    borderColor: "updateAction.metadataFieldBorder",
    borderRadius: "6px",
    px: "12px",
    h: "24px",
    cursor: "text",
    transition: "all 0.2s",
    
    _hover: {
      borderColor: "updateAction.metadataFieldBorderHover",
    },
  },
  variants: {
    $hasValue: {
      true: {
        borderColor: "#e6e6f2",
        color: "#6f6fb6",
        
        "& svg": {
          color: "#6f6fb6",
        },
      },
    },
  },
});

const IconWrapper = chakra("div", {
  base: {
    w: "16px",
    h: "16px",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    color: "updateAction.metadataFieldIcon",
    flexShrink: 0,
    
    "& svg": {
      w: "full",
      h: "full",
    },
  },
});

const NumberInput = chakra("input", {
  base: {
    flex: 1,
    fontSize: "14px",
    fontFamily: "display",
    fontWeight: "medium",
    color: "updateAction.metadataFieldText",
    lineHeight: "16.5px",
    border: "none",
    outline: "none",
    background: "transparent",
    padding: 0,
    width: "40px",
    
    _placeholder: {
      color: "updateAction.metadataFieldText",
    },
  },
  variants: {
    $hasValue: {
      true: {
        color: "#6f6fb6",
      },
    },
  },
});

const SuffixLabel = chakra("span", {
  base: {
    fontSize: "14px",
    fontFamily: "display",
    fontWeight: "medium",
    color: "updateAction.metadataFieldText",
    lineHeight: "16.5px",
    flexShrink: 0,
  },
  variants: {
    $hasValue: {
      true: {
        color: "#6f6fb6",
      },
    },
  },
});

export const NumberInputField: React.FC<NumberInputFieldProps> = ({
  icon,
  value,
  onChange,
  placeholder = "0",
  suffix,
}) => {
  const inputRef = React.useRef<HTMLInputElement>(null);
  const [isEditing, setIsEditing] = React.useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const numValue = parseFloat(e.target.value);
    if (!isNaN(numValue)) {
      onChange(numValue);
    } else if (e.target.value === "") {
      onChange(0);
    }
  };

  const handleContainerClick = () => {
    setIsEditing(true);
    setTimeout(() => {
      inputRef.current?.focus();
    }, 0);
  };

  const handleBlur = () => {
    setIsEditing(false);
  };

  const hasValue = value !== undefined && value !== 0;

  return (
    <NumberInputContainer $hasValue={hasValue} onClick={handleContainerClick}>
      <IconWrapper>{icon}</IconWrapper>
      {hasValue && !isEditing ? (
        <SuffixLabel $hasValue={hasValue}>{value} {suffix}</SuffixLabel>
      ) : (
        <NumberInput
          ref={inputRef}
          type="number"
          value={value || ""}
          onChange={handleChange}
          onBlur={handleBlur}
          placeholder={placeholder}
          $hasValue={hasValue}
          min={0}
          step={0.5}
        />
      )}
    </NumberInputContainer>
  );
};
