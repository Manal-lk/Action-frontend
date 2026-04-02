import {api} from '.';
import {HTTP_METHOD} from "utils/constants/globalConstants.ts";
import type {TUserProfile} from "types/users.type";

const USER_BOARD_BASE_URL = '/user-boards';

export const userBoardApi = api.injectEndpoints({
    endpoints: (builder) => ({
        getBoardUsersAndInvitedUsers: builder.query<TUserProfile[], number>({
            query: (boardId) => ({
                url: `${USER_BOARD_BASE_URL}/${boardId}/members`,
                method: HTTP_METHOD.GET,
            }),
        }),
    }),
});

export const {
    useGetBoardUsersAndInvitedUsersQuery,
    useLazyGetBoardUsersAndInvitedUsersQuery,
} = userBoardApi;
