import { chakra } from "@chakra-ui/react";
import React from "react";

interface DateInputFieldProps {
  icon: React.ReactNode;
  value?: Date;
  onChange: (date: Date | null) => void;
  placeholder?: string;
}

const DateInputContainer = chakra("div", {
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
    cursor: "pointer",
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
    pointerEvents: "none",

    "& svg": {
      w: "full",
      h: "full",
    },
  },
});

const HiddenDateInput = chakra("input", {
  base: {
    position: "absolute",
    top: 0,
    left: 0,
    width: "100%",
    height: "100%",
    opacity: 0,
    cursor: "pointer",
  },
});

const DateLabel = chakra("span", {
  base: {
    fontSize: "14px",
    fontFamily: "display",
    fontWeight: "medium",
    color: "updateAction.metadataFieldText",
    lineHeight: "16.5px",
    pointerEvents: "none",
  },
  variants: {
    $hasValue: {
      true: {
        color: "#6f6fb6",
      },
    },
  },
});

export const DateInputField: React.FC<DateInputFieldProps> = ({
  icon,
  value,
  onChange,
  placeholder = "Date",
}) => {
  const inputRef = React.useRef<HTMLInputElement>(null);

  const formatDateForInput = (date: Date | undefined): string => {
    if (!date) return "";
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const day = String(date.getDate()).padStart(2, "0");
    return `${year}-${month}-${day}`;
  };

  const formatDateForDisplay = (date: Date | undefined): string => {
    if (!date) return placeholder;
    return date.toLocaleDateString();
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const dateValue = e.target.value;
    if (dateValue) {
      onChange(new Date(dateValue));
    } else {
      onChange(null);
    }
  };

  const handleContainerClick = () => {
    // Ouvrir le calendrier en cliquant sur l'input caché
    inputRef.current?.showPicker?.();
  };

  const hasValue = !!value;

  return (
    <DateInputContainer $hasValue={hasValue} onClick={handleContainerClick}>
      <IconWrapper>{icon}</IconWrapper>
      <DateLabel $hasValue={hasValue}>{formatDateForDisplay(value)}</DateLabel>
      <HiddenDateInput
        ref={inputRef}
        type="date"
        value={formatDateForInput(value)}
        onChange={handleChange}
      />
    </DateInputContainer>
  );
};
