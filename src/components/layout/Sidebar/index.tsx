import React, { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import LogoIcon from "@/assets/icons/sidebar-logo.svg?react";
import { SIDEBAR_MENU_ITEMS } from "./Constants";
import {
  AvatarFallback,
  AvatarRoot,
  AvatarSection,
  LogoBox,
  LogoWrapper,
  MenuItemButton,
  MenuItemIcon,
  MenuItemsContainer,
  SidebarContainer,
  TopSection,
} from "./Sidebar.styled";
import { useCustomAuth } from "@/providers/auth-provider";
import { createStructuredSelector } from "reselect";
import { makeSelectConnectedUser } from "services/selectors/global";
import { useSelector } from "react-redux";
import { useRealmUrl } from "utils/hooks/useRealmUrl.ts";

interface SidebarProps {
  activeItem?: string;
  onNavigate?: (item: string) => void;
}

const structuredSelector = createStructuredSelector({
  connectedUser: makeSelectConnectedUser,
});
const Sidebar: React.FC<SidebarProps> = ({ activeItem, onNavigate }) => {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const location = useLocation();
  const { connectedUser } = useSelector(structuredSelector);
  const [selectedItem, setSelectedItem] = useState<string>("");
  const { logout } = useCustomAuth();
  const { generatePath } = useRealmUrl();

  // Update selected item based on current URL
  useEffect(() => {
    const currentRoute = SIDEBAR_MENU_ITEMS.find(
        (item) => item.url === location.pathname,
    );
    if (currentRoute) {
      setSelectedItem(currentRoute.id);
    } else if (activeItem) {
      setSelectedItem(activeItem);
    }
  }, [location.pathname, activeItem]);

  const handleNavClick = (item: (typeof SIDEBAR_MENU_ITEMS)[number]) => {
    setSelectedItem(item.id);
    navigate(generatePath(item.url));
    onNavigate?.(item.id);
  };
  const handleLogout = () => {
    logout?.();
  };
  const getInitials = (name: string): string => {
    return name
        .split(" ")
        .map((n) => n[0])
        .join("")
        .toUpperCase()
        .slice(0, 2);
  };
  return (
      <SidebarContainer as="nav" aria-label="Main navigation">
        {/* Top Section: Logo + Menu Items */}
        <TopSection>
          {/* Logo Section */}
          <LogoWrapper>
            <LogoBox as={LogoIcon} />
          </LogoWrapper>

          {/* Menu Items */}
          <MenuItemsContainer>
            {SIDEBAR_MENU_ITEMS.map((item) => {
              const isActive = selectedItem === item.id;
              const IconComponent = item.icon;

              return (
                  <MenuItemButton
                      key={item.id}
                      aria-label={t(item.labelKey)}
                      title={t(item.labelKey)}
                      variant="ghost"
                      size="lg"
                      $isActive={isActive}
                      onClick={() => handleNavClick(item)}
                  >
                    <MenuItemIcon as={IconComponent} $isActive={isActive} />
                  </MenuItemButton>
              );
            })}
          </MenuItemsContainer>
        </TopSection>

        {/* Avatar Section - Positioned at Bottom */}
        <AvatarSection>
          <AvatarRoot size="md">
            <AvatarFallback onClick={handleLogout}>
              {getInitials(connectedUser?.username || "")}
            </AvatarFallback>
          </AvatarRoot>
        </AvatarSection>
      </SidebarContainer>
  );
};


export default Sidebar;
