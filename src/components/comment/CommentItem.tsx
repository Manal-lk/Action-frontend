import React, { useState, useRef } from 'react';
import CardMenuIcon from '@/assets/icons/card-menu.svg?react';
import { CommentInput } from './CommentInput';
import { CommentMenu } from '.';
import {
  CommentWrapper,
  Avatar,
  AvatarText,
  EditModeWrapper,
  HeaderInfo,
  CommentBubble,
  CommentHeader,
  CommentHeaderLeft,
  UserName,
  Timestamp,
  MenuButtonWrapper,
  StyledIconButton,
  CommentContent,
  CommentText,
  MentionHighlight,
} from './CommentItem.styled';

export interface CommentItemProps {
  id: string;
  authorName: string;
  authorInitials: string;
  authorColor?: string;
  timestamp: string;
  content: string;
  mentions?: Array<{ id: string; name: string }>;
  onEdit?: (commentId: string, newContent: string) => void;
  onDelete?: (commentId: string) => void;
  canEdit?: boolean;
  maxCharacters?: number;
  boardId?: string;
}

export const CommentItem: React.FC<CommentItemProps> = ({
  id,
  authorName,
  authorInitials,
  authorColor,
  timestamp,
  content,
  onEdit,
  onDelete,
  canEdit = true,
  maxCharacters = 2000,
  boardId = '',
}) => {
  const [isEditing, setIsEditing] = useState(false);
  const [showMenu, setShowMenu] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);

  const handleEditClick = () => {
    setIsEditing(true);
  };

  const handleCancelEdit = () => {
    setIsEditing(false);
  };

  const handleSaveEdit = (newContent: string) => {
    if (onEdit && newContent.trim().length > 0) {
      onEdit(id, newContent);
      setIsEditing(false);
    }
  };

  const handleDeleteClick = () => {
    if (onDelete) {
      onDelete(id);
    }
  };

  // Parse content to highlight mentions in format @[Display Name](userId)
  const parseContentWithMentions = (text: string) => {
    const parts: Array<{ text: string; isMention: boolean; name?: string; id?: string }> = [];
    let lastIndex = 0;
    
    // Regex to find mentions in format @[Display Name](userId)
    const mentionRegex = /@\[([^\]]+)]\((\d+)\)/g;
    let match;
    
    while ((match = mentionRegex.exec(text)) !== null) {
      // Add text before mention
      if (match.index > lastIndex) {
        parts.push({ 
          text: text.substring(lastIndex, match.index), 
          isMention: false 
        });
      }
      
      // Add mention
      parts.push({ 
        text: `@${match[1]}`, // Display as @Name
        isMention: true,
        name: match[1],
        id: match[2]
      });
      
      lastIndex = match.index + match[0].length;
    }
    
    // Add remaining text
    if (lastIndex < text.length) {
      parts.push({ 
        text: text.substring(lastIndex), 
        isMention: false 
      });
    }
    
    if (parts.length === 0) {
      return text;
    }
    
    return parts;
  };

  const parsedContent = parseContentWithMentions(content);

  // Edit Mode View
  if (isEditing) {
    return (
      <CommentWrapper>
        {/* Avatar */}
        <Avatar $bgColor={authorColor}>
          <AvatarText $hasCustomColor={!!authorColor}>
            {authorInitials}
          </AvatarText>
        </Avatar>

        {/* Edit Input */}
        <EditModeWrapper>
          {/* Author info */}
          <HeaderInfo>
            <UserName>{authorName}</UserName>
            <Timestamp>{timestamp}</Timestamp>
          </HeaderInfo>

          {/* Comment Input in edit mode */}
          <CommentInput
            isEdit
            initialValue={content}
            maxCharacters={maxCharacters}
            onSubmit={handleSaveEdit}
            onCancel={handleCancelEdit}
            boardId={boardId}
          />
        </EditModeWrapper>
      </CommentWrapper>
    );
  }

  // Normal View
  return (
    <CommentWrapper>
      {/* Avatar */}
      <Avatar $bgColor={authorColor}>
        <AvatarText $hasCustomColor={!!authorColor}>
          {authorInitials}
        </AvatarText>
      </Avatar>

      {/* Comment Content */}
      <CommentBubble>
        {/* Header */}
        <CommentHeader>
          <CommentHeaderLeft>
            <UserName>{authorName}</UserName>
            <Timestamp>{timestamp}</Timestamp>
          </CommentHeaderLeft>
          
          {canEdit && (
            <MenuButtonWrapper>
              <StyledIconButton
                ref={menuButtonRef}
                aria-label="More options"
                variant="ghost"
                size="xs"
                onClick={() => setShowMenu(!showMenu)}
              >
                <CardMenuIcon width="16px" height="16px" />
              </StyledIconButton>
              
              {showMenu && (
                <CommentMenu
                  onEdit={handleEditClick}
                  onDelete={handleDeleteClick}
                  onClose={() => setShowMenu(false)}
                  position={{ top: 24, right: 0 }}
                />
              )}
            </MenuButtonWrapper>
          )}
        </CommentHeader>

        {/* Content */}
        <CommentContent>
          <CommentText>
            {Array.isArray(parsedContent) ? (
              parsedContent.map((part, index) => (
                part.isMention ? (
                  <MentionHighlight key={index}>
                    {part.text}
                  </MentionHighlight>
                ) : (
                  <span key={index}>{part.text}</span>
                )
              ))
            ) : (
              parsedContent
            )}
          </CommentText>
        </CommentContent>
      </CommentBubble>
    </CommentWrapper>
  );
};
