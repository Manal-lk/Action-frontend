import { api } from ".";
import { HTTP_METHOD } from "utils/constants/globalConstants.ts";
import type {
  TBoard,
  TBoardColumn,
  TSimplifiedBoard,
} from "types/board.type.ts";
import type { TPage, TPageCriteria } from "@/types/page.type";

export const boardsApi = api.injectEndpoints({
  endpoints: (builder) => ({
    getBoards: builder.query<
      TPage<TBoard>,
      { workspaceId?: string } & TPageCriteria
    >({
      query: ({ workspaceId, ...pageCriteria }) => ({
        url: `/boards`,
        method: HTTP_METHOD.GET,
        params: { workspaceId, ...pageCriteria },
      }),
      providesTags: ["Boards"],
    }),
    createBoard: builder.mutation<void, { body: FormData }>({
      query: ({ body }) => ({
        url: `/boards`,
        method: HTTP_METHOD.POST,
        body,
      }),
      invalidatesTags: ["Boards"],
    }),
    updateBoard: builder.mutation<void, { boardId: number; body: FormData }>({
      query: ({ boardId, body }) => ({
        url: `/boards/${boardId}`,
        method: HTTP_METHOD.PATCH,
        body,
      }),
      invalidatesTags: ["Boards"],
    }),
    createBoardColumn: builder.mutation<
      void,
      { boardId: number; body: TBoardColumn }
    >({
      query: ({ boardId, body }) => ({
        url: `/boards/${boardId}/columns`,
        method: HTTP_METHOD.POST,
        body,
      }),
      invalidatesTags: ["Actions", "Columns"],
    }),
    updateBoardColumn: builder.mutation<
      void,
      { boardId: number; boardColumnId: number; body: TBoardColumn }
    >({
      query: ({ boardId, boardColumnId, body }) => ({
        url: `/boards/${boardId}/columns/${boardColumnId}`,
        method: HTTP_METHOD.PATCH,
        body,
      }),
      invalidatesTags: ["Actions", 'Columns'],
    }),
    getSimplifiedBoardById: builder.query<
      TSimplifiedBoard,
      number | String | undefined
    >({
      query: (boardId) => ({
        url: `/boards/${boardId}`,
        method: HTTP_METHOD.GET,
      }),
    }),
  }),
});

export const {
  useLazyGetBoardsQuery,
  useCreateBoardMutation,
  useUpdateBoardMutation,
  useCreateBoardColumnMutation,
  useUpdateBoardColumnMutation,
  useGetSimplifiedBoardByIdQuery,
} = boardsApi;
