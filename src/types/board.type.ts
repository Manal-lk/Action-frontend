import type { TWorkspace } from "types/workspace.type.ts";

export type TBoard = {
  id: number;
  name: string;
  description: string;
  workspace: TWorkspace;
  ownerId: number;
  actionCount: number;
  backgroundImage?: string;
  userBoards: TUserBoard[];
  starred: boolean;
  updatedAt: string;
};

export type TUserBoard = {
  id: number;
  userId: number;
  profile: string;
  starred: boolean;
};

export type TCreateBoard = {
  name: string;
  description?: string;
  visibility?: string; // TODO: visibility values to be defined
  active?: boolean;
  workspaceId: number;
  userBoards: TUserBoard[];
};

export type ValidationErrors = {
  boardName?: string;
  workspaceName?: string;
};

export type TBoardColumn = {
  name: string;
  offset: number;
  boardId: number;
};
export type TSimplifiedBoard = {
  id: number;
  name: string;
};


export enum ActionDueIn {
    TODAY = 'TODAY',
    THIS_WEEK = 'THIS_WEEK',
    THIS_MONTH = 'THIS_MONTH',
    OVERDUE = 'OVERDUE',
}

export type ActionFilter = {
  assigneeIds?: number[]; // User IDs
  columnId?: number; // Column ID
  startDueDate?: Date;
  endDueDate?: Date;
  dueIn?: string; // ActionDueIn values
}
