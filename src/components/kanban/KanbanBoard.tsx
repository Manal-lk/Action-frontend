import type { MouseEvent } from "react";
import React, { useCallback, useEffect, useMemo, useState } from "react";
import type { Board, Column } from "@/types";
import { useTranslation } from "react-i18next";
import { ColumnContainer } from "./ColumnContainer";
import { UpdateActionDialog } from "@/components/dialogs/action/UpdateActionDialog";
import PlusIconSvg from "@/assets/icons/plus.svg?react";
import {
  AddColumnContent,
  AddColumnInnerContent,
  AddColumnText,
  AddColumnWrapper,
  BoardWrapper,
  ColumnsContainer,
  PlusIcon,
} from "./Kanban.styled";
import {
  DndContext,
  DragOverlay,
  MouseSensor,
  pointerWithin,
  useSensor,
  useSensors,
} from "@dnd-kit/core";
import { BoardContext } from "components/kanban/BoardContext.ts";
import {
  useCreateBoardColumnMutation,
  useUpdateBoardColumnMutation,
} from "services/apis/boards.ts";
import Loader from "components/ui/Loader";
import { useMoveActionMutation } from "services/apis/actions.api.ts";
import { useParams } from "react-router-dom";
import { TaskCard } from "components/kanban/TaskCard.tsx";
import {
  type KanbanDragContext,
  KanbanElementType,
} from "types/kanban.type.ts";
import { SortableContext } from "@dnd-kit/sortable";
import { useMoveColumnMutation } from "services/apis/columns.api.ts";

interface KanbanBoardProps {
  board: Board;
  openCreateAction: boolean;
  setOpenCreateAction: (v: boolean) => void;
}

function shouldHandleDragEvent(element: HTMLElement | null) {
  let cur = element;

  while (cur) {
    if (cur.dataset && cur.dataset.noDnd) {
      return false;
    }
    cur = cur.parentElement;
  }

  return true;
}

class SmartMouseSensor extends MouseSensor {
  static activators = [
    {
      eventName: "onMouseDown" as const,
      handler: ({ nativeEvent: event }: MouseEvent) => {
        return shouldHandleDragEvent(event.target as HTMLElement);
      },
    },
  ];
}

export const KanbanBoard: React.FC<KanbanBoardProps> = ({
  board,
  openCreateAction,
  setOpenCreateAction,
}) => {
  const { t } = useTranslation();

  const [dragContext, setDragContext] = useState<KanbanDragContext>();
  const { boardId } = useParams<{ boardId: string }>();
  const [selectedColumn, setSelectedColumn] = useState<Column | null>(null);
  const [newColumn, setNewColumn] = useState<number | null>(null);
  const [createBoardColumn, { isLoading: isCreating, isSuccess }] =
    useCreateBoardColumnMutation();
  const [updateBoardColumn, { isLoading: isUpdating }] =
    useUpdateBoardColumnMutation();
  const [moveAction] = useMoveActionMutation();
  const [moveColumn] = useMoveColumnMutation();

  const mouseSensor = useSensor(SmartMouseSensor, {
    activationConstraint: {
      distance: 25,
    },
  });
  const sensors = useSensors(mouseSensor);

  const boardContext = useMemo(
    () => ({ board, dragContext }),
    [board, dragContext],
  );

  const draggedAction = useMemo(() => {
    if (
      !dragContext?.draggedElement ||
      dragContext.draggedElement.type !== KanbanElementType.TASK
    )
      return undefined;
    return dragContext?.draggedElement?.draggedActionContext?.draggedAction;
  }, [dragContext?.draggedElement]);

  const draggedColumn = useMemo(() => {
    if (
      !dragContext?.draggedElement ||
      dragContext.draggedElement.type !== KanbanElementType.COLUMN
    )
      return undefined;
    return dragContext?.draggedElement?.draggedColumn;
  }, [dragContext?.draggedElement]);

  const handleActionMove = useCallback(
    (dragEndEvent: any) => {
      const { active: draggedAction, over } = dragEndEvent;

      if (!boardId || !draggedAction || !over) return;

      const overType: KanbanElementType = over.data.current.type;

      const fromColumn = board.columns.find(
        (col) => col.id === draggedAction.data.current.columnId,
      );
      const toColumn = board.columns.find(
        (col) => col.id === over.data.current.columnId,
      );
      if (!fromColumn || !toColumn) return;

      const overActionIndex = toColumn.actions.findIndex(
        (task) => task.id === over.id,
      );
      let insertAtIndex: number;

      if (overType === KanbanElementType.TASK) {
        insertAtIndex = overActionIndex;
      } else if (toColumn.id === fromColumn.id) {
        insertAtIndex = Math.max(toColumn.actions.length - 1, 0);
      } else {
        insertAtIndex = toColumn.actions.length;
      }
      moveAction({
        boardId: Number(boardId),
        actionId: draggedAction.id,
        fromColumnId: fromColumn.id,
        toColumnId: toColumn.id,
        insertAtIndex,
      });
    },
    [boardId, board],
  );

  const handleColumnMove = useCallback(
    (dragEndEvent: any) => {
      const { active: draggedColumn, over } = dragEndEvent;

      if (!boardId || !draggedColumn || !over) return;

      const overColumnIndex = board.columns.findIndex((c) => c.id === over.id);

      moveColumn({
        boardId: Number(boardId),
        columnId: draggedColumn.id,
        insertAtIndex: overColumnIndex,
      });
    },
    [boardId, board],
  );

  const handleAddColumn = useCallback(async () => {
    await createBoardColumn({
      boardId: parseInt(boardId!),
      body: {
        name: t("board.columns.new"),
        offset: board.columns.reduce((a, b) => Math.max(a, b.offset), 0) + 1,
        boardId: parseInt(boardId!),
      },
    }).unwrap();
  }, [createBoardColumn, board, boardId, t]);

  const handleDragStart = (event: any) => {
    const draggedElementType: KanbanElementType =
      event.active.data.current.type;

    if (draggedElementType === KanbanElementType.COLUMN) {
      setDragContext({
        draggedElement: {
          type: KanbanElementType.COLUMN,
          draggedColumn: board.columns.find(
            (col) => col.id === event.active.id,
          ),
        },
      });
    } else {
      setDragContext({
        draggedElement: {
          type: KanbanElementType.TASK,
          draggedActionContext: {
            draggedAction: board.columns
              .flatMap((c) => c.actions)
              .find((action) => action.id === event.active.id)!,
            columnId: event.active.data.current.columnId,
          },
        },
      });
    }
  };

  const handleDragOver = (event: any) => {
    const { active, over } = event;

    if (!active || !over) return;

    const overType: KanbanElementType = over.data.current.type;

    if (!dragContext?.draggedElement) return;

    setDragContext((prev) => ({
      draggedElement: prev?.draggedElement!,
      dropTarget: {
        id: over.id,
        columnId: over.data.current.columnId,
        type: overType,
      },
    }));
  };

  const handleDragEnd = (event: any) => {
    setDragContext(undefined);

    const { active, over } = event;
    if (!active || !over) return;
    if (
      active?.data.current.type === KanbanElementType.COLUMN &&
      over?.data.current.type === KanbanElementType.TASK
    ) {
      return;
    }

    if (
      active?.data.current.type === KanbanElementType.TASK &&
      over?.data.current.type === KanbanElementType.TASK &&
      active?.id === over?.id
    ) {
      return;
    }

    if (active?.data.current.type === KanbanElementType.TASK) {
      void handleActionMove(event);
    } else if (active?.data.current.type === KanbanElementType.COLUMN) {
      void handleColumnMove(event);
    }
  };

  const handleColumnRename = useCallback(
    async (column: Column, newTitle: string) => {
      await updateBoardColumn({
        boardId: parseInt(boardId!),
        boardColumnId: column.id,
        body: {
          name: newTitle,
          offset: column.offset,
          boardId: parseInt(boardId!),
        },
      }).unwrap();
    },
    [updateBoardColumn, board, boardId],
  );

  useEffect(() => {
    if (!isSuccess || !board.columns.length) return;
    const maxId = Math.max(...board.columns.map((c) => c.id));
    setNewColumn(maxId);
  }, [isSuccess, board.columns]);
  return (
    <DndContext
      collisionDetection={pointerWithin}
      sensors={sensors}
      onDragStart={handleDragStart}
      onDragOver={handleDragOver}
      onDragEnd={handleDragEnd}
      onDragAbort={(_) => {
        setDragContext(undefined);
      }}
      onDragCancel={(_) => {
        setDragContext(undefined);
      }}
    >
      <Loader isOpen={isCreating || isUpdating} />
      <BoardContext.Provider value={boardContext}>
        <BoardWrapper>
          <ColumnsContainer>
            <SortableContext items={board.columns?.map((c) => c.id)}>
              {board.columns?.map((column) => (
                <ColumnContainer
                  key={column.id}
                  column={column}
                  onAddTask={() => {
                    setSelectedColumn(column);
                  }}
                  onTitleChange={(newTitle) =>
                    handleColumnRename(column, newTitle)
                  }
                  isNewColumn={newColumn == column.id}
                />
              ))}
            </SortableContext>

            {board.columns?.length < 10 && (
              <AddColumnWrapper
                role="button"
                tabIndex={0}
                onClick={handleAddColumn}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    handleAddColumn();
                  }
                }}
                aria-label={t("board.accessibility.addColumn")}
              >
                <AddColumnInnerContent>
                  <AddColumnContent>
                    <AddColumnText>{t("board.addColumn")}</AddColumnText>
                    <PlusIcon>
                      <PlusIconSvg />
                    </PlusIcon>
                  </AddColumnContent>
                </AddColumnInnerContent>
              </AddColumnWrapper>
            )}
          </ColumnsContainer>
        </BoardWrapper>
        <DragOverlay key="drag-task-overlay" dropAnimation={null}>
          {draggedAction ? (
            <TaskCard
              task={draggedAction}
              onActionUpdated={() => Promise.resolve(undefined)}
            />
          ) : null}
        </DragOverlay>
        <DragOverlay key="drag-column-overlay" dropAnimation={null}>
          {draggedColumn ? (
            <ColumnContainer
              key={draggedColumn.id}
              column={draggedColumn}
              onAddTask={() => {}}
              onTitleChange={(_) => {}}
              isNewColumn={newColumn == draggedColumn.id}
            />
          ) : null}
        </DragOverlay>

        {(openCreateAction || selectedColumn !== null) && (
          <UpdateActionDialog
            isOpen={true}
            onClose={() => {
              setSelectedColumn(null);
              setOpenCreateAction(false);
            }}
            boardColumn={selectedColumn}
            offset={selectedColumn?.actions?.length}
          />
        )}
      </BoardContext.Provider>
    </DndContext>
  );
};
