import React, {useCallback, useEffect, useState} from "react";
import {useTranslation} from "react-i18next";
import type {TrelloMember} from "@/types/trello.type";
import {useLazyGetUsersByFullNameInWorkspaceQuery} from "@/services/apis/user-details";
import {ComboboxInput} from "@/components/ui/ComboboxInput/ComboboxInput";
import {ActionButton} from "./TrelloImportDialog.styled";
import {
  ArrowIcon,
  ButtonGroup,
  CloseButton,
  DialogBody,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogOverlay,
  DialogTitle,
  InfoText,
  MemberFullName,
  ItemMappingList,
  ItemMappingRow,
  MemberUsername,
  PlatformItemWrapper,
  TrelloItemInfo,
} from "./MemberMappingDialog.styled";
import ArrowRightIcon from "@/assets/icons/pagination-arrow-right.svg?react";
import _ from "lodash";


interface MemberMappingDialogProps {
  isOpen: boolean;
  onClose: () => void;
  trelloMembers: TrelloMember[];
  workspaceId: number;
  onConfirm: (mappings: Map<string, number>) => void;
}

// Memoized row component to prevent unnecessary re-renders
const MemberMappingRowComponent = React.memo<{
  member: TrelloMember;
  selectedValue: string[];
  onValueChange: (values: string[]) => void;
  t: (key: string, defaultValue: string) => string;
  workspaceId: number;
}>(({ member, selectedValue, onValueChange, t, workspaceId }) => {

  const [getUsersByFullName, {data: searchedUsers}] = useLazyGetUsersByFullNameInWorkspaceQuery();

  const fetchBoardMembers = useCallback((searchValue: string) => {
    if (searchValue.length > 2) {
      getUsersByFullName({
        fullName: searchValue,
        workspaceId,
      });
    }
  }, []);


  const debouncedFetchBoardMembers = useCallback(
      _.debounce((searchValue: string) => fetchBoardMembers(searchValue), 300),
      [fetchBoardMembers]
  );


  return (
    <ItemMappingRow>
      <TrelloItemInfo>
        <MemberUsername>@{member.username}</MemberUsername>
        <MemberFullName>{member.fullName}</MemberFullName>
      </TrelloItemInfo>

      <ArrowIcon>
        <ArrowRightIcon />
      </ArrowIcon>

      <PlatformItemWrapper>
        <ComboboxInput
          id={`member-${member.id}`}
          label=""
          options={(searchedUsers || []).map((user) => ({
            id: user.id.toString(),
            label: user.fullname || user.username || user.email,
          }))}
          value={selectedValue}
          onValueChange={onValueChange}
          onInputChange={(searchValue) => debouncedFetchBoardMembers(searchValue)}
          placeholder={t("trello.memberMapping.searchUser", "Search user...")}
          emptyMessage={t("trello.memberMapping.noUsers", "No users found")}
          colorPalette="purple"
          multiple={false}
        />
      </PlatformItemWrapper>
    </ItemMappingRow>
  );
});

MemberMappingRowComponent.displayName = "MemberMappingRowComponent";

export const MemberMappingDialog: React.FC<MemberMappingDialogProps> = ({
  isOpen,
  onClose,
  trelloMembers,
  workspaceId,
  onConfirm,
}) => {
  const { t } = useTranslation();
  const [mappings, setMappings] = useState<Map<string, number>>(new Map());

  // Reset state when dialog closes
  useEffect(() => {
    if (!isOpen) {
      setMappings(new Map());
    }
  }, [isOpen]);

  const handleUserSelect = useCallback(
    (memberId: string, userIds: string[]) => {
      const newMappings = new Map(mappings);
      if (userIds.length > 0) {
        const userId = parseInt(userIds[0], 10);
        newMappings.set(memberId, userId);
      } else {
        newMappings.delete(memberId);
      }
      setMappings(newMappings);
    },
    [mappings],
  );

  if (!isOpen) return null;

  return (
    <DialogOverlay>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>
            {t("trello.memberMapping.title", "Map Trello Members")}
          </DialogTitle>
          <CloseButton onClick={onClose}>×</CloseButton>
        </DialogHeader>

        <DialogBody>
          <InfoText>
            {t(
              "trello.memberMapping.info",
              "Map Trello members to users in your workspace. This ensures tasks are assigned to the correct people.",
            )}
          </InfoText>

          <ItemMappingList>
            {trelloMembers.map((member, index) => {
              const selectedUserId = mappings.get(member.id);

              const selectedValue = selectedUserId
                ? [selectedUserId.toString()]
                : [];

              return (
                <MemberMappingRowComponent
                  key={`${member.id}-${index}`}
                  member={member}
                  selectedValue={selectedValue}
                  onValueChange={(values) =>
                    handleUserSelect(member.id, values)
                  }
                  t={t}
                  workspaceId={workspaceId}
                />
              );
            })}
          </ItemMappingList>

          {mappings.size < trelloMembers.length && (
            <InfoText style={{ marginTop: "16px" }}>
              {t(
                "trello.memberMapping.unmappedInfo",
                `${trelloMembers.length - mappings.size} member(s) unmapped. Tasks assigned to unmapped members will remain unassigned.`,
              )}
            </InfoText>
          )}
        </DialogBody>

        <DialogFooter>
          <ButtonGroup>
            <ActionButton $variant="secondary" onClick={() => {
              onConfirm(new Map());
            }}>
              {t("trello.memberMapping.skip", "Skip")}
            </ActionButton>
            <ActionButton $variant="primary" onClick={() => {
              onConfirm(mappings);
            }}>
              {t("trello.memberMapping.confirm", "Confirm & Import")}
            </ActionButton>
          </ButtonGroup>
        </DialogFooter>
      </DialogContent>
    </DialogOverlay>
  );
};
