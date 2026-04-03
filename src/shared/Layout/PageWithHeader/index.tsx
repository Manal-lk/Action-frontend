import {PageWithHeaderContainer} from "./PageWithHeader.styled.ts";
import React, {useState} from "react";
import Header from "components/layout/Header";
import {VStack} from "@chakra-ui/react";
import { ShareDialog, NotificationDrawer, type ShareDialogType } from "components/dialogs";
import type {ActionFilter} from "types/board.type.ts";

export interface PageWithHeaderProps {
    children?: React.ReactNode;
    title?: string;
    newItemLabel?: string;
    onNewItemClick?: () => void;
    /** When user clicks Share, dialog title and copy reflect this type (Board vs Workspace) */
    shareType?: ShareDialogType;
    workspaceId?:number;
    boardId?:number;
    onFilter?: (filters: ActionFilter) => void;
    onSearch?: (query: string) => void;
}

export const PageWithHeader: React.FC<PageWithHeaderProps> = ({
                                                                  children,
                                                                  title = 'Workspace',
                                                                  newItemLabel = 'New Workspace',
                                                                  onNewItemClick,
                                                                  shareType = 'Board',
                                                                  workspaceId,
                                                                  boardId,
                                                                  onFilter,
                                                                  onSearch,
                                                              }) => {
    const [isShareDialogOpen, setIsShareDialogOpen] = useState(false);
    const [isNotificationDrawerOpen, setIsNotificationDrawerOpen] = useState(false);
    const [unreadNotificationsCount, setUnreadNotificationsCount] = useState(0);

    return (
        <PageWithHeaderContainer>
            <Header
                title={title}
                newItemLabel={newItemLabel}
                onNewWorkspace={onNewItemClick}
                onShareBoard={() => setIsShareDialogOpen(true)}
                onNotification={() => setIsNotificationDrawerOpen(true)}
                unreadNotificationsCount={unreadNotificationsCount}
                onFilter={onFilter}
                onSearch={onSearch}
            />
            <VStack flex="1" overflow="hidden">
                {children}
            </VStack>
            <ShareDialog
                type={shareType}
                isOpen={isShareDialogOpen}
                onClose={() => setIsShareDialogOpen(false)}
                workspaceId={workspaceId}
                boardId={boardId}
            />
            <NotificationDrawer
                isOpen={isNotificationDrawerOpen}
                onClose={() => setIsNotificationDrawerOpen(false)}
                setUnreadNotificationsCount={setUnreadNotificationsCount}
            />
        </PageWithHeaderContainer>
    );
};
