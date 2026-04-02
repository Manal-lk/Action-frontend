import React from "react";
import type {Task} from "@/types";
import { Avatar } from "@chakra-ui/react";
import ClockIcon from "@/assets/icons/clock.svg?react";
import {
    AssigneeAvatar,
    AssigneeGroup,
    DateDisplay,
    PriorityBadge,
    TaskCardDescription,
    TaskCardMetadata,
    TaskCardRow,
    TaskCardTitle,
    TaskCardWrapper,
} from "./Kanban.styled";

interface TaskCardPlaceholderProps {
    task: Task;
}

export const TaskCardPlaceholder: React.FC<TaskCardPlaceholderProps> = ({
    task,
}) => {

    const formatDate = (date: Date) => {
        const d = new Date(date);
        const month = String(d.getMonth() + 1).padStart(2, "0");
        const day = String(d.getDate()).padStart(2, "0");
        const year = d.getFullYear();
        return `${month}/${day}/${year}`;
    };

    return (
        <TaskCardWrapper
            aria-label={`Task placeholder: ${task.title}`}
            style={{opacity: 0.5}}
        >
            <div>
                <TaskCardTitle>{task.title}</TaskCardTitle>
                <PriorityBadge $priority={task.priority?.label}>{task.priority?.label}</PriorityBadge>
            </div>

            {task.description && (
                <TaskCardDescription>{task.description}</TaskCardDescription>
            )}

            <TaskCardMetadata>
                <TaskCardRow>
                        <AssigneeGroup>
                            {task.assignees && task.assignees.length > 0 && (
                                <>
                                    {task.assignees.slice(0, 3).map((assignee) => (
                                        <AssigneeAvatar
                                            key={assignee.id}
                                            title={assignee?.name}
                                        >
                                            <Avatar.Fallback name={assignee?.name || assignee?.fullName} />
                                        </AssigneeAvatar>
                                    ))}
                                    {task.assignees.length > 3 && (
                                        <AssigneeAvatar variant="solid">
                                            <Avatar.Fallback>+{task.assignees.length - 3}</Avatar.Fallback>
                                        </AssigneeAvatar>
                                    )}
                                </>
                            )}
                        </AssigneeGroup>

                    <DateDisplay>
                        <ClockIcon/>
                        <span>{formatDate(task.dueDate)}</span>
                    </DateDisplay>
                </TaskCardRow>
            </TaskCardMetadata>
        </TaskCardWrapper>
    );
};
