import React, { useEffect, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import CloseIcon from "@/assets/icons/action-close.svg?react";
import ChevronDownIcon from "@/assets/icons/chevron-down.svg?react";
import {
  ButtonContainer,
  ButtonText,
  CloseButton,
  CloseIconWrapper,
  DialogContainer,
  DialogContent,
  DialogHeader,
  DialogOverlay,
  DialogSubtitle,
  DialogTitle,
  DropdownItem,
  DropdownMenu,
  FieldLabel,
  FieldWrapper,
  FormFieldsContainer,
  SelectIconWrapper,
  SelectInput,
  SelectWrapper,
  SubmitButton,
  TextArea,
  TextInput,
} from "./UpdateBoardDialog.styled";
import type {
  TWorkspaceListing,
  TWorkspaceMember,
} from "types/workspace.type.ts";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { createUpdateBoardSchema } from "utils/validationSchemas.ts";
import type { TCreateBoard, ValidationErrors } from "types/board.type.ts";
import { useUpdateBoardMutation } from "services/apis/boards.ts";
import { useGetWorkspacesForCurrentUserQuery } from "services/apis/workspaces.ts";
import { MAX_PAGE_SIZE } from "utils/constants/globalConstants.ts";
import { prepareUpdateFormData } from "pages/CreateBoardPage/form.ts";
import { z } from "zod";
import Loader from "components/ui/Loader";

interface UpdateBoardDialogProps {
  isOpen: boolean;
  onClose: () => void;
  initialData?: {
    id: string;
    boardName: string;
    workspace: TWorkspaceListing;
    userBoards: {
      id: number;
      user: {
        id: number;
      };
    }[];
    description: string;
  };
}

const UpdateBoardDialog: React.FC<UpdateBoardDialogProps> = ({
  isOpen,
  onClose,
  initialData,
}) => {
  const { t } = useTranslation();
  const [isWorkspaceDropdownOpen, setIsWorkspaceDropdownOpen] = useState(false);
  const workspaceDropdownRef = useRef<HTMLDivElement>(null);
  const [validationErrors, setValidationErrors] = useState<ValidationErrors>(
    {},
  );
  const [apiError, setApiError] = useState<string | null>(null);
  const [selectedBoardMembers, setSelectedBoardMembers] = useState<
    TWorkspaceMember[]
  >([]);
  const [updateBoard, { isLoading }] = useUpdateBoardMutation();
  const {
    data: userWorkspaces,
    isLoading: workspacesLoading,
    error: workspacesError,
  } = useGetWorkspacesForCurrentUserQuery({ page: 0, size: MAX_PAGE_SIZE });
  const boardLoading = false;
  const boardError = null;
  const [boardId, setBoardId] = useState<string | null>(null);

  const form = useForm({
    resolver: zodResolver(createUpdateBoardSchema),
    defaultValues: {
      boardName: "",
      workspace: undefined as TWorkspaceListing | undefined,
      description: "",
    },
    mode: "onChange",
  });

  const getUserFullName = (userId: number): string => {
    const workspace = userWorkspaces?.content.find(
      (ws) => ws.id === initialData?.workspace.id,
    );
    if (!workspace) return "Unknown User";

    const userWorkspace = workspace.userWorkspaces.find(
      (uw) => uw.user.id === userId,
    );

    return userWorkspace?.user.fullname || "Unknown User";
  };

  useEffect(() => {
    if (initialData) {
      setBoardId(initialData.id);
      form.setValue("boardName", initialData.boardName);
      form.setValue("description", initialData.description || "");
      setSelectedBoardMembers(
        (initialData?.userBoards || []).map((userBoard) => ({
          id: userBoard.id,
          userId: userBoard.user.id,
          name: getUserFullName(userBoard.user.id),
        })),
      );
    }
  }, [initialData]);

  useEffect(() => {
    if (initialData) {
      form.setValue(
        "workspace",
        userWorkspaces?.content.find(
          (ws) => ws.id === initialData.workspace.id,
        ),
      );
    }
  }, [userWorkspaces, initialData]);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        workspaceDropdownRef.current &&
        !workspaceDropdownRef.current.contains(event.target as Node)
      ) {
        setIsWorkspaceDropdownOpen(false);
      }
    };

    if (isOpen) {
      document.addEventListener("mousedown", handleClickOutside);
    }

    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [isOpen]);

  const handleWorkspaceSelect = (workspace: TWorkspaceListing) => {
    form.setValue("workspace", workspace);
    setSelectedBoardMembers([]); // Clear selected members when workspace changes
    setIsWorkspaceDropdownOpen(false);
    // Clear workspace validation error when selecting a new workspace
    if (validationErrors.workspaceName) {
      setValidationErrors((prev) => ({ ...prev, workspaceName: undefined }));
    }
  };

  const handleBoardNameChange = (value: string) => {
    form.setValue("boardName", value);
    // Clear board name validation error when typing
    if (validationErrors.boardName) {
      setValidationErrors((prev) => ({ ...prev, boardName: undefined }));
    }
  };

  // Handle workspace loading error
  React.useEffect(() => {
    if (workspacesError) {
      let errorMessage = "Failed to load workspaces";

      if ((workspacesError as any)?.data?.detail) {
        errorMessage = (workspacesError as any).data.detail;
      } else if ((workspacesError as any)?.data?.message) {
        errorMessage = (workspacesError as any).data.message;
      } else if ((workspacesError as any)?.message) {
        errorMessage = (workspacesError as any).message;
      }

      setApiError(errorMessage);
    }
  }, [workspacesError]);

  // Handle board loading error in update mode
  React.useEffect(() => {
    if (boardError) {
      let errorMessage = "Failed to load board data";

      if ((boardError as any)?.data?.detail) {
        errorMessage = (boardError as any).data.detail;
      } else if ((boardError as any)?.data?.message) {
        errorMessage = (boardError as any).data.message;
      } else if ((boardError as any)?.message) {
        errorMessage = (boardError as any).message;
      }

      setApiError(errorMessage);
    }
  }, [boardError]);

  const handleClose = () => {
    form.reset();
    setSelectedBoardMembers([]);
    setIsWorkspaceDropdownOpen(false);
    onClose();
  };

  const validateForm = (): boolean => {
    try {
      createUpdateBoardSchema.parse({
        boardName: form.watch("boardName"),
        workspace: form.watch("workspace"),
        description: form.watch("description"),
      });
      setValidationErrors({});
      return true;
    } catch (error) {
      if (error instanceof z.ZodError) {
        const errors: ValidationErrors = {};
        error.errors.forEach((err) => {
          if (err.path[0] === "boardName") {
            errors.boardName = err.message;
          } else if (err.path[0] === "workspace") {
            errors.workspaceName = err.message;
          }
        });
        setValidationErrors(errors);
        return false;
      }
      return false;
    }
  };

  const handleCreateOrUpdateBoard = async () => {
    if (!validateForm()) return;

    setApiError(null);

    const boardData: TCreateBoard = {
      name: form.watch("boardName").trim(),
      description: form.watch("description").trim() || undefined,
      workspaceId: form.watch("workspace")!.id,
      active: true,
    };

    const formData = prepareUpdateFormData(boardData, "");

    try {
      await updateBoard({
        boardId: parseInt(boardId!),
        body: formData,
      }).unwrap();

      handleClose();
    } catch (error: any) {
      console.error(`Board update failed:`, error);

      // Handle different error formats
      let errorMessage = `Failed to update board`;

      if (error?.data?.detail) {
        errorMessage = error.data.detail;
      } else if (error?.data?.message) {
        errorMessage = error.data.message;
      } else if (error?.message) {
        errorMessage = error.message;
      } else if (typeof error === "string") {
        errorMessage = error;
      }

      setApiError(errorMessage);
    }
  };

  if (!isOpen) return null;

  return (
    <DialogOverlay onClick={handleClose}>
      <Loader isOpen={workspacesLoading || isLoading} />
      <DialogContainer onClick={(e) => e.stopPropagation()}>
        <DialogContent>
          {/* Header */}
          <DialogHeader>
            <CloseButton onClick={handleClose} aria-label={t("common.close")}>
              <CloseIconWrapper as={CloseIcon} />
            </CloseButton>
            <DialogTitle>{t("board.updateTitle")}</DialogTitle>
            <DialogSubtitle>{t("board.updateSubtitle")}</DialogSubtitle>
          </DialogHeader>

          {/* Form Fields */}
          <FormFieldsContainer>
            {/* Board Name */}
            <FieldWrapper>
              <FieldLabel htmlFor="board-name">
                {t("board.labels.boardName")}
              </FieldLabel>
              <TextInput
                id="board-name"
                type="text"
                placeholder={t("board.placeholders.boardName")}
                value={form.watch("boardName")}
                onChange={(e) => handleBoardNameChange(e.target.value)}
                style={{
                  borderColor: validationErrors.boardName
                    ? "#e53e3e"
                    : undefined,
                }}
              />
              {validationErrors.boardName && (
                <div
                  style={{
                    color: "#e53e3e",
                    fontSize: "14px",
                    marginTop: "4px",
                  }}
                >
                  {validationErrors.boardName}
                </div>
              )}
            </FieldWrapper>

            {/* Workspace Name */}
            <FieldWrapper>
              <FieldLabel htmlFor="workspace-name">
                {t("board.labels.workspaceName")}
              </FieldLabel>
              <SelectWrapper ref={workspaceDropdownRef}>
                <SelectInput
                  id="workspace-name"
                  type="text"
                  value={form.watch("workspace")?.name || ""}
                  placeholder={t("board.placeholders.workspaceName")}
                  readOnly
                  onClick={() =>
                    setIsWorkspaceDropdownOpen(!isWorkspaceDropdownOpen)
                  }
                  style={{
                    borderColor: validationErrors.workspaceName
                      ? "#e53e3e"
                      : undefined,
                  }}
                />
                <SelectIconWrapper>
                  <ChevronDownIcon />
                </SelectIconWrapper>
                <DropdownMenu $isOpen={isWorkspaceDropdownOpen}>
                  {userWorkspaces?.content.map((workspace) => (
                    <DropdownItem
                      key={workspace.id}
                      onClick={() => handleWorkspaceSelect(workspace)}
                    >
                      {workspace.name}
                    </DropdownItem>
                  ))}
                </DropdownMenu>
              </SelectWrapper>
              {validationErrors.workspaceName && (
                <div
                  style={{
                    color: "#e53e3e",
                    fontSize: "14px",
                    marginTop: "4px",
                  }}
                >
                  {validationErrors.workspaceName}
                </div>
              )}
            </FieldWrapper>
            {/* Description */}
            <FieldWrapper>
              <FieldLabel htmlFor="board-description">
                {t("board.labels.description")}
              </FieldLabel>
              <TextArea
                id="board-description"
                placeholder="What is this workspace for?"
                value={form.watch("description")}
                onChange={(e) =>
                  form.setValue("description", e.target.value || "")
                }
              />
            </FieldWrapper>
          </FormFieldsContainer>
          {/* API Error Message */}
          {apiError && (
            <div
              style={{
                color: "#e53e3e",
                fontSize: "14px",
                marginBottom: "16px",
                padding: "12px",
                backgroundColor: "#fed7d7",
                borderRadius: "4px",
                border: "1px solid #feb2b2",
              }}
            >
              {apiError}
            </div>
          )}
        </DialogContent>

        {/* Footer */}
        <ButtonContainer>
          <SubmitButton
            onClick={handleCreateOrUpdateBoard}
            disabled={boardLoading}
            type="button"
          >
            <ButtonText>{t("board.update")}</ButtonText>
          </SubmitButton>
        </ButtonContainer>
      </DialogContainer>
    </DialogOverlay>
  );
};

export default UpdateBoardDialog;
