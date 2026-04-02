import {type USER_ROLE_ENUM} from 'utils/constants/globalConstants';

export interface TRole {
    id?: number;
    name: string;
    code: USER_ROLE_ENUM;
}
