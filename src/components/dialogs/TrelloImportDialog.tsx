import React, { useState, useEffect } from "react";
import { useTranslation } from "react-i18next";
import { Dialog, Portal, Spinner } from "@chakra-ui/react";
import CloseIcon from "@/assets/icons/share-dialog-close.svg?react";
import { TrelloService } from "@/services/trello.service";
import { useImportTrelloBoardMutation } from "@/services/apis/trello.api";
import { mapTrelloBoardToImport } from "@/utils/trello-mapper";
import { MemberMappingDialog } from "./MemberMappingDialog";
import {
  CustomFieldMappingDialog,
  type CustomFieldMapping,
} from "./CustomFieldMappingDialog";
import type {
  TrelloOrganization,
  TrelloBoard,
  TrelloImportData,
} from "@/types/trello.type";
import {
  DialogPortalLayer,
  DialogContainer,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogSubtitle,
  CloseButton,
  TrelloList,
  TrelloItem,
  TrelloItemInfo,
  TrelloItemName,
  TrelloItemDesc,
  BoardCount,
  LoadingContainer,
  LoadingText,
  ErrorContainer,
  ErrorText,
  ButtonGroup,
  ActionButton,
  EmptyState,
  EmptyStateText,
} from "./TrelloImportDialog.styled";

export interface TrelloImportDialogProps {
  isOpen: boolean;
  onClose: () => void;
  workspaceId: number; // The workspace ID where the board will be imported
}

type DialogStep =
  | "loading"
  | "workspaces"
  | "boards"
  | "memberMapping"
  | "customFieldMapping"
  | "importing"
  | "error";

export const TrelloImportDialog: React.FC<TrelloImportDialogProps> = ({
  isOpen,
  onClose,
  workspaceId,
}) => {
  const { t } = useTranslation();
  const [importTrelloBoard] = useImportTrelloBoardMutation();
  const [step, setStep] = useState<DialogStep>("loading");
  const [workspaces, setWorkspaces] = useState<TrelloOrganization[]>([]);
  const [selectedWorkspace, setSelectedWorkspace] =
    useState<TrelloOrganization | null>(null);
  const [workspaceBoards, setWorkspaceBoards] = useState<
    Map<string, TrelloBoard[]>
  >(new Map());
  const [selectedBoard, setSelectedBoard] = useState<TrelloBoard | null>(null);
  const [boardData, setBoardData] = useState<TrelloImportData | null>(null);
  const [memberMappings, setMemberMappings] = useState<Map<string, number>>(
    new Map(),
  );
  const [error, setError] = useState<string>("");

  // Load workspaces when dialog opens
  useEffect(() => {
    if (isOpen) {
      void loadWorkspaces();
    } else {
      // Reset state when dialog closes
      setStep("loading");
      setWorkspaces([]);
      setSelectedWorkspace(null);
      setSelectedBoard(null);
      setWorkspaceBoards(new Map());
      setBoardData(null);
      setMemberMappings(new Map());
      setError("");
    }
  }, [isOpen, workspaceId]);

  const loadWorkspaces = async () => {
    setStep("loading");
    setError("");

    try {
      // Test connection first if already authenticated
      if (TrelloService.isAuthenticated()) {
        const isConnected = await TrelloService.testConnection();
        if (!isConnected) {
          // Token is invalid, clear it and require re-authorization
          TrelloService.clearToken();
        }
      }

      // Check if user needs to authenticate
      if (!TrelloService.isAuthenticated()) {
        // Trigger authorization flow
        await TrelloService.authorize();
      }

      // Load organizations/workspaces
      const orgs = await TrelloService.getOrganizations();

      if (orgs.length === 0) {
        setError(
          t(
            "trello.noWorkspaces",
            "No Trello workspaces found. You may only have personal boards.",
          ),
        );
        setStep("error");
        return;
      }

      setWorkspaces(orgs);

      // Pre-load board counts for all workspaces
      const boardsMap = new Map<string, TrelloBoard[]>();
      await Promise.all(
        orgs.map(async (org) => {
          try {
            const boards = await TrelloService.getBoards(org.id);
            boardsMap.set(org.id, boards);
          } catch (error) {
            console.error(
              `Failed to load boards for workspace ${org.id}:`,
              error,
            );
            boardsMap.set(org.id, []);
          }
        }),
      );

      setWorkspaceBoards(boardsMap);
      setStep("workspaces");
    } catch (error) {
      console.error("Failed to load Trello workspaces:", error);
      setError(
        t(
          "trello.loadError",
          "Failed to load Trello workspaces. Please try again.",
        ),
      );
      setStep("error");
    }
  };

  const handleWorkspaceSelect = (workspace: TrelloOrganization) => {
    setSelectedWorkspace(workspace);
  };

  const handleWorkspaceNext = () => {
    if (!selectedWorkspace) return;
    setStep("boards");
  };

  const handleBoardSelect = (board: TrelloBoard) => {
    setSelectedBoard(board);
  };

  const handleBoardBack = () => {
    setSelectedBoard(null);
    setStep("workspaces");
  };

  const handleImport = async () => {
    if (!selectedBoard) return;

    setStep("importing");
    try {
      // Fetch complete board data from Trello
      const data: TrelloImportData = await TrelloService.getBoardData(
        selectedBoard.id,
      );

      setBoardData(data);

      // If there are members in the board, show member mapping dialog
      if (data.members && data.members.length > 0) {
        setStep("memberMapping");
      } else if (data.customFields && data.customFields.length > 0) {
        // No members but has custom fields, show custom field mapping
        setStep("customFieldMapping");
      } else {
        // No members and no custom fields, proceed with import directly
        await performImport(data, new Map(), new Map());
      }
    } catch (error) {
      console.error("Failed to fetch board data:", error);
      setError(
        t(
          "trello.importError",
          "Failed to fetch board data. Please try again.",
        ),
      );
      setStep("error");
    }
  };

  const handleMemberMappingConfirm = async (mappings: Map<string, number>) => {
    if (!boardData || !workspaceId) return;

    setMemberMappings(mappings);

    // If there are custom fields, show custom field mapping dialog
    if (boardData.customFields && boardData.customFields.length > 0) {
      setStep("customFieldMapping");
    } else {
      // No custom fields, proceed with import directly
      await performImport(boardData, mappings, new Map());
    }
  };

  const handleMemberMappingClose = () => {
    // Go back to boards selection instead of closing everything
    setStep("boards");
    setBoardData(null);
    setMemberMappings(new Map());
  };

  const handleCustomFieldMappingConfirm = async (
    mappings: Map<string, CustomFieldMapping>,
  ) => {
    if (!boardData || !workspaceId) return;

    await performImport(boardData, memberMappings, mappings);
  };

  const handleCustomFieldMappingClose = () => {
    // Close all dialogs
    onClose();
  };

  const performImport = async (
    data: TrelloImportData,
    memMappings: Map<string, number>,
    cfMappings: Map<string, CustomFieldMapping>,
  ) => {
    if (!workspaceId) return;

    setStep("importing");
    try {
      // Map Trello data to our BoardImport format with member and custom field mappings
      const boardImport = mapTrelloBoardToImport(data, memMappings, cfMappings);

      // Call the import API
      await importTrelloBoard({
        workspaceId,
        body: boardImport,
      }).unwrap();

      // Show success message and close dialog
      // Note: The API call will automatically invalidate the Boards cache,
      // so the board list will refresh
      setTimeout(() => {
        onClose();
      }, 500);
    } catch (error) {
      console.error("Failed to import board:", error);
      setError(
        t(
          "trello.importError",
          "Failed to import board data. Please try again.",
        ),
      );
      setStep("error");
    }
  };

  const renderContent = () => {
    switch (step) {
      case "loading":
        return (
          <LoadingContainer>
            <Spinner size="xl" color="brand.secondary" />
            <LoadingText>
              {t(
                "trello.loadingWorkspaces",
                "Loading your Trello workspaces...",
              )}
            </LoadingText>
          </LoadingContainer>
        );

      case "importing":
        return (
          <LoadingContainer>
            <Spinner size="xl" color="brand.secondary" />
            <LoadingText>
              {t("trello.importing", "Importing board data...")}
            </LoadingText>
          </LoadingContainer>
        );

      case "error":
        return (
          <ErrorContainer>
            <ErrorText>{error}</ErrorText>
            <ButtonGroup>
              <ActionButton $variant="secondary" onClick={onClose}>
                {t("common.close", "Close")}
              </ActionButton>
              <ActionButton $variant="primary" onClick={loadWorkspaces}>
                {t("common.retry", "Retry")}
              </ActionButton>
            </ButtonGroup>
          </ErrorContainer>
        );

      case "workspaces":
        return (
          <>
            <TrelloList>
              {workspaces.length === 0 ? (
                <EmptyState>
                  <EmptyStateText>
                    {t(
                      "trello.noWorkspacesFound",
                      "No Trello workspaces found",
                    )}
                  </EmptyStateText>
                </EmptyState>
              ) : (
                workspaces.map((workspace) => {
                  const boards = workspaceBoards.get(workspace.id) || [];
                  return (
                    <TrelloItem
                      key={workspace.id}
                      $selected={selectedWorkspace?.id === workspace.id}
                      onClick={() => handleWorkspaceSelect(workspace)}
                    >
                      <TrelloItemInfo>
                        <TrelloItemName>
                          {workspace.displayName || workspace.name}
                        </TrelloItemName>
                        {workspace.desc && (
                          <TrelloItemDesc>{workspace.desc}</TrelloItemDesc>
                        )}
                      </TrelloItemInfo>
                      <BoardCount>
                        {t("trello.boardCount", `${boards.length} boards`)}
                      </BoardCount>
                    </TrelloItem>
                  );
                })
              )}
            </TrelloList>

            <ButtonGroup>
              <ActionButton $variant="secondary" onClick={onClose}>
                {t("common.cancel", "Cancel")}
              </ActionButton>
              <ActionButton
                $variant="primary"
                onClick={handleWorkspaceNext}
                disabled={!selectedWorkspace}
              >
                {t("common.next", "Next")}
              </ActionButton>
            </ButtonGroup>
          </>
        );

      case "boards": {
        const boards = selectedWorkspace
            ? workspaceBoards.get(selectedWorkspace.id) || []
            : [];
        return (
            <>
              <TrelloList>
                {boards.length === 0 ? (
                    <EmptyState>
                      <EmptyStateText>
                        {t(
                            "trello.noBoardsFound",
                            "No boards found in this workspace",
                        )}
                      </EmptyStateText>
                    </EmptyState>
                ) : (
                    boards.map((board) => (
                        <TrelloItem
                            key={board.id}
                            $selected={selectedBoard?.id === board.id}
                            onClick={() => handleBoardSelect(board)}
                        >
                          <TrelloItemInfo>
                            <TrelloItemName>{board.name}</TrelloItemName>
                            {board.desc && (
                                <TrelloItemDesc>{board.desc}</TrelloItemDesc>
                            )}
                          </TrelloItemInfo>
                        </TrelloItem>
                    ))
                )}
              </TrelloList>

              <ButtonGroup>
                <ActionButton $variant="secondary" onClick={handleBoardBack}>
                  {t("common.back", "Back")}
                </ActionButton>
                <ActionButton
                    $variant="primary"
                    onClick={handleImport}
                    disabled={!selectedBoard}
                >
                  {t("trello.import", "Import")}
                </ActionButton>
              </ButtonGroup>
            </>
        );
      }

      default:
        return null;
    }
  };

  const getDialogTitle = () => {
    switch (step) {
      case "boards":
        return t("trello.selectBoard", "Select a Board");
      case "importing":
        return t("trello.importing", "Importing...");
      default:
        return t("trello.importFromTrello", "Import from Trello");
    }
  };

  const getDialogSubtitle = () => {
    switch (step) {
      case "boards":
        return t(
          "trello.selectBoardSubtitle",
          `Select a board from ${selectedWorkspace?.displayName || selectedWorkspace?.name}`,
        );
      case "importing":
        return t("trello.importingSubtitle", "Please wait...");
      default:
        return t(
          "trello.selectWorkspace",
          "Select a workspace to import boards from",
        );
    }
  };

  if (!isOpen) return null;

  return (
    <>
      {/* Hide main dialog when showing member mapping or custom field mapping */}
      {step !== "memberMapping" && step !== "customFieldMapping" && (
        <Dialog.Root
          open={isOpen}
          onOpenChange={(e) => !e.open && onClose()}
          size="md"
          placement="center"
        >
          <Portal>
            <DialogPortalLayer>
              <Dialog.Backdrop />
              <Dialog.Positioner>
                <DialogContainer>
                  <DialogContent>
                    <DialogHeader>
                      <CloseButton
                        onClick={onClose}
                        aria-label={t("common.close")}
                      >
                        <CloseIcon />
                      </CloseButton>
                      <DialogTitle>{getDialogTitle()}</DialogTitle>
                      <DialogSubtitle>{getDialogSubtitle()}</DialogSubtitle>
                    </DialogHeader>

                    {renderContent()}
                  </DialogContent>
                </DialogContainer>
              </Dialog.Positioner>
            </DialogPortalLayer>
          </Portal>
        </Dialog.Root>
      )}

      {/* Member Mapping Dialog */}
      {boardData && (
        <MemberMappingDialog
          isOpen={step === "memberMapping"}
          onClose={handleMemberMappingClose}
          trelloMembers={boardData.members || []}
          workspaceId={workspaceId}
          onConfirm={handleMemberMappingConfirm}
        />
      )}

      {/* Custom Field Mapping Dialog */}
      {boardData && (
        <CustomFieldMappingDialog
          isOpen={step === "customFieldMapping"}
          onClose={handleCustomFieldMappingClose}
          trelloCustomFields={boardData.customFields || []}
          onConfirm={handleCustomFieldMappingConfirm}
        />
      )}
    </>
  );
};
