import React, {
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import { Portal } from "@chakra-ui/react";
import { useParams } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { useTranslation } from "react-i18next";
import { Controller, useForm, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import type {
  Action,
  ActionForm,
  Column,
  SimplifiedBoardColumn,
} from "@/types/kanban.type";
import { useCreateUpdateActionMutation } from "services/apis/actions.api.ts";
import { setLoading } from "services/slices/global.ts";
import { useGetUsersWithAccessToBoardQuery } from "services/apis/users.api.ts";
import { Mention } from "react-mentions";
import { makeSelectConnectedUser } from "services/selectors/global.ts";
import { createStructuredSelector } from "reselect";
import { createActionFormSchema } from "@/validation/action-form-schema.ts";
import { BoardContext } from "components/kanban/BoardContext.ts";
import { CustomFieldsType } from "types/custom-fields.type.ts";
import { useGetAllCustomFieldOptionsByTypeQuery } from "services/apis/custom-fields.ts";
import { getAvatarColor, getInitials, type User } from "@/utils/userHelpers";
import { UserSelector } from "./UserSelector";
import { StatusButton } from "./StatusButton";
import {
  getPriorityBgColor,
  getPriorityColor,
  getStatusBgColor,
  getStatusColor,
} from "./statusColors";
import { MemberAvatars } from "./MemberAvatars";
import { AssigneeAvatar } from "./AssigneeAvatar";
import { TabNavigation, type TabType } from "./TabNavigation";
import { ChecklistTabContent } from "./ChecklistTabContent";
import { FilesTabContent } from "./FilesTabContent";
import { HistoryTabContent } from "./HistoryTabContent";
import { NumberInputField } from "./NumberInputField";
import { ValidationError } from "./ValidationError";

// Generic Components
import { IconButton, MetadataField, TextInput } from ".";
import { DateInputField } from "./DateInputField";

// Icons
import CalendarAltIcon from "@/assets/icons/calendar-alt.svg?react";
import CloseAltIcon from "@/assets/icons/close-alt.svg?react";
import HoursIcon from "@/assets/icons/hours.svg?react";
import BoldIcon from "@/assets/icons/text-bold.svg?react";
import ItalicIcon from "@/assets/icons/text-italic.svg?react";
import UnderlineIcon from "@/assets/icons/text-underline.svg?react";
import BulletListIcon from "@/assets/icons/list-bullets.svg?react";
import NumberListIcon from "@/assets/icons/list-numbers.svg?react";
import UndoIcon from "@/assets/icons/undo.svg?react";
import RedoIcon from "@/assets/icons/redo.svg?react";

// Styled Components
import {
  CancelButton,
  CloseButton,
  DescriptionBox,
  DescriptionContainer,
  DescriptionLabel,
  DescriptionToolbar,
  DialogFooter,
  DialogInnerContainer,
  DialogOverlay,
  DialogScrollContent,
  DiscussionScrollContainer,
  HeaderContainer,
  HeaderRightGroup,
  HeaderTopRow,
  MetadataBottomRow,
  MetadataRow,
  MetadataTopRow,
  SaveButton,
  StyledTextarea,
  TabsContainer,
  ToolbarDivider,
} from "./UpdateActionDialog.styled";

import {
  StatusDot,
  StatusDropdownContainer,
  StatusDropdownItem,
  StatusLabel,
} from "./StatusDropdown.styled";
import { Comments } from "@/components/comment";
import {useGetAttachmentsByActionIdQuery} from "services/apis/attachments.api.ts";

// ===========================
// TYPES & INTERFACES
// ===========================

export interface UpdateActionDialogProps {
  isOpen: boolean;
  onClose: () => void;
  actionData?: Action;
  boardColumn?: SimplifiedBoardColumn | null;
  offset?: number;
}

// ===========================
// SELECTOR
// ===========================

const structuredSelector = createStructuredSelector({
  connectedUser: makeSelectConnectedUser,
});

// ===========================
// MAIN COMPONENT
// ===========================

export const UpdateActionDialog: React.FC<UpdateActionDialogProps> = ({
  isOpen,
  onClose,
  actionData,
  boardColumn,
  offset,
}) => {
  const { t } = useTranslation();
  const { boardId } = useParams();
  const dispatch = useDispatch();
  const { connectedUser } = useSelector(structuredSelector);
  const [createUpdateAction] = useCreateUpdateActionMutation();
  const [mentions, setMentions] = useState<number[]>([]);

  // Validation schema
  const actionFormSchema = useMemo(
    () => createActionFormSchema(t, true), // true = update mode
    [t],
  );

  // Fetch board users for mentions
  const { data: boardUsers } = useGetUsersWithAccessToBoardQuery(
    {
      boardId: boardId!,
    },
    { refetchOnMountOrArgChange: true },
  );

  // Fetch priority options
  const { data: priorityOptions } = useGetAllCustomFieldOptionsByTypeQuery({
    type: CustomFieldsType.PRIORITY,
  });

  // Fetch attachments
  const {
    data: attachments,
    isLoading: isAttachmentsLoading,
    error: attachmentsError,
  } = useGetAttachmentsByActionIdQuery(
      { boardId: Number(boardId), actionId: actionData?.id! },
      { skip: !actionData?.id || !boardId },
  );

  // Get board columns from context
  const { board } = useContext(BoardContext);
  const columnOptions = useMemo(() => {
    return board.columns.map((column: Column) => ({
      id: column.id,
      name: column.name,
      actionsLength: column.actions.length,
    }));
  }, [board]);

  // React Hook Form
  const {
    handleSubmit,
    control,
    setValue,
    formState: { errors },
  } = useForm<ActionForm>({
    defaultValues: {
      title: actionData?.title || "",
      description: actionData?.description || "",
      dueDate:
        (actionData?.dueDate && new Date(actionData?.dueDate)) || undefined,
      assignee: actionData?.assignee || undefined,
      members: actionData?.members || [],
      priority: actionData?.priority || undefined,
      boardColumn: actionData?.boardColumn || boardColumn || undefined,
      estimation: actionData?.estimation || undefined,
      checkLists: actionData?.checkLists || [],
    },
    mode: "onChange",
    resolver: zodResolver(actionFormSchema),
  });

  // Watch form fields
  const assigneeField = useWatch({ control, name: "assignee" });
  const membersField = useWatch({ control, name: "members" });
  const checklistField = useWatch({ control, name: "checkLists" });

  // UI State management
  const [activeTab, setActiveTab] = useState<TabType>("checklist");
  const [showMembersPopover, setShowMembersPopover] = useState(false);
  const [showAssigneePopover, setShowAssigneePopover] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<
    "status" | "priority" | null
  >(null);
  const [showValidationError, setShowValidationError] = useState(false);

  // Refs for click-outside detection
  const statusDropdownRef = useRef<HTMLDivElement>(null);
  const priorityDropdownRef = useRef<HTMLDivElement>(null);

  // Calculate checklist progress
  const totalItems =
    checklistField?.reduce((sum, cl) => sum + cl.items.length, 0) || 0;
  const completedItems =
    checklistField?.reduce(
      (sum, cl) => sum + cl.items.filter((item) => item.checked).length,
      0,
    ) || 0;
  const checklistProgress = `${completedItems}/${totalItems}`;

  // Transform board users to User type for MembersPopover
  const availableMembers: User[] =
    boardUsers?.content?.map((user) => ({
      id: user.id,
      name: user.name || user.fullName || user.username,
      initials: getInitials(user.fullName || user.name || user.username),
      avatarColor: getAvatarColor(user.id),
    })) || [];

  // Fetch users for mentions
  const fetchUsers = useCallback(
    (query: string, callback: (data: any[]) => void) => {
      if (!boardUsers?.content) return callback([]);
      const filtered = boardUsers.content.filter(
        (user) =>
          user?.name?.toLowerCase().includes(query?.toLowerCase()) &&
          user?.id != connectedUser?.id,
      );
      callback(filtered.map((u) => ({ id: u.id.toString(), display: u.name })));
    },
    [boardUsers, connectedUser],
  );

  // Add mentions handler
  const addMentions = (value = "") => {
    const previous = actionData?.description ?? "";
    const addedText = value.startsWith(previous)
      ? value.slice(previous.length).trim()
      : value;
    const mentionIds = [
      ...new Set(
        [...addedText.matchAll(/@\[[^\]]+]\((\d+)\)/g)].map((m) =>
          Number(m[1]),
        ),
      ),
    ];
    setMentions(mentionIds);
  };

  // Checklist handlers
  const handleAddChecklist = () => {
    const currentChecklists = checklistField || [];
    setValue("checkLists", [
      ...currentChecklists,
      {
        title: t("action.checklist.checklistPlaceholder"),
        items: [],
      },
    ]);
  };

  const handleAddChecklistItem = (checklistIndex: number) => {
    const currentChecklists = checklistField || [];
    const updatedChecklists = currentChecklists.map((cl, idx) => {
      if (idx === checklistIndex) {
        return {
          ...cl,
          items: [
            ...cl.items,
            {
              description: t("action.checklist.itemPlaceholder"),
              checked: false,
            },
          ],
        };
      }
      return cl;
    });
    setValue("checkLists", updatedChecklists);
  };

  const handleDeleteChecklist = (checklistIndex: number) => {
    const currentChecklists = checklistField || [];
    const updatedChecklists = currentChecklists.filter(
      (_, idx) => idx !== checklistIndex,
    );
    setValue("checkLists", updatedChecklists);
  };

  const handleUpdateChecklist = (
    checklistIndex: number,
    updatedChecklist: any,
  ) => {
    const currentChecklists = checklistField || [];
    const updatedChecklists = currentChecklists.map((cl, idx) =>
      idx === checklistIndex ? updatedChecklist : cl,
    );
    setValue("checkLists", updatedChecklists);
  };

  // Handlers
  const handleClose = () => {
    onClose();
  };

  const onSubmit = useCallback(
    async (payload: ActionForm) => {
      if (
        !boardColumn?.id &&
        !payload?.boardColumn?.id &&
        !actionData?.boardColumn?.id
      ) {
        console.error("Missing board column");
        return;
      }

      const action = {
        ...payload,
        id: actionData?.id,
        offset: offset ?? payload.boardColumn?.actionsLength ?? 0,
        memberTagIds: mentions,
        boardColumn:
          payload.boardColumn || boardColumn || actionData?.boardColumn,
      };

      try {
        dispatch(setLoading(true));
        await createUpdateAction({ action, boardId: boardId! }).unwrap();
        dispatch(setLoading(false));
        onClose();
      } catch (error) {
        dispatch(setLoading(false));
      }
    },
    [
      actionData,
      createUpdateAction,
      boardId,
      onClose,
      dispatch,
      mentions,
      boardColumn,
      offset,
    ],
  );

  const handleAssigneeChange = (user: User) => {
    // Si on clique sur l'assignee déjà sélectionné, on le désélectionne
    if (assigneeField && assigneeField.id === user.id) {
      setValue("assignee", undefined);
    } else {
      setValue("assignee", { id: user.id, name: user.name });
    }
    setShowAssigneePopover(false);
  };

  const handleMemberToggle = (user: User) => {
    const currentMembers = membersField || [];
    const exists = currentMembers.find((m) => m.id === user.id);

    if (exists) {
      setValue(
        "members",
        currentMembers.filter((m) => m.id !== user.id),
      );
    } else {
      setValue("members", [
        ...currentMembers,
        { id: user.id, name: user.name },
      ]);
    }
  };

  // Click-outside handler for dropdowns
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        statusDropdownRef.current &&
        !statusDropdownRef.current.contains(event.target as Node)
      ) {
        if (openDropdown === "status") setOpenDropdown(null);
      }
      if (
        priorityDropdownRef.current &&
        !priorityDropdownRef.current.contains(event.target as Node)
      ) {
        if (openDropdown === "priority") setOpenDropdown(null);
      }
    };

    if (openDropdown) {
      document.addEventListener("mousedown", handleClickOutside);
      return () => {
        document.removeEventListener("mousedown", handleClickOutside);
      };
    }
  }, [openDropdown]);

  // Click-outside handler for popovers (members & assignee)
  useEffect(() => {
    const handleClickOutsidePopovers = (event: MouseEvent) => {
      const target = event.target as HTMLElement;

      // Check if click is outside UserSelector popover
      const isInsidePopover =
        target.closest('[role="dialog"]') || target.closest("[data-popover]");
      const isInsideDialog = target.closest('[data-dialog="update-action"]');

      if (!isInsidePopover && isInsideDialog) {
        setShowMembersPopover(false);
        setShowAssigneePopover(false);
      }
    };

    if (isOpen && (showMembersPopover || showAssigneePopover)) {
      // Small delay to avoid closing immediately on open
      setTimeout(() => {
        document.addEventListener("mousedown", handleClickOutsidePopovers);
      }, 100);

      return () => {
        document.removeEventListener("mousedown", handleClickOutsidePopovers);
      };
    }
  }, [isOpen, showMembersPopover, showAssigneePopover]);

  if (!isOpen) return null;

  return (
    <Portal>
      <DialogOverlay onClick={handleClose}>
        <DialogInnerContainer
          onClick={(e) => e.stopPropagation()}
          data-dialog="update-action"
        >
          {/* VALIDATION ERROR */}
          {showValidationError && Object.keys(errors).length > 0 && (
            <div style={{ padding: "0 17px", paddingTop: "17px" }}>
              <ValidationError
                message={
                  errors.title?.message ||
                  errors.boardColumn?.message ||
                  errors.priority?.message ||
                  t("validation.required")
                }
                onClose={() => setShowValidationError(false)}
              />
            </div>
          )}

          {/* HEADER SECTION */}
          <HeaderContainer>
            <HeaderTopRow>
              <Controller
                name="title"
                control={control}
                render={({ field }) => (
                  <TextInput
                    value={field.value || ""}
                    onChange={field.onChange}
                    placeholder={t("action.placeholders.title")}
                  />
                )}
              />
              <HeaderRightGroup>
                <Controller
                  name="dueDate"
                  control={control}
                  render={({ field }) => (
                    <DateInputField
                      icon={<CalendarAltIcon />}
                      value={field.value}
                      onChange={(date) => field.onChange(date)}
                      placeholder={t("action.labels.dueDate")}
                    />
                  )}
                />
                <CloseButton onClick={handleClose}>
                  <CloseAltIcon />
                </CloseButton>
              </HeaderRightGroup>
            </HeaderTopRow>

            {/* METADATA ROWS */}
            <MetadataRow>
              <MetadataTopRow>
                {/* Status Dropdown */}
                <div ref={statusDropdownRef} style={{ position: "relative" }}>
                  <Controller
                    name="boardColumn"
                    control={control}
                    render={({ field }) => (
                      <>
                        <StatusButton
                          label={field.value?.name || t("action.labels.status")}
                          color={
                            field.value
                              ? getStatusColor(field.value.name)
                              : "#5b45ff"
                          }
                          onClick={() =>
                            setOpenDropdown(
                              openDropdown === "status" ? null : "status",
                            )
                          }
                          isOpen={openDropdown === "status"}
                          hasValue={!!field.value}
                          backgroundColor={
                            field.value
                              ? getStatusBgColor(field.value.name)
                              : undefined
                          }
                        />
                        <StatusDropdownContainer
                          $isOpen={openDropdown === "status"}
                        >
                          {columnOptions.map((column) => (
                            <StatusDropdownItem
                              key={column.id}
                              $isSelected={field.value?.id === column.id}
                              onClick={() => {
                                field.onChange({
                                  id: column.id,
                                  name: column.name,
                                  actionsLength: column.actionsLength || 0,
                                });
                                setOpenDropdown(null);
                              }}
                            >
                              <StatusDot
                                style={{
                                  backgroundColor: getStatusColor(column.name),
                                }}
                              />
                              <StatusLabel>{column.name}</StatusLabel>
                            </StatusDropdownItem>
                          ))}
                        </StatusDropdownContainer>
                      </>
                    )}
                  />
                </div>

                {/* Priority Dropdown */}
                <div ref={priorityDropdownRef} style={{ position: "relative" }}>
                  <Controller
                    name="priority"
                    control={control}
                    render={({ field }) => (
                      <>
                        <StatusButton
                          label={
                            field.value?.label || t("action.labels.priority")
                          }
                          color={
                            field.value
                              ? getPriorityColor(field.value.label)
                              : "#F59E0B"
                          }
                          onClick={() =>
                            setOpenDropdown(
                              openDropdown === "priority" ? null : "priority",
                            )
                          }
                          isOpen={openDropdown === "priority"}
                          hasValue={!!field.value}
                          backgroundColor={
                            field.value
                              ? getPriorityBgColor(field.value.label)
                              : undefined
                          }
                        />
                        <StatusDropdownContainer
                          $isOpen={openDropdown === "priority"}
                        >
                          {priorityOptions?.map((option) => (
                            <StatusDropdownItem
                              key={option.id}
                              $isSelected={field.value?.id === option.id}
                              onClick={() => {
                                field.onChange(option);
                                setOpenDropdown(null);
                              }}
                            >
                              <StatusDot
                                style={{
                                  backgroundColor: getPriorityColor(
                                    option.label,
                                  ),
                                }}
                              />
                              <StatusLabel>{option.label}</StatusLabel>
                            </StatusDropdownItem>
                          ))}
                        </StatusDropdownContainer>
                      </>
                    )}
                  />
                </div>

                {/* Effort Estimation - Number Input */}
                <Controller
                  name="estimation"
                  control={control}
                  render={({ field }) => (
                    <NumberInputField
                      icon={<HoursIcon />}
                      value={field.value}
                      onChange={(val) => field.onChange(val)}
                      placeholder={t("action.placeholders.estimation")}
                      suffix="h"
                    />
                  )}
                />
              </MetadataTopRow>

              <MetadataBottomRow>
                {/* Assignee */}
                {assigneeField ? (
                  <AssigneeAvatar
                    assignee={assigneeField}
                    onAddClick={() => setShowAssigneePopover(true)}
                  />
                ) : (
                  <MetadataField
                    icon={<HoursIcon />}
                    label={t("action.placeholders.assignee")}
                    onClick={() => setShowAssigneePopover(true)}
                  />
                )}

                {/* Members */}
                {membersField && membersField.length > 0 ? (
                  <MemberAvatars
                    members={membersField}
                    onAddClick={() => setShowMembersPopover(true)}
                    maxDisplay={3}
                  />
                ) : (
                  <MetadataField
                    icon={<HoursIcon />}
                    label={t("action.placeholders.members")}
                    onClick={() => setShowMembersPopover(true)}
                  />
                )}
              </MetadataBottomRow>
            </MetadataRow>
          </HeaderContainer>

          {/* SCROLLABLE CONTENT - Only Description */}
          <DialogScrollContent>
            {/* DESCRIPTION SECTION */}
            <DescriptionContainer>
              <DescriptionLabel>
                {t("action.labels.description")}
              </DescriptionLabel>
              <DescriptionBox>
                {/* Toolbar */}
                <DescriptionToolbar>
                  <IconButton
                    icon={<BoldIcon />}
                    ariaLabel={t("common.bold", "Bold")}
                  />
                  <IconButton
                    icon={<ItalicIcon />}
                    ariaLabel={t("common.italic", "Italic")}
                  />
                  <IconButton
                    icon={<UnderlineIcon />}
                    ariaLabel={t("common.underline", "Underline")}
                  />
                  <ToolbarDivider />
                  <IconButton
                    icon={<BulletListIcon />}
                    ariaLabel={t("common.bulletList", "Bullet List")}
                  />
                  <IconButton
                    icon={<NumberListIcon />}
                    ariaLabel={t("common.numberList", "Number List")}
                  />
                  <ToolbarDivider />
                  <IconButton
                    icon={<UndoIcon />}
                    ariaLabel={t("common.undo", "Undo")}
                  />
                  <IconButton
                    icon={<RedoIcon />}
                    ariaLabel={t("common.redo", "Redo")}
                  />
                </DescriptionToolbar>

                {/* Textarea with Mentions */}
                <Controller
                  name="description"
                  control={control}
                  render={({ field }) => (
                    <StyledTextarea
                      value={field.value || ""}
                      onChange={(_, newValue) => {
                        addMentions(newValue);
                        field.onChange(newValue);
                      }}
                      placeholder={t("action.placeholders.description")}
                    >
                      <Mention
                        trigger="@"
                        data={fetchUsers}
                        markup="@[__display__](__id__)"
                        displayTransform={(_, display) => `@${display}`}
                        className="mention"
                        appendSpaceOnAdd
                      />
                    </StyledTextarea>
                  )}
                />
              </DescriptionBox>
            </DescriptionContainer>
          </DialogScrollContent>

          {/* TAB NAVIGATION - Outside scroll */}
          <TabsContainer>
            <TabNavigation
              activeTab={activeTab}
              onTabChange={setActiveTab}
              checklistProgress={checklistProgress}
              actionId={actionData?.id}
              attachmentCount={attachments?.length}
            />

            {/* TAB CONTENT */}
            {activeTab === "checklist" && (
              <ChecklistTabContent
                checklists={checklistField || []}
                onAddChecklist={handleAddChecklist}
                onAddChecklistItem={handleAddChecklistItem}
                onDeleteChecklist={handleDeleteChecklist}
                onUpdateChecklist={handleUpdateChecklist}
              />
            )}

            {/* Placeholder pour les autres tabs */}
            {activeTab === "files" && (
              <FilesTabContent actionId={actionData?.id} attachments={attachments} loading={isAttachmentsLoading} error={attachmentsError}/>
            )}
            {activeTab === "discussion" && (
              <DiscussionScrollContainer>
                <Comments actionId={actionData?.id} boardId={boardId!} />
              </DiscussionScrollContainer>
            )}
            {activeTab === "history" && (
              <HistoryTabContent actionId={actionData?.id} boardId={boardId!} />
            )}
          </TabsContainer>

          {/* FOOTER */}
          <DialogFooter>
            <CancelButton onClick={handleClose}>
              {t("common.cancel")}
            </CancelButton>
            <SaveButton
              onClick={handleSubmit(onSubmit, () => {
                // Show validation error when form is invalid
                setShowValidationError(true);
              })}
            >
              {t("common.save")}
            </SaveButton>
          </DialogFooter>
        </DialogInnerContainer>
      </DialogOverlay>

      {/* Assignee Selector - Single Select */}
      <UserSelector
        isOpen={showAssigneePopover}
        onClose={() => setShowAssigneePopover(false)}
        users={availableMembers}
        title={t("action.labels.assignee")}
        searchPlaceholder={t("action.placeholders.assignee")}
        mode="single"
        selectedUser={
          assigneeField
            ? {
                id: assigneeField.id,
                name: assigneeField.name,
                initials: getInitials(assigneeField.name),
                avatarColor: getAvatarColor(assigneeField.id),
              }
            : null
        }
        onUserSelect={handleAssigneeChange}
      />

      {/* Members Selector - Multi Select */}
      <UserSelector
        isOpen={showMembersPopover}
        onClose={() => setShowMembersPopover(false)}
        users={availableMembers}
        title={t("action.labels.members")}
        searchPlaceholder={t("action.placeholders.members")}
        mode="multi"
        selectedUsers={(membersField || []).map((m) => ({
          id: m.id,
          name: m.name,
          initials: getInitials(m.name),
          avatarColor: getAvatarColor(m.id),
        }))}
        onUserToggle={handleMemberToggle}
      />
    </Portal>
  );
};
