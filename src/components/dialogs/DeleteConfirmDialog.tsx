import React from "react";
import { useTranslation } from "react-i18next";
import {
  DeleteDialogActions,
  DeleteDialogCancelButton,
  DeleteDialogContainer,
  DeleteDialogContent,
  DeleteDialogDeleteButton,
  DeleteDialogDescription,
  DeleteDialogOverlay,
  DeleteDialogTitle,
} from "./DeleteActionDialog.styled";

interface DeleteConfirmDialogProps {
  isOpen: boolean;
  title?: string;
  description?: string;
  entityName?: string;
  onClose: () => void;
  onConfirm: () => void;
}

export const DeleteConfirmDialog: React.FC<DeleteConfirmDialogProps> = ({
  isOpen,
  title,
  description,
  entityName,
  onClose,
  onConfirm,
}) => {
  const { t } = useTranslation();

  if (!isOpen) return null;

  // Use custom title/description if provided, otherwise use defaults
  const dialogTitle =
    title || t("common.deleteConfirmTitle", "Delete this item?");
  const dialogDescription =
    description ||
    t("common.deleteConfirmDescription", {
      name: entityName,
      defaultValue: entityName
        ? `Are you sure you want to delete "${entityName}"? This action cannot be undone.`
        : "This action cannot be undone. All data will be permanently deleted.",
    });

  return (
    <DeleteDialogOverlay onClick={onClose}>
      <DeleteDialogContainer onClick={(event) => event.stopPropagation()}>
        <DeleteDialogContent>
          <DeleteDialogTitle>{dialogTitle}</DeleteDialogTitle>
          <DeleteDialogDescription>{dialogDescription}</DeleteDialogDescription>
        </DeleteDialogContent>
        <DeleteDialogActions>
          <DeleteDialogCancelButton type="button" onClick={onClose}>
            {t("common.cancel")}
          </DeleteDialogCancelButton>
          <DeleteDialogDeleteButton type="button" onClick={onConfirm}>
            {t("common.delete")}
          </DeleteDialogDeleteButton>
        </DeleteDialogActions>
      </DeleteDialogContainer>
    </DeleteDialogOverlay>
  );
};
