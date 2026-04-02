import React, { useState } from "react";
import { Portal } from "@chakra-ui/react";

// Icons
import CloseIcon from "@/assets/icons/close.svg?react";
import SearchIcon from "@/assets/icons/search.svg?react";
import CheckIcon from "@/assets/icons/action-check.svg?react";

// Styled Components
import {
  PopoverContainer,
  PopoverHeader,
  PopoverTitle,
  CloseButton,
  SearchContainer,
  SearchInput,
  SearchIcon as StyledSearchIcon,
  SearchPlaceholder,
  ContentContainer,
  MembersSection,
  SectionLabel,
  MemberList,
  MemberItem,
  Avatar,
  MemberName,
  SelectedIndicator,
} from "./UserSelector.styled";

// ===========================
// TYPES & INTERFACES
// ===========================

export interface User {
  id: number;
  name: string;
  initials: string;
  avatarColor: string;
}

interface UserSelectorProps {
  isOpen: boolean;
  onClose: () => void;
  users: User[];
  title: string;
  searchPlaceholder?: string;
  mode: "single" | "multi";
  selectedUser?: User | null; // For single select
  selectedUsers?: User[]; // For multi select
  onUserSelect?: (user: User) => void; // For single select
  onUserToggle?: (user: User) => void; // For multi select
}

// ===========================
// MAIN COMPONENT
// ===========================

export const UserSelector: React.FC<UserSelectorProps> = ({
  isOpen,
  onClose,
  users,
  title,
  searchPlaceholder = "Search...",
  mode,
  selectedUser,
  selectedUsers = [],
  onUserSelect,
  onUserToggle,
}) => {
  const [searchQuery, setSearchQuery] = useState("");

  // Filter users based on search query
  const filteredUsers = users.filter((user) =>
    user.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleUserClick = (user: User) => {
    if (mode === "single" && onUserSelect) {
      onUserSelect(user);
      onClose();
    } else if (mode === "multi" && onUserToggle) {
      onUserToggle(user);
    }
  };

  const isUserSelected = (user: User): boolean => {
    if (mode === "single") {
      return selectedUser?.id === user.id;
    } else {
      return selectedUsers.some((u) => u.id === user.id);
    }
  };

  if (!isOpen) return null;

  return (
    <Portal>
      <PopoverContainer onClick={(e: React.MouseEvent) => e.stopPropagation()}>
        {/* HEADER */}
        <PopoverHeader>
          <PopoverTitle>{title}</PopoverTitle>
          <CloseButton onClick={onClose}>
            <CloseIcon />
          </CloseButton>
        </PopoverHeader>

        {/* SEARCH INPUT */}
        <SearchContainer>
          <SearchInput>
            <StyledSearchIcon>
              <SearchIcon />
            </StyledSearchIcon>
            <SearchPlaceholder
              type="text"
              placeholder={searchPlaceholder}
              value={searchQuery}
              onChange={(e: React.ChangeEvent<HTMLInputElement>) => setSearchQuery(e.target.value)}
            />
          </SearchInput>
        </SearchContainer>

        {/* CONTENT */}
        <ContentContainer>
          <MembersSection>
            <SectionLabel>
              {mode === "single" ? "Assignee" : "Board Members"}
            </SectionLabel>
            <MemberList>
              {filteredUsers.map((user) => (
                <MemberItem
                  key={user.id}
                  onClick={() => handleUserClick(user)}
                  selected={isUserSelected(user)}
                >
                  <Avatar style={{ backgroundColor: user.avatarColor }}>
                    {user.initials}
                  </Avatar>
                  <MemberName>{user.name}</MemberName>
                  {isUserSelected(user) && (
                    <SelectedIndicator>
                      <CheckIcon />
                    </SelectedIndicator>
                  )}
                </MemberItem>
              ))}
            </MemberList>
          </MembersSection>
        </ContentContainer>
      </PopoverContainer>
    </Portal>
  );
};
