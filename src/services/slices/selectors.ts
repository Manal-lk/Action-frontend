import {createSelector} from 'reselect';
import {selectGlobalDomain} from 'services/slices/global';
import {type TUserPrivilege} from 'types/userRole';

const makeSelectConnectedUser = createSelector(
    selectGlobalDomain,
    (subState): TUserPrivilege => subState.connectedUser,
);

export { makeSelectConnectedUser };
