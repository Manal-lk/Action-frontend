/* eslint-disable @typescript-eslint/no-invalid-void-type */
import { type TUserPrivilege } from "types/userRole";
import { api } from ".";
import type { TUser } from "types/users.type";
import { HTTP_METHOD } from "utils/constants/globalConstants.ts";

const USER_DETAILS_BASE_URL = "/user-details";

export const userDetailsApi = api.injectEndpoints({
  endpoints: (builder) => ({
    getAndCreateConnectedUserIfNotExist: builder.mutation<TUserPrivilege, void>(
        {
          query: () => ({
            url: USER_DETAILS_BASE_URL,
            method: "POST",
          }),
        },
    ),
    getUsersByFullName: builder.query<
        TUser[],
        { fullName: string; workspaceId?: number; boardId?: number }
    >({
      query: ({ fullName, workspaceId, boardId }) => ({
        url: `${USER_DETAILS_BASE_URL}/search`,
        method: HTTP_METHOD.GET,
        params: {
          fullName,
          workspaceId,
          boardId,
        },
      }),
    }),
    getUsersByFullNameInWorkspace: builder.query<
        TUser[],
        { fullName: string; workspaceId?: number }
    >({
      query: ({ fullName, workspaceId }) => ({
        url: `${USER_DETAILS_BASE_URL}/search/in-workspace`,
        method: HTTP_METHOD.GET,
        params: {
          fullName,
          workspaceId,
        },
      }),
    }),
  }),
});

export const {
  useGetAndCreateConnectedUserIfNotExistMutation,
  useGetUsersByFullNameInWorkspaceQuery,
  useLazyGetUsersByFullNameInWorkspaceQuery,
  useGetUsersByFullNameQuery,
  useLazyGetUsersByFullNameQuery,
} = userDetailsApi;
