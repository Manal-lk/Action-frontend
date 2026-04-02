import type { TUser } from "./users.type";

export type TWorkspaceListing = {
    id: number;
    abbreviation: string;
    name: string;
    description: string;
    imageUrl?: string;
    membersCount: number;
    boardsCount: number;
    updatedAt: string;
    userWorkspaces: TUserWorkspace[];
};

export type TWorkspace = {
    id?: number;
    name: string;
    description: string;
};

export type TWorkspaceMember = {
    userId: number;
    name: string;
};

export type TUserWorkspace = {
    id: number;
    user: TUser;
    workspaceId: number;
    role: string;
};