import type { CustomFieldOption } from "types/custom-fields.type.ts";
import type { SimplifiedUser } from "types/users.type.ts";

export type Priority = "Low" | "Medium" | "High";

export interface SimplifiedBoardColumn {
  id: number;
  name: string;
}

export interface IChecklistItem {
  id?: number;
  description: string;
  checked: boolean;
}

export interface Checklist {
  id?: number;
  title: string;
  items: IChecklistItem[];
}

export interface CustomFieldDefinition {
  id?: number | null;
  name: string;
  type?: "text" | "number" | "date" | "list" | "checkbox" | null;
  options?: CustomFieldOption[];
}

export interface CustomFieldValue {
  customFieldType?: string;
  customFieldName?: string;
  value: string | number | boolean;
}

export interface Action {
    id: number;
    title: string;
    description?: string;
    dueDate: Date;
    offset: number;
    assignee: SimplifiedUser;
    members?: SimplifiedUser[];
    boardColumn: SimplifiedBoardColumn;
    priority: CustomFieldOption;
    estimation?: number;
    checkLists?: Checklist[];
    completed: boolean;
    customFieldValues?: CustomFieldValue[];
}

export interface ActionForm {
  id?: number;
  title: string;
  description?: string;
  dueDate: Date;
  assignee: SimplifiedUser;
  members: SimplifiedUser[];
  priority: CustomFieldOption;
  boardColumn: {
    id: number;
    name: string;
    actionsLength: number;
  };
  estimation?: number;
  checkLists?: Checklist[];
}

export interface Column {
  id: number;
  name: string;
  offset: number;
  actions: Action[];
}

export interface BoardImport {
  name: string;
  description?: string;
  columns: Column[];
  members: SimplifiedUser[];
  customFields?: CustomFieldDefinition[];
}

export interface Board {
  columns: Column[];
}

export enum KanbanElementType {
  COLUMN,
  TASK,
}

export interface KanbanDragContext {
  draggedElement: {
    draggedActionContext?: {
      draggedAction: Action;
      columnId: number;
    };
    draggedColumn?: Column;
    type: KanbanElementType;
  };
  dropTarget?: {
    id: number;
    columnId: number;
    type: KanbanElementType;
  };
}
