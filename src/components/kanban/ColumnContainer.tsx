import React, { useEffect, useRef, useState } from "react";
import { useTranslation } from 'react-i18next';
import type { Column } from "@/types";
import { TaskCard } from "./TaskCard";
import PlusIconSvg from "@/assets/icons/plus.svg?react";
import {
    ColumnAddButton,
    ColumnCount,
    ColumnHeader,
    ColumnInnerWrapper,
    ColumnTitle,
    ColumnTitleInput,
    ColumnWrapper,
    TasksContainer,
} from "./Kanban.styled";
import { SortableContext, useSortable, verticalListSortingStrategy, } from "@dnd-kit/sortable";
import { HStack } from "@chakra-ui/react";
import { KanbanElementType } from "types/kanban.type.ts";
import { TaskCardPlaceholder } from "components/kanban/TaskCardPlaceholder.tsx";
import { BoardContext } from "components/kanban/BoardContext.ts";
import { CSS } from "@dnd-kit/utilities";

interface ColumnContainerProps {
    column: Column;
    onAddTask?: () => void;
    onTitleChange?: (newTitle: string) => void;
    isNewColumn: boolean;
    overlayDragging?: boolean;
}

export const ColumnContainer: React.FC<ColumnContainerProps> = ({
    column,
    onAddTask,
    onTitleChange,
    isNewColumn,
}) => {

    const taskIds = column.actions.map((task) => task.id);
    const { t } = useTranslation();
    const [isEditing, setIsEditing] = useState(false);
    const [editValue, setEditValue] = useState(column.name);
    const inputRef = useRef<HTMLInputElement>(null);
    const {dragContext} = React.useContext(BoardContext);

    const {
        attributes,
        listeners,
        setNodeRef,
        transform,
        transition,
        isDragging: isSortableDragging,
    } = useSortable({
        id: column.id,
        data: {
            type: KanbanElementType.COLUMN,
            columnId: column.id,
        },
        animateLayoutChanges: () => false,
    });

    const style = {
        transform: CSS.Transform.toString(transform),
        transition,
        opacity: isSortableDragging ? 0.5 : 1,
    };

    const isDropTarget =
        dragContext?.draggedElement?.type === KanbanElementType.TASK &&
        dragContext?.dropTarget?.columnId === column.id &&
        dragContext?.draggedElement?.draggedActionContext?.columnId !== column.id;

    useEffect(() => {
        if (isNewColumn) {
            setIsEditing(true);
        }
    }, [isNewColumn]);
    useEffect(() => {
        if (isEditing && inputRef.current) {
            inputRef.current.focus();
            inputRef.current.select();
        }
    }, [isEditing]);

    const handleTitleClick = () => {
        setEditValue(column.name);
        setIsEditing(true);
    };

    const handleSave = () => {
        const trimmedValue = editValue.trim();
        if (trimmedValue && trimmedValue !== column.name) {
            onTitleChange?.(trimmedValue);
        } else if (!trimmedValue) {
            setEditValue(column.name);
        }
        setIsEditing(false);
    };

    const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
        if (e.key === 'Enter') {
            handleSave();
        } else if (e.key === 'Escape') {
            setEditValue(column.name);
            setIsEditing(false);
        }
    };

    return (
        <ColumnWrapper
            ref={setNodeRef}
            {...listeners}
            {...attributes}
            style={style}
        >
            <ColumnInnerWrapper $isDropTarget={isDropTarget}>
                <ColumnHeader>
                    <HStack>
                        {isEditing ? (
                            <ColumnTitleInput
                                ref={inputRef}
                                type="text"
                                value={editValue}
                                onChange={(e) => setEditValue(e.target.value)}
                                onBlur={handleSave}
                                onKeyDown={handleKeyDown}
                                aria-label={t('board.accessibility.editColumnTitle')}
                            />
                        ) : (
                            <ColumnTitle
                                onClick={handleTitleClick}
                                role="button"
                                tabIndex={0}
                                onKeyDown={(e) => {
                                    if (e.key === 'Enter' || e.key === ' ') {
                                        handleTitleClick();
                                    }
                                }}
                                aria-label={t('board.accessibility.columnTitle', { title: column.name })}
                                style={{ cursor: 'pointer' }}
                            >
                                {column.name}
                            </ColumnTitle>
                        )}
                        {column.actions.length > 0 && (
                            <ColumnCount>{column.actions.length}</ColumnCount>
                        )}
                    </HStack>
                    <ColumnAddButton onClick={onAddTask} aria-label={t('board.accessibility.addTaskToColumn', { title: column.name })}>
                        <PlusIconSvg />
                    </ColumnAddButton>
                </ColumnHeader>

                <SortableContext
                    id={`${column.id}`}
                    items={taskIds}
                    strategy={verticalListSortingStrategy}
                >
                    <TasksContainer
                        role="list"
                    >
                        {column.actions.map((task) => (
                            <React.Fragment key={task.id}>
                                {dragContext?.draggedElement?.type === KanbanElementType.TASK
                                    && dragContext?.dropTarget?.type === KanbanElementType.TASK
                                    && dragContext?.draggedElement?.draggedActionContext?.columnId !== dragContext?.dropTarget?.columnId
                                    && dragContext?.dropTarget?.id === task.id && (
                                        <TaskCardPlaceholder
                                            task={dragContext.draggedElement.draggedActionContext!.draggedAction}
                                            key={`placeholder-${task.id}`}
                                        />
                                    )}
                                <TaskCard task={task} />
                            </React.Fragment>
                        ))}
                        {dragContext?.draggedElement?.type === KanbanElementType.TASK
                            && dragContext?.dropTarget?.type === KanbanElementType.COLUMN
                            && dragContext?.draggedElement?.draggedActionContext?.columnId !== dragContext?.dropTarget?.columnId
                            && dragContext?.dropTarget?.id === column.id && (
                                <TaskCardPlaceholder task={dragContext.draggedElement.draggedActionContext!.draggedAction} />
                            )}
                    </TasksContainer>
                </SortableContext>
            </ColumnInnerWrapper>

        </ColumnWrapper>
    );
};
