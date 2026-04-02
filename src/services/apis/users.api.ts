import type {TSimpleUser} from 'types/users.type';
import {api} from '.';
import {HTTP_METHOD} from "utils/constants/globalConstants.ts";
import type {TPage} from "types/page.type.ts";

const USER_BASE_URL = '/app-users';

export const userApi = api.injectEndpoints({
    endpoints: (builder) => ({
        getUsers: builder.query<TSimpleUser[], void>({
            query: () => ({
                url: `${USER_BASE_URL}/filter`,
                method: HTTP_METHOD.POST,
            }),
        }),
        getUsersWithAccessToBoard: builder.query<TPage<TSimpleUser>, {boardId: string}>({
            query: ({boardId}) => ({
                url: `/boards/${boardId}/users`,
                method: HTTP_METHOD.GET,
            }),
        }),
    }),
});

export const {
    useGetUsersQuery,
    useGetUsersWithAccessToBoardQuery,
} = userApi;