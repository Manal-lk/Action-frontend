import React, { useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useTranslation } from "react-i18next";
import CloseIcon from "@/assets/icons/action-close.svg?react";
import {
  useCreateWorkspaceMutation,
  useLazyGetWorkspaceByIdQuery,
} from "@/services/apis/workspaces";
import {
  workspaceCreationSchema,
  type workspaceFormData,
} from "@/validation/workspace-shema.ts";
import type { TWorkspace } from "types/workspace.type.ts";
import {
  CloseButton,
  CreateButton,
  DialogContainer,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogOverlay,
  DialogSubtitle,
  DialogTitle,
  FieldLabel,
  FieldWrapper,
  FormFieldsContainer,
  StyledInput,
  StyledTextarea,
} from "components/dialogs/workspace/UpdateWorkspaceDialog.styled.ts";

const workspaceOwners = [
  "Sarah Mouqine",
  "John Doe",
  "Jane Smith",
  "Michael Brown",
  "Emily Davis",
];

interface UpdateWorkspaceDialogProps {
  isOpen: boolean;
  onClose: () => void;
  workspaceId?: number;
  handleGetWorkspaces?: () => void;
}

export const UpdateWorkspaceDialog: React.FC<UpdateWorkspaceDialogProps> = ({
  isOpen,
  onClose,
  workspaceId,
  handleGetWorkspaces,
}) => {
  const { t } = useTranslation();
  const [doGetWorkspaceById, { data: workspaceData, isLoading, error }] =
    useLazyGetWorkspaceByIdQuery();

  const [updateWorkspace, { isLoading: isUpdating }] =
    useCreateWorkspaceMutation();

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
  } = useForm<workspaceFormData>({
    resolver: zodResolver(workspaceCreationSchema),
    defaultValues: {
      name: "",
      description: "",
    },
  });

  useEffect(() => {
    if (workspaceId) {
      doGetWorkspaceById(workspaceId);
    }
  }, [workspaceId, doGetWorkspaceById]);

  // Update form data when workspaceData is fetched
  useEffect(() => {
    if (workspaceData) {
      reset({
        name: workspaceData.name || "",
        description: workspaceData.description || "",
      });
    }
  }, [workspaceData, reset]);

  const onFormSubmit = async (data: workspaceFormData) => {
    if (!workspaceId) {
      console.error("Workspace ID is required for update");
      return;
    }

    try {
      const workspaceData: TWorkspace = {
        id: workspaceId,
        name: data.name,
        description: data.description || "",
      };

      await updateWorkspace(workspaceData).unwrap();
      // Trigger refetch of workspaces list
      handleGetWorkspaces?.();
      onClose();
    } catch (err) {
    }
  };

  if (!isOpen) return null;

  return (
    <DialogOverlay onClick={onClose}>
      <DialogContainer onClick={(e) => e.stopPropagation()}>
        <DialogContent>
          {/* Header */}
          <DialogHeader>
            <CloseButton onClick={onClose} aria-label={t("common.close")}>
              <CloseIcon />
            </CloseButton>
            <DialogTitle>{t("workspace.updateTitle")}</DialogTitle>
            <DialogSubtitle>{t("workspace.updateSubtitle")}</DialogSubtitle>
          </DialogHeader>

          {/* Loading State */}
          {isLoading && workspaceId && (
            <div style={{ padding: "20px", textAlign: "center" }}>
              {t("workspace.loadingWorkspace")}
            </div>
          )}

          {/* Error State */}
          {error && workspaceId && (
            <div style={{ padding: "20px", color: "red", textAlign: "center" }}>
              {t("workspace.failedToLoad")}
            </div>
          )}

          {/* Form Fields - Hide when loading with workspaceId */}
          {!(isLoading && workspaceId) && !(error && workspaceId) && (
            <form onSubmit={handleSubmit(onFormSubmit)}>
              <FormFieldsContainer>
                {/* Workspace Name */}
                <FieldWrapper>
                  <FieldLabel htmlFor="workspace-name">
                    {t("workspace.labels.workspaceName")}
                  </FieldLabel>
                  <StyledInput
                    id="workspace-name"
                    type="text"
                    placeholder={t("workspace.placeholders.workspaceName")}
                    {...register("name")}
                  />
                  {errors.name && (
                    <span
                      style={{
                        color: "red",
                        fontSize: "12px",
                        marginTop: "4px",
                        display: "block",
                      }}
                    >
                      {errors.name.message as string}
                    </span>
                  )}
                </FieldWrapper>

                {/* Description */}
                <FieldWrapper>
                  <FieldLabel htmlFor="description">
                    {t("workspace.labels.description")}
                  </FieldLabel>
                  <StyledTextarea
                    id="description"
                    placeholder={t("workspace.placeholders.description")}
                    {...register("description")}
                  />
                  {errors.description && (
                    <span
                      style={{
                        color: "red",
                        fontSize: "12px",
                        marginTop: "4px",
                        display: "block",
                      }}
                    >
                      {errors.description.message as string}
                    </span>
                  )}
                </FieldWrapper>
              </FormFieldsContainer>
            </form>
          )}

          {/* Footer - Hide when loading with workspaceId */}
          {!(isLoading && workspaceId) && !(error && workspaceId) && (
            <DialogFooter>
              <CreateButton
                onClick={handleSubmit(onFormSubmit)}
                disabled={
                  isSubmitting || isUpdating || (isLoading && !!workspaceId)
                }
                type="button"
              >
                {t("workspace.update")}
              </CreateButton>
            </DialogFooter>
          )}
        </DialogContent>
      </DialogContainer>
    </DialogOverlay>
  );
};

export default UpdateWorkspaceDialog;
