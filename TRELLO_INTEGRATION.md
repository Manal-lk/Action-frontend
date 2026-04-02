# Trello Integration Setup Guide

This document explains how to set up and use the Trello integration feature in Xelops Actions.

## Overview

The Trello integration allows users to import boards from their Trello workspaces directly into the application. The feature includes:

- OAuth authorization with Trello
- Workspace/Organization browsing
- Board selection and import
- Persistent token storage

## Setup Instructions

### 1. Get Your Trello API Key

1. Visit https://trello.com/app-key
2. Log in with your Trello account
3. Copy your API Key from the page

### 2. Configure the Application

Add your Trello API key to the `.env` file:

```bash
# Trello API Configuration
VITE_TRELLO_API_KEY=your_actual_api_key_here
```

Replace `your_actual_api_key_here` with the API key you obtained from Trello.

### 3. Install Dependencies

Make sure jQuery is loaded (already included in index.html):

```html
<script src="https://code.jquery.com/jquery-3.7.1.min.js"></script>
```

The Trello client.js library is loaded dynamically by the App component with your API key.

## Usage

### For Users

1. **Navigate to a Workspace**
   - **Important**: You must navigate to a workspace before importing from Trello
   - The import will add the Trello board to your currently selected workspace
   - Look for `?workspaceId=123` in the URL to confirm you're in a workspace

2. **Authorize with Trello**
   - Click the "Import from Trello" button in the application header
   - A popup window will open asking you to authorize the application
   - Log in to Trello and grant permissions:
     - **Read access**: To read your boards, lists, and cards
     - **Account scope**: To access member email addresses (required for user matching)
   - The authorization token is stored locally and persists across sessions

3. **Select a Trello Workspace**
   - After authorization, a dialog will show your Trello workspaces/organizations
   - Each workspace displays the number of available boards
   - Click on a workspace to select it
   - Click "Next" to view boards

4. **Select and Import a Board**
   - Browse the list of boards from the selected Trello workspace
   - Click on a board to select it
   - Click "Import" to import the board
   - The board will be imported with all its lists, cards, labels, and member assignments
   - Wait for the import to complete (you'll see a loading indicator)
   - The dialog will close automatically upon successful import

### For Developers

#### Key Files Created

1. **Types** (`src/types/trello.type.ts`)
   - TypeScript interfaces for Trello API objects
   - Global Window interface for Trello client
   - `TrelloImportData` type for complete board export

2. **Service** (`src/services/trello.service.ts`)
   - `TrelloService` class with static methods
   - Authorization handling with OAuth popup
   - API calls for organizations, boards, lists, cards, labels, members
   - Token management in localStorage

3. **API Endpoint** (`src/services/apis/trello.api.ts`)
   - RTK Query mutation for board import
   - `importTrelloBoard({ workspaceId, body })` mutation
   - Automatically invalidates Boards cache on success

4. **Mapper Utility** (`src/utils/trello-mapper.ts`)
   - `mapTrelloBoardToImport()` function
   - Converts TrelloImportData to BoardImport format
   - Handles list → column mapping
   - Handles card → action mapping with assignees, priorities, due dates
   - Maps all board members to the members array

5. **Dialog Component** (`src/components/dialogs/TrelloImportDialog.tsx`)
   - Multi-step dialog: loading → workspaces → boards → importing
   - Workspace selection interface with board counts
   - Board selection interface with grid layout
   - Loading and error states
   - Requires `workspaceId` prop

6. **Configuration** (`src/global-config.ts`)
   - Added Trello API key configuration from environment variable

#### Implementation Details

The complete implementation flow:

1. **User clicks "Import from Trello"** in AppHeader
2. **Authorization check**: If not authenticated, authorize with Trello OAuth popup
3. **Dialog opens**: Shows loading state while fetching workspaces
4. **Workspace selection**: User selects a Trello workspace/organization
5. **Board selection**: User selects a board from that workspace
6. **Import process**:
   - Fetches complete board data from Trello (lists, cards, labels, members)
   - Maps to `BoardImport` format using `mapTrelloBoardToImport()`:
     - Board members → `members` array
     - Lists → `columns` array
     - Cards → `actions` within columns
     - Card members → `assignee` and `members` for each action
   - Calls backend API: `POST /trello/import?workspaceId={id}` with mapped data
   - Backend creates the board with all its data
   - RTK Query invalidates Boards cache to refresh the UI
   - Dialog closes on success

#### Available Service Methods

```typescript
// Check if Trello is loaded and authenticated
TrelloService.isTrelloLoaded(): boolean
TrelloService.isAuthenticated(): boolean
TrelloService.testConnection(): Promise<boolean>

// Authentication
TrelloService.authorize(): Promise<string>
TrelloService.deauthorize(): void

// Fetch data
TrelloService.getOrganizations(): Promise<TrelloOrganization[]>
TrelloService.getBoards(organizationId?: string): Promise<TrelloBoard[]>
TrelloService.getBoardData(boardId: string): Promise<TrelloImportData>

// Token management
TrelloService.getToken(): string | null
TrelloService.setToken(token: string): void
TrelloService.clearToken(): void
```

#### API Endpoint

The import endpoint is defined in `src/services/apis/trello.api.ts`:

```typescript
import { useImportTrelloBoardMutation } from "@/services/apis/trello.api";

const [importTrelloBoard, { isLoading }] = useImportTrelloBoardMutation();

// Usage
await importTrelloBoard({
  workspaceId: 123, // The workspace where the board will be created
  body: {
    name: "Board Name",
    description: "Board Description",
    members: [
      { id: 0, name: "John Doe", email: "john@example.com" },
      { id: 0, name: "Jane Smith", email: undefined },
    ],
    columns: [
      {
        id: 0,
        name: "To Do",
        offset: 0,
        actions: [
          {
            id: 0,
            name: "Task 1",
            description: "Task description",
            assignee: {
              id: 1,
              name: "User Name",
              email: "user@example.com", // Optional - may be undefined
            },
            members: [
              { id: 1, name: "User 1", email: "user1@example.com" },
              { id: 2, name: "User 2", email: undefined }, // Email may not be available
            ],
            priority: "MEDIUM",
            dueDate: "2024-01-01T00:00:00Z",
          },
        ],
      },
    ],
  },
}).unwrap();
```

#### Mapper Utility

The `mapTrelloBoardToImport()` function handles the conversion:

```typescript
import { mapTrelloBoardToImport } from "@/utils/trello-mapper";

const boardData = await TrelloService.getBoardData(boardId);
const boardImport = mapTrelloBoardToImport(boardData);
```

**Mapping Details:**

- **Board** → name, description, members (all board members)
- **Lists** → columns (sorted by position)
- **Cards** → actions within columns (sorted by position)
- **Board Members** → members array at board level (includes all board members with fullName and email)
  - All members who have access to the board are included
  - Each member includes `name` (fullName) and `email` (if public)
- **Card Members** → assignees and members array at action/card level
  - Primary assignee: First member assigned to the card
  - All assigned members: Mapped to the `members` array with email addresses
  - **Note**: Email addresses are only available if the Trello member has made their email public in their Trello settings
- **Due dates** → preserved in ISO format
- **Labels** → converted to priority (first label's color/name determines priority)
- **Closed items** → filtered out (only open lists and cards are imported)

## Security Considerations

1. **API Key**: Store your Trello API key securely in environment variables
2. **Token Storage**: Tokens are stored in localStorage with the key `trello_token`
3. **Permissions**: The integration requests:
   - **Read access**: To read boards, lists, cards, and members
   - **Account scope**: Required to access member email addresses
   - **No write access**: The integration is read-only
4. **Token Expiration**: Tokens are set to never expire by default
5. **Email Privacy**: Member email addresses are only available if:
   - The app has been granted `account` scope during authorization
   - The member has made their email public in their Trello account settings

## Troubleshooting

### "Trello integration is not available"

- Ensure the VITE_TRELLO_API_KEY is set in .env
- Check that jQuery is loaded before Trello client.js
- Verify the Trello client.js script is loaded (check browser console)

### "Failed to authorize with Trello"

- Check your API key is valid
- Ensure popups are not blocked in your browser
- Try clearing localStorage and re-authorizing

### "No Trello workspaces found"

- This is expected if you only have personal boards (not in organizations)
- Future enhancement: Support for personal boards

### Member emails are not imported

**Important**: The integration now requests `account` scope to access email addresses.

- **Authorization scope**: The app must be authorized with `account: true` scope to access member emails
- **Email visibility**: Even with account scope, Trello only provides email addresses if the member has made their email public in their account settings
- **Privacy by default**: Most Trello users keep their emails private, so many imported members may not have email addresses
- **Graceful handling**: The import will still work - email will simply be `undefined` for those members
- **Backend compatibility**: Your backend should handle missing email addresses gracefully
- **Re-authorization**: If you previously authorized without account scope, you need to:
  1. Clear the authorization: `TrelloService.deauthorize()` or clear `trello_token` from localStorage
  2. Re-authorize to grant account scope for email access

## Future Enhancements

1. **Board Selection Dialog**: Allow users to select specific boards to import
2. **Personal Boards**: Support importing boards not in organizations
3. **Incremental Sync**: Keep imported boards synchronized with Trello
4. **Card Import**: Import cards, lists, labels, and members
5. **Mapping Interface**: Allow users to map Trello fields to app fields
6. **Batch Import**: Import multiple boards at once

## API References

- [Trello Client.js Documentation](https://developer.atlassian.com/cloud/trello/guides/client-js/client-js-reference/)
- [Trello REST API](https://developer.atlassian.com/cloud/trello/rest/)
- [Trello Authorization](https://developer.atlassian.com/cloud/trello/guides/rest-api/authorization/)
