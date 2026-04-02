import React from "react";
import { useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import LogoIcon from "@/assets/icons/logo.svg?react";
import CloseModalIcon from "@/assets/icons/close-modal.svg?react";
import IllustrationSvg from "@/assets/icons/illustration.svg?react";
import {
  ButtonContainer,
  ButtonText,
  CloseButtonWrapper,
  CreateButton,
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
  TextArea,
  TextInput,
  TitleWrapper,
} from "./CreateWorkspacePage.styled";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  workspaceCreationSchema,
  type workspaceFormData,
} from "@/validation/workspace-shema.ts";
import { useForm } from "react-hook-form";
import { useCreateWorkspaceMutation } from "@/services/apis/workspaces";
import type { TWorkspace } from "types/workspace.type.ts";
import { useRealmUrl } from "utils/hooks/useRealmUrl.ts";

export const CreateWorkspacePage: React.FC = () => {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const [createWorkspace, { isLoading }] = useCreateWorkspaceMutation();
  const { generatePath } = useRealmUrl();

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<workspaceFormData>({
    resolver: zodResolver(workspaceCreationSchema),
    defaultValues: {
      name: "",
      description: "",
    },
  });

  const handleClose = () => {
    navigate(-1);
  };

  const onSubmit = async (data: workspaceFormData) => {
    try {
      const workspaceData: TWorkspace = {
        name: data.name,
        description: data.description || "",
      };
      await createWorkspace(workspaceData).unwrap();
      navigate(generatePath("/workspace"));
    } catch (err) {
      console.error(t("errors.failedToCreateWorkspace"), err);
    }
  };

  return (
    <PageContainer>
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
                  aria-label={t("createWorkspacePage.closeModal")}
                >
                  <CloseModalIcon />
                </CloseButtonWrapper>
                <FormTitle>{t("createWorkspacePage.title")}</FormTitle>
                <FormSubtitle>{t("createWorkspacePage.subtitle")}</FormSubtitle>
              </TitleWrapper>
            </FormHeader>
            <form onSubmit={handleSubmit(onSubmit)}>
              {/* Form Fields */}
              <FormFieldsContainer>
                {/* Workspace Name */}
                <FieldWrapper>
                  <FieldLabel htmlFor="workspace-name">
                    {t("createWorkspacePage.workspaceNameLabel")}
                  </FieldLabel>
                  <TextInput
                    id="workspace-name"
                    type="text"
                    placeholder={t(
                      "createWorkspacePage.workspaceNamePlaceholder",
                    )}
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
                  <FieldLabel htmlFor="workspace-description">
                    {t("createWorkspacePage.descriptionLabel")}
                  </FieldLabel>
                  <TextArea
                    id="workspace-description"
                    placeholder={t(
                      "createWorkspacePage.descriptionPlaceholder",
                    )}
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
              {/* Create Button */}
              <ButtonContainer>
                <CreateButton
                  //onClick={handleSubmit(handleCreateWorkspace)}
                  disabled={isLoading || isSubmitting}
                  type="submit"
                >
                  <ButtonText disabled={isLoading}>
                    {t("createWorkspacePage.createButton")}
                  </ButtonText>
                </CreateButton>
              </ButtonContainer>
            </form>
          </ModalContent>
        </ModalContainer>
      </RightSection>
    </PageContainer>
  );
};

export default CreateWorkspacePage;
