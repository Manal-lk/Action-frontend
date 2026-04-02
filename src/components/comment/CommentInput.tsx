import React, { useState, useEffect, useCallback } from 'react';
import { Text } from '@chakra-ui/react';
import { useTranslation } from 'react-i18next';
import { Mention } from 'react-mentions';
import MentionIcon from '@/assets/icons/comment-mention.svg?react';
import SendIcon from '@/assets/icons/send.svg?react';
import CancelIcon from '@/assets/icons/cancel.svg?react';
import CheckIcon from '@/assets/icons/check.svg?react';
import { useGetUsersWithAccessToBoardQuery } from 'services/apis/users.api.ts';
import { useSelector } from 'react-redux';
import { makeSelectConnectedUser } from 'services/selectors/global';
import {
  InputContainer,
  TextAreaWrapper,
  StyledMentionsInput,
  Footer,
  CharacterCountText,
  CancelButton,
  CancelButtonText,
  SaveButton,
  MentionButton,
  MentionButtonText,
  PostButton,
  ButtonsWrapper,
  LeftSection,
} from './CommentInput.styled';

export interface CommentInputProps {
  placeholder?: string;
  maxCharacters?: number;
  onSubmit: (content: string, mentions: string[]) => void;
  onCancel?: () => void;
  isSubmitting?: boolean;
  isEdit?: boolean;
  initialValue?: string;
  boardId: string;
}

export const CommentInput: React.FC<CommentInputProps> = ({
  placeholder,
  maxCharacters = 2000,
  onSubmit,
  onCancel,
  isSubmitting = false,
  isEdit = false,
  initialValue = '',
  boardId,
}) => {
  const { t } = useTranslation();
  const [content, setContent] = useState(initialValue);
  const [mentions, setMentions] = useState<string[]>([]);
  
  const defaultPlaceholder = placeholder || t('comment.placeholder', 'Add a comment... (use @ to mention someone)');
  
  const connectedUser = useSelector(makeSelectConnectedUser);
  const { data: boardUsers } = useGetUsersWithAccessToBoardQuery({ boardId });

  useEffect(() => {
    setContent(initialValue);
  }, [initialValue]);

  const fetchUsers = useCallback(
    (query: string, callback: (data: any[]) => void) => {
      if (!boardUsers?.content) return callback([]);
      const filtered = boardUsers.content.filter(
        (user) =>
          user?.name?.toLowerCase().includes(query?.toLowerCase()) &&
          user?.id !== connectedUser?.id,
      );
      callback(filtered.map((u) => ({ id: u.id.toString(), display: u.name })));
    },
    [boardUsers, connectedUser],
  );

  const addMentions = (value = "") => {
    const previous = initialValue ?? "";
    const addedText = value.startsWith(previous)
      ? value.slice(previous.length).trim()
      : value;
    const mentionIds = [
      ...new Set(
        [...addedText.matchAll(/@\[[^\]]+]\((\d+)\)/g)].map((m) => m[1]),
      ),
    ];
    setMentions(mentionIds);
  };

  useEffect(() => {
    setContent(initialValue);
  }, [initialValue]);

  const remainingCharacters = maxCharacters - content.length;
  const isDisabled = content.trim().length === 0 || isSubmitting;

  const handleSubmit = () => {
    if (!isDisabled) {
      onSubmit(content, mentions);
      if (!isEdit) {
        setContent('');
        setMentions([]);
      }
    }
  };

  const handleCancel = () => {
    if (onCancel) {
      setContent(initialValue);
      onCancel();
    }
  };

  const handleContentChange = (_event: any, newValue: string) => {
    addMentions(newValue);
    setContent(newValue);
  };

  const handleMentionClick = () => {
    // Add @ symbol to trigger mention
    setContent(prev => prev + '@');
  };

  return (
    <InputContainer $isEdit={isEdit}>
      {/* Text Area */}
      <TextAreaWrapper $isEdit={isEdit}>
        <StyledMentionsInput
          $isEdit={isEdit}
          value={content}
          onChange={handleContentChange}
          placeholder={defaultPlaceholder}
        >
          <Mention
            trigger="@"
            markup="@[__display__](__id__)"
            data={fetchUsers}
            displayTransform={(_, display) => `@${display}`}
            className={"mention"}
            appendSpaceOnAdd
          />
        </StyledMentionsInput>
      </TextAreaWrapper>

      {/* Footer */}
      <Footer $isEdit={isEdit}>
        {isEdit ? (
          // Edit mode footer - Character count on left, Cancel + Save on right
          <>
            <CharacterCountText>
              {t('comment.charactersRemaining', '{{count}} characters remaining', { count: remainingCharacters })}
            </CharacterCountText>

            <ButtonsWrapper>
              <CancelButton
                variant="ghost"
                size="sm"
                onClick={handleCancel}
                _hover={{ bg: 'transparent' }}
              >
                <CancelIcon width="14px" height="14px" color="var(--chakra-colors-comments-cancelButtonIcon)" />
                <CancelButtonText>{t('comment.cancel', 'Cancel')}</CancelButtonText>
              </CancelButton>

              <SaveButton
                onClick={handleSubmit}
                disabled={isDisabled}
              >
                <CheckIcon width="14px" height="14px" />
                <Text>{t('comment.save', 'Save')}</Text>
              </SaveButton>
            </ButtonsWrapper>
          </>
        ) : (
          // Add mode footer - Mention button + character count on left, Post on right
          <>
            <LeftSection>
              <MentionButton
                variant="ghost"
                size="sm"
                onClick={handleMentionClick}
                _hover={{ bg: 'transparent' }}
              >
                <MentionIcon width="16px" height="16px" color="var(--chakra-colors-comments-mentionButtonIcon)" />
                <MentionButtonText>{t('comment.mention', 'Mention')}</MentionButtonText>
              </MentionButton>

              <CharacterCountText>
                {t('comment.charactersRemaining', '{{count}} characters remaining', { count: remainingCharacters })}
              </CharacterCountText>
            </LeftSection>

            <PostButton
              $isDisabled={isDisabled}
              onClick={handleSubmit}
              disabled={isDisabled}
            >
              <SendIcon width="16px" height="16px" />
              <Text>{t('comment.post', 'Post')}</Text>
            </PostButton>
          </>
        )}
      </Footer>
    </InputContainer>
  );
};
