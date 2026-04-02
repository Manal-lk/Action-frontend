import { VStack } from "@chakra-ui/react";
import React, {useEffect, useState} from "react";
import { useTranslation } from "react-i18next";
import { CommentInput } from "./CommentInput";
import type { CommentItemProps } from "./CommentItem";
import { CommentItem } from "./CommentItem";
import { DeleteConfirmDialog } from "components/dialogs";
import {
  useCreateCommentMutation,
  useDeleteCommentMutation,
  useLazyGetCommentsByActionIdQuery,
  useUpdateCommentMutation,
} from "services/apis/comments.api.ts";
import type { CommentDto } from "@/types/comment.type";
import { formatDistance } from "@/utils/lib/format";
import { useSelector } from "react-redux";
import { makeSelectConnectedUser } from "services/selectors/global";
import { getAvatarColor, getInitials } from "@/utils/userHelpers";
import {EmptyState, FilesContainer} from "components/dialogs/action/FilesTabContent.styled.ts";

export interface CommentsProps {
  actionId?: number;
  boardId: string;
}

// Helper function to map CommentDto to CommentItemProps
const mapCommentToProps = (
  comment: CommentDto,
  currentUserId?: number,
  boardId?: string,
  t?: any,
): CommentItemProps => {
  const userName =
    comment.user.fullName || comment.user.name || comment.user.username;

  // Format timestamp: show created time, and if edited, show updated time in parentheses
  let timestamp = formatDistance(new Date(comment.createdAt), new Date());
  if (
    comment.updatedAt &&
    comment.updatedAt !== comment.createdAt &&
    new Date(comment.updatedAt).getTime() !==
      new Date(comment.createdAt).getTime()
  ) {
    const editedTime = formatDistance(new Date(comment.updatedAt), new Date());
    timestamp += ` (${t?.("comment.edited", "edited")} ${editedTime})`;
  }

  // Only allow editing/deleting own comments
  const canEdit =
    currentUserId !== undefined && comment.user.id === currentUserId;

  return {
    id: comment.id.toString(),
    authorName: userName,
    authorInitials: getInitials(userName),
    authorColor: getAvatarColor(comment.user.id),
    timestamp,
    content: comment.message,
    mentions: [], // TODO: Extract mentions from message if needed
    canEdit,
    boardId: boardId ?? "",
  };
};

export const Comments: React.FC<CommentsProps> = ({ actionId, boardId }) => {
  const { t } = useTranslation();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [commentToDelete, setCommentToDelete] = useState<string | null>(null);

  // Get current user
  const connectedUser = useSelector(makeSelectConnectedUser);
  const currentUserId = connectedUser?.id;

  // API hooks
  const [getCommentsByActionId, { data: commentsData = [] }] =
      useLazyGetCommentsByActionIdQuery();
  const [createComment] = useCreateCommentMutation();
  const [updateComment] = useUpdateCommentMutation();
  const [deleteComment] = useDeleteCommentMutation();

  useEffect(() => {
    if (actionId) {
      getCommentsByActionId({ actionId });
    }
  }, [actionId, getCommentsByActionId]);

  // Map backend comments to component props and sort by creation date (most recent first)
  const comments: CommentItemProps[] = [...commentsData]
    .sort(
      (a, b) =>
        new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime(),
    )
    .map((comment) => mapCommentToProps(comment, currentUserId, boardId, t));

  const handleCommentSubmit = async (content: string, _mentions: string[]) => {
    if (!content.trim()) return;

    setIsSubmitting(true);

    try {
      await createComment({
        actionId,
        comment: { message: content },
      }).unwrap();
    } catch (error) {
      // TODO: Show error notification to user
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleCommentEdit = async (commentId: string, newContent: string) => {
    if (!newContent.trim()) return;

    try {
      await updateComment({
        actionId,
        commentId: Number(commentId),
        comment: { message: newContent },
      }).unwrap();
    } catch (error) {
      // TODO: Show error notification to user
    }
  };

  const handleCommentDelete = (commentId: string) => {
    setCommentToDelete(commentId);
    setDeleteDialogOpen(true);
  };

  const handleConfirmDelete = async () => {
    if (!commentToDelete) return;

    try {
      await deleteComment({
        actionId,
        commentId: Number(commentToDelete),
      }).unwrap();
    } catch (error) {
      // TODO: Show error notification to user
    } finally {
      setDeleteDialogOpen(false);
      setCommentToDelete(null);
    }
  };

  const handleCancelDelete = () => {
    setDeleteDialogOpen(false);
    setCommentToDelete(null);
  };

  if (!actionId) {
    return (
        <FilesContainer>
          <EmptyState>{t("comment.noAction")}</EmptyState>
        </FilesContainer>
    );
  }

  return (
    <VStack gap={4} alignItems="flex-start" w="full">
      {/* Comment Input */}
      <CommentInput
        onSubmit={handleCommentSubmit}
        isSubmitting={isSubmitting}
        boardId={boardId}
      />

      {/* Comments List */}
      {comments.length > 0 && (
        <VStack gap={4} w="full" alignItems="flex-start">
          {comments.map((comment) => (
            <CommentItem
              key={comment.id}
              {...comment}
              onEdit={handleCommentEdit}
              onDelete={handleCommentDelete}
              maxCharacters={2000}
            />
          ))}
        </VStack>
      )}

      {/* Delete Confirmation Dialog */}
      <DeleteConfirmDialog
        isOpen={deleteDialogOpen}
        title={t("comment.deleteConfirmTitle")}
        description={t("comment.deleteConfirmDescription")}
        onClose={handleCancelDelete}
        onConfirm={handleConfirmDelete}
      />
    </VStack>
  );
};
