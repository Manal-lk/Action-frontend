import React, { useEffect, useRef, useState } from "react";
import {
  createSearchParams,
  matchPath,
  useLocation,
  useNavigate,
  useSearchParams,
} from "react-router-dom";
import ChevronDownIcon from "@/assets/icons/chevron-down.svg?react";
import { useTranslation } from "react-i18next";
import SearchIcon from "@/assets/icons/header-search.svg?react";
import FilterIcon from "@/assets/icons/header-filter.svg?react";
import AddIcon from "@/assets/icons/header-add.svg?react";
import ShareIcon from "@/assets/icons/share.svg?react";
import BellIcon from "@/assets/icons/header-bell.svg?react";
import Search from "@/assets/icons/search.svg?react";
import LanguageSwitcher from "@/components/ui/LanguageSwitcher";
import { FilterDrawer, TrelloImportDialog } from "@/components/dialogs";
import { TrelloService } from "@/services/trello.service";
import {
  AddIconBox,
  BellIconBox,
  DropdownItem,
  DropdownMenu,
  FilterButton,
  FilterIconBox,
  HeaderContainer,
  HeaderContent,
  HeaderTitle,
  NewItemButton,
  NotificationButton,
  RightSection,
  SearchContainer,
  SearchFilterGroup,
  SearchIconBox,
  SearchIconWrapper,
  SearchInput,
  SearchInputGroup,
  SelectIconWrapper,
  SelectInput,
  SelectWrapper,
  ShareIconBox,
} from "./Header.styled";
import { useGetWorkspacesForCurrentUserQuery } from "services/apis/workspaces.ts";
import { MAX_PAGE_SIZE } from "utils/constants/globalConstants.ts";
import Loader from "components/ui/Loader";
import { NotificationBadge } from "components/dialogs/NotificationDrawer.styled.ts";
import type { ActionFilter } from "types/board.type.ts";
import { useRealmUrl } from "utils/hooks/useRealmUrl.ts";

interface AppHeaderProps {
  title?: string;
  newItemLabel?: string;
  onSearch?: (query: string) => void;
  onFilter?: (filters: ActionFilter) => void;
  onNewWorkspace?: () => void;
  onShareBoard?: () => void;
  onNotification?: () => void;
  unreadNotificationsCount: number;
}

const AppHeader: React.FC<AppHeaderProps> = ({
  title = "Workspace",
  newItemLabel = "New Workspace",
  onSearch,
  onFilter,
  onNewWorkspace,
  onShareBoard,
  onNotification,
  unreadNotificationsCount = 0,
}) => {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedWorkspace, setSelectedWorkspace] = useState<{
    id: number;
    name: string;
  } | null>(null);
  const [isOwnerDropdownOpen, setIsOwnerDropdownOpen] = useState(false);
  const [isFilterDrawerOpen, setIsFilterDrawerOpen] = useState(false);
  const [isTrelloImportDialogOpen, setIsTrelloImportDialogOpen] =
    useState(false);
  const [isTrelloAuthenticating, setIsTrelloAuthenticating] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const location = useLocation();
  const [searchParams] = useSearchParams();
  const isBoardPage =
    matchPath(location.pathname, "/board-management") !== null;
  const isDashboardPage = matchPath(location.pathname, "/public") !== null;
  const { data: userWorkspaces, isLoading: workspacesLoading } =
    useGetWorkspacesForCurrentUserQuery(
      {
        page: 0,
        size: MAX_PAGE_SIZE,
      },
      { refetchOnMountOrArgChange: true },
    );
  const { generatePath } = useRealmUrl();

  // Get workspaceId from URL params
  const workspaceId = searchParams.get("workspaceId")
    ? parseInt(searchParams.get("workspaceId")!, 10)
    : undefined;

  // Auto-select workspace from URL params
  useEffect(() => {
    const workspaceId = searchParams.get("workspaceId");

    if (!workspaceId) {
      setSelectedWorkspace(null);
    } else if (workspaceId && userWorkspaces?.content) {
      const workspace = userWorkspaces.content.find(
        (w) => w.id === parseInt(workspaceId),
      );
      if (workspace) {
        setSelectedWorkspace({ id: workspace.id, name: workspace.name });
      }
    }
  }, [userWorkspaces, searchParams]);

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setIsOwnerDropdownOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const query = e.target.value;
    setSearchQuery(query);
    onSearch?.(query);
  };

  const handleWorkspaceSelect = (workspace: { id: number; name: string }) => {
    setSelectedWorkspace(workspace);
    setIsOwnerDropdownOpen(false);
    navigate({
      pathname: generatePath(`/board-management`),
      search: createSearchParams({
        workspaceId: workspace.id.toString(),
      }).toString(),
    });
  };

  const handleSelectInputClick = () => {
    setIsOwnerDropdownOpen(!isOwnerDropdownOpen);
  };

  const handleFilterClick = () => {
    setIsFilterDrawerOpen(true);
  };

  const handleApplyFilters = (filters: ActionFilter) => {
    onFilter?.(filters);
  };

  const handleClearFilters = () => {
    console.log("Filters cleared");
    onFilter?.({}); // Pass empty filters to indicate clearing
  };

  const handleTrelloImportClick = async () => {
    // Check if Trello client.js is loaded
    if (!TrelloService.isTrelloLoaded()) {
      alert(
        t(
          "trello.clientNotLoaded",
          "Trello integration is not available. Please check your configuration.",
        ),
      );
      return;
    }

    // Check if already authenticated
    if (TrelloService.isAuthenticated()) {
      // Show workspace selection dialog directly
      setIsTrelloImportDialogOpen(true);
      return;
    }

    // Authenticate with Trello
    setIsTrelloAuthenticating(true);
    try {
      await TrelloService.authorize();
      // After successful authentication, show workspace selection dialog
      setIsTrelloImportDialogOpen(true);
    } catch (error) {
      console.error("Trello authorization failed:", error);
      alert(
        t(
          "trello.authorizationFailed",
          "Failed to authorize with Trello. Please try again.",
        ),
      );
    } finally {
      setIsTrelloAuthenticating(false);
    }
  };

  const parseUnreadCount = (count: number): string => {
    return count > 99 ? "99+" : String(count);
  };

  return (
    <HeaderContainer as="header">
      <Loader isOpen={workspacesLoading} />
      <HeaderContent>
        {/* Title */}
        <HeaderTitle as="h1">{title}</HeaderTitle>

        {/* Right Section: Search, Filter, and Action Buttons */}
        <RightSection>
          {/* Search and Filter Group */}
          <SearchFilterGroup>
            {/* Conditional: Select for Board Pages, Search for Others */}
            {isBoardPage ? (
              <SelectWrapper ref={dropdownRef}>
                <SelectInput
                  id="workspace"
                  type="text"
                  value={selectedWorkspace?.name || ""}
                  placeholder={t("header.selectWorkspace")}
                  onClick={handleSelectInputClick}
                  readOnly
                />
                <SelectIconWrapper $isOpen={isOwnerDropdownOpen}>
                  <ChevronDownIcon />
                </SelectIconWrapper>
                <DropdownMenu $isOpen={isOwnerDropdownOpen}>
                  {userWorkspaces?.content.map((workspace) => (
                    <DropdownItem
                      key={workspace.id}
                      onClick={() =>
                        handleWorkspaceSelect({
                          id: workspace.id,
                          name: workspace.name,
                        })
                      }
                    >
                      {workspace.name}
                    </DropdownItem>
                  ))}
                </DropdownMenu>
              </SelectWrapper>
            ) : (
                !isDashboardPage ?
              <SearchContainer>
                <SearchIconWrapper>
                  <SearchIconBox as={SearchIcon} />
                </SearchIconWrapper>
                <SearchInputGroup startElement={<Search />}>
                  <SearchInput
                    placeholder={t("common.search")}
                    name="Search"
                    value={searchQuery}
                    onChange={handleSearchChange}
                  />
                </SearchInputGroup>
              </SearchContainer>
              :<></>
            )}

            {onFilter && (
              <FilterButton
                variant="outline"
                size="sm"
                onClick={handleFilterClick}
                aria-label={t("common.filter")}
              >
                <FilterIconBox as={FilterIcon} />
              </FilterButton>
            )}

            {/* New Item Button */}
            { !isDashboardPage && (
              <NewItemButton onClick={onNewWorkspace}>
                <AddIconBox as={AddIcon} />
                {newItemLabel}
              </NewItemButton>
              )
            }
            {/* Import from Trello Button */}
            {workspaceId && (
              <NewItemButton
                onClick={handleTrelloImportClick}
                disabled={isTrelloAuthenticating}
              >
                <AddIconBox as={AddIcon} />
                {isTrelloAuthenticating
                  ? t("trello.authorizing", "Authorizing...")
                  : t("trello.import", "Import from Trello")}
              </NewItemButton>
            )}

            {(!title?.toLowerCase().includes("workspace")  && !isDashboardPage) && (
              <NewItemButton onClick={onShareBoard}>
                <ShareIconBox as={ShareIcon} />
                {t("header.share")}
              </NewItemButton>
            )}
          </SearchFilterGroup>

          {/* Notification Button */}
          <NotificationButton
            variant="ghost"
            onClick={onNotification}
            aria-label={t("header.notifications")}
          >
            <BellIconBox as={BellIcon} />
            {unreadNotificationsCount > 0 && (
              <NotificationBadge
                aria-label={t("notification.unreadCount", {
                  count: unreadNotificationsCount,
                })}
              >
                {parseUnreadCount(unreadNotificationsCount)}
              </NotificationBadge>
            )}
          </NotificationButton>

          {/* Language Switcher */}
          <LanguageSwitcher />
        </RightSection>
      </HeaderContent>

      {/* Filter Drawer */}
      <FilterDrawer
        isOpen={isFilterDrawerOpen}
        onClose={() => setIsFilterDrawerOpen(false)}
        onApplyFilters={handleApplyFilters}
        onClearFilters={handleClearFilters}
      />

      {/* Trello Import Dialog */}
      {workspaceId && (
        <TrelloImportDialog
          isOpen={isTrelloImportDialogOpen}
          onClose={() => setIsTrelloImportDialogOpen(false)}
          workspaceId={workspaceId}
        />
      )}
    </HeaderContainer>
  );
};

export default AppHeader;
