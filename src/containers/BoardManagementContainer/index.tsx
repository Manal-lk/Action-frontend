import React, { useCallback, useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import Sidebar from "components/layout/Sidebar";
import { PageWithHeader } from "@/shared/Layout/PageWithHeader";
import BoardCard from "@/components/ui/BoardCard";
import {
  BoardCountLabel,
  BoardCountValue,
  BoardLayout,
  BoardsCounter,
  BoardsGrid,
  ContentSlot,
  ContentWrapper,
  FooterBar,
  ScrollableArea,
  SidebarSlot,
} from "./BoardManagementContainer.styled";
import { useLazyGetBoardsQuery } from "services/apis/boards.ts";
import { abbreviateText } from "utils/helpers.ts";
import type { TPageCriteria } from "types/page.type.ts";
import { PaginationItem } from "@/components/ui/Pagination";
import { useNavigate, useSearchParams } from "react-router-dom";
import EditIcon from "@/assets/icons/edit.svg?react";
import DeleteIcon from "@/assets/icons/delete.svg?react";
import { ContextMenu, type ContextMenuAction } from "components/ui/ContextMenu";
import { UpdateBoardDialog } from "components/dialogs";
import Loader from "components/ui/Loader";
import { useInvitationToken } from "utils/hooks/useInvitationToken";
import { useRealmUrl } from "utils/hooks/useRealmUrl.ts";
import BoardIcon1 from "assets/icons/board-icon-1.svg?react";
import BoardIcon2 from "assets/icons/board-icon-2.svg?react";
import BoardIcon3 from "assets/icons/board-icon-3.svg?react";
import BoardIcon4 from "assets/icons/board-icon-4.svg?react";
import {useFilter, useListCollection} from "@chakra-ui/react";
import type {TWorkspaceListing} from "types/workspace.type.ts";
import type {TBoard} from "types/board.type.ts";

// Board icons array for cycling through different designs
const boardIcons = [BoardIcon1, BoardIcon2, BoardIcon3, BoardIcon4];

// Helper function to get a consistent icon for each board based on its ID
const getBoardIcon = (boardId: number) => {
  return boardIcons[boardId % boardIcons.length];
};

export const BoardManagementContainer: React.FC = () => {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const [workspaceId, setWorkspaceId] = useState<number | null>(null);
  const [pageCriteria, setPageCriteria] = useState<TPageCriteria>({
    size: 50,
    page: 0,
  });
  const [menuAnchor, setMenuAnchor] = useState<{
    el: HTMLElement | null;
    boardId: string | null;
  }>({
    el: null,
    boardId: null,
  });
  const [isUpdateDialogOpen, setIsUpdateDialogOpen] = useState(false);
  const { generatePath } = useRealmUrl();

  const [
    doGetBoards,
    {
      data: { totalElements, content: boardsData } = {
        totalElements: 0,
        content: [],
      },
      isLoading,
      isFetching,
    },
  ] = useLazyGetBoardsQuery();

  const { contains } = useFilter({ sensitivity: 'base' });
  const { collection: filteredBoards, filter, set } = useListCollection<TBoard>({
    initialItems: [],
    filter: (_, query, item) => {
      return contains(item.name, query);
    },
  });

  useInvitationToken();
  useEffect(() => {
    const workspaceId = searchParams.get("workspaceId");
    doGetBoards({ ...(workspaceId && { workspaceId }), ...pageCriteria })
        .unwrap().then(data => set(data?.content));

    setWorkspaceId(Number(workspaceId));
  }, [pageCriteria, searchParams]);

  const handleNewBoard = useCallback(() => {
    const workspaceId = searchParams.get("workspaceId");
    navigate(
      generatePath(
        "/create-board" + (workspaceId ? `?workspaceId=${workspaceId}` : ""),
      ),
    );
  }, [searchParams]);

  const handleStarToggle = (id: string) => {};

  const handleBoardClick = (id: string) => {
    navigate(generatePath("/boards/" + id));
  };

  const handleMenuClick = (
    id: string,
    event: React.MouseEvent<HTMLButtonElement>,
  ) => {
    setMenuAnchor({ el: event.currentTarget, boardId: id });
  };

  const handleCloseMenu = () => {
    setMenuAnchor({ el: null, boardId: null });
  };

  const handleEditBoard = () => {
    handleCloseMenu();
    setIsUpdateDialogOpen(true);
  };

  const handleDeleteBoard = () => {
    if (menuAnchor.boardId) {
      const board = filteredBoards.items.find((b) => String(b.id) === menuAnchor.boardId);
      if (
        board &&
        window.confirm(t("common.confirmDelete", { name: board.name }))
      ) {
      }
    }
  };

  const menuActions: ContextMenuAction[] = [
    {
      id: "edit",
      label: t("common.edit"),
      icon: EditIcon,
      variant: "default",
      onClick: handleEditBoard,
    },
    {
      id: "delete",
      label: t("common.delete"),
      icon: DeleteIcon,
      variant: "danger",
      onClick: handleDeleteBoard,
    },
  ];

  const handleNavigate = (item: string) => {};

  return (
    <BoardLayout className="board-page">
      <Loader isOpen={isLoading || isFetching} />
      <SidebarSlot>
        <Sidebar activeItem="board-management" onNavigate={handleNavigate} />
      </SidebarSlot>
      <ContentSlot>
        <PageWithHeader
          title={t("board.title")}
          newItemLabel={t("board.new")}
          onNewItemClick={handleNewBoard}
          shareType="Workspace"
          workspaceId={workspaceId ?? undefined}
          onSearch={(query) => filter(query)}
        >
          <ContentWrapper>
            <ScrollableArea>
              <BoardsGrid>
                {filteredBoards.items.map((board) => (
                  <BoardCard
                    key={board.id}
                    abbreviation={abbreviateText(board.name)}
                    title={board.name}
                    subtitle={board.workspace.name}
                    description={board.description}
                    membersCount={board.userBoards.length}
                    lastUpdated={board.updatedAt}
                    isStarred={board.starred}
                    icon={getBoardIcon(board.id)}
                    onStarClick={() => handleStarToggle(String(board.id))}
                    onMenuClick={(e) => handleMenuClick(String(board.id), e)}
                    onClick={() => handleBoardClick(String(board.id))}
                  />
                ))}
              </BoardsGrid>
              {boardsData.length === 0 && (
                <>
                  No boards available. Create your first board to get started.
                </>
              )}
            </ScrollableArea>

            <FooterBar>
              <BoardsCounter>
                <BoardCountValue>{totalElements}</BoardCountValue>
                <BoardCountLabel>{t("board.title")}</BoardCountLabel>
              </BoardsCounter>
              <PaginationItem
                count={totalElements}
                setPageCriteria={setPageCriteria}
                size={pageCriteria.size}
                page={pageCriteria.page}
              />
            </FooterBar>
          </ContentWrapper>
        </PageWithHeader>

        {/* Context Menu */}
        <ContextMenu
          isOpen={menuAnchor.el !== null}
          onClose={handleCloseMenu}
          actions={menuActions}
          anchorEl={menuAnchor.el}
        />

        {/* Update Board Dialog */}
        <UpdateBoardDialog
          isOpen={isUpdateDialogOpen}
          onClose={() => {
            setIsUpdateDialogOpen(false);
            handleCloseMenu();
          }}
          initialData={
            menuAnchor.boardId
              ? (() => {
                  const board = filteredBoards.items.find(
                    (b) => String(b.id) === menuAnchor.boardId,
                  );
                  return board
                    ? {
                        id: menuAnchor.boardId,
                        boardName: board.name,
                        workspace: board.workspace,
                        description: board.description,
                      }
                    : undefined;
                })()
              : undefined
          }
        />
      </ContentSlot>
    </BoardLayout>
  );
};

export default BoardManagementContainer;
