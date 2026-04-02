import React, { useEffect, useMemo, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import {
  Avatar,
  Clipboard,
  Dialog,
  Menu,
  Portal,
  Tabs,
} from "@chakra-ui/react";
import CloseIcon from "@/assets/icons/share-dialog-close.svg?react";
import ChevronDownIcon from "@/assets/icons/share-dialog-member-chevron.svg?react";
import CopyIcon from "@/assets/icons/share-dialog-copy.svg?react";
import UserHeadIcon from "@/assets/icons/share-dialog-user-head.svg?react";
import MenuCheckIcon from "@/assets/icons/share-dialog-menu-check.svg?react";
import { ComboboxInput } from "@/components/ui/ComboboxInput";
import {
  AvatarRoot,
  ClipboardContainer,
  ClipboardInput,
  ClipboardSection,
  CloseButton,
  ComboboxInputWrapper,
  CopyLinkButton,
  CopyLinkIcon,
  DialogContainer,
  DialogContent,
  DialogHeader,
  DialogPortalLayer,
  DialogSubtitle,
  DialogTitle,
  InputWrapper,
  InvitationSection,
  MemberAvatarAndInfo,
  MemberEmail,
  MemberInfo,
  MemberItem,
  MemberMenuContent,
  MemberMenuDestructiveItem,
  MemberMenuPositionerWrapper,
  MemberName,
  MemberRow,
  MembersList,
  RoleMenuText,
  RoleMenuTrigger,
  ShareButton,
  TabsContainer,
} from "./ShareDialog.styled";
import { useLazyGetUsersByFullNameQuery } from "services/apis/user-details.ts";
import { useCreateInvitationMutation } from "services/apis/user-invitation.ts";
import { useLazyGetBoardUsersAndInvitedUsersQuery } from "services/apis/user-board.ts";
import { useLazyGetWorkspaceUsersAndInvitedUsersQuery } from "services/apis/user-workspace.ts";
import type { TUserProfile } from "types/users.type";

export interface BoardMember {
  id: string;
  name: string;
  email: string;
  role: "Member" | "Admin" | "Viewer";
  avatar?: string;
  isPlaceholder?: boolean;
}

const DEFAULT_ACCESS_REQUESTS: BoardMember[] = [
  {
    id: "req-1",
    name: "John Doe",
    email: "john.doe@example.com",
    role: "Member",
  },
  {
    id: "req-2",
    name: "Jane Smith",
    email: "jane.smith@example.com",
    role: "Member",
  },
  {
    id: "req-3",
    name: "Bob Johnson",
    email: "bob.johnson@example.com",
    role: "Member",
  },
  {
    id: "req-4",
    name: "Rachid Ben Ayoub",
    email: "john.doe@example.com",
    role: "Member",
  },
  {
    id: "req-5",
    name: "khalid Smith",
    email: "jane.smith@example.com",
    role: "Member",
  },
];

export type ShareDialogType = "Board" | "Workspace";

export interface ShareDialogProps {
  type?: ShareDialogType;
  isOpen: boolean;
  onClose: () => void;
  boardId?: number;
  workspaceId?: number;
  boardMembers?: BoardMember[];
  accessRequests?: BoardMember[];
  invitationLink?: string;
  onInvite?: (email: string) => void;
  onRoleChange?: (memberId: string, role: BoardMember["role"]) => void;
  onResendInvitation?: (memberId: string) => void;
  onRemove?: (memberId: string) => void;
}

export const ShareDialog: React.FC<ShareDialogProps> = ({
  type = "Board",
  isOpen,
  onClose,
  boardId,
  workspaceId,
  accessRequests = DEFAULT_ACCESS_REQUESTS,
  invitationLink = "https://board.app/invite/abc123xyz",
  onInvite,
  onRoleChange,
  onResendInvitation,
  onRemove,
}) => {
  const { t } = useTranslation();
  const context = type === "Board" ? "board" : "workspace";
  const [activeTab, setActiveTab] = useState<"members" | "requests">("members");
  const [hasCopied, setHasCopied] = useState(false);
  const [selectedValues, setSelectedValues] = useState<string[]>([]);
  const [searchInput, setSearchInput] = useState("");
  const [apiUsers, setApiUsers] = useState<
    Array<{ id: string; label: string; email: string }>
  >([]);
  // Store selected users separately so they persist even when apiUsers is cleared
  const [selectedUsersMap, setSelectedUsersMap] = useState<
    Map<
      string,
      {
        id: string;
        label: string;
        email: string;
      }
    >
  >(new Map());
  const debounceTimerRef = useRef<NodeJS.Timeout | null>(null);
  // Track the last search query to ignore stale results
  const lastSearchQueryRef = useRef<string>("");
  const [doGetUsersByFullName, { data: users, isLoading: isSearching }] =
    useLazyGetUsersByFullNameQuery();
  const [createInvitation, { isLoading: isCreatingInvitation }] =
    useCreateInvitationMutation();

  // Lazy queries for fetching members
  const [getBoardMembers, { data: boardMembersData }] =
    useLazyGetBoardUsersAndInvitedUsersQuery();
  const [getWorkspaceMembers, { data: workspaceMembersData }] =
    useLazyGetWorkspaceUsersAndInvitedUsersQuery();

  // Local members list - using TUserProfile directly from API
  const [members, setMembers] = useState<TUserProfile[]>([]);

  // Fetch members when dialog opens
  useEffect(() => {
    if (isOpen) {
      if (type === "Board" && boardId) {
        getBoardMembers(boardId);
      } else if (type === "Workspace" && workspaceId) {
        getWorkspaceMembers(workspaceId);
      }
    }
  }, [
    isOpen,
    type,
    boardId,
    workspaceId,
    getBoardMembers,
    getWorkspaceMembers,
  ]);

  // Update members when API data changes
  useEffect(() => {
    if (type === "Board" && boardMembersData) {
      setMembers(boardMembersData);
    } else if (type === "Workspace" && workspaceMembersData) {
      setMembers(workspaceMembersData);
    }
  }, [boardMembersData, workspaceMembersData, type]);

  // Update API users when API response changes
  useEffect(() => {
    if (users) {
      // Check if this response matches the current search query
      // This prevents showing stale results when typing quickly
      const currentSearchInput = searchInput.trim();
      if (
        currentSearchInput.length >= 3 &&
        currentSearchInput !== lastSearchQueryRef.current
      ) {
        // This result is for an older query, ignore it
        return;
      }

      if (users.length > 0) {
        const formattedUsers = users.map((user) => ({
          id: user.id.toString(),
          label: user.fullname || user.username || user.email,
          email: user.email,
        }));
        setApiUsers(formattedUsers);
        // Also update selectedUsersMap for any newly found users that are currently selected
        setSelectedUsersMap((prev) => {
          const newMap = new Map(prev);
          formattedUsers.forEach((user) => {
            if (selectedValues.includes(user.id)) {
              newMap.set(user.id, user);
            }
          });
          return newMap;
        });
      } else {
        setApiUsers([]);
      }
    }
  }, [users, selectedValues, searchInput]);

  // Debounced API call when search input changes
  useEffect(() => {
    // Don't search if dialog is closed
    if (!isOpen) {
      return;
    }
    // Clear previous timer
    if (debounceTimerRef.current) {
      clearTimeout(debounceTimerRef.current);
    }
    // Only search if input has at least 3 characters
    if (searchInput.trim().length >= 3) {
      debounceTimerRef.current = setTimeout(() => {
        const currentQuery = searchInput.trim();
        // Update the last search query
        lastSearchQueryRef.current = currentQuery;

        // Prepare search params based on dialog type
        const searchParams: {
          fullName: string;
          workspaceId?: number;
          boardId?: number;
        } = {
          fullName: currentQuery,
        };

        // Only include workspaceId or boardId based on dialog type
        if (type === "Board" && boardId) {
          searchParams.boardId = boardId;
        } else if (type === "Workspace" && workspaceId) {
          searchParams.workspaceId = workspaceId;
        }

        doGetUsersByFullName(searchParams);
      }, 300); // 300ms debounce
    } else if (searchInput.trim().length === 0) {
      // Only clear API users if input is completely empty (not just when it's less than 2 chars)
      // This allows tags to remain visible even when user clears input
      setApiUsers([]);
    }

    // Cleanup on unmount or when searchInput changes
    return () => {
      if (debounceTimerRef.current) {
        clearTimeout(debounceTimerRef.current);
      }
    };
  }, [searchInput, type, boardId, workspaceId, doGetUsersByFullName, isOpen]);

  // Reset all input-related data when dialog closes
  useEffect(() => {
    if (!isOpen) {
      // Reset all input-related state
      setSelectedValues([]);
      setSearchInput("");
      setApiUsers([]);
      setSelectedUsersMap(new Map());
      lastSearchQueryRef.current = "";

      // Clear any pending debounce timer
      if (debounceTimerRef.current) {
        clearTimeout(debounceTimerRef.current);
        debounceTimerRef.current = null;
      }
    }
  }, [isOpen]);

  // Get selected users from the map (persists even when apiUsers is cleared)
  const selectedUsers = useMemo(() => {
    return selectedValues
      .map((id) => selectedUsersMap.get(id))
      .filter(
        (user): user is { id: string; label: string; email: string } =>
          user !== undefined,
      );
  }, [selectedValues, selectedUsersMap]);

  // Combine selected users with current API users to ensure tags can be rendered
  const comboboxOptions = useMemo(() => {
    const seen = new Set<string>();
    const allUsers = [...apiUsers, ...selectedUsers];
    return allUsers.filter((user) => {
      if (seen.has(user.id)) return false;
      seen.add(user.id);
      return true;
    });
  }, [apiUsers, selectedUsers]);

  // Update selectedUsersMap when a user is selected
  const handleValueChange = (newSelectedValues: string[]) => {
    setSelectedValues(newSelectedValues);
    // When a new user is selected, find it in apiUsers and add to selectedUsersMap
    newSelectedValues.forEach((id) => {
      if (!selectedUsersMap.has(id)) {
        const user = apiUsers.find((u) => u.id === id);
        if (user) {
          setSelectedUsersMap((prev) => new Map(prev).set(id, user));
        }
      }
    });
    // Remove users that are no longer selected
    selectedUsersMap.forEach((_, id) => {
      if (!newSelectedValues.includes(id)) {
        setSelectedUsersMap((prev) => {
          const newMap = new Map(prev);
          newMap.delete(id);
          return newMap;
        });
      }
    });
  };

  // Handle adding custom email (email not in organization)
  const handleAddCustomEmail = (email: string) => {
    // Generate a unique ID for the custom email
    const customId = `email-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
    const customUser = {
      id: customId,
      label: email,
      email: email,
    };

    // Add to selectedUsersMap
    setSelectedUsersMap((prev) => new Map(prev).set(customId, customUser));

    // Add to selectedValues
    setSelectedValues((prev) => [...prev, customId]);
  };

  const handleInvite = async () => {
    // Collect all emails from selected users
    const emails: string[] = [];
    selectedValues.forEach((id) => {
      const user =
        selectedUsersMap.get(id) || apiUsers.find((u) => u.id === id);
      if (user && user.email) {
        emails.push(user.email);
      }
    });

    if (emails.length === 0) {
      return;
    }

    try {
      // Prepare invitation payload based on dialog type
      const invitationPayload: {
        emails: string[];
        workspaceId?: number;
        boardId?: number;
      } = {
        emails,
      };

      // Only include workspaceId or boardId based on dialog type
      if (type === "Board" && boardId) {
        invitationPayload.boardId = boardId;
      } else if (type === "Workspace" && workspaceId) {
        invitationPayload.workspaceId = workspaceId;
      }

      // Call the invitation API
      await createInvitation(invitationPayload).unwrap();

      // Refetch members after successful invitation
      if (type === "Board" && boardId) {
        getBoardMembers(boardId);
      } else if (type === "Workspace" && workspaceId) {
        getWorkspaceMembers(workspaceId);
      }

      // Clear selections after successful invitation
      setSelectedValues([]);
      setSelectedUsersMap(new Map());
    } catch (error) {}
  };

  const handleCopy = () => {
    setHasCopied(true);
    setTimeout(() => {
      setHasCopied(false);
    }, 2000);
  };

  const getInitials = (name: string): string => {
    return name
      .split(" ")
      .map((n) => n[0])
      .join("")
      .toUpperCase()
      .slice(0, 2);
  };

  const shareTitleFallback =
    type === "Board" ? "Share the board" : "Share the workspace";
  const shareSubtitleFallback =
    type === "Board"
      ? "Enter the details to invite collaborators to your board"
      : "Enter the details to invite collaborators to your workspace";
  const membersTabFallback =
    type === "Board" ? "Board Members" : "Workspace Members";

  if (!isOpen) return null;

  return (
    <Dialog.Root
      open={isOpen}
      onOpenChange={(e) => !e.open && onClose()}
      size="md"
      placement="center"
    >
      <Portal>
        <DialogPortalLayer>
          <Dialog.Backdrop />
          <Dialog.Positioner>
            <DialogContainer>
              <DialogContent>
                {/* Header */}
                <DialogHeader>
                  <CloseButton onClick={onClose} aria-label={t("common.close")}>
                    <CloseIcon />
                  </CloseButton>
                  <DialogTitle>
                    {t(`${context}.shareTitle`, shareTitleFallback)}
                  </DialogTitle>
                  <DialogSubtitle>
                    {t(`${context}.shareSubtitle`, shareSubtitleFallback)}
                  </DialogSubtitle>
                </DialogHeader>

                {/* Invitation Input Section - Combobox multiple values */}
                <InvitationSection>
                  <InputWrapper>
                    <ComboboxInputWrapper>
                      <ComboboxInput
                        label={t(`${context}.email`, "Email")}
                        options={comboboxOptions}
                        value={selectedValues}
                        onValueChange={handleValueChange}
                        onInputChange={setSearchInput}
                        onAddCustomEmail={handleAddCustomEmail}
                        placeholder={t(`${context}.memberName`, "Member Name")}
                        emptyMessage={
                          isSearching
                            ? t(`${context}.searching`, "Searching...")
                            : t(`${context}.noResults`, "No results found")
                        }
                        colorPalette="purple"
                      />
                    </ComboboxInputWrapper>
                    <ShareButton
                      onClick={handleInvite}
                      disabled={
                        selectedValues.length === 0 || isCreatingInvitation
                      }
                    >
                      {isCreatingInvitation
                        ? t(`${context}.sharing`, "Sharing...")
                        : t(`${context}.share`, "share")}
                    </ShareButton>
                  </InputWrapper>
                </InvitationSection>

                {/* Tabs Navigation */}
                <TabsContainer>
                  <Tabs.Root
                    value={activeTab}
                    onValueChange={(e) =>
                      setActiveTab(e.value as "members" | "requests")
                    }
                    variant="enclosed"
                  >
                    <Tabs.List>
                      <Tabs.Trigger
                        _selected={{
                          bg: "brand.secondary",
                          color: "white",
                        }}
                        value="members"
                      >
                        {t(`${context}.boardMembers`, membersTabFallback)} (
                        {members.length})
                      </Tabs.Trigger>
                      <Tabs.Trigger
                        _selected={{
                          bg: "brand.secondary",
                          color: "white",
                        }}
                        value="requests"
                        disabled
                      >
                        {t(`${context}.accessRequests`, "Access Requests")} (
                        {accessRequests.length})
                      </Tabs.Trigger>
                    </Tabs.List>

                    {/* Members Tab Content */}
                    <Tabs.Content value="members">
                      <MembersList>
                        {members.map((member) => (
                          <MemberItem key={member.user?.id}>
                            <MemberRow>
                              <MemberAvatarAndInfo
                                $isPlaceholder={member.hasPendingInvitation}
                              >
                                <AvatarRoot
                                  $isPlaceholder={member.hasPendingInvitation}
                                >
                                  <Avatar.Root size="md">
                                    {member.hasPendingInvitation ? (
                                      <Avatar.Icon>
                                        <UserHeadIcon />
                                      </Avatar.Icon>
                                    ) : (
                                      <>
                                        {member.user?.id ? (
                                          <Avatar.Image src={""} />
                                        ) : null}
                                        <Avatar.Fallback
                                          name={member.user?.fullname}
                                        >
                                          {getInitials(
                                            member.user?.fullname ||
                                              member.user?.username,
                                          )}
                                        </Avatar.Fallback>
                                      </>
                                    )}
                                  </Avatar.Root>
                                </AvatarRoot>
                                <MemberInfo>
                                  <MemberName>
                                    {member.user?.fullname ||
                                      member.user?.username}
                                  </MemberName>
                                  <MemberEmail>
                                    {member.user?.email}
                                  </MemberEmail>
                                </MemberInfo>
                              </MemberAvatarAndInfo>
                              <Menu.Root
                                positioning={{ placement: "bottom-end" }}
                              >
                                <Menu.Trigger asChild>
                                  <RoleMenuTrigger>
                                    <RoleMenuText>
                                      {member?.profile}
                                    </RoleMenuText>
                                    <ChevronDownIcon />
                                  </RoleMenuTrigger>
                                </Menu.Trigger>
                                <Portal>
                                  <MemberMenuPositionerWrapper>
                                    <Menu.Positioner>
                                      <Menu.Content asChild>
                                        <MemberMenuContent>
                                          <Menu.RadioItemGroup
                                            value={member?.profile}
                                            onValueChange={() => {}}
                                          >
                                            <Menu.RadioItem value="Member">
                                              <Menu.ItemIndicator>
                                                <MenuCheckIcon />
                                              </Menu.ItemIndicator>
                                              <Menu.ItemText>
                                                {t(
                                                  `${context}.role.member`,
                                                  "Member",
                                                )}
                                              </Menu.ItemText>
                                            </Menu.RadioItem>
                                            <Menu.RadioItem value="Administrator">
                                              <Menu.ItemIndicator>
                                                <MenuCheckIcon />
                                              </Menu.ItemIndicator>
                                              <Menu.ItemText>
                                                {t(
                                                  `${context}.role.admin`,
                                                  "Administrator",
                                                )}
                                              </Menu.ItemText>
                                            </Menu.RadioItem>
                                            <Menu.RadioItem value="Viewer">
                                              <Menu.ItemIndicator>
                                                <MenuCheckIcon />
                                              </Menu.ItemIndicator>
                                              <Menu.ItemText>
                                                {t(
                                                  `${context}.role.viewer`,
                                                  "Viewer",
                                                )}
                                              </Menu.ItemText>
                                            </Menu.RadioItem>
                                          </Menu.RadioItemGroup>
                                          <Menu.Separator />
                                          <Menu.Item
                                            value="resend"
                                            onClick={() => {}}
                                          >
                                            <Menu.ItemText>
                                              {t(
                                                `${context}.resendInvitation`,
                                                "Resend Invitation",
                                              )}
                                            </Menu.ItemText>
                                          </Menu.Item>
                                          <MemberMenuDestructiveItem>
                                            <Menu.Item
                                              value="remove"
                                              onClick={() => {}}
                                            >
                                              <Menu.ItemText>
                                                {t(
                                                  `${context}.remove`,
                                                  "Remove",
                                                )}
                                              </Menu.ItemText>
                                            </Menu.Item>
                                          </MemberMenuDestructiveItem>
                                        </MemberMenuContent>
                                      </Menu.Content>
                                    </Menu.Positioner>
                                  </MemberMenuPositionerWrapper>
                                </Portal>
                              </Menu.Root>
                            </MemberRow>
                          </MemberItem>
                        ))}
                      </MembersList>
                    </Tabs.Content>

                    {/* Access Requests Tab Content */}
                    <Tabs.Content value="requests">
                      <MembersList>
                        {accessRequests.map((request) => (
                          <MemberItem key={request.id}>
                            <MemberRow>
                              <AvatarRoot $isPlaceholder={false}>
                                <Avatar.Root size="md">
                                  {request.avatar ? (
                                    <Avatar.Image src={request.avatar} />
                                  ) : null}
                                  <Avatar.Fallback name={request.name}>
                                    {getInitials(request.name)}
                                  </Avatar.Fallback>
                                </Avatar.Root>
                              </AvatarRoot>
                              <MemberInfo>
                                <MemberName>{request.name}</MemberName>
                                <MemberEmail>{request.email}</MemberEmail>
                              </MemberInfo>
                            </MemberRow>
                          </MemberItem>
                        ))}
                      </MembersList>
                    </Tabs.Content>
                  </Tabs.Root>
                </TabsContainer>

                {/* Clipboard Section */}
                <ClipboardSection>
                  <Clipboard.Root
                    value={invitationLink}
                    onStatusChange={(details) => {
                      if (details.copied === true) {
                        handleCopy();
                      }
                    }}
                  >
                    <ClipboardContainer>
                      <Clipboard.Input asChild>
                        <ClipboardInput value={invitationLink} />
                      </Clipboard.Input>
                      <Clipboard.Trigger asChild>
                        <CopyLinkButton>
                          <CopyLinkIcon>
                            <CopyIcon />
                          </CopyLinkIcon>
                          <Clipboard.Indicator
                            copied={t(`${context}.copied`, "Copied!")}
                          >
                            {hasCopied
                              ? t(`${context}.copied`, "Copied!")
                              : t(`${context}.copyLink`, "Copy Link")}
                          </Clipboard.Indicator>
                        </CopyLinkButton>
                      </Clipboard.Trigger>
                    </ClipboardContainer>
                  </Clipboard.Root>
                </ClipboardSection>
              </DialogContent>
            </DialogContainer>
          </Dialog.Positioner>
        </DialogPortalLayer>
      </Portal>
    </Dialog.Root>
  );
};
