import React, {useCallback, useContext, useEffect, useMemo, useRef, useState,} from "react";
import {useTranslation} from "react-i18next";
import {InputGroup, NumberInput} from "@chakra-ui/react";
import HoursIcon from "@/assets/icons/hours.svg?react";
import PlusIcon from "@/assets/icons/plus.svg?react";
import CloseIcon from "@/assets/icons/action-close.svg?react";
import UserIcon from "@/assets/icons/action-user.svg?react";
import ChevronDownIcon from "@/assets/icons/chevron-down.svg?react";
import {DatePicker} from "@/components/ui/DatePicker";
import {
  AddItemButton,
  AssigneeSelectContent,
  AssigneeSelectPlaceholder,
  AssigneeTag,
  AssigneeTagIcon,
  AssigneeTagText,
  ChecklistWrapper,
  CloseButton,
  CreateButton,
  DialogContainer,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogOverlay,
  DialogSubtitle,
  DialogTitle,
  DropdownItem,
  DropdownMenu,
  EffortEstimationWrapper,
  FieldLabel,
  FieldWrapper,
  FormFieldsContainer,
  SelectContainer,
  SelectIconWrapper,
  SelectInput,
  SelectWrapper,
  StyledInput,
  StyledTextarea,
  TwoColumnFields,
} from "./CreateActionDialog.styled";
import {Controller, useForm, useWatch} from "react-hook-form";
import {useGetUsersWithAccessToBoardQuery} from "services/apis/users.api.ts";
import {useParams} from "react-router-dom";
import {useCreateUpdateActionMutation} from "services/apis/actions.api.ts";
import {ErrorMessageField} from "components/ui/ErrorMessageField";
import {setLoading} from "services/slices/global.ts";
import {useDispatch, useSelector} from "react-redux";
import {CustomFieldsType} from "types/custom-fields.type.ts";
import {useGetAllCustomFieldOptionsByTypeQuery} from "services/apis/custom-fields.ts";
import {BoardContext} from "components/kanban/BoardContext.ts";
import type {Column} from "@/types";
import type {Action, ActionForm, SimplifiedBoardColumn,} from "types/kanban.type.ts";
import {zodResolver} from "@hookform/resolvers/zod";
import {createActionFormSchema} from "@/validation/action-form-schema.ts";
import {Mention} from "react-mentions";
import {makeSelectConnectedUser} from "services/selectors/global.ts";
import {createStructuredSelector} from "reselect";
import {ChecklistItems} from "components/kanban/ChecklistItems.tsx";
import {EditableChecklistName} from "components/kanban/EditableChecklistName.tsx";

interface CreateActionDialogProps {
  actionData?: Action;
  isOpen: boolean;
  onClose: () => void;
  boardColumn?: SimplifiedBoardColumn | null;
  offset?: number;
  onActionCreatedOrUpdated: () => Promise<any>;
}

const structuredSelector = createStructuredSelector({
  connectedUser: makeSelectConnectedUser,
});
export const CreateActionDialog: React.FC<CreateActionDialogProps> = ({
  actionData,
  isOpen,
  onClose,
  boardColumn,
  offset,
  onActionCreatedOrUpdated,
}) => {
  const { connectedUser } = useSelector(structuredSelector);
  const { t } = useTranslation();
  const actionFormSchema = useMemo(
    () => createActionFormSchema(t, actionData?.id != undefined),
    [t, actionData?.id],
  );

  const { boardId } = useParams();
  const dispatch = useDispatch();
  const [mentions, setMentions] = useState<number[]>([]);
  const { data: boardUsers } = useGetUsersWithAccessToBoardQuery({
    boardId: boardId!,
  });

  const { data: priorityOptions } = useGetAllCustomFieldOptionsByTypeQuery({
    type: CustomFieldsType.PRIORITY,
  });

  const { board } = useContext(BoardContext);
  const columnOptions = useMemo(() => {
    return board.columns.map((column: Column) => ({
      id: column.id,
      name: column.name,
      actionsLength: column.actions.length,
    }));
  }, [board]);

  const [createUpdateAction] = useCreateUpdateActionMutation();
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
    [boardUsers],
  );

  const {
    register,
    handleSubmit,
    control,
    formState: { errors },
    setValue,
  } = useForm<ActionForm>({
    defaultValues: {
      title: actionData?.title || undefined,
      description: actionData?.description || undefined,
      dueDate:
        (actionData?.dueDate && new Date(actionData?.dueDate)) || undefined,
      assignee: actionData?.assignee || undefined,
      members: actionData?.members || [],
      priority: actionData?.priority || undefined,
      boardColumn: actionData?.boardColumn || boardColumn || undefined,
      estimation: Number.isNaN(actionData?.estimation)
        ? undefined
        : actionData?.estimation,
      checkLists: actionData?.checkLists || [],
    },
    mode: "onChange",
    resolver: zodResolver(actionFormSchema),
  });

  const titleField = useWatch({ control, name: "title" });
  const assigneeField = useWatch({ control, name: "assignee" });
  const membersField = useWatch({ control, name: "members" });
  const priorityField = useWatch({ control, name: "priority" });
  const boardColumnField = useWatch({ control, name: "boardColumn" });
  const checklistField = useWatch({ control, name: "checkLists" });

  const onSubmit = useCallback(
    async (payload: ActionForm) => {
      if (!boardColumn?.id && !payload?.boardColumn?.id) return;
      const action = {
        id: actionData?.id,
        offset: offset ?? payload.boardColumn?.actionsLength,
        memberTagIds: mentions,
        ...payload,
      };
      dispatch(setLoading(true));
      await createUpdateAction({ action, boardId: boardId! });
      await onActionCreatedOrUpdated();
      dispatch(setLoading(false));
      onClose();
    },
    [createUpdateAction, boardId, mentions],
  );

  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const assigneeDropdownRef = useRef<HTMLDivElement>(null);
  const membersDropdownRef = useRef<HTMLDivElement>(null);
  const priorityDropdownRef = useRef<HTMLDivElement>(null);
  const columnDropdownRef = useRef<HTMLDivElement>(null);

  const actionDialogRef = useRef<HTMLDivElement>(null);

  // Handle click outside to close dropdowns
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        assigneeDropdownRef.current &&
        !assigneeDropdownRef.current.contains(event.target as Node)
      ) {
        if (openDropdown === "assignee") setOpenDropdown(null);
      }
      if (
        columnDropdownRef.current &&
        !columnDropdownRef.current.contains(event.target as Node)
      ) {
        if (openDropdown === "column") setOpenDropdown(null);
      }
      if (
        priorityDropdownRef.current &&
        !priorityDropdownRef.current.contains(event.target as Node)
      ) {
        if (openDropdown === "priority") setOpenDropdown(null);
      }
      if (
        membersDropdownRef.current &&
        !membersDropdownRef.current.contains(event.target as Node)
      ) {
        if (openDropdown === "members") setOpenDropdown(null);
      }
    };
    const handleEscKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        if (openDropdown) {
          setOpenDropdown(null);
          actionDialogRef.current?.focus();
        }
        if (actionDialogRef.current?.isEqualNode(event.target as Node)) {
          onClose();
        }
      }
    };

    if (isOpen) {
      document.addEventListener("mousedown", handleClickOutside);
      document.addEventListener("keydown", handleEscKeyDown);
    }
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleEscKeyDown);
    };
  }, [isOpen, openDropdown]);

  if (!isOpen) return null;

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
  return (
    <DialogOverlay
      ref={actionDialogRef}
      tabIndex={-1}
      onClick={onClose}
      data-no-dnd={true}
    >
      <DialogContainer onClick={(e) => e.stopPropagation()}>
        <DialogContent>
          {/* Header */}
          <DialogHeader>
            <CloseButton onClick={onClose} aria-label={t("common.close")}>
              <CloseIcon />
            </CloseButton>
            <DialogTitle>
              {actionData
                ? t("actionDialog.updateTitle")
                : t("actionDialog.createTitle")}
            </DialogTitle>
            <DialogSubtitle>
              {actionData
                ? t("actionDialog.updateSubtitle")
                : t("actionDialog.createSubtitle")}
            </DialogSubtitle>
          </DialogHeader>

          {/* Form Fields */}
          <FormFieldsContainer>
            {/* Action Title */}
            <FieldWrapper>
              <FieldLabel htmlFor="action-title">{`${t("action.labels.title")} *`}</FieldLabel>
              <StyledInput
                id="action-title"
                {...register("title")}
                type="text"
                placeholder={t("action.placeholders.title")}
              />
              <ErrorMessageField errors={errors} name="title" />
            </FieldWrapper>

            {/* Assignee */}
            <FieldWrapper>
              <FieldLabel htmlFor="assignee">{`${t("action.labels.assignee")} *`}</FieldLabel>
              <SelectContainer ref={assigneeDropdownRef} tabIndex={-1}>
                <SelectWrapper
                  onClick={() =>
                    setOpenDropdown(
                      openDropdown === "assignee" ? null : "assignee",
                    )
                  }
                >
                  <AssigneeSelectContent>
                    {assigneeField ? (
                      <div
                        style={{
                          display: "flex",
                          gap: "4px",
                          flexWrap: "wrap",
                        }}
                      >
                        <AssigneeTag key={assigneeField?.name}>
                          <AssigneeTagIcon>
                            <UserIcon />
                          </AssigneeTagIcon>
                          <AssigneeTagText>
                            {assigneeField?.name}
                          </AssigneeTagText>
                        </AssigneeTag>
                      </div>
                    ) : (
                      <AssigneeSelectPlaceholder>
                        {t("action.placeholders.assignee")}
                      </AssigneeSelectPlaceholder>
                    )}
                  </AssigneeSelectContent>
                </SelectWrapper>
                <SelectIconWrapper>
                  <ChevronDownIcon />
                </SelectIconWrapper>
                <Controller
                  name="assignee"
                  control={control}
                  render={({ field }) => {
                    return (
                      <DropdownMenu $isOpen={openDropdown === "assignee"}>
                        {boardUsers?.content.map(({ id, name, mail }) => (
                          <DropdownItem
                            key={id}
                            $isSelected={field.value?.id === id}
                            onClick={() => {
                              field.onChange({ id, name, email: mail });
                              setOpenDropdown(null);
                            }}
                          >
                            {name}
                          </DropdownItem>
                        ))}
                      </DropdownMenu>
                    );
                  }}
                />
              </SelectContainer>
              <ErrorMessageField errors={errors} name="assignees" />
            </FieldWrapper>

            {/* Members */}
            <FieldWrapper>
              <FieldLabel htmlFor="members">
                {t("action.labels.members")}
              </FieldLabel>
              <SelectContainer ref={membersDropdownRef} tabIndex={-1}>
                <SelectWrapper
                  onClick={() =>
                    setOpenDropdown(
                      openDropdown === "members" ? null : "members",
                    )
                  }
                >
                  <AssigneeSelectContent>
                    {membersField.length > 0 ? (
                      <div
                        style={{
                          display: "flex",
                          gap: "4px",
                          flexWrap: "wrap",
                        }}
                      >
                        {membersField.map(({ name }) => (
                          <AssigneeTag key={name}>
                            <AssigneeTagIcon>
                              <UserIcon />
                            </AssigneeTagIcon>
                            <AssigneeTagText>{name}</AssigneeTagText>
                          </AssigneeTag>
                        ))}
                      </div>
                    ) : (
                      <AssigneeSelectPlaceholder>
                        {t("action.placeholders.members")}
                      </AssigneeSelectPlaceholder>
                    )}
                  </AssigneeSelectContent>
                </SelectWrapper>
                <SelectIconWrapper>
                  <ChevronDownIcon />
                </SelectIconWrapper>
                <Controller
                  name="members"
                  control={control}
                  render={({ field }) => {
                    const toggleMember = (member: {
                      id: number;
                      name: string;
                      email: string;
                    }) => {
                      const exists = field.value.some(
                        (a) => a.id === member.id,
                      );

                      field.onChange(
                        exists
                          ? field.value.filter((a) => a.id !== member.id)
                          : [...field.value, member],
                      );
                    };
                    return (
                      <DropdownMenu $isOpen={openDropdown === "members"}>
                        {boardUsers?.content.map(({ id, name, mail }) => (
                          <DropdownItem
                            key={id}
                            $isSelected={field.value.some(
                              (member) => member.id === id,
                            )}
                            onClick={() => {
                              toggleMember({ id, name, email: mail });
                            }}
                          >
                            {name}
                          </DropdownItem>
                        ))}
                      </DropdownMenu>
                    );
                  }}
                />
              </SelectContainer>
              <ErrorMessageField errors={errors} name="members" />
            </FieldWrapper>

            {/* Priority and Status */}
            <TwoColumnFields>
              {/* Priority */}
              <FieldWrapper>
                <FieldLabel htmlFor="priority">{`${t("action.labels.priority")} *`}</FieldLabel>
                <SelectContainer ref={priorityDropdownRef} tabIndex={-1}>
                  <SelectInput
                    id="priority"
                    type="text"
                    value={priorityField?.label}
                    readOnly
                    placeholder="Select Priority"
                    onClick={() =>
                      setOpenDropdown(
                        openDropdown === "priority" ? null : "priority",
                      )
                    }
                  />
                  <SelectIconWrapper>
                    <ChevronDownIcon />
                  </SelectIconWrapper>
                  <Controller
                    name="priority"
                    control={control}
                    render={({ field }) => {
                      return (
                        <DropdownMenu $isOpen={openDropdown === "priority"}>
                          {priorityOptions?.map((option) => (
                            <DropdownItem
                              key={option.id}
                              $isSelected={field.value?.id === option.id}
                              onClick={() => {
                                field.onChange(option);
                                setOpenDropdown(null);
                              }}
                            >
                              {option.label}
                            </DropdownItem>
                          ))}
                        </DropdownMenu>
                      );
                    }}
                  />
                </SelectContainer>
                <ErrorMessageField errors={errors} name="priority" />
              </FieldWrapper>

              {/* Status / Column */}
              <FieldWrapper>
                <FieldLabel htmlFor="column">{`${t("action.labels.column")} *`}</FieldLabel>
                <SelectContainer ref={columnDropdownRef} tabIndex={-1}>
                  <SelectInput
                    id="column"
                    type="text"
                    value={boardColumnField?.name}
                    readOnly
                    placeholder="Select column"
                    onClick={() =>
                      setOpenDropdown(
                        openDropdown === "column" ? null : "column",
                      )
                    }
                  />
                  <SelectIconWrapper>
                    <ChevronDownIcon />
                  </SelectIconWrapper>
                  <Controller
                    name="boardColumn"
                    control={control}
                    render={({ field }) => {
                      return (
                        <DropdownMenu $isOpen={openDropdown === "column"}>
                          {columnOptions.map((option) => (
                            <DropdownItem
                              key={option.id}
                              $isSelected={field.value?.id === option.id}
                              onClick={() => {
                                field.onChange(option);
                                setOpenDropdown(null);
                              }}
                            >
                              {option.name}
                            </DropdownItem>
                          ))}
                        </DropdownMenu>
                      );
                    }}
                  />
                </SelectContainer>
                <ErrorMessageField errors={errors} name="boardColumn" />
              </FieldWrapper>
            </TwoColumnFields>

            {/* Description */}
            <FieldWrapper>
              <FieldLabel htmlFor="description">
                {t("action.labels.description")}
              </FieldLabel>

              <Controller
                name="description"
                control={control}
                render={({ field: { onChange, value } }) => (
                  <StyledTextarea
                    value={value || ""}
                    onChange={(_, newValue) => {
                      addMentions(newValue);
                      onChange(newValue);
                    }}
                    placeholder={t("action.placeholders.description")}
                  >
                    <Mention
                      trigger="@"
                      markup="@[__display__](__id__)"
                      data={fetchUsers}
                      displayTransform={(_, display) => `@${display}`}
                      className={"mention"}
                      appendSpaceOnAdd
                    />
                  </StyledTextarea>
                )}
              />
              <ErrorMessageField errors={errors} name="description" />
            </FieldWrapper>

            {/* Due Date and Estimation */}
            <TwoColumnFields>
              <FieldWrapper>
                <FieldLabel htmlFor="due-date">
                  {t("action.labels.dueDate")}
                </FieldLabel>
                <Controller
                  name="dueDate"
                  control={control}
                  render={({ field }) => {
                    return (
                      <DatePicker
                        value={field.value}
                        onChange={(date) => {
                          field.onChange(date || undefined);
                        }}
                      />
                    );
                  }}
                />
                <ErrorMessageField errors={errors} name="dueDate" />
              </FieldWrapper>
              <FieldWrapper>
                <FieldLabel htmlFor="effort-estimation">
                  {t("action.labels.estimation")}
                </FieldLabel>
                <EffortEstimationWrapper>
                  <Controller
                    name="estimation"
                    control={control}
                    render={({ field }) => (
                      <NumberInput.Root
                        onValueChange={(e) => field.onChange(Number(e.value))}
                      >
                        <NumberInput.Control />
                        <InputGroup startElement={<HoursIcon />}>
                          <NumberInput.Input defaultValue={field.value ?? 0} />
                        </InputGroup>
                      </NumberInput.Root>
                    )}
                  />
                </EffortEstimationWrapper>
                <ErrorMessageField errors={errors} name="estimation" />
              </FieldWrapper>
            </TwoColumnFields>

            {/* Checklist */}
            <FieldWrapper>
              <AddItemButton
                style={{ padding: 0 }}
                type="button"
                onClick={() => {
                  setValue("checkLists", [
                    ...(checklistField || []),
                    {
                      title: t("action.checklist.checklistPlaceholder"),
                      items: [],
                    },
                  ]);
                }}
              >
                <PlusIcon />
                {t("action.checklist.addChecklist")}
              </AddItemButton>
              <Controller
                name="checkLists"
                control={control}
                render={({ field }) => {
                  return (
                    <ChecklistWrapper>
                      {field.value?.map((checklist, checklistIndex) => (
                        <ChecklistWrapper
                          key={`${checklist.title}-${checklistIndex}`}
                        >
                          <EditableChecklistName control={control} checklist={checklist} checklistIndex={checklistIndex} />
                          <AddItemButton
                            type="button"
                            onClick={() => {
                              const updatedChecklist = {
                                ...checklist,
                                items: [
                                  ...checklist.items,
                                  {
                                    description: t(
                                      "action.checklist.itemPlaceholder",
                                    ),
                                    checked: false,
                                  },
                                ],
                              };
                              const updatedChecklists = field.value?.map(
                                (cl, idx) =>
                                  idx === checklistIndex
                                    ? updatedChecklist
                                    : cl,
                              );
                              field.onChange(updatedChecklists);
                            }}
                          >
                            <PlusIcon />
                            {t("action.checklist.addItem")}
                          </AddItemButton>
                          <ChecklistItems
                            checklistIndex={checklistIndex}
                            control={control}
                          />
                        </ChecklistWrapper>
                      ))}
                    </ChecklistWrapper>
                  );
                }}
              />
            </FieldWrapper>
          </FormFieldsContainer>
        </DialogContent>

        {/* Footer */}
        <DialogFooter>
          <CreateButton
            onClick={handleSubmit(onSubmit)}
            disabled={!titleField?.trim()}
            type="button"
          >
            {actionData ? "Update Action" : "Create Action"}
          </CreateButton>
        </DialogFooter>
      </DialogContainer>
    </DialogOverlay>
  );
};
