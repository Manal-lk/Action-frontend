import styled from "styled-components";
import { Box, Flex, HStack, IconButton, Text } from "@chakra-ui/react";

export const CardContainer = styled(Box)`
  background: var(
    --chakra-colors-workspaceCard-bg,
    var(--colors-workspaceCard-bg)
  );
  border-width: 1px;
  border-style: solid;
  border-color: var(
    --chakra-colors-workspaceCard-border,
    var(--colors-workspaceCard-border)
  );
  border-radius: 14px;
  padding: 21px;
  width: 100%;
  min-height: 210px;
  height: auto;
  display: flex;
  flex-direction: column;
  gap: 12px;
`;

export const HeaderRow = styled(Flex)`
  justify-content: space-between;
  align-items: flex-start;
  height: 48px;
  width: 100%;
`;

interface AvatarProps {
  $hasIcon?: boolean;
}

export const Avatar = styled(Flex)<AvatarProps>`
  height: 48px;
  min-width: 48px;
  background: ${({ $hasIcon }) =>
    $hasIcon
      ? "transparent"
      : "var(--chakra-colors-workspaceCard-avatarBg, var(--colors-workspaceCard-avatarBg))"};
  border-radius: 10px;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
`;

export const Abbreviation = styled(Text)`
  font-size: 20px;
  font-weight: bold;
  line-height: 28px;
  color: var(
    --chakra-colors-workspaceCard-avatarText,
    var(--colors-workspaceCard-avatarText)
  );
  letter-spacing: -0.45px;
  font-family: Inter;
`;

export const Actions = styled(HStack)`
  gap: 4px;
  height: 28px;
`;

export const StarButton = styled(IconButton)`
  width: 28px;
  height: 28px;
  min-width: 28px;
  border-radius: 8px;
  padding: 6px;
  background: transparent;

  &:hover {
    background: transparent;
  }
`;

interface StarIconBoxProps {
  $isStarred: boolean;
}

export const StarIconBox = styled(Box)<StarIconBoxProps>`
  width: 16px;
  height: 16px;

  & path {
    stroke: ${({ $isStarred }) =>
      $isStarred
        ? "var(--chakra-colors-workspaceCard-badgeIconFill, var(--colors-workspaceCard-badgeIconFill))"
        : "var(--chakra-colors-workspaceCard-iconStarStroke, var(--colors-workspaceCard-iconStarStroke))"};
    fill: ${({ $isStarred }) =>
      $isStarred
        ? "var(--chakra-colors-workspaceCard-badgeIconFill, var(--colors-workspaceCard-badgeIconFill))"
        : "transparent"};
  }
`;

export const MenuButton = styled(IconButton)`
  width: 28px;
  height: 28px;
  min-width: 28px;
  border-radius: 8px;
  padding: 6px;
  background: transparent;

  &:hover {
    background: rgba(0, 0, 0, 0.05);
  }
`;

export const MenuIconBox = styled(Box)`
  width: 16px;
  height: 16px;

  & path {
    fill: var(
      --chakra-colors-workspaceCard-iconMenuFill,
      var(--colors-workspaceCard-iconMenuFill)
    );
  }
`;

export const ContentColumn = styled(Box)`
  display: flex;
  flex-direction: column;
  gap: 5px;
  height: auto;
`;

export const TitleText = styled(Text)`
  font-size: 18px;
  font-weight: 600;
  line-height: 27px;
  color: var(
    --chakra-colors-workspaceCard-title,
    var(--colors-workspaceCard-title)
  );
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
`;

export const SubtitleText = styled(Text)`
  font-size: 14px;
  font-weight: 400;
  line-height: 20px;
  color: var(--chakra-colors-secondary-500, #5b45ff);
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
`;

export const DescriptionText = styled(Text)`
  font-size: 14px;
  font-weight: 400;
  line-height: 19.5px;
  color: var(
    --chakra-colors-workspaceCard-description,
    var(--colors-workspaceCard-description)
  );
  font-family: Poppins;
  letter-spacing: -0.076px;
  overflow: hidden;
  text-overflow: ellipsis;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  height: 39px;
  max-height: 39px;
`;

export const FooterRow = styled(Flex)`
  align-items: center;
  width: 100%;
  gap: 12px;
`;

export const BadgeGroup = styled(HStack)`
  gap: 12px;
`;

export const MembersBadge = styled(Flex)`
  background: var(
    --chakra-colors-workspaceCard-badgeMembersBg,
    var(--colors-workspaceCard-badgeMembersBg)
  );
  border-radius: 4px;
  padding-inline: 8px;
  height: 26px;
  align-items: center;
  gap: 6px;
`;

export const BoardsBadge = styled(Flex)`
  background: var(
    --chakra-colors-workspaceCard-badgeBoardsBg,
    var(--colors-workspaceCard-badgeBoardsBg)
  );
  border-radius: 4px;
  padding-inline: 8px;
  height: 26px;
  align-items: center;
  gap: 6px;
`;

export const MembersIconBox = styled(Box)`
  width: 14px;
  height: 14px;
`;

export const BoardsIconBox = styled(Box)`
  width: 14px;
  height: 14px;
`;

export const MembersText = styled(Text)`
  font-size: 12px;
  font-weight: 400;
  line-height: 18px;
  color: var(
    --chakra-colors-workspaceCard-badgeMembersText,
    var(--colors-workspaceCard-badgeMembersText)
  );
`;

export const BoardsText = styled(Text)`
  font-size: 12px;
  font-weight: 400;
  line-height: 18px;
  color: var(
    --chakra-colors-workspaceCard-badgeBoardsText,
    var(--colors-workspaceCard-badgeBoardsText)
  );
`;

export const TimeGroup = styled(HStack)`
  margin-left: auto;
  gap: 6px;
  align-items: center;
`;

export const ClockIconBox = styled(Box)`
  width: 12px;
  height: 12px;
  color: var(--chakra-colors-text-primary, var(--colors-text-primary));
`;

export const TimeText = styled(Text)`
  font-size: 12px;
  font-weight: 400;
  line-height: 18px;
  color: var(--chakra-colors-text-primary, var(--colors-text-primary));
`;
