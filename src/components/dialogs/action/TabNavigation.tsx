import React from "react";
import { TabButton, TabContainer } from "./UpdateActionDialog.styled";
import {useTranslation} from "react-i18next";

// ===========================
// TYPES & INTERFACES
// ===========================

export type TabType = "checklist" | "files" | "discussion" | "history";

interface TabNavigationProps {
  activeTab: TabType;
  onTabChange: (tab: TabType) => void;
  checklistProgress: string;
  attachmentCount?: number;
  actionId?: string | number;
}

interface TabConfig {
  id: TabType;
  label: string;
  getLabel?: (progress: string) => string;
  getCountLabel: (count: number) => string;
}

// ===========================
// CONSTANTS
// ===========================

const TABS: TabConfig[] = [
  {
    id: "checklist",
    label: "Checklist",
    getLabel: (progress: string) => `Checklist (${progress})`,
    getCountLabel: (_: number) => '',
  },
  { id: "files", label: "Files", getCountLabel: (count: number) => `(${count})` },
  { id: "discussion", label: "Discussion", getCountLabel: (_: number) => '' },
  { id: "history", label: "History", getCountLabel: (_: number) => '' },
];

// ===========================
// MAIN COMPONENT
// ===========================

export const TabNavigation: React.FC<TabNavigationProps> = ({
  activeTab,
  onTabChange,
  checklistProgress,
  attachmentCount = 0,
}) => {

  const { t } = useTranslation();

  return (
    <TabContainer>
      {TABS.map((tab) => (
        <TabButton
          key={tab.id}
          active={activeTab === tab.id}
          onClick={() => onTabChange(tab.id)}
        >
          {tab.getLabel ?
              tab.getLabel(checklistProgress) :
              `${t(`action.tabs.${tab.id}`, tab.label)} ${tab.getCountLabel(attachmentCount)}`}
        </TabButton>
      ))}
    </TabContainer>
  );
};
