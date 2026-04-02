import React from "react";
import { getAvatarColor, getInitials } from "@/utils/userHelpers";
import {
  Avatar,
  AvatarContainer,
  AvatarInner,
  AvatarText,
  HistoryCard,
  HistoryContent,
  HistoryItemWrapper,
  HistoryLeftContent,
  HistoryRightContent,
  UserName,
  ActionText,
  Timestamp,
  MenuButton,
  TagsContainer,
  Tag,
  BulkUpdateBadge,
} from "./HistoryItem.styled";
import type { TUser } from "types/users.type.ts";

export interface HistoryItemProps {
  details: string;
  concernedUser: TUser;
  timestamp?: string | Date;
  changedFields?: string[];
  isBulkUpdate?: boolean;
  isCreation?: boolean;
}

// Three dots icon component
const ThreeDotsIcon = () => (
  <svg
    viewBox="0 0 16 16"
    fill="currentColor"
    xmlns="http://www.w3.org/2000/svg"
  >
    <circle cx="8" cy="3" r="1.5" />
    <circle cx="8" cy="8" r="1.5" />
    <circle cx="8" cy="13" r="1.5" />
  </svg>
);

/**
 * Format timestamp to relative time (e.g., "15 min ago", "2 hours ago", "3 days ago")
 * or absolute date if older than 7 days
 */
const formatTimestamp = (timestamp?: string | Date): string => {
  if (!timestamp) return "Just now";

  const date = typeof timestamp === "string" ? new Date(timestamp) : timestamp;

  // Check if date is valid
  if (isNaN(date.getTime())) return "Just now";

  const now = new Date();
  const diffInMs = now.getTime() - date.getTime();
  const diffInMinutes = Math.floor(diffInMs / (1000 * 60));
  const diffInHours = Math.floor(diffInMs / (1000 * 60 * 60));
  const diffInDays = Math.floor(diffInMs / (1000 * 60 * 60 * 24));

  // Less than 1 minute
  if (diffInMinutes < 1) return "Just now";

  // Less than 1 hour
  if (diffInMinutes < 60) {
    return `${diffInMinutes} min ago`;
  }

  // Less than 24 hours
  if (diffInHours < 24) {
    return `${diffInHours} ${diffInHours === 1 ? "hour" : "hours"} ago`;
  }

  // Less than 7 days
  if (diffInDays < 7) {
    return `${diffInDays} ${diffInDays === 1 ? "day" : "days"} ago`;
  }

  // 7 days or more - show absolute date with time
  const options: Intl.DateTimeFormatOptions = {
    month: "short",
    day: "numeric",
    year: date.getFullYear() !== now.getFullYear() ? "numeric" : undefined,
    hour: "2-digit",
    minute: "2-digit",
  };

  return date.toLocaleString("en-US", options);
};

export const HistoryItem: React.FC<HistoryItemProps> = ({
  details,
  concernedUser,
  timestamp,
  changedFields = [],
  isBulkUpdate = false,
  isCreation = false,
}) => {
  const userName = concernedUser.fullname || concernedUser.username;
  const userInitials = getInitials(userName);
  const avatarColor = getAvatarColor(concernedUser.id);
  const formattedTimestamp = formatTimestamp(timestamp);

  return (
    <HistoryItemWrapper>
      {/* Avatar */}
      <AvatarContainer>
        <Avatar>
          <AvatarInner $bgColor={avatarColor}>
            <AvatarText>{userInitials}</AvatarText>
          </AvatarInner>
        </Avatar>
      </AvatarContainer>

      {/* History Card */}
      <HistoryCard $isCreation={isCreation}>
        <HistoryContent>
          {/* Left Content */}
          <HistoryLeftContent>
            <UserName>
              {userName}
              {isBulkUpdate && <BulkUpdateBadge>Bulk Update</BulkUpdateBadge>}
            </UserName>
            <ActionText>{details}</ActionText>
          </HistoryLeftContent>

          {/* Right Content */}
          <HistoryRightContent>
            <Timestamp>{formattedTimestamp}</Timestamp>
            <MenuButton aria-label="More options">
              <ThreeDotsIcon />
            </MenuButton>
          </HistoryRightContent>
        </HistoryContent>

        {/* Tags for changed fields */}
        {changedFields.length > 0 && (
          <TagsContainer>
            {changedFields.map((field, index) => (
              <Tag key={index}>{field}</Tag>
            ))}
          </TagsContainer>
        )}
      </HistoryCard>
    </HistoryItemWrapper>
  );
};
