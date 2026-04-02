import { chakra } from "@chakra-ui/react";
import React from "react";

// ===========================
// CHECKLIST WRAPPER WITH SCROLL
// ===========================

const ChecklistScrollWrapper = chakra("div", {
  base: {
    h: "180px",
    minH: "180px",
    maxH: "180px",
    overflowY: "auto",
    overflowX: "hidden",
    pr: "4px",
    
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

interface ChecklistScrollContainerProps {
  children: React.ReactNode;
}

export const ChecklistScrollContainer: React.FC<ChecklistScrollContainerProps> = ({ children }) => {
  return <ChecklistScrollWrapper>{children}</ChecklistScrollWrapper>;
};
