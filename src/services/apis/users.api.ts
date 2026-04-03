import type { TUserManagement } from 'types/users.type';
import { api } from '.';
import { HTTP_METHOD } from 'utils/constants/globalConstants.ts';
import type { TPage } from 'types/page.type.ts';
import type { TSimpleUser } from 'types/users.type';

const USER_BASE_URL = '/app-users';

export interface UserFilterCriteria {
    search?: string;
    roles?: string[];
}

export const userApi = api.injectEndpoints({
    endpoints: (builder) => ({
        getUsers: builder.query<TUserManagement[], UserFilterCriteria | void>({
            query: (criteria) => ({
                url: `${USER_BASE_URL}/filter`,
                method: HTTP_METHOD.POST,
                body: criteria ?? {},
            }),
        }),

        getUsersWithAccessToBoard: builder.query<TPage<TSimpleUser>, { boardId: string }>({
            query: ({ boardId }) => ({
                url: `/boards/${boardId}/users`,
                method: HTTP_METHOD.GET,
            }),
        }),
    }),
});

export const {
    useGetUsersQuery,
    useLazyGetUsersQuery,
    useGetUsersWithAccessToBoardQuery,
} = userApi;