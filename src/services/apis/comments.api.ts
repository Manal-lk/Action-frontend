import { api } from ".";
import { HTTP_METHOD } from "utils/constants/globalConstants.ts";
import type { CommentDto, CreateCommentDto, UpdateCommentDto } from "@/types/comment.type";

export const commentsApi = api.injectEndpoints({
  endpoints: (builder) => ({
    getCommentsByActionId: builder.query<CommentDto[], { actionId?: number }>({
      query: ({ actionId }) => ({
        url: `/actions/${actionId}/comments`,
        method: HTTP_METHOD.GET,
      }),
      providesTags: (result, _error, { actionId }) =>
        result
          ? [
              ...result.map(({ id }) => ({ type: 'Comments' as const, id })),
              { type: 'Comments', id: `ACTION_${actionId}` },
            ]
          : [{ type: 'Comments', id: `ACTION_${actionId}` }],
    }),

    createComment: builder.mutation<CommentDto, { actionId?: number; comment: CreateCommentDto }>({
      query: ({ actionId, comment }) => ({
        url: `/actions/${actionId}/comments`,
        method: HTTP_METHOD.POST,
        body: comment,
      }),
      invalidatesTags: (_result, _error, { actionId }) => [
        { type: 'Comments', id: `ACTION_${actionId}` },
      ],
    }),

    updateComment: builder.mutation<
      CommentDto,
      { actionId?: number; commentId: number; comment: UpdateCommentDto }
    >({
      query: ({ actionId, commentId, comment }) => ({
        url: `/actions/${actionId}/comments/${commentId}`,
        method: HTTP_METHOD.PUT,
        body: comment,
      }),
      invalidatesTags: (_result, _error, { actionId, commentId }) => [
        { type: 'Comments', id: commentId },
        { type: 'Comments', id: `ACTION_${actionId}` },
      ],
    }),

    deleteComment: builder.mutation<void, { actionId?: number; commentId: number }>({
      query: ({ actionId, commentId }) => ({
        url: `/actions/${actionId}/comments/${commentId}`,
        method: HTTP_METHOD.DELETE,
      }),
      invalidatesTags: (_result, _error, { actionId, commentId }) => [
        { type: 'Comments', id: commentId },
        { type: 'Comments', id: `ACTION_${actionId}` },
      ],
    }),
  }),
});

export const {
  useLazyGetCommentsByActionIdQuery,
  useCreateCommentMutation,
  useUpdateCommentMutation,
  useDeleteCommentMutation,
} = commentsApi;
