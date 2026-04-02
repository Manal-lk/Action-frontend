import {createSlice} from '@reduxjs/toolkit';
import type {RootState} from 'store';
import {userDetailsApi} from 'services/apis/user-details';
import {type TUserPrivilege} from 'types/userRole';

interface GlobalSliceState {
    connectedUser?: TUserPrivilege;
    loading: boolean;
}

export const initialState: GlobalSliceState = {
    connectedUser: undefined,
    loading: false,
};

const globalSlice = createSlice({
    name: 'global',
    initialState,
    reducers: {
        setLoading: (state, { payload: loading } : { payload: boolean}) => {
            state.loading = loading;
        },
    },
    extraReducers: (builder) => {
        builder.addMatcher(
            userDetailsApi.endpoints.getAndCreateConnectedUserIfNotExist.matchFulfilled,
            (state, action) => {
                state.connectedUser = {...action.payload, id: action.payload.userId};
            },
        );
    },
});


export const { setLoading } = globalSlice.actions;

export const selectGlobalDomain = (state: RootState): any => state.global;

export default globalSlice.reducer;
