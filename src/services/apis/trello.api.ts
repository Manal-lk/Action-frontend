import { api } from ".";
import { HTTP_METHOD } from "utils/constants/globalConstants.ts";
import type { BoardImport } from "@/types/kanban.type";

export const trelloApi = api.injectEndpoints({
  endpoints: (builder) => ({
    importTrelloBoard: builder.mutation<
      void,
      { workspaceId: number; body: BoardImport }
    >({
      query: ({ workspaceId, body }) => ({
        url: `/trello/import`,
        method: HTTP_METHOD.POST,
        params: { workspaceId },
        body,
      }),
      invalidatesTags: ["Boards"],
    }),
  }),
});

export const { useImportTrelloBoardMutation } = trelloApi;
