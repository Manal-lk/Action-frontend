import React, { useCallback, useEffect, useState } from "react";
import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import ClockIcon from "@/assets/icons/clock.svg?react";
import MenuIcon from "@/assets/icons/card-menu.svg?react";
import CheckIcon from "@/assets/icons/check.svg?react";
import { useLocation, useParams } from "react-router-dom";
import {
  AssigneeAvatar,
  AssigneeGroup,
  CheckmarkButton,
  DateDisplay,
  PriorityBadge,
  TaskCardHeader,
  TaskCardMenuButton,
  TaskCardMenuIcon,
  TaskCardMetadata,
  TaskCardRow,
  TaskCardTitle,
  TaskCardTitleGroup,
  TaskCardTitleRow,
  TaskCardWrapper,
} from "./Kanban.styled";
import { DeleteConfirmDialog } from "components/dialogs";
import { UpdateActionDialog } from "components/dialogs/action";
import {
  useDeleteActionMutation,
  useLazyGetActionByIdQuery,
  useToggleActionCompletionMutation,
} from "services/apis/actions.api.ts";
import { Avatar } from "@chakra-ui/react";
import { type Action, KanbanElementType } from "types/kanban.type.ts";
import { BoardContext } from "components/kanban/BoardContext.ts";
import { useTranslation } from "react-i18next";
import { ContextMenu, type ContextMenuAction } from "components/ui/ContextMenu";
import EditIcon from "@/assets/icons/edit.svg?react";
import DeleteIcon from "@/assets/icons/delete.svg?react";

interface TaskCardProps {
  task: Action;
}

export const TaskCard: React.FC<TaskCardProps> = ({ task }) => {
  const { t, i18n } = useTranslation();

  const [updateActionDialogOpen, setUpdateActionDialogOpen] = useState(false);
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [menuAnchor, setMenuAnchor] = useState<HTMLElement | null>(null);
  const [isHovered, setIsHovered] = useState(false);
  const { boardId } = useParams();
  const { dragContext } = React.useContext(BoardContext);
  const [toggleActionCompletion] = useToggleActionCompletionMutation();

  const avatars = [
    ...(task.members ?? []),
    ...[task.assignee].filter(Boolean),
  ].filter((value, index, array) => {
    return array.findIndex((v) => v.id === value.id) === index;
  });
  const maxAvatars = 3;
  const visibleAssignees = avatars.slice(0, maxAvatars);
  const overflowCount = avatars.length - visibleAssignees.length;

  const [
    getActionById,
    { data: actionData, isFetching: actionFetching, isSuccess: actionSuccess },
  ] = useLazyGetActionByIdQuery();
  const [deleteAction] = useDeleteActionMutation();

  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging: isSortableDragging,
  } = useSortable({
    id: task.id,
    data: {
      type: KanbanElementType.TASK,
      taskId: task.id,
      columnId: task.boardColumn?.id,
    },
    animateLayoutChanges: () => false,
  });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isSortableDragging ? 0.5 : 1,
  };

  const formatDate = (date: Date) => {
    if (date == null) return "";
    const d = new Date(date);
    const formatter = new Intl.DateTimeFormat(i18n.language);
    return formatter.format(d);
  };

  const handleOpenActionDialog = useCallback(() => {
    setUpdateActionDialogOpen(true);
    getActionById({
      actionId: task.id || entityId,
      boardId: boardId!,
    });
  }, [boardId, getActionById, task.id]);

  const handleMenuClick = (event: React.MouseEvent<HTMLButtonElement>) => {
    event.stopPropagation();
    setMenuAnchor(event.currentTarget);
  };

  const handleCloseMenu = () => {
    setMenuAnchor(null);
  };

  const handleEditTask = () => {
    handleOpenActionDialog();
    handleCloseMenu();
  };

  const handleDeleteTask = () => {
    setDeleteDialogOpen(true);
    handleCloseMenu();
  };

  const handleConfirmDelete = async () => {
    try {
      await deleteAction({
        boardId: boardId!,
        actionId: task.id,
      }).unwrap();
    } catch (error) {
      console.error("Delete task failed:", error);
    } finally {
      setDeleteDialogOpen(false);
    }
  };

  const handleToggleDone = (event: React.MouseEvent<HTMLButtonElement>) => {
    event.stopPropagation();
    toggleActionCompletion({
      boardId: Number(boardId!),
      actionId: task.id,
      columnId: task.boardColumn?.id,
      completed: !task.completed,
    });
  };

  const menuActions: ContextMenuAction[] = [
    {
      id: "edit",
      label: t("common.edit"),
      icon: EditIcon,
      variant: "default",
      onClick: handleEditTask,
    },
    {
      id: "delete",
      label: t("common.delete"),
      icon: DeleteIcon,
      variant: "danger",
      onClick: handleDeleteTask,
    },
  ];
  const location = useLocation();
  const entityId = location.state?.entityId;

  useEffect(() => {
    if (entityId) {
      handleOpenActionDialog();
    }
  }, [entityId]);
  return (
    <>
      <TaskCardWrapper
        ref={setNodeRef}
        {...listeners}
        {...attributes}
        style={style}
        role="button"
        tabIndex={0}
        className={`
                    ${
                      isSortableDragging &&
                      dragContext?.draggedElement &&
                      dragContext?.dropTarget &&
                      dragContext?.draggedElement?.type ===
                        KanbanElementType.TASK &&
                      dragContext?.draggedElement?.draggedActionContext
                        ?.columnId !== dragContext?.dropTarget?.columnId
                        ? "opacity-0 "
                        : ""
                    }
                `}
        aria-label={`Task: ${task.title}`}
        onClick={handleOpenActionDialog}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        <TaskCardHeader>
          <TaskCardTitleGroup>
            <TaskCardTitleRow>
              <CheckmarkButton
                $isVisible={isHovered}
                $isDone={task.completed}
                onClick={handleToggleDone}
                onPointerDown={(event) => event.stopPropagation()}
                aria-label={
                  task.completed
                    ? t("common.markIncomplete")
                    : t("common.markComplete")
                }
                type="button"
              >
                <CheckIcon />
              </CheckmarkButton>
              <TaskCardTitle $isDone={task.completed}>
                {task.title}
              </TaskCardTitle>
            </TaskCardTitleRow>
            {task.priority?.label && (
              <PriorityBadge $priority={task.priority?.label}>
                {task.priority?.label}
              </PriorityBadge>
            )}
          </TaskCardTitleGroup>
          <TaskCardMenuButton
            type="button"
            aria-label={t("workspaceCard.workspaceMenu")}
            onClick={handleMenuClick}
            onPointerDown={(event) => event.stopPropagation()}
          >
            <TaskCardMenuIcon as={MenuIcon} />
          </TaskCardMenuButton>
        </TaskCardHeader>

        <TaskCardMetadata>
          <TaskCardRow>
            <AssigneeGroup>
              {visibleAssignees.map((assignee) => (
                <AssigneeAvatar
                  key={assignee.id}
                  colorPalette="purple"
                  title={assignee?.name}
                >
                  <Avatar.Fallback name={assignee?.name} />
                </AssigneeAvatar>
              ))}
              {overflowCount > 0 && (
                <AssigneeAvatar variant="solid" colorPalette="purple">
                  <Avatar.Fallback>+{overflowCount}</Avatar.Fallback>
                </AssigneeAvatar>
              )}
            </AssigneeGroup>

            {task.dueDate && (
              <DateDisplay>
                <ClockIcon />
                <span>{formatDate(task.dueDate)}</span>
              </DateDisplay>
            )}
          </TaskCardRow>
        </TaskCardMetadata>
      </TaskCardWrapper>
      {updateActionDialogOpen && !actionFetching && actionSuccess && (
        <UpdateActionDialog
          actionData={actionData}
          isOpen={true}
          onClose={() => setUpdateActionDialogOpen(false)}
          boardColumn={task.boardColumn}
          offset={task.offset}
        />
      )}
      <DeleteConfirmDialog
        isOpen={deleteDialogOpen}
        title={t("action.deleteConfirmTitle")}
        description={t("action.deleteConfirmDescription", { name: task.title })}
        entityName={task.title}
        onClose={() => setDeleteDialogOpen(false)}
        onConfirm={handleConfirmDelete}
      />
      <ContextMenu
        isOpen={menuAnchor !== null}
        onClose={handleCloseMenu}
        actions={menuActions}
        anchorEl={menuAnchor}
      />
    </>
  );
};
