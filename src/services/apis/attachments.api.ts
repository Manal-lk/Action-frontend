import { api } from ".";
import { HTTP_METHOD } from "utils/constants/globalConstants.ts";
import type { AttachmentDto } from "@/types/attachment.type";

export const attachmentsApi = api.injectEndpoints({
  endpoints: (builder) => ({
    getAttachmentsByActionId: builder.query<
      AttachmentDto[],
      { boardId: number; actionId: number }
    >({
      query: ({ boardId, actionId }) => ({
        url: `/boards/${boardId}/actions/${actionId}/attachments`,
        method: HTTP_METHOD.GET,
      }),
      providesTags: (_result, _error, { actionId }) =>
          [{ type: "Attachments", id: `ACTION_${actionId}` }],
    }),

    addActionAttachments: builder.mutation<
      AttachmentDto[],
      { boardId: number; actionId: number; files: File[] }
    >({
      query: ({ boardId, actionId, files }) => {
        const formData = new FormData();
        files.forEach((file) => {
          formData.append("files", file);
        });

        return {
          url: `/boards/${boardId}/actions/${actionId}/attachments`,
          method: HTTP_METHOD.POST,
          body: formData,
        };
      },
      invalidatesTags: (_result, _error, { actionId }) => [
        { type: "Attachments", id: `ACTION_${actionId}` },
      ],
    }),

    deleteAttachment: builder.mutation<
      void,
      { boardId: number; actionId: number; attachmentId: number }
    >({
      query: ({ boardId, actionId, attachmentId }) => ({
        url: `/boards/${boardId}/actions/${actionId}/attachments/${attachmentId}`,
        method: HTTP_METHOD.DELETE,
      }),
      invalidatesTags: (_result, _error, { actionId }) => [
        { type: "Attachments", id: `ACTION_${actionId}` },
      ],
    }),

    downloadAttachment: builder.query<
      Blob,
      { boardId: number; actionId: number; attachmentId: number }
    >({
      query: ({ boardId, actionId, attachmentId }) => ({
        url: `/boards/${boardId}/actions/${actionId}/attachments/${attachmentId}`,
        method: HTTP_METHOD.GET,
        responseHandler: (response) => response.blob(),
      }),
    }),
  }),
});

export const {
  useGetAttachmentsByActionIdQuery,
  useAddActionAttachmentsMutation,
  useDeleteAttachmentMutation,
  useLazyDownloadAttachmentQuery,
} = attachmentsApi;
