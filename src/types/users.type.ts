export interface TSimpleUser {
  id: number;
  appUserId: number;
  name: string;
  fullName: string;
  mail: string;
  azureId?: string;
  username: string;
}

export type TUser = {
  id: number;
  email: string;
  fullname: string;
  username: string;
};

export type TUserProfile = {
  user: TUser;
  profile: string;
  hasPendingInvitation: boolean;
};

export interface SimplifiedUser {
  id: number | null;
  name: string;
  email?: string;
}

/**
 * User returned by POST /app-users/filter
 * Matches UserManagementDto on the backend.
 */
export interface TUserManagement {
  id: number;
  username: string;
  email: string;
  fullname: string;
  role: string; // 'SUPER_ADMIN' | 'ADMIN' | 'SIMPLE_USER'
}