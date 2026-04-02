import { chakra } from "@chakra-ui/react";
import React from "react";
import CloseIcon from "@/assets/icons/close.svg?react";

interface ValidationErrorProps {
  message: string;
  onClose?: () => void;
}

const ErrorContainer = chakra("div", {
  base: {
    display: "flex",
    alignItems: "center",
    gap: "12px",
    px: "17px",
    py: "1px",
    backgroundColor: "#fff2f0",
    border: "1px solid #ea5e60",
    borderRadius: "10px",
    minHeight: "42px",
  },
});

const IconCircle = chakra("div", {
  base: {
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#ea5e60",
    borderRadius: "50%",
    w: "20px",
    h: "20px",
    flexShrink: 0,
    
    "& svg": {
      w: "12px",
      h: "12px",
      color: "white",
      fill: "white",
    },
  },
});

const AlertSVG = () => (
  <svg width="12" height="12" viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M6 4V6.5M6 8.5H6.005M11 6C11 8.76142 8.76142 11 6 11C3.23858 11 1 8.76142 1 6C1 3.23858 3.23858 1 6 1C8.76142 1 11 3.23858 11 6Z" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

const ErrorMessage = chakra("p", {
  base: {
    flex: 1,
    fontSize: "12px",
    fontFamily: "display",
    fontWeight: "medium",
    color: "#ea5e60",
    lineHeight: "18px",
  },
});

const CloseButton = chakra("button", {
  base: {
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    w: "24px",
    h: "24px",
    borderRadius: "4px",
    flexShrink: 0,
    cursor: "pointer",
    border: "none",
    background: "transparent",
    
    "& svg": {
      w: "16px",
      h: "16px",
      color: "#ea5e60",
    },
    
    _hover: {
      opacity: 0.8,
    },
  },
});

export const ValidationError: React.FC<ValidationErrorProps> = ({
  message,
  onClose,
}) => {
  return (
    <ErrorContainer>
      <IconCircle>
        <AlertSVG />
      </IconCircle>
      <ErrorMessage>{message}</ErrorMessage>
      {onClose && (
        <CloseButton onClick={onClose}>
          <CloseIcon />
        </CloseButton>
      )}
    </ErrorContainer>
  );
};
