import React from "react";
import {
  AddMemberButton,
  MemberAvatar,
  MemberAvatarsContainer,
} from "./MemberAvatars.styled";
import { getAvatarColor, getInitials } from "@/utils/userHelpers";

interface Assignee {
  id: number;
  name: string;
  avatarUrl?: string;
}

interface AssigneeAvatarProps {
  assignee?: Assignee;
  onAddClick: () => void;
}

export const AssigneeAvatar: React.FC<AssigneeAvatarProps> = ({
  assignee,
  onAddClick,
}) => {
  return (
    <MemberAvatarsContainer>
      {assignee ? (
        <MemberAvatar
          style={{
            backgroundColor: getAvatarColor(assignee.id),
            cursor: "pointer",
          }}
          onClick={onAddClick}
        >
          {assignee.avatarUrl ? (
            <img
              src={assignee.avatarUrl}
              alt={assignee.name}
              style={{ width: "100%", height: "100%", objectFit: "cover" }}
            />
          ) : (
            getInitials(assignee.name)
          )}
        </MemberAvatar>
      ) : (
        <AddMemberButton onClick={onAddClick}>+</AddMemberButton>
      )}
    </MemberAvatarsContainer>
  );
};
