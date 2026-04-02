import React from "react";
import { useTranslation } from "react-i18next";
import PlusIcon from "@/assets/icons/plus.svg?react";
import { AddItemButton, ChecklistWrapper } from "../CreateActionDialog.styled";
import { EditableChecklistName, ChecklistItems, ChecklistScrollContainer } from ".";
import type { Checklist } from "@/types/kanban.type";

// ===========================
// TYPES & INTERFACES
// ===========================

interface ChecklistTabContentProps {
  checklists: Checklist[];
  onAddChecklist: () => void;
  onAddChecklistItem: (checklistIndex: number) => void;
  onDeleteChecklist: (checklistIndex: number) => void;
  onUpdateChecklist: (checklistIndex: number, updatedChecklist: Checklist) => void;
}

// ===========================
// MAIN COMPONENT
// ===========================

export const ChecklistTabContent: React.FC<ChecklistTabContentProps> = ({
  checklists,
  onAddChecklist,
  onAddChecklistItem,
  onDeleteChecklist,
  onUpdateChecklist,
}) => {
  const { t } = useTranslation();

  return (
    <div style={{ marginTop: "12px" }}>
      <AddItemButton type="button" onClick={onAddChecklist}>
        <PlusIcon />
        {t("action.checklist.addChecklist")}
      </AddItemButton>
      <ChecklistScrollContainer>
        <ChecklistWrapper>
          {checklists.map((checklist, checklistIndex) => (
            <ChecklistWrapper key={`${checklist.title}-${checklistIndex}`}>
              <EditableChecklistName
                checklist={checklist}
                onUpdate={(updatedChecklist) =>
                  onUpdateChecklist(checklistIndex, updatedChecklist)
                }
                onDelete={() => onDeleteChecklist(checklistIndex)}
              />
              <AddItemButton
                type="button"
                onClick={() => onAddChecklistItem(checklistIndex)}
              >
                <PlusIcon />
                {t("action.checklist.addItem")}
              </AddItemButton>
              <ChecklistItems
                checklist={checklist}
                onUpdate={(updatedChecklist) =>
                  onUpdateChecklist(checklistIndex, updatedChecklist)
                }
              />
            </ChecklistWrapper>
          ))}
        </ChecklistWrapper>
      </ChecklistScrollContainer>
    </div>
  );
};
