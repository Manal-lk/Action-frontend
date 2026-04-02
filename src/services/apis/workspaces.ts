/* eslint-disable @typescript-eslint/no-invalid-void-type */
import {api} from '.';
import type {TWorkspaceListing, TWorkspace} from "types/workspace.type";
import type {TPage, TPageCriteria} from "types/page.type";

const WORKSPACE_BASE_URL = '/workspaces';

export const workspacesApi = api.injectEndpoints({
    endpoints: (builder) => ({
        getWorkspacesForCurrentUser: builder.query<TPage<TWorkspaceListing>, TPageCriteria>({
            query: (pageCriteria) => ({
                url: WORKSPACE_BASE_URL,
                params: pageCriteria,
            })
        }),
        getWorkspaceById: builder.query<TWorkspace, number>({
            query: (id) => ({
                url: `${WORKSPACE_BASE_URL}/${id}`,
            }),
        }),
        createWorkspace: builder.mutation<void, TWorkspace>({
            query: (workspace) => ({
                url: WORKSPACE_BASE_URL,
                method: 'POST',
                body: workspace,
            }),
        }),
    }),
});

export const {
    useLazyGetWorkspacesForCurrentUserQuery,
    useGetWorkspacesForCurrentUserQuery,
    useLazyGetWorkspaceByIdQuery,
    useCreateWorkspaceMutation,
} = workspacesApi;
