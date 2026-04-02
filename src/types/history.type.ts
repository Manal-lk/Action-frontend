import type { TUser } from "types/users.type.ts";

export interface HistoryDto {
  details: string;
  concernedUser: TUser;
  timestamp?: string | Date; // ISO date string or Date object to be formatted in component
  changedFields?: string[]; // e.g., ["Status"], ["Priority", "Target Date"]
  isBulkUpdate?: boolean; // Flag for bulk updates
  isCreation?: boolean; // Flag for action creation
}
