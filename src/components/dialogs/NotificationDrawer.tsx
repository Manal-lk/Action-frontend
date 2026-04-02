import React, { useEffect, useState } from "react";
import { Drawer, Portal } from "@chakra-ui/react";
import { useTranslation } from "react-i18next";
import BellIcon from "@/assets/icons/header-bell.svg?react";
import CloseIcon from "@/assets/icons/close-modal.svg?react";
import ActionCheckIcon from "@/assets/icons/action-check.svg?react";
import ActionUserIcon from "@/assets/icons/action-user.svg?react";
import WarningSlaIcon from "@/assets/icons/notification-warning-sla.svg?react";
import ChevronRightIcon from "@/assets/icons/pagination-arrow-right.svg?react";
import DismissIcon from "@/assets/icons/action-close.svg?react";
import type {
  NotificationItemData,
  NotificationType,
} from "./NotificationDrawer.constants";
import {
  ActionBar,
  ActionLink,
  DrawerContentWrapper,
  DrawerFooter,
  DrawerHeaderRow,
  DrawerTitle,
  HeaderBellIconBox,
  HeaderCloseButton,
  ItemBottomRow,
  ItemCloseButton,
  ItemContent,
  ItemDescription,
  ItemIconContainer,
  ItemTimestamp,
  ItemTitle,
  ItemTitleGroup,
  ItemTitleRow,
  NotificationItem,
  NotificationList,
  UnreadIndicator,
  ViewAllLink,
  ViewDetailLink,
} from "./NotificationDrawer.styled";
import useWebSocket from "@/providers/WebSockerProvider/hooks/useWebSocket.ts";
import { formatDistance } from "@/utils/lib/format";
import { NOTIFICATION_STATUS } from "utils/constants/globalConstants.ts";
import { useNavigate } from "react-router-dom";
import { useRealmUrl } from "utils/hooks/useRealmUrl.ts";

export type {
  NotificationItemData,
  NotificationType,
} from "./NotificationDrawer.constants";

export interface NotificationDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  setUnreadNotificationsCount: (count: number) => void;
}

const getIconByTitle = (title: string) => {
  // TODO: adapt title to future notifications
  switch (title) {
    case "action_assigned":
      return ActionCheckIcon;
    case "comment_mention":
      return ActionUserIcon;
    case "sla_breached":
      return WarningSlaIcon;
    default:
      return ActionCheckIcon;
  }
};

export const NotificationDrawer: React.FC<NotificationDrawerProps> = ({
  isOpen,
  onClose,
  setUnreadNotificationsCount,
}) => {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const { isConnected, subscribeToUserDestination } = useWebSocket();
  const [error, setError] = useState<any>();
  const [notifications, setNotifications] = useState<any[]>([]);
  const { generatePath } = useRealmUrl();

  useEffect(() => {
    setUnreadNotificationsCount(
      notifications.filter((n) => getStatus(n.status)).length,
    );
  }, [setUnreadNotificationsCount, notifications]);

  useEffect(() => {
    if (isConnected) {
      subscribeToUserDestination<any>("/queue/error", setError);
      subscribeToUserDestination<any>(
        "/queue/notification",
        (fetchedNotifications) => {
          setNotifications(fetchedNotifications);
        },
      );
    }
  }, [isConnected]);

  const getStatus = (status: string) => {
    return status === NOTIFICATION_STATUS.UNREAD;
  };

  const sortNotifCb = (n1: any, n2: any) => {
    return new Date(n2.createdAt).getTime() - new Date(n1.createdAt).getTime();
  };
  const redirect = (notification) => {
    if (!notification?.redirectionPath) return;
    navigate(generatePath(notification?.redirectionPath), {
      state: { entityId: notification?.entityId },
    });
    onClose();
  };
  return (
    <Drawer.Root
      open={isOpen}
      onOpenChange={(e) => !e.open && onClose()}
      placement="end"
      size="sm"
    >
      <Portal>
        <Drawer.Backdrop />
        <Drawer.Positioner>
          <Drawer.Content>
            <DrawerContentWrapper>
              <DrawerHeaderRow>
                <HeaderBellIconBox as="span">
                  <BellIcon />
                </HeaderBellIconBox>
                <DrawerTitle>{t("header.notifications")}</DrawerTitle>
                <Drawer.CloseTrigger asChild>
                  <HeaderCloseButton
                    type="button"
                    aria-label={t("common.close")}
                  >
                    <CloseIcon />
                  </HeaderCloseButton>
                </Drawer.CloseTrigger>
              </DrawerHeaderRow>
              <ActionBar>
                <ActionLink type="button">
                  {t("notification.markAllAsRead")}
                </ActionLink>
                <ActionLink type="button">
                  {t("notification.clearAll")}
                </ActionLink>
              </ActionBar>
              <NotificationList as="div" flex="1">
                {notifications.sort(sortNotifCb).map((notification, index) => {
                  const IconComponent = getIconByTitle(notification.title);
                  return (
                    <NotificationItem
                      key={notification.id}
                      $alt={getStatus(notification.status)}
                      as="div"
                      onClick={() => {
                        redirect(notification);
                      }}
                    >
                      <ItemIconContainer
                        as="span"
                        $unread={getStatus(notification.status)}
                      >
                        <IconComponent />
                      </ItemIconContainer>
                      <ItemContent>
                        <ItemTitleRow>
                          <ItemTitleGroup>
                            <ItemTitle>{t(notification.title)}</ItemTitle>
                            {notification.unread && <UnreadIndicator />}
                          </ItemTitleGroup>
                        </ItemTitleRow>
                        <ItemDescription>
                          {t(notification.body)}
                        </ItemDescription>
                        <ItemBottomRow as="div">
                          <ItemTimestamp>
                            {formatDistance(notification.createdAt, new Date())}
                          </ItemTimestamp>
                          <ViewDetailLink type="button">
                            {t("notification.viewDetail")}
                          </ViewDetailLink>
                        </ItemBottomRow>
                      </ItemContent>
                      <ItemCloseButton
                        type="button"
                        aria-label={t("common.close")}
                      >
                        <DismissIcon />
                      </ItemCloseButton>
                    </NotificationItem>
                  );
                })}
              </NotificationList>
              <DrawerFooter>
                <ViewAllLink as="button" type="button" gap={1}>
                  <span>{t("notification.viewAll")}</span>
                  <ChevronRightIcon />
                </ViewAllLink>
              </DrawerFooter>
            </DrawerContentWrapper>
          </Drawer.Content>
        </Drawer.Positioner>
      </Portal>
    </Drawer.Root>
  );
};
