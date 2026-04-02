import {api} from '.';
import {HTTP_METHOD} from "utils/constants/globalConstants.ts";
import type {TUserProfile} from "types/users.type.ts";

const USER_WORKSPACE_BASE_URL = '/user-workspaces';

export const userWorkspaceApi = api.injectEndpoints({
    endpoints: (builder) => ({
        getWorkspaceUsersAndInvitedUsers: builder.query<TUserProfile[], number>({
            query: (workspaceId) => ({
                url: `${USER_WORKSPACE_BASE_URL}/${workspaceId}/members`,
                method: HTTP_METHOD.GET,
            }),
        }),
    }),
});

export const {
    useGetWorkspaceUsersAndInvitedUsersQuery,
    useLazyGetWorkspaceUsersAndInvitedUsersQuery,
} = userWorkspaceApi;
