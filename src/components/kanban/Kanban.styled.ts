import styled from "styled-components";
import { Avatar, AvatarGroup, Box, Flex } from "@chakra-ui/react";

// Board Wrapper
export const BoardWrapper = styled(Box)`
  width: 100%;
  height: 100%;
  background-color: var(--chakra-colors-kanban-boardBg);
  padding: var(--chakra-colors-kanban-boardPadding);
  overflow-x: auto;
  overflow-y: hidden;

  &::-webkit-scrollbar {
    height: 8px;
  }

  &::-webkit-scrollbar-track {
    background: transparent;
  }

  &::-webkit-scrollbar-thumb {
    background-color: var(--chakra-colors-kanban-columnBorder);
    border-radius: var(--chakra-colors-kanban-scrollbarRadius);

    &:hover {
      background-color: var(--chakra-colors-kanban-headerText);
    }
  }
`;

export const ColumnsContainer = styled(Flex)`
  gap: var(--chakra-colors-kanban-columnGap);
  width: 100%;
  height: 100%;
  min-height: calc(100vh - 200px);
  align-items: flex-start;
`;

// Column Styles - Outer container (white border)
export const ColumnWrapper = styled(Box)`
  min-width: var(--chakra-colors-kanban-columnWidth);
  width: var(--chakra-colors-kanban-columnWidth);
  height: 100%;
  background-color: white;
  border: 1px solid var(--chakra-colors-kanban-columnBorder);
  border-radius: var(--chakra-colors-kanban-columnOuterRadius);
  padding: var(--chakra-colors-kanban-columnOuterPadding);
  overflow: hidden;
  display: flex;
  flex-direction: column;
`;

// Inner column container (with background color)
export const ColumnInnerWrapper = styled(Box)<{ $isDropTarget?: boolean }>`
  background-color: var(--chakra-colors-kanban-columnPadding);
  border: 1px solid var(--chakra-colors-kanban-columnBorder);
  border-radius: var(--chakra-colors-kanban-columnInnerRadius);
  padding: var(--chakra-colors-kanban-columnInnerPadding)
    var(--chakra-colors-kanban-columnOuterPadding);
  display: flex;
  flex-direction: column;
  gap: var(--chakra-colors-kanban-columnGap);
  height: 100%;
  transition:
    border-color 0.2s ease,
    background-color 0.2s ease;

  ${({ $isDropTarget }) =>
    $isDropTarget &&
    `
    border-color: var(--chakra-colors-blue-400, #4299e1);
    background-color: var(--chakra-colors-blue-50, #ebf8ff);
  `}
`;

export const ColumnHeader = styled(Flex)`
  justify-content: space-between;
  align-items: center;
  padding: 0;
  margin: 0;
  gap: var(--chakra-colors-kanban-metadataGap);
  width: 233px;
  align-self: center;
`;

export const ColumnTitle = styled.h3`
  margin: 0;
  font-size: 16px;
  font-weight: 600;
  line-height: 1;
  color: var(--chakra-colors-kanban-headerText);
`;

export const ColumnTitleInput = styled.input`
  margin: 0;
  padding: 0;
  font-family:
    Poppins,
    -apple-system,
    BlinkMacSystemFont,
    "Segoe UI",
    sans-serif;
  font-size: 16px;
  font-weight: 600;
  line-height: 1;
  color: var(--chakra-colors-kanban-headerText);
  background: transparent;
  border: none;
  outline: none;
  width: 100%;
  min-width: 60px;
  max-width: 150px;

  &:focus {
    outline: 2px solid var(--chakra-colors-kanban-headerCountText);
    outline-offset: 2px;
    border-radius: 4px;
    padding: 2px 4px;
    margin: -2px -4px;
  }
`;

export const ColumnCount = styled.span`
  background-color: transparent;
  padding: 0;
  border-radius: 0;
  font-size: 16px;
  font-weight: 500;
  font-family:
    Poppins,
    -apple-system,
    BlinkMacSystemFont,
    "Segoe UI",
    sans-serif;
  color: var(--chakra-colors-kanban-headerCountText);
`;

export const ColumnAddButton = styled.button`
  background: none;
  border: none;
  padding: 0;
  cursor: pointer;
  width: 24px;
  height: 24px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: var(--chakra-colors-kanban-plusIconColor);

  svg {
    width: 24px;
    height: 24px;
    color: currentColor;
  }

  &:hover {
    opacity: 0.8;
  }
`;

export const TasksContainer = styled(Box)`
  flex: 1;
  overflow-y: auto;
  display: flex;
  flex-direction: column;
  gap: var(--chakra-colors-kanban-cardGap);
  padding: 0 4px 0 0;
  min-height: 100px;

  &::-webkit-scrollbar {
    width: 6px;
  }

  &::-webkit-scrollbar-track {
    background: transparent;
  }

  &::-webkit-scrollbar-thumb {
    background-color: var(--chakra-colors-kanban-columnBorder);
    border-radius: var(--chakra-colors-kanban-scrollbarRadius);

    &:hover {
      background-color: var(--chakra-colors-kanban-headerText);
    }
  }

  &.sortable-ghost {
    background-color: rgba(0, 0, 0, 0.05);
    border-radius: var(--chakra-colors-kanban-columnInnerRadius);
  }
`;

export const DraggedTaskPlaceholder = styled(Box)`
  height: 20px;
  background-color: rgba(0, 0, 0, 0.05);
  border-radius: var(--chakra-colors-kanban-columnInnerRadius);
`;

// Add Column Styles - Follows same structure as ColumnWrapper
export const AddColumnWrapper = styled(Box)`
  min-width: var(--chakra-colors-kanban-columnWidth);
  width: var(--chakra-colors-kanban-columnWidth);
  height: fit-content;
  background-color: white;
  border: 1px solid var(--chakra-colors-kanban-columnBorder);
  border-radius: var(--chakra-colors-kanban-columnOuterRadius);
  padding: var(--chakra-colors-kanban-columnOuterPadding);
  cursor: pointer;
  transition: all 0.2s ease;
  overflow: hidden;
  display: flex;
  flex-direction: column;
`;

export const AddColumnInnerContent = styled(Box)`
  background-color: var(--chakra-colors-kanban-columnPadding);
  border: 1px solid var(--chakra-colors-kanban-columnBorder);
  border-radius: var(--chakra-colors-kanban-columnInnerRadius);
  padding: var(--chakra-colors-kanban-columnInnerPadding)
    var(--chakra-colors-kanban-columnOuterPadding);
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  height: 61px;
`;

export const AddColumnContent = styled(Flex)`
  flex-direction: row;
  align-items: center;
  justify-content: space-between;
  gap: 0;
  width: 233px;
  align-self: center;
`;

export const AddColumnText = styled.span`
  font-size: 15px;
  font-weight: 500;
  font-family:
    Poppins,
    -apple-system,
    BlinkMacSystemFont,
    "Segoe UI",
    sans-serif;
  color: var(--chakra-colors-kanban-addColumnText);
`;

export const PlusIcon = styled.span`
  font-size: 24px;
  color: var(--chakra-colors-kanban-plusIconColor);
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;

  svg {
    width: 24px;
    height: 24px;
    color: var(--chakra-colors-kanban-plusIconColor);
  }
`;

// Task Card Styles
export const TaskCardWrapper = styled(Box)`
  background-color: white;
  border: 1px solid var(--chakra-colors-kanban-columnBorder);
  border-radius: var(--chakra-colors-kanban-cardRadius);
  padding: var(--chakra-colors-kanban-cardPadding);
  transition: all 0.2s ease;
  box-shadow: var(--chakra-colors-kanban-cardDefaultShadow);
  display: flex;
  flex-direction: column;
  gap: var(--chakra-colors-kanban-cardGap);

  &:hover {
    box-shadow: var(--chakra-colors-kanban-cardHoverShadow);
    transform: var(--chakra-colors-kanban-cardHoverTransform);
  }

  &.cursor-grabbing {
    cursor: grabbing;
  }

  &.opacity-0 {
    opacity: 0 !important;
    background: none;
    position: absolute;
    border: none;
  }
`;

export const TaskCardHeader = styled(Flex)`
  align-items: flex-start;
  justify-content: space-between;
  gap: var(--chakra-colors-kanban-elementGap);
`;

export const TaskCardTitleGroup = styled(Box)`
  display: flex;
  flex-direction: column;
  gap: 4px;
  min-width: 0;
  flex: 1;
`;

export const TaskCardTitleRow = styled(Flex)`
  align-items: center;
  gap: 8px;
  min-width: 0;
  position: relative;
`;

interface CheckmarkButtonProps {
  $isVisible: boolean;
  $isDone: boolean;
}

export const CheckmarkButton = styled.button<CheckmarkButtonProps>`
  width: 20px;
  height: 20px;
  min-width: 20px;
  border-radius: 50%;
  border: 2px solid ${({ $isDone }) => ($isDone ? "#22c55e" : "#d1d5db")};
  background-color: ${({ $isDone }) => ($isDone ? "#22c55e" : "transparent")};
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 0;
  opacity: ${({ $isVisible, $isDone }) => ($isVisible || $isDone ? "1" : "0")};
  transform: scale(
    ${({ $isVisible, $isDone }) => ($isVisible || $isDone ? "1" : "0.8")}
  );
  transition: all 0.2s ease;
  flex-shrink: 0;
  pointer-events: ${({ $isVisible, $isDone }) =>
    $isVisible || $isDone ? "auto" : "none"};
  margin-right: ${({ $isVisible, $isDone }) =>
    $isVisible || $isDone ? "0" : "-28px"};

  &:hover {
    transform: scale(1.1);
    border-color: ${({ $isDone }) => ($isDone ? "#16a34a" : "#9ca3af")};
    background-color: ${({ $isDone }) =>
      $isDone ? "#16a34a" : "rgba(209, 213, 219, 0.1)"};
  }

  &:active {
    transform: scale(0.95);
  }

  svg {
    width: 12px;
    height: 12px;
    color: white;
    opacity: ${({ $isDone }) => ($isDone ? "1" : "0")};
    transition: opacity 0.2s ease;
  }
`;

export const TaskCardMenuButton = styled.button`
  width: 28px;
  height: 28px;
  min-width: 28px;
  border-radius: 8px;
  padding: 6px;
  background: transparent;
  border: none;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  color: var(--chakra-colors-kanban-cardDescriptionText);

  &:hover {
    background: rgba(0, 0, 0, 0.05);
  }
`;

export const TaskCardMenuIcon = styled(Box)`
  width: 16px;
  height: 16px;

  & path {
    fill: currentColor;
  }
`;

export const TaskCardTitle = styled.h4<{ $isDone?: boolean }>`
  margin: 0;
  font-size: var(--chakra-colors-kanban-cardTitleSize);
  font-weight: var(--chakra-colors-kanban-cardTitleWeight);
  color: var(--chakra-colors-kanban-cardText);
  line-height: 1.4;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
  text-overflow: ellipsis;
  text-decoration: ${({ $isDone }) => ($isDone ? "line-through" : "none")};
  opacity: ${({ $isDone }) => ($isDone ? "0.6" : "1")};
  transition:
    opacity 0.2s ease,
    text-decoration 0.2s ease;
`;

export const TaskCardDescription = styled.p`
  margin: 0;
  font-size: var(--chakra-colors-kanban-cardDescSize);
  font-weight: var(--chakra-colors-kanban-cardDescWeight);
  color: var(--chakra-colors-kanban-cardDescriptionText);
  line-height: var(--chakra-colors-kanban-cardDescLineHeight);
  overflow: hidden;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
`;

export const TaskCardMetadata = styled(Flex)`
  flex-direction: column;
  gap: 0;
`;

export const TaskCardRow = styled(Flex)`
  justify-content: space-between;
  align-items: center;
  gap: var(--chakra-colors-kanban-elementGap);
`;

interface PriorityBadgeProps {
  $priority: string;
}

export const PriorityBadge = styled.span<PriorityBadgeProps>`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 2px 6px;
  border-radius: var(--chakra-colors-kanban-badgeRadius);
  font-size: var(--chakra-colors-kanban-badgeSize);
  font-weight: var(--chakra-colors-kanban-badgeWeight);
  font-family:
    Poppins,
    -apple-system,
    BlinkMacSystemFont,
    "Segoe UI",
    sans-serif;
  text-transform: capitalize;
  letter-spacing: var(--chakra-colors-kanban-badgeLetterSpacing);
  color: var(--chakra-colors-kanban-priorityText);
  white-space: nowrap;
  width: fit-content;

  ${({ $priority }) => {
    switch ($priority) {
      case "High":
        return `background-color: var(--chakra-colors-kanban-priorityHighBg);`;
      case "Medium":
        return `background-color: var(--chakra-colors-kanban-priorityMediumBg);`;
      case "Low":
        return `background-color: var(--chakra-colors-kanban-priorityLowBg);`;
      default:
        return `background-color: var(--chakra-colors-kanban-priorityLowBg);`;
    }
  }}
`;

export const DateDisplay = styled(Flex)`
  align-items: center;
  gap: var(--chakra-colors-kanban-metadataGap);
  font-size: var(--chakra-colors-kanban-dateTextSize);
  font-weight: 400;
  line-height: 1.5;
  color: var(--chakra-colors-kanban-cardDescriptionText);

  svg {
    width: 12px;
    height: 12px;
    flex-shrink: 0;
    color: var(--chakra-colors-kanban-cardDescriptionText);
  }
`;

export const AssigneeGroup = styled(AvatarGroup)`
  display: flex;
  align-items: center;
`;

export const AssigneeAvatar = styled(Avatar.Root)`
  --avatar-size: 24px;
  --avatar-font-size: 10px;
  font-weight: 600;
  border: 2px solid var(--chakra-colors-bg-surface);
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
  flex-shrink: 0;
`;
