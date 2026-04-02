// Trello API types based on client.js library

export interface TrelloOrganization {
  id: string;
  name: string;
  displayName: string;
  desc?: string;
}

export interface TrelloBoard {
  id: string;
  name: string;
  desc?: string;
  idOrganization?: string;
  url: string;
  prefs?: {
    background?: string;
    backgroundColor?: string;
  };
}

export interface TrelloList {
  id: string;
  name: string;
  closed: boolean;
  idBoard: string;
  pos: number;
}

export interface TrelloCustomFieldItem {
  id: string;
  idValue?: string;
  idCustomField: string;
  value?: {
    text?: string;
    number?: string;
    date?: string;
    checked?: string;
  };
}

export interface TrelloCustomFieldDefinition {
  id: string;
  idModel: string;
  modelType: string;
  fieldGroup: string;
  name: string;
  pos: number;
  type: "checkbox" | "list" | "number" | "date" | "text";
  options?: Array<{
    id: string;
    idCustomField: string;
    value: {
      text: string;
    };
    color?: string;
    pos: number;
  }>;
}

export interface TrelloCheckItem {
  id: string;
  name: string;
  state: "complete" | "incomplete";
  idChecklist: string;
  pos: number;
}

export interface TrelloChecklist {
  id: string;
  name: string;
  idBoard: string;
  idCard: string;
  pos: number;
  checkItems: TrelloCheckItem[];
}

export interface TrelloCard {
  id: string;
  name: string;
  desc?: string;
  idList: string;
  idBoard: string;
  pos: number;
  due?: string;
  dueComplete?: boolean;
  labels?: TrelloLabel[];
  idMembers?: string[];
  closed: boolean;
  checklists?: TrelloChecklist[];
  idChecklists?: string[];
  customFieldItems?: TrelloCustomFieldItem[];
}

export interface TrelloLabel {
  id: string;
  idBoard: string;
  name: string;
  color: string;
}

export interface TrelloMember {
  id: string;
  fullName: string;
  username: string;
  avatarUrl?: string;
  email: string;
}

export interface TrelloAuthOptions {
  type?: "redirect" | "popup";
  name: string;
  persist?: boolean;
  interactive?: boolean;
  scope?: {
    read: boolean;
    write: boolean;
    account: boolean;
  };
  expiration?: "1hour" | "1day" | "30days" | "never";
  success?: () => void;
  error?: (error: Error) => void;
}

export interface TrelloImportData {
  board: TrelloBoard;
  lists: TrelloList[];
  cards: TrelloCard[];
  labels: TrelloLabel[];
  members: TrelloMember[];
  customFields?: TrelloCustomFieldDefinition[];
}

// Global Trello client.js interface
declare global {
  interface Window {
    Trello: {
      authorize(options: TrelloAuthOptions): Promise<void>;
      deauthorize(): void;
      setToken(token: string): void;
      token(): string | null;
      get(
        path: string,
        params?: Record<string, unknown>,
        success?: (data: unknown) => void,
        error?: (error: Error) => void,
      ): Promise<unknown>;
      post(
        path: string,
        params?: Record<string, unknown>,
        success?: (data: unknown) => void,
        error?: (error: Error) => void,
      ): Promise<unknown>;
      put(
        path: string,
        params?: Record<string, unknown>,
        success?: (data: unknown) => void,
        error?: (error: Error) => void,
      ): Promise<unknown>;
      delete(
        path: string,
        params?: Record<string, unknown>,
        success?: (data: unknown) => void,
        error?: (error: Error) => void,
      ): Promise<unknown>;
      rest(
        method: "GET" | "POST" | "PUT" | "DELETE",
        path: string,
        params?: Record<string, unknown>,
        success?: (data: unknown) => void,
        error?: (error: Error) => void,
      ): Promise<unknown>;
      organizations: {
        get(
          id: string,
          params?: Record<string, unknown>,
          success?: (data: unknown) => void,
          error?: (error: Error) => void,
        ): Promise<unknown>;
      };
      boards: {
        get(
          id: string,
          params?: Record<string, unknown>,
          success?: (data: unknown) => void,
          error?: (error: Error) => void,
        ): Promise<unknown>;
      };
      lists: {
        get(
          id: string,
          params?: Record<string, unknown>,
          success?: (data: unknown) => void,
          error?: (error: Error) => void,
        ): Promise<unknown>;
      };
      cards: {
        get(
          id: string,
          params?: Record<string, unknown>,
          success?: (data: unknown) => void,
          error?: (error: Error) => void,
        ): Promise<unknown>;
      };
      members: {
        get(
          id: string,
          params?: Record<string, unknown>,
          success?: (data: unknown) => void,
          error?: (error: Error) => void,
        ): Promise<unknown>;
      };
    };
  }
}

export {};
