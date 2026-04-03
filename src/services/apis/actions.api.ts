import {api} from ".";
import {HTTP_METHOD} from "utils/constants/globalConstants.ts";
import type {Column} from "@/types";
import type {Action, ActionForm} from "types/kanban.type.ts";
import type {ActionFilter} from "types/board.type.ts";
import type {HistoryDto} from "types/history.type.ts";

import type {
    TActionOverdueBreakdown,
    TActionOverview,
    TActionStatusBreakdown, TActionTopAssignee, TActionTrend, TActionUpcomingDeadline,
    TAverageResolutionTime, TCompletionRateByPriority
} from "types/kpis.type.ts";

export const actionsApi = api.injectEndpoints({
    endpoints: (builder) => ({
        createUpdateAction: builder.mutation<
            void,
            { action: ActionForm; boardId: string }
        >({
            query: ({ action, boardId }) => ({
                url: `/boards/${boardId}/actions`,
                method: HTTP_METHOD.POST,
                body: action,
            }),
            invalidatesTags: ["Actions"],
        }),
        deleteAction: builder.mutation<void, { boardId: string; actionId: number }>(
            {
                query: ({ boardId, actionId }) => ({
                    url: `/boards/${boardId}/actions/${actionId}`,
                    method: HTTP_METHOD.DELETE,
                }),
                invalidatesTags: ["Actions"],
            },
        ),
        getAllActionsByBoardId: builder.query<
            Column[],
            { boardId: number; filters?: ActionFilter }
        >({
            query: ({ boardId, filters }) => {
                const serializedFilters = filters
                    ? {
                        ...filters,
                        startDueDate: filters.startDueDate
                            ? filters.startDueDate instanceof Date
                                ? filters.startDueDate.toISOString().split('T')[0]
                                : filters.startDueDate
                            : undefined,
                        endDueDate: filters.endDueDate
                            ? filters.endDueDate instanceof Date
                                ? filters.endDueDate.toISOString().split('T')[0]
                                : filters.endDueDate
                            : undefined,
                    }
                    : undefined;
                return {
                    url: `/boards/${boardId}/filter`,
                    method: HTTP_METHOD.POST,
                    body: serializedFilters,
                };
            },
            providesTags: ["Actions"],
        }),
        getActionById: builder.query<Action, { boardId: string; actionId: number }>(
            {
                query: ({ boardId, actionId }) => ({
                    url: `/boards/${boardId}/actions/${actionId}`,
                    method: HTTP_METHOD.GET,
                }),
                providesTags: (_, __, { actionId }) => [
                    { type: "Actions", id: actionId },
                ],
            },
        ),
        moveAction: builder.mutation<
            void,
            {
                boardId: number;
                actionId: number;
                fromColumnId: number;
                toColumnId: number;
                insertAtIndex?: number;
            }
        >({
            query: ({ boardId, actionId, ...params }) => ({
                url: `/boards/${boardId}/actions/${actionId}/move`,
                method: HTTP_METHOD.PUT,
                params: params,
            }),
            invalidatesTags: ["Actions"],
            async onQueryStarted(
                { boardId, actionId, ...params },
                { dispatch, queryFulfilled },
            ) {
                const patchResult = dispatch(
                    actionsApi.util.updateQueryData(
                        "getAllActionsByBoardId",
                        { boardId },
                        (draft) => {
                            const fromColumn = draft.find(
                                (column) => column.id === params.fromColumnId,
                            );
                            const toColumn = draft.find(
                                (column) => column.id === params.toColumnId,
                            );
                            if (!fromColumn || !toColumn) {
                                return;
                            }

                            const draggedAction = fromColumn.actions.find(
                                (action) => action.id === actionId,
                            );
                            if (!draggedAction) {
                                return;
                            }

                            fromColumn.actions = fromColumn.actions.filter(
                                (action) => action.id !== actionId,
                            );

                            toColumn.actions = [
                                ...toColumn.actions.slice(0, params.insertAtIndex), // Elements before the insertion point
                                draggedAction,
                                ...toColumn.actions.slice(params.insertAtIndex), // Elements from the insertion point to the end
                            ];
                        },
                    ),
                );
                try {
                    await queryFulfilled;
                } catch {
                    patchResult.undo();
                }
            },
        }),
        toggleActionCompletion: builder.mutation<
            void,
            {
                boardId: number;
                actionId: number;
                columnId: number;
                completed: boolean;
            }
        >({
            query: ({ boardId, actionId, ...params }) => ({
                url: `/boards/${boardId}/actions/${actionId}/toggle-completion`,
                method: HTTP_METHOD.PUT,
                params: params,
            }),
            invalidatesTags: ["Actions"],
            async onQueryStarted(
                { boardId, actionId, columnId, completed },
                { dispatch, queryFulfilled },
            ) {
                const patchResult = dispatch(
                    actionsApi.util.updateQueryData(
                        "getAllActionsByBoardId",
                        { boardId },
                        (draft) => {
                            const action = draft
                                .find((column) => column.id === columnId)
                                ?.actions.find((action) => action.id === actionId);

                            if (action) {
                                action.completed = completed;
                            }
                        }),
                )
                try {
                    await queryFulfilled
                } catch {
                    patchResult.undo()
                }
            }
        }),
        getActionOverview: builder.query<TActionOverview, void>({
            query: () => ({
                url: `/actions/statistics-overview`,
                method: HTTP_METHOD.GET,
            }),
        }),
        getActionStatusBreakdown: builder.query<TActionStatusBreakdown, void>({
            query: () => ({
                url: `/actions/status-breakdown`,
                method: HTTP_METHOD.GET,
            }),
        }),
        getActionOverdueBreakdown: builder.query<TActionOverdueBreakdown, void>({
            query: () => ({
                url: `/actions/overdue-breakdown`,
                method: HTTP_METHOD.GET,
            }),
        }),
        getActionAverageResolutionTime: builder.query<TAverageResolutionTime, void>({
            query: () => ({
                url: `/actions/average-resolution-time`,
                method: HTTP_METHOD.GET,
            }),
        }),
        getActionTopAction: builder.query<TActionTopAssignee[], void>({
            query: () => ({
                url: `/actions/top-assignees`,
                method: HTTP_METHOD.GET,
            }),
        }),
        getActionUpcomingDeadline: builder.query<TActionUpcomingDeadline[], void>({
            query: () => ({
                url: `/actions/upcoming-deadlines`,
                method: HTTP_METHOD.GET,
            }),
        }),
        getActionCompletionRateByPriority: builder.query<TCompletionRateByPriority[], void>({
            query: () => ({
                url: `/actions/completion-rate-by-priority`,
                method: HTTP_METHOD.GET,
            }),
        }),
        getActionsTrend: builder.query<TActionTrend[], void>({
            query: () => ({
                url: `/actions/trend`,
                method: HTTP_METHOD.GET,
            }),
        }),
        getActionHistory: builder.query<
            HistoryDto[],
            { boardId: string; actionId: number }
        >({
            query: ({ boardId, actionId }) => ({
                url: `/boards/${boardId}/actions/${actionId}/history`,
                method: HTTP_METHOD.GET,
            }),
        }),
    }),
});

export const {
    useCreateUpdateActionMutation,
    useDeleteActionMutation,
    useLazyGetAllActionsByBoardIdQuery,
    useLazyGetActionByIdQuery,
    useMoveActionMutation,
    useToggleActionCompletionMutation,
    useLazyGetActionOverviewQuery,
    useLazyGetActionStatusBreakdownQuery,
    useLazyGetActionOverdueBreakdownQuery,
    useLazyGetActionAverageResolutionTimeQuery,
    useLazyGetActionTopActionQuery,
    useLazyGetActionUpcomingDeadlineQuery,
    useLazyGetActionCompletionRateByPriorityQuery,
    useLazyGetActionsTrendQuery,
    useGetActionHistoryQuery,
} = actionsApi;