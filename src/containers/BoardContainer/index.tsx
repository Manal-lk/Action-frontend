import React, {useEffect, useState} from "react";
import {useParams} from "react-router-dom";
import Sidebar from "components/layout/Sidebar";
import {PageWithHeader} from "@/shared/Layout/PageWithHeader";
import {KanbanBoard} from "components/kanban";
import {BoardLayout, ContentSlot, ContentWrapper, ScrollableArea, SidebarSlot,} from "./BoardContainer.styled";
import {useLazyGetAllActionsByBoardIdQuery} from "services/apis/actions.api.ts";
import Loader from "components/ui/Loader";
import {useSelector} from "react-redux";
import {createStructuredSelector} from "reselect";
import {makeSelectLoading} from "services/selectors/global.ts";
import {useGetSimplifiedBoardByIdQuery} from "services/apis/boards.ts";
import {useInvitationToken} from "utils/hooks/useInvitationToken";
import type {ActionFilter} from "types/board.type.ts";
import {useTranslation} from "react-i18next";
import {useFilter, useListCollection} from "@chakra-ui/react";
import type {TWorkspaceListing} from "types/workspace.type.ts";

const structuredSelector = createStructuredSelector({
  loading: makeSelectLoading,
});

export const BoardContainer: React.FC = () => {
  const { t } = useTranslation();
  const { loading } = useSelector(structuredSelector);

  const { boardId } = useParams<{ boardId: string }>();

  // Handle invitation token if present in URL (e.g., /boards/123?token=xxx)
  useInvitationToken();

  const [getAllActionsByBoardId, {data, isLoading: getActionsLoading}] = useLazyGetAllActionsByBoardIdQuery();
  const [openCreateAction, setOpenCreateAction] = useState<boolean>(false);
  const handleNewAction = () => setOpenCreateAction(true);
  const { data: simplifiedBoard, isLoading: isBoardLoading } =
    useGetSimplifiedBoardByIdQuery(boardId);

  const onFilter = (filter: ActionFilter) => {
    getAllActionsByBoardId({ boardId: Number(boardId!), filters: filter });
  }

  const title = simplifiedBoard ? simplifiedBoard.name : "Board";

  useEffect(() => {
    getAllActionsByBoardId({ boardId: Number(boardId!), filters: undefined });
  }, [boardId, getAllActionsByBoardId]);

  return (
    <BoardLayout className="Board-page">
      <Loader isOpen={getActionsLoading || loading || isBoardLoading} />
      <SidebarSlot>
        <Sidebar activeItem="board-management" />
      </SidebarSlot>

      <ContentSlot>
        <PageWithHeader
          title={title}
          newItemLabel={t("board.addAction", "New Action")}
          onNewItemClick={handleNewAction}
          shareType="Board"
          boardId={Number(boardId!)}
          onFilter={onFilter}
        >
          <ContentWrapper>
            <ScrollableArea>
              <KanbanBoard
                board={{ columns: data || [] }}
                openCreateAction={openCreateAction}
                setOpenCreateAction={(v) => setOpenCreateAction(v)}
              />
            </ScrollableArea>
          </ContentWrapper>
        </PageWithHeader>
      </ContentSlot>
    </BoardLayout>
  );
};

export default BoardContainer;
