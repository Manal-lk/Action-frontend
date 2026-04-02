import React from "react";
import { StatusButtonContainer, StatusButtonDot, StatusButtonLabel } from "./StatusButton.styled";

interface StatusButtonProps {
  label: string;
  color: string;
  onClick: () => void;
  isOpen?: boolean;
  hasValue?: boolean;
  backgroundColor?: string;
}

export const StatusButton: React.FC<StatusButtonProps> = ({
  label,
  color,
  onClick,
  isOpen = false,
  hasValue = false,
  backgroundColor,
}) => {
  return (
    <StatusButtonContainer 
      onClick={onClick} 
      $isOpen={isOpen}
      $hasValue={hasValue}
      style={hasValue && backgroundColor ? { 
        backgroundColor,
        color,
      } : undefined}
    >
      <StatusButtonDot 
        $hasValue={hasValue}
        style={{ backgroundColor: color }} 
      />
      <StatusButtonLabel>{label}</StatusButtonLabel>
    </StatusButtonContainer>
  );
};
