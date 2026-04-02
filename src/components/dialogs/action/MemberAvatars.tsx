import React from "react";
import {
  AddMemberButton,
  MemberAvatar,
  MemberAvatarsContainer,
} from "./MemberAvatars.styled";
import { getAvatarColor, getInitials } from "@/utils/userHelpers";

interface Member {
  id: number;
  name: string;
  avatarUrl?: string;
}

interface MemberAvatarsProps {
  members: Member[];
  onAddClick: () => void;
  maxDisplay?: number;
}

export const MemberAvatars: React.FC<MemberAvatarsProps> = ({
  members,
  onAddClick,
  maxDisplay = 3,
}) => {
  const displayMembers = members.slice(0, maxDisplay);
  const remainingCount = members.length - maxDisplay;

  return (
    <MemberAvatarsContainer>
      {displayMembers.map((member) => (
        <MemberAvatar
          key={member.id}
          style={{
            backgroundColor: getAvatarColor(member.id),
            cursor: "pointer",
          }}
          onClick={onAddClick}
        >
          {member.avatarUrl ? (
            <img
              src={member.avatarUrl}
              alt={member.name}
              style={{ width: "100%", height: "100%", objectFit: "cover" }}
            />
          ) : (
            getInitials(member.name)
          )}
        </MemberAvatar>
      ))}

      {remainingCount > 0 && (
        <MemberAvatar
          style={{ backgroundColor: "#94A3B8", cursor: "pointer" }}
          onClick={onAddClick}
        >
          +{remainingCount}
        </MemberAvatar>
      )}

      <AddMemberButton onClick={onAddClick}>+</AddMemberButton>
    </MemberAvatarsContainer>
  );
};
