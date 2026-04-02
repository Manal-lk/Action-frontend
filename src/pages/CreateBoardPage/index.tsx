import React, { useEffect, useRef, useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { z } from "zod";
import LogoIcon from "@/assets/icons/logo.svg?react";
import CloseModalIcon from "@/assets/icons/close-modal.svg?react";
import ChevronDownIcon from "@/assets/icons/chevron-down.svg?react";
import IllustrationSvg from "@/assets/icons/illustration.svg?react";
import { prepareFormData } from "./form";
import type { TCreateBoard, ValidationErrors } from "@/types/board.type";
import {
  ButtonContainer,
  ButtonText,
  CloseButtonWrapper,
  CreateButton,
  DropdownItem,
  DropdownMenu,
  FieldLabel,
  FieldWrapper,
  FormFieldsContainer,
  FormHeader,
  FormSubtitle,
  FormTitle,
  IllustrationContainer,
  IllustrationTagline,
  IllustrationWrapper,
  LeftSection,
  LogoContainer,
  LogoIconWrapper,
  LogoSubtitle,
  LogoTextWrapper,
  LogoTitle,
  LogoWrapper,
  ModalBackgroundInner,
  ModalBackgroundMiddle,
  ModalBackgroundOuter,
  ModalContainer,
  ModalContent,
  PageContainer,
  RightSection,
  SelectIconWrapper,
  SelectInput,
  SelectWrapper,
  TextArea,
  TextInput,
  TitleWrapper,
} from "./CreateBoardPage.styled";
import { useCreateBoardMutation } from "services/apis/boards.ts";
import { useGetWorkspacesForCurrentUserQuery } from "services/apis/workspaces.ts";
import { MAX_PAGE_SIZE } from "utils/constants/globalConstants.ts";
import type { TWorkspaceListing } from "types/workspace.type.ts";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { createUpdateBoardSchema } from "utils/validationSchemas.ts";
import Loader from "components/ui/Loader";
import { useRealmUrl } from "utils/hooks/useRealmUrl.ts";

export const CreateBoardPage: React.FC = () => {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const form = useForm({
    resolver: zodResolver(createUpdateBoardSchema),
    defaultValues: {
      boardName: "",
      workspace: null as TWorkspaceListing | null,
      description: "",
    },
  });
  const [isWorkspaceDropdownOpen, setIsWorkspaceDropdownOpen] = useState(false);
  const [validationErrors, setValidationErrors] = useState<ValidationErrors>(
    {},
  );
  const [isCreating, setIsCreating] = useState(false);
  const [apiError, setApiError] = useState<string | null>(null);
  const workspaceDropdownRef = useRef<HTMLDivElement>(null);
  const {
    data: userWorkspaces,
    isLoading: workspacesLoading,
    error: workspacesError,
  } = useGetWorkspacesForCurrentUserQuery({ page: 0, size: MAX_PAGE_SIZE });
  const [createBoard, { isLoading }] = useCreateBoardMutation();
  const { generatePath } = useRealmUrl();

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        workspaceDropdownRef.current &&
        !workspaceDropdownRef.current.contains(event.target as Node)
      ) {
        setIsWorkspaceDropdownOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // Auto-select workspace from URL parameter
  useEffect(() => {
    const workspaceIdParam = searchParams.get("workspaceId");

    if (
      workspaceIdParam &&
      userWorkspaces?.content &&
      !form.watch("workspace")
    ) {
      const workspaceId = parseInt(workspaceIdParam, 10);
      const foundWorkspace = userWorkspaces.content.find(
        (ws) => ws.id === workspaceId,
      );

      if (foundWorkspace) {
        form.setValue("workspace", foundWorkspace);
      }
    }
  }, [searchParams, userWorkspaces, form]);

  const handleClose = () => {
    navigate(-1);
  };

  const handleWorkspaceSelect = (workspace: TWorkspaceListing) => {
    form.setValue("workspace", workspace);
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

  const handleCreateBoard = async () => {
    if (!validateForm()) return;
    if (isCreating) return;

    setIsCreating(true);
    setApiError(null);

    const createBoardData: TCreateBoard = {
      name: form.watch("boardName").trim(),
      description: form.watch("description").trim() || undefined,
      workspaceId: form.watch("workspace")!.id,
      active: true,
    };

    const formData = prepareFormData(createBoardData, "");

    try {
      const result = await createBoard({
        body: formData,
      }).unwrap();

      navigate(generatePath(`/boards/${result}`));
    } catch (error: any) {
      // Handle different error formats
      let errorMessage = t("errors.failedToCreateBoard");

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
    } finally {
      setIsCreating(false);
    }
  };

  // Handle workspace loading error
  React.useEffect(() => {
    if (workspacesError) {
      let errorMessage = t("errors.failedToLoadWorkspaces");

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

  return (
    <PageContainer>
      <Loader isOpen={workspacesLoading || isLoading} />
      {/* Left Section - Logo and Illustration */}
      <LeftSection>
        <LogoContainer>
          <LogoWrapper>
            <LogoIconWrapper>
              <LogoIcon width="42" height="43" />
            </LogoIconWrapper>
            <LogoTextWrapper>
              <LogoTitle>{t("branding.platformTitle")} </LogoTitle>
              <LogoSubtitle>{t("branding.platformSubtitle")}</LogoSubtitle>
            </LogoTextWrapper>
          </LogoWrapper>
        </LogoContainer>

        <IllustrationContainer>
          <IllustrationWrapper>
            <IllustrationSvg width="425" height="318" />
          </IllustrationWrapper>
          <IllustrationTagline>{t("branding.tagline")}</IllustrationTagline>
        </IllustrationContainer>
      </LeftSection>

      {/* Right Section - Modal Form */}
      <RightSection>
        <ModalContainer>
          <ModalBackgroundOuter />
          <ModalBackgroundMiddle />
          <ModalBackgroundInner />

          <ModalContent>
            {/* Form Header */}
            <FormHeader>
              <TitleWrapper>
                <CloseButtonWrapper
                  onClick={handleClose}
                  aria-label={t("createBoardPage.closeModal")}
                >
                  <CloseModalIcon />
                </CloseButtonWrapper>
                <FormTitle>{t("createBoardPage.title")}</FormTitle>
                <FormSubtitle>{t("createBoardPage.subtitle")}</FormSubtitle>
              </TitleWrapper>
            </FormHeader>

            {/* Form Fields */}
            <FormFieldsContainer>
              {/* Board Name */}
              <FieldWrapper>
                <FieldLabel htmlFor="board-name">
                  {t("createBoardPage.boardNameLabel")}
                </FieldLabel>
                <TextInput
                  id="board-name"
                  type="text"
                  placeholder={t("createBoardPage.boardNamePlaceholder")}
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
                  {t("createBoardPage.workspaceLabel")}
                </FieldLabel>
                <SelectWrapper ref={workspaceDropdownRef}>
                  <SelectInput
                    id="workspace-name"
                    type="text"
                    value={form.watch("workspace")?.name || ""}
                    placeholder={t("createBoardPage.workspacePlaceholder")}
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
                  {t("createBoardPage.descriptionLabel")}
                </FieldLabel>
                <TextArea
                  id="board-description"
                  placeholder={t("createBoardPage.descriptionPlaceholder")}
                  value={form.watch("description")}
                  onChange={(e) => form.setValue("description", e.target.value)}
                />
              </FieldWrapper>
            </FormFieldsContainer>

            {/* Create Button */}
            <ButtonContainer>
              <CreateButton
                onClick={handleCreateBoard}
                disabled={isCreating}
                type="button"
              >
                <ButtonText disabled={isCreating}>
                  {isCreating
                    ? t("createBoardPage.creatingButton")
                    : t("createBoardPage.createButton")}
                </ButtonText>
              </CreateButton>
            </ButtonContainer>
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
          </ModalContent>
        </ModalContainer>
      </RightSection>
    </PageContainer>
  );
};

export default CreateBoardPage;
