import React from "react";
import {
  getFileTypeCategory,
  getFileTypeColor,
  getFileTypeLabel,
} from "utils/helpers/fileUtils.ts";
import {
  FileIconContainer,
  FileIconCorner,
  FileIconLabel,
  ImagePreview
} from "components/ui/FileIcon/FileIcon.styled.ts";

// ===========================
// TYPES & INTERFACES
// ===========================

interface FileIconProps {
  fileName: string;
  fileUrl?: string;
}

// ===========================
// MAIN COMPONENT
// ===========================

export const FileIcon: React.FC<FileIconProps> = ({
  fileName,
  fileUrl,
}) => {
  const category = getFileTypeCategory(fileName);
  const color = getFileTypeColor(category);
  const label = getFileTypeLabel(category);

  // For images, show a preview thumbnail
  if (category === "image" && fileUrl) {
    return (
      <FileIconContainer $color={color}>
        <ImagePreview src={fileUrl} alt={fileName} loading="lazy" />
      </FileIconContainer>
    );
  }

  // For other files, show the file type icon
  return (
    <FileIconContainer $color={color}>
      <FileIconCorner $color={color} />
      <FileIconLabel $color={color}>{label}</FileIconLabel>
    </FileIconContainer>
  );
};
