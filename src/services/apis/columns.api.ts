import {api} from ".";
import {HTTP_METHOD} from "utils/constants/globalConstants.ts";
import {actionsApi} from "services/apis/actions.api.ts";
import type {SimplifiedBoardColumn} from "types/kanban.type.ts";

const BASE_ACTION_PATH = "/columns";

export const columnsApi = api.injectEndpoints({
    endpoints: (builder) => ({
        getSimplifiedColumnsByBoardId: builder.query<SimplifiedBoardColumn[], number>({
            query: (boardId) => ({
                url: `/boards/${boardId}/columns/simplified`,
                method: HTTP_METHOD.GET,
            }),
            providesTags: ['Columns']
        }),
        moveColumn: builder.mutation<void, { boardId: number, columnId: number, insertAtIndex: number}>({
            query: ({boardId, columnId, ...params}) => ({
                url: `/boards/${boardId}/columns/${columnId}/move`,
                method: HTTP_METHOD.PUT,
                params: params
            }),
            async onQueryStarted({ boardId, columnId, ...params }, { dispatch, queryFulfilled }) {

                const patchResult = dispatch(
                    actionsApi.util.updateQueryData('getAllActionsByBoardId', { boardId }, (draft) => {

                        const index = draft.findIndex(c => c.id === columnId);
                        const column = draft[index];
                        if (index === -1 || !column) {
                            return;
                        }

                        draft.splice(index, 1);
                        draft.splice(params.insertAtIndex, 0, column);
                    }),
                )
                try {
                    await queryFulfilled
                } catch {
                    patchResult.undo()
                }
            },
        }),
    }),
});

export const {
    useGetSimplifiedColumnsByBoardIdQuery,
    useMoveColumnMutation,
} = columnsApi;
