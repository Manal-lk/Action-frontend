import type {
  TrelloAuthOptions,
  TrelloBoard,
  TrelloCard,
  TrelloCustomFieldDefinition,
  TrelloImportData,
  TrelloLabel,
  TrelloList,
  TrelloMember,
  TrelloOrganization,
} from "@/types/trello.type";

const TRELLO_APP_NAME = "Xelops Actions";

export class TrelloService {
  /**
   * Check if Trello client.js is loaded
   */
  static isTrelloLoaded(): boolean {
    return typeof window !== "undefined" && !!window.Trello;
  }

  /**
   * Get stored Trello token
   * Trello client.js manages token storage internally
   */
  static getToken(): string | null {
    if (!this.isTrelloLoaded()) return null;
    // Use Trello's internal token method
    const token = window.Trello.token();
    return token || null;
  }

  /**
   * Store Trello token
   * Trello client.js manages token storage internally
   */
  static setToken(token: string): void {
    if (!this.isTrelloLoaded()) return;
    window.Trello.setToken(token);
  }

  /**
   * Remove Trello token
   */
  static clearToken(): void {
    if (!this.isTrelloLoaded()) return;
    window.Trello.deauthorize();
  }

  /**
   * Check if user is authenticated with Trello
   */
  static isAuthenticated(): boolean {
    return !!this.getToken();
  }

  /**
   * Authorize with Trello using popup
   */
  static async authorize(): Promise<string> {
    if (!this.isTrelloLoaded()) {
      throw new Error("Trello client.js is not loaded");
    }

    return new Promise((resolve, reject) => {
      const options: TrelloAuthOptions = {
        type: "popup",
        name: TRELLO_APP_NAME,
        persist: true,
        interactive: true,
        scope: {
          read: true,
          write: false,
        },
        expiration: "30days",
        success: () => {
          const token = this.getToken();
          if (token) {
            resolve(token);
          } else {
            reject(new Error("Failed to get token after authorization"));
          }
        },
        error: (error: Error) => {
          reject(error);
        },
      };

      window.Trello.authorize(options);
    });
  }

  /**
   * Deauthorize from Trello
   */
  static deauthorize(): void {
    this.clearToken();
  }

  /**
   * Get user's Trello organizations/workspaces
   */
  static async getOrganizations(): Promise<TrelloOrganization[]> {
    if (!this.isTrelloLoaded()) {
      throw new Error("Trello client.js is not loaded");
    }

    if (!this.isAuthenticated()) {
      throw new Error("Not authenticated with Trello");
    }

    try {
      const organizations = (await window.Trello.get(
        "members/me/organizations",
        {
          fields: "id,name,displayName,desc",
        },
      )) as TrelloOrganization[];

      return organizations;
    } catch (error) {
      console.error("Failed to get Trello organizations:", error);
      throw error;
    }
  }

  /**
   * Get boards for a specific organization or all user boards
   */
  static async getBoards(organizationId?: string): Promise<TrelloBoard[]> {
    if (!this.isTrelloLoaded()) {
      throw new Error("Trello client.js is not loaded");
    }

    if (!this.isAuthenticated()) {
      throw new Error("Not authenticated with Trello");
    }

    try {
      let boards: TrelloBoard[];

      if (organizationId) {
        boards = (await window.Trello.get(
          `organizations/${organizationId}/boards`,
          {
            fields: "id,name,desc,closed,idOrganization,url,prefs",
            filter: "open",
          },
        )) as TrelloBoard[];
      } else {
        boards = (await window.Trello.get("members/me/boards", {
          fields: "id,name,desc,closed,idOrganization,url,prefs",
          filter: "open",
        })) as TrelloBoard[];
      }

      return boards;
    } catch (error) {
      console.error("Failed to get Trello boards:", error);
      throw error;
    }
  }

  /**
   * Get complete board data including lists, cards, labels, and members
   */
  static async getBoardData(boardId: string): Promise<TrelloImportData> {
    if (!this.isTrelloLoaded()) {
      throw new Error("Trello client.js is not loaded");
    }

    if (!this.isAuthenticated()) {
      throw new Error("Not authenticated with Trello");
    }

    try {
      // Get board details
      const board = (await window.Trello.boards.get(boardId, {
        fields: "id,name,desc,closed,idOrganization,url,prefs",
      })) as TrelloBoard;

      // Get lists
      const lists = (await window.Trello.get(`boards/${boardId}/lists`, {
        fields: "id,name,closed,idBoard,pos",
        filter: "open",
      })) as TrelloList[];

      // Get cards with checklists and custom fields
      const cards = (await window.Trello.get(`boards/${boardId}/cards`, {
        fields:
          "id,name,desc,idList,idBoard,pos,due,dueComplete,labels,idMembers,closed",
        checklists: "all",
        customFieldItems: true,
        filter: "open",
      })) as TrelloCard[];

      // Get labels
      const labels = (await window.Trello.get(`boards/${boardId}/labels`, {
        fields: "id,idBoard,name,color",
      })) as TrelloLabel[];

      // Get members
      const members = (await window.Trello.get(`boards/${boardId}/members`, {
        fields: "id,fullName,username,avatarUrl,email",
      })) as TrelloMember[];

      // Get custom field definitions
      const customFields = (await window.Trello.get(
        `boards/${boardId}/customFields`,
      )) as TrelloCustomFieldDefinition[];

      return {
        board,
        lists,
        cards,
        labels,
        members,
        customFields,
      };
    } catch (error) {
      console.error("Failed to get Trello board data:", error);
      throw error;
    }
  }

  /**
   * Test connection with stored token
   */
  static async testConnection(): Promise<boolean> {
    if (!this.isTrelloLoaded()) return false;
    if (!this.isAuthenticated()) return false;

    try {
      await window.Trello.get("members/me", { fields: "id" });
      return true;
    } catch (error) {
      console.error("Trello connection test failed:", error);
      this.clearToken();
      return false;
    }
  }
}
