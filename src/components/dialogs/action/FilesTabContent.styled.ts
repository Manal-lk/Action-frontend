import styled from "styled-components";

export const FilesContainer = styled.div`
  margin-top: 12px;
  display: flex;
  flex-direction: column;
  gap: 16px;
  height: 100%;
  overflow-y: auto;
  overflow-x: hidden;
  padding-right: 4px;
  max-height: fit-content;

  &::-webkit-scrollbar {
    width: 6px;
    display: none;
  }

  &::-webkit-scrollbar-track {
    background: transparent;
  }

  &::-webkit-scrollbar-thumb {
    background: var(--chakra-colors-dropdown-scrollbarThumb);
    border-radius: 3px;
  }

  &::-webkit-scrollbar-thumb:hover {
    background: var(--chakra-colors-dropdown-scrollbarThumbHover, #999);
  }
`;

export const DropZone = styled.div<{ $isDragging?: boolean }>`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 8px;
  padding: 40px 20px;
  background: ${(props) =>
    props.$isDragging ? "rgba(99, 102, 241, 0.1)" : "transparent"};
  border: 2px dashed
    ${(props) =>
      props.$isDragging ? "var(--chakra-colors-primary-500)" : "#D1D5DB"};
  border-radius: 12px;
  transition: all 0.2s ease;
  cursor: pointer;

  &:hover {
    background: rgba(99, 102, 241, 0.05);
    border-color: var(--chakra-colors-primary-500);
  }
`;

export const UploadIcon = styled.div<{ $isDragging?: boolean }>`
  width: 48px;
  height: 48px;
  border-radius: 50%;
  background: ${(props) =>
    props.$isDragging
      ? "var(--chakra-colors-primary-500)"
      : "var(--chakra-colors-primary-50)"};
  display: flex;
  align-items: center;
  justify-content: center;
  margin-bottom: 4px;
  transition: all 0.2s ease;

  svg {
    width: 24px;
    height: 24px;
    color: ${(props) =>
      props.$isDragging ? "white" : "var(--chakra-colors-primary-500)"};
    transition: all 0.2s ease;
  }
`;

export const DropZoneTitle = styled.div<{ $isDragging?: boolean }>`
  font-family: "Poppins", sans-serif;
  font-size: 16px;
  font-weight: 600;
  color: ${(props) =>
    props.$isDragging
      ? "var(--chakra-colors-primary-600)"
      : "var(--chakra-colors-createAction-text)"};
  transition: all 0.2s ease;
`;

export const DropZoneSubtitle = styled.div<{ $isDragging?: boolean }>`
  font-family: "Poppins", sans-serif;
  font-size: 14px;
  color: ${(props) =>
    props.$isDragging
      ? "var(--chakra-colors-primary-600)"
      : "var(--chakra-colors-primary-500)"};
  cursor: pointer;
  transition: all 0.2s ease;

  &:hover {
    text-decoration: underline;
  }
`;

export const DropZoneSupported = styled.div`
  font-family: "Poppins", sans-serif;
  font-size: 12px;
  color: var(--chakra-colors-createAction-textSecondary);
  margin-top: 4px;
`;

export const HiddenFileInput = styled.input`
  display: none;
`;

export const AttachedFilesSection = styled.div`
  display: flex;
  flex-direction: column;
  gap: 12px;
`;

export const AttachedFilesHeader = styled.h3`
  font-family: "Poppins", sans-serif;
  font-size: 14px;
  font-weight: 600;
  color: var(--chakra-colors-createAction-text);
  margin: 0;
`;

export const AttachmentsList = styled.div`
  display: flex;
  flex-direction: column;
  gap: 12px;
`;

export const AttachmentItem = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 16px;
  background: var(--chakra-colors-createAction-checklistItemBg);
  border: 1px solid var(--chakra-colors-createAction-checklistItemBorder);
  border-radius: 8px;
  transition: all 0.2s ease;

  &:hover {
    background: var(--chakra-colors-createAction-checklistItemHoverBg);
    box-shadow: 0 2px 4px rgba(0, 0, 0, 0.05);
  }
`;

export const AttachmentInfo = styled.div`
  display: flex;
  flex-direction: column;
  gap: 4px;
  flex: 1;
  min-width: 0;
`;

export const AttachmentName = styled.div`
  font-family: "Poppins", sans-serif;
  font-size: 14px;
  font-weight: 500;
  color: var(--chakra-colors-createAction-text);
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
`;

export const AttachmentMeta = styled.div`
  font-family: "Poppins", sans-serif;
  font-size: 12px;
  color: var(--chakra-colors-createAction-textSecondary);
  display: flex;
  align-items: center;
  gap: 4px;
`;

export const AttachmentActions = styled.div`
  display: flex;
  gap: 4px;
  align-items: center;
`;

export const ActionButton = styled.button`
  display: flex;
  align-items: center;
  justify-content: center;
  background: transparent;
  border: none;
  color: var(--chakra-colors-createAction-textSecondary);
  cursor: pointer;
  padding: 8px;
  border-radius: 4px;
  transition: all 0.2s ease;

  &:hover {
    background: rgba(99, 102, 241, 0.1);
    color: var(--chakra-colors-primary-500);
    transform: scale(1.1);
  }

  svg {
    width: 18px;
    height: 18px;
    transition: all 0.2s ease;
  }
`;

export const DeleteButton = styled.button`
  display: flex;
  align-items: center;
  justify-content: center;
  background: transparent;
  border: none;
  color: #ef4444;
  cursor: pointer;
  padding: 8px;
  border-radius: 4px;
  transition: all 0.2s ease;

  &:hover {
    background: rgba(239, 68, 68, 0.15);
    color: #dc2626;
    transform: scale(1.1);
  }

  svg {
    width: 18px;
    height: 18px;
    transition: all 0.2s ease;
  }
`;

export const EmptyState = styled.div`
  padding: 40px 20px;
  text-align: center;
  color: var(--chakra-colors-createAction-textSecondary);
  font-family: "Poppins", sans-serif;
  font-size: 14px;
`;

export const ErrorMessage = styled.div`
  padding: 12px;
  background: var(--chakra-colors-red-50);
  border: 1px solid var(--chakra-colors-red-200);
  border-radius: 8px;
  color: var(--chakra-colors-red-600);
  font-family: "Poppins", sans-serif;
  font-size: 14px;
`;

export const UploadingMessage = styled.div`
  padding: 12px;
  background: var(--chakra-colors-blue-50);
  border: 1px solid var(--chakra-colors-blue-200);
  border-radius: 8px;
  color: var(--chakra-colors-blue-600);
  font-family: "Poppins", sans-serif;
  font-size: 14px;
`;
