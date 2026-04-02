/**
 * Format file size from bytes to human-readable format
 * @param bytes - The file size in bytes
 * @returns Formatted file size string (e.g., "1.5 MB")
 */
export const formatFileSize = (bytes: number): string => {
  if (bytes === 0) return "0 Bytes";
  const k = 1024;
  const sizes = ["Bytes", "KB", "MB", "GB"];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  return Math.round((bytes / Math.pow(k, i)) * 100) / 100 + " " + sizes[i];
};

/**
 * File type categories based on MIME type or file extension
 */
export const FileTypeCategory = {
  IMAGE: "image",
  PDF: "pdf",
  DOCUMENT: "document",
  SPREADSHEET: "spreadsheet",
  PRESENTATION: "presentation",
  VIDEO: "video",
  AUDIO: "audio",
  ARCHIVE: "archive",
  CODE: "code",
  TEXT: "text",
  UNKNOWN: "unknown",
} as const;

export type FileTypeCategory =
  (typeof FileTypeCategory)[keyof typeof FileTypeCategory];

/**
 * Get file type category from MIME type or filename
 * @param fileType - MIME type (e.g., "application/pdf", "image/png")
 * @param fileName - File name with extension (fallback if MIME type is not specific)
 * @returns File type category
 */
export const getFileTypeCategory = (fileName?: string): FileTypeCategory => {
  const extension = fileName?.split(".").pop()?.toLowerCase() || "";

  // Image files
  if (["jpg", "jpeg", "png", "gif", "bmp", "svg", "webp"].includes(extension)) {
    return FileTypeCategory.IMAGE;
  }

  // PDF files
  if (extension === "pdf") {
    return FileTypeCategory.PDF;
  }

  // Document files
  if (["doc", "docx", "odt", "rtf"].includes(extension)) {
    return FileTypeCategory.DOCUMENT;
  }

  // Spreadsheet files
  if (["xls", "xlsx", "ods", "csv"].includes(extension)) {
    return FileTypeCategory.SPREADSHEET;
  }

  // Presentation files
  if (["ppt", "pptx", "odp"].includes(extension)) {
    return FileTypeCategory.PRESENTATION;
  }

  // Video files
  if (["mp4", "avi", "mov", "wmv", "flv", "mkv", "webm"].includes(extension)) {
    return FileTypeCategory.VIDEO;
  }

  // Audio files
  if (["mp3", "wav", "ogg", "flac", "aac", "m4a"].includes(extension)) {
    return FileTypeCategory.AUDIO;
  }

  // Archive files
  if (["zip", "rar", "7z", "tar", "gz", "bz2"].includes(extension)) {
    return FileTypeCategory.ARCHIVE;
  }

  // Code files
  if (
    [
      "js",
      "ts",
      "jsx",
      "tsx",
      "json",
      "xml",
      "html",
      "css",
      "scss",
      "py",
      "java",
      "cpp",
      "c",
      "h",
      "php",
      "rb",
      "go",
      "rs",
    ].includes(extension)
  ) {
    return FileTypeCategory.CODE;
  }

  // Text files
  if (["txt", "md", "log"].includes(extension)) {
    return FileTypeCategory.TEXT;
  }

  return FileTypeCategory.UNKNOWN;
};

/**
 * Get color associated with file type category
 * @param category - File type category
 * @returns Hex color code
 */
export const getFileTypeColor = (category: FileTypeCategory): string => {
  const colorMap: Record<FileTypeCategory, string> = {
    [FileTypeCategory.IMAGE]: "#10B981", // Green
    [FileTypeCategory.PDF]: "#EF4444", // Red
    [FileTypeCategory.DOCUMENT]: "#3B82F6", // Blue
    [FileTypeCategory.SPREADSHEET]: "#10B981", // Green
    [FileTypeCategory.PRESENTATION]: "#F59E0B", // Orange
    [FileTypeCategory.VIDEO]: "#8B5CF6", // Purple
    [FileTypeCategory.AUDIO]: "#EC4899", // Pink
    [FileTypeCategory.ARCHIVE]: "#6B7280", // Gray
    [FileTypeCategory.CODE]: "#14B8A6", // Teal
    [FileTypeCategory.TEXT]: "#64748B", // Slate
    [FileTypeCategory.UNKNOWN]: "#9CA3AF", // Gray
  };

  return colorMap[category];
};

/**
 * Get icon label for file type category
 * @param category - File type category
 * @returns Short label for icon (e.g., "PDF", "DOC")
 */
export const getFileTypeLabel = (category: FileTypeCategory): string => {
  const labelMap: Record<FileTypeCategory, string> = {
    [FileTypeCategory.IMAGE]: "IMG",
    [FileTypeCategory.PDF]: "PDF",
    [FileTypeCategory.DOCUMENT]: "DOC",
    [FileTypeCategory.SPREADSHEET]: "XLS",
    [FileTypeCategory.PRESENTATION]: "PPT",
    [FileTypeCategory.VIDEO]: "VID",
    [FileTypeCategory.AUDIO]: "AUD",
    [FileTypeCategory.ARCHIVE]: "ZIP",
    [FileTypeCategory.CODE]: "CODE",
    [FileTypeCategory.TEXT]: "TXT",
    [FileTypeCategory.UNKNOWN]: "FILE",
  };

  return labelMap[category];
};
