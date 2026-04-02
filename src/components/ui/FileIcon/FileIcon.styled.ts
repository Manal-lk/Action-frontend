import styled from "styled-components";

// ===========================
// STYLED COMPONENTS
// ===========================

export interface FileIconContainerProps {
    $color: string;
}

export const FileIconContainer = styled.div<FileIconContainerProps>`
  display: flex;
  align-items: center;
  justify-content: center;
  width: 48px;
  height: 48px;
  min-width: 48px;
  border-radius: 8px;
  background: ${(props) => props.$color}15;
  position: relative;
`;

export const FileIconLabel = styled.span<FileIconContainerProps>`
  font-family: "Poppins", sans-serif;
  font-size: 10px;
  font-weight: 700;
  color: ${(props) => props.$color};
  text-transform: uppercase;
  letter-spacing: 0.5px;
`;

export const FileIconCorner = styled.div<FileIconContainerProps>`
  position: absolute;
  top: 0;
  right: 0;
  width: 0;
  height: 0;
  border-style: solid;
  border-width: 0 12px 12px 0;
  border-color: transparent ${(props) => props.$color}40 transparent transparent;
  border-radius: 0 8px 0 0;
`;

export const ImagePreview = styled.img`
  width: 100%;
  height: 100%;
  object-fit: cover;
  border-radius: 8px;
`;
