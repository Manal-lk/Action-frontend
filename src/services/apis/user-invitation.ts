/* eslint-disable @typescript-eslint/no-invalid-void-type */
import type { TUserInvitation } from '@/types/user-invitation';
import {api} from '.';

const USER_INVITATION_BASE_URL = '/user-invitations';


export const userInvitationApi = api.injectEndpoints({
    endpoints: (builder) => ({
        createInvitation: builder.mutation<void, TUserInvitation>({
            query: (userInvitation) => ({
                url: USER_INVITATION_BASE_URL,
                method: 'POST',
                body: userInvitation,
            }),
        }),
        validateInvitation: builder.mutation<void,  string >({
            query: (token) => ({
                url: `${USER_INVITATION_BASE_URL}/validate`,
                method: 'POST',
                body: token ,
            }),
            invalidatesTags: ['Actions'],
        }),
    }),
});

export const {
    useCreateInvitationMutation,
    useValidateInvitationMutation,
} = userInvitationApi;
