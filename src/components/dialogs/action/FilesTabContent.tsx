import React, {useRef, useState} from "react";
import {useTranslation} from "react-i18next";
import {useParams} from "react-router-dom";
import {
  useAddActionAttachmentsMutation,
  useDeleteAttachmentMutation,
  useLazyDownloadAttachmentQuery,
} from "@/services/apis/attachments.api";
import type {AttachmentDto} from "@/types/attachment.type";
import CloseIcon from "@/assets/icons/action-close.svg?react";
import DownloadIcon from "@/assets/icons/download.svg?react";
import {formatFileSize} from "utils/helpers/fileUtils.ts";
import {DeleteConfirmDialog} from "components/dialogs";
import {
  ActionButton,
  AttachedFilesHeader,
  AttachedFilesSection,
  AttachmentActions,
  AttachmentInfo,
  AttachmentItem,
  AttachmentMeta,
  AttachmentName,
  AttachmentsList,
  DeleteButton,
  DropZone,
  DropZoneSubtitle,
  DropZoneSupported,
  DropZoneTitle,
  EmptyState,
  ErrorMessage,
  FilesContainer,
  HiddenFileInput,
  UploadIcon,
  UploadingMessage,
} from "./FilesTabContent.styled";
import {FileIcon} from "components/ui/FileIcon";

// ===========================
// TYPES & INTERFACES
// ===========================

interface FilesTabContentProps {
  actionId?: number;
  attachments?: AttachmentDto[];
  loading: boolean;
  error: boolean;
}

// ===========================
// MAIN COMPONENT
// ===========================

export const FilesTabContent: React.FC<FilesTabContentProps> = ({
  actionId,
  attachments,
  loading,
  error,
}) => {
  const { t } = useTranslation();
  const { boardId } = useParams();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [uploadError, setUploadError] = useState<string | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [attachmentToDelete, setAttachmentToDelete] = useState<{
    id: number;
    name: string;
  } | null>(null);

  // Mutations
  const [addAttachments, { isLoading: isUploading }] =
    useAddActionAttachmentsMutation();
  const [deleteAttachment] = useDeleteAttachmentMutation();
  const [downloadAttachmentTrigger] = useLazyDownloadAttachmentQuery();

  const handleUploadClick = () => {
    fileInputRef.current?.click();
  };

  const handleFileChange = async (
    event: React.ChangeEvent<HTMLInputElement>,
  ) => {
    const files = event.target.files;
    if (!files || files.length === 0 || !actionId || !boardId) return;

    setUploadError(null);

    if (attachments && attachments?.filter(att => Array.from(files).some(file => file.name === att.name))?.length > 0) {
      setUploadError(t("action.attachment.duplicateError"));
      return;
    }

    try {
      await addAttachments({
        boardId: Number(boardId),
        actionId,
        files: Array.from(files),
      }).unwrap();

      // Reset the input
      if (fileInputRef.current) {
        fileInputRef.current.value = "";
      }
    } catch (error: any) {
      console.error("Failed to upload attachments:", error);
      setUploadError(
        error?.data?.message || t("action.attachment.uploadError"),
      );
    }
  };

  const handleDragEnter = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(true);
  };

  const handleDragLeave = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
  };

  const handleDrop = async (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);

    const files = e.dataTransfer.files;
    if (!files || files.length === 0 || !actionId || !boardId) return;

    setUploadError(null);

    if (attachments && attachments?.filter(att => Array.from(files).some(file => file.name === att.name))?.length > 0) {
      setUploadError(t("action.attachment.duplicateError"));
      return;
    }

    try {
      await addAttachments({
        boardId: Number(boardId),
        actionId,
        files: Array.from(files),
      }).unwrap();
    } catch (error: any) {
      console.error("Failed to upload attachments:", error);
      setUploadError(
        error?.data?.message || t("action.attachment.uploadError"),
      );
    }
  };

  const handleDeleteClick = (attachmentId: number, attachmentName: string) => {
    setAttachmentToDelete({ id: attachmentId, name: attachmentName });
    setDeleteDialogOpen(true);
  };

  const handleConfirmDelete = async () => {
    if (!attachmentToDelete || !actionId || !boardId) return;

    try {
      await deleteAttachment({
        boardId: Number(boardId),
        actionId,
        attachmentId: attachmentToDelete.id,
      }).unwrap();
      setDeleteDialogOpen(false);
      setAttachmentToDelete(null);
    } catch (error) {
      console.error("Failed to delete attachment:", error);
      setDeleteDialogOpen(false);
      setAttachmentToDelete(null);
    }
  };

  const handleCancelDelete = () => {
    setDeleteDialogOpen(false);
    setAttachmentToDelete(null);
  };

  const handleDownloadAttachment = async (
    attachmentId: number,
    filename: string,
  ) => {
    if (!actionId || !boardId) return;

    try {
      // Trigger the download query
      const result = await downloadAttachmentTrigger({
        boardId: Number(boardId),
        actionId,
        attachmentId,
      }).unwrap();

      // Create a download link from the blob
      const downloadUrl = window.URL.createObjectURL(result);
      const link = document.createElement("a");
      link.href = downloadUrl;
      link.download = filename;
      document.body.appendChild(link);
      link.click();

      // Cleanup
      link.remove();
      window.URL.revokeObjectURL(downloadUrl);
    } catch (error) {
      console.error("Failed to download attachment:", error);
      setUploadError(t("action.attachment.downloadError"));
    }
  };

  if (!actionId) {
    return (
      <FilesContainer>
        <EmptyState>{t("action.attachment.noAction")}</EmptyState>
      </FilesContainer>
    );
  }

  return (
    <FilesContainer>
      <DropZone
        $isDragging={isDragging}
        onDragEnter={handleDragEnter}
        onDragLeave={handleDragLeave}
        onDragOver={handleDragOver}
        onDrop={handleDrop}
        onClick={handleUploadClick}
      >
        <UploadIcon $isDragging={isDragging}>
          <svg
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M12 4L12 16M12 4L8 8M12 4L16 8"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M4 17L4 19C4 20.1046 4.89543 21 6 21L18 21C19.1046 21 20 20.1046 20 19L20 17"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
            />
          </svg>
        </UploadIcon>
        <DropZoneTitle $isDragging={isDragging}>
          {t("action.dialog.drag.desc1")}
        </DropZoneTitle>
        <DropZoneSubtitle $isDragging={isDragging}>
          {t("action.dialog.drag.desc2")}
        </DropZoneSubtitle>
        <DropZoneSupported>
          {t("action.dialog.drag.supported-formats")}
        </DropZoneSupported>
      </DropZone>

      <HiddenFileInput
        ref={fileInputRef}
        type="file"
        multiple
        onChange={handleFileChange}
        disabled={isUploading}
      />

      {uploadError && <ErrorMessage>{uploadError}</ErrorMessage>}

      {isUploading && (
        <UploadingMessage>
          {t("action.attachment.uploadingAttachments")}
        </UploadingMessage>
      )}

      {loading && (
        <EmptyState>{t("common.loading", "Loading...")}</EmptyState>
      )}
      {error && <ErrorMessage>{t("action.attachment.loadError")}</ErrorMessage>}

      {!loading && attachments && attachments.length > 0 && (
        <AttachedFilesSection>
          <AttachedFilesHeader>
            Attached Files
          </AttachedFilesHeader>
          <AttachmentsList>
            {attachments.map((attachment: AttachmentDto) => (
              <AttachmentItem key={attachment.id}>
                <FileIcon fileName={attachment.name} fileUrl={attachment.url} />
                <AttachmentInfo>
                  <AttachmentName>{attachment.name}</AttachmentName>
                  <AttachmentMeta>
                    {formatFileSize(attachment.size)}
                  </AttachmentMeta>
                </AttachmentInfo>
                <AttachmentActions>
                  <ActionButton
                    type="button"
                    onClick={() =>
                      handleDownloadAttachment(attachment.id, attachment.name)
                    }
                    title="Download"
                  >
                    <DownloadIcon />
                  </ActionButton>
                  <DeleteButton
                    type="button"
                    onClick={() =>
                      handleDeleteClick(attachment.id, attachment.name)
                    }
                    title={t("common.delete", "Delete")}
                  >
                    <CloseIcon />
                  </DeleteButton>
                </AttachmentActions>
              </AttachmentItem>
            ))}
          </AttachmentsList>
        </AttachedFilesSection>
      )}

      {/* Delete Confirmation Dialog */}
      <DeleteConfirmDialog
        isOpen={deleteDialogOpen}
        title={t("action.attachment.deleteConfirmTitle")}
        description={t(
          "action.attachment.deleteConfirmDescription", { attachmentName: attachmentToDelete?.name },
        )}
        entityName={attachmentToDelete?.name}
        onClose={handleCancelDelete}
        onConfirm={handleConfirmDelete}
      />
    </FilesContainer>
  );
};
