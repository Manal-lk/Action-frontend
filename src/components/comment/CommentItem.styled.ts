import styled from 'styled-components';
import { Box, Flex, HStack, Text, IconButton } from '@chakra-ui/react';

export const CommentWrapper = styled(HStack)`
  gap: 12px;
  align-items: flex-start !important;
  width: 100%;
`;

interface AvatarProps {
  $bgColor?: string;
}

export const Avatar = styled(Flex)<AvatarProps>`
  width: 32px;
  height: 32px;
  border-radius: 50%;
  background: ${props => props.$bgColor || 'var(--chakra-colors-comments-avatarBg)'};
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
`;

interface AvatarTextProps {
  $hasCustomColor?: boolean;
}

export const AvatarText = styled(Text)<AvatarTextProps>`
  font-size: 12px;
  font-weight: 600;
  color: ${props => props.$hasCustomColor ? 'white' : 'var(--chakra-colors-comments-avatarText)'};
`;

export const EditModeWrapper = styled(Flex)`
  flex: 1;
  flex-direction: column;
  gap: 0;
`;

export const HeaderInfo = styled(HStack)`
  gap: 8px;
  margin-bottom: 8px;
`;

export const CommentBubble = styled(Flex)`
  flex: 1;
  background: var(--chakra-colors-comments-commentBg);
  border-radius: 12px;
  padding: 12px 16px;
  flex-direction: column;
  gap: 4px;
`;

export const CommentHeader = styled(HStack)`
  justify-content: space-between;
  align-items: center;
`;

export const CommentHeaderLeft = styled(HStack)`
  gap: 8px;
`;

export const UserName = styled(Text)`
  font-size: 13px;
  font-weight: 600;
  color: var(--chakra-colors-comments-commentUserName);
`;

export const Timestamp = styled(Text)`
  font-size: 11px;
  font-weight: 400;
  color: var(--chakra-colors-comments-commentTimestamp);
`;

export const MenuButtonWrapper = styled(Box)`
  position: relative;
`;

export const StyledIconButton = styled(IconButton)`
  color: var(--chakra-colors-comments-moreIcon);

  &:hover {
    color: var(--chakra-colors-comments-moreIconHover);
  }
`;

export const CommentContent = styled(Box)`
  max-height: 200px;
  overflow-y: auto;
  overflow-x: hidden;
  word-wrap: break-word;
`;

export const CommentText = styled(Text)`
  font-size: 13px;
  font-weight: 400;
  color: var(--chakra-colors-comments-commentText);
  line-height: 1.625;
  word-break: break-word;
  white-space: pre-wrap;
`;

export const MentionHighlight = styled(Box)`
  display: inline;
  background: var(--chakra-colors-comments-mentionBg);
  color: var(--chakra-colors-comments-mentionText);
  padding-left: 4px;
  padding-right: 4px;
  border-radius: 5px;
  font-weight: 500;
`;
