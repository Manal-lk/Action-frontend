import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import Sidebar from "components/layout/Sidebar";
import { PageWithHeader } from "@/shared/Layout/PageWithHeader";
import WorkspaceCard from "components/ui/WorkspaceCard";
import type { ContextMenuAction } from "@/components/ui/ContextMenu";
import ContextMenu from "@/components/ui/ContextMenu";
import UpdateWorkspaceDialog from "components/dialogs/workspace/UpdateWorkspaceDialog.tsx";
import EditIcon from "@/assets/icons/edit.svg?react";
import DeleteIcon from "@/assets/icons/delete.svg?react";
import {
  ContentSlot,
  ContentWrapper,
  FooterBar,
  ScrollableArea,
  SidebarSlot,
  WorkspaceCountLabel,
  WorkspaceCountValue,
  WorkspaceLayout,
  WorkspacesCounter,
  WorkspacesGrid,
} from "./WorkspaceContainer.styled";
import type { TPageCriteria } from "types/page.type";
import { useLazyGetWorkspacesForCurrentUserQuery } from "services/apis/workspaces";
import { PaginationItem } from "components/ui/Pagination";
import { useRealmUrl } from "utils/hooks/useRealmUrl.ts";
import {useFilter, useListCollection} from "@chakra-ui/react";
import type {TWorkspaceListing} from "types/workspace.type.ts";

export const WorkspaceContainer: React.FC = () => {
  const { t } = useTranslation();
  const [pageCriteria, setPageCriteria] = useState<TPageCriteria>({
    size: 10,
    page: 0,
  });
  const [doGetWorkspacesForCurrentUser, {data: workspaces}] =
    useLazyGetWorkspacesForCurrentUserQuery();

  const { contains } = useFilter({ sensitivity: 'base' });
  const { collection: filteredWorkspaces, filter, set } = useListCollection<TWorkspaceListing>({
    initialItems: [],
    filter: (_, query, item) => {
      return contains(item.name, query);
    },
  });

  const handleGetWorkspaces = () => {
    // Refetch workspaces after successful update
    doGetWorkspacesForCurrentUser(pageCriteria)
        .unwrap()
        .then(data => set(data?.content));
  };
  const [menuAnchor, setMenuAnchor] = useState<{
    el: HTMLElement | null;
    workspaceId: string | null;
  }>({
    el: null,
    workspaceId: null,
  });
  const [isUpdateDialogOpen, setIsUpdateDialogOpen] = useState(false);
  const [selectedWorkspaceId, setSelectedWorkspaceId] = useState<
    number | undefined
  >(undefined);
  const navigate = useNavigate();
  const { generatePath } = useRealmUrl();

  const handleNewWorkspace = () => {
    navigate(generatePath("/create-workspace"));
  };

  useEffect(() => {
    handleGetWorkspaces();
  }, [pageCriteria]);

  const handleStarToggle = (id: string) => {};

  const handleWorkspaceClick = (id: string) => {
    navigate(generatePath(`/board-management?workspaceId=${id}`));
  };

  const handleMenuClick = (
    id: string,
    event: React.MouseEvent<HTMLButtonElement>,
  ) => {
    setMenuAnchor({ el: event.currentTarget, workspaceId: id });
  };

  const handleCloseMenu = () => {
    setMenuAnchor({ el: null, workspaceId: null });
  };

  const handleEditWorkspace = () => {
    if (menuAnchor.workspaceId) {
      setSelectedWorkspaceId(Number(menuAnchor.workspaceId));
    }
    handleCloseMenu();
    setIsUpdateDialogOpen(true);
  };

  const handleDeleteWorkspace = () => {
    if (menuAnchor.workspaceId) {
      const workspace = filteredWorkspaces.items?.find(
        (ws) => String(ws.id) === menuAnchor.workspaceId,
      );
      if (
        workspace &&
        window.confirm(t("common.confirmDelete", { name: workspace.name }))
      ) {
        // TODO: Implement delete mutation
        handleCloseMenu();
      }
    }
  };

  const menuActions: ContextMenuAction[] = [
    {
      id: "edit",
      label: t("common.edit"),
      icon: EditIcon,
      variant: "default",
      onClick: handleEditWorkspace,
    },
    {
      id: "delete",
      label: t("common.delete"),
      icon: DeleteIcon,
      variant: "danger",
      onClick: handleDeleteWorkspace,
    },
  ];

  const handleNavigate = (item: string) => {};

  return (
    <WorkspaceLayout className="workspace-page">
      <SidebarSlot>
        <Sidebar activeItem="workspace" onNavigate={handleNavigate} />
      </SidebarSlot>

      <ContentSlot>
        <PageWithHeader
          title={t("workspace.title")}
          newItemLabel={t("workspace.new")}
          onNewItemClick={handleNewWorkspace}
          shareType="Workspace"
          onSearch={(query: string) => {
            filter(query);
          }}
        >
          <ContentWrapper>
            <ScrollableArea>
              <WorkspacesGrid>
                {filteredWorkspaces?.items.map((workspace) => (
                  <WorkspaceCard
                    key={workspace.id}
                    abbreviation={workspace.abbreviation}
                    title={workspace.name}
                    description={workspace.description}
                    membersCount={workspace.membersCount}
                    boardsCount={workspace.boardsCount}
                    lastUpdated={workspace.updatedAt}
                    isStarred={workspace.starred}
                    onStarClick={() => handleStarToggle(String(workspace.id))}
                    onMenuClick={(e) =>
                      handleMenuClick(String(workspace.id), e)
                    }
                    onClick={() => handleWorkspaceClick(String(workspace.id))}
                  />
                ))}
              </WorkspacesGrid>
            </ScrollableArea>

            <FooterBar>
              <WorkspacesCounter>
                <WorkspaceCountValue>
                  {workspaces?.totalElements ?? 0}
                </WorkspaceCountValue>
                <WorkspaceCountLabel>
                  {t("workspace.title")}
                </WorkspaceCountLabel>
              </WorkspacesCounter>
              <PaginationItem
                count={workspaces?.totalElements}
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

        {/* Update Workspace Dialog */}
        <UpdateWorkspaceDialog
          isOpen={isUpdateDialogOpen}
          onClose={() => {
            setIsUpdateDialogOpen(false);
            handleCloseMenu();
            setSelectedWorkspaceId(undefined);
          }}
          workspaceId={selectedWorkspaceId}
          handleGetWorkspaces={handleGetWorkspaces}
        />
      </ContentSlot>
    </WorkspaceLayout>
  );
};

export default WorkspaceContainer;
