import React from "react";
import { StyledChecklistItems } from "components/dialogs/CreateActionDialog.styled.ts";
import { ChecklistItem } from "components/kanban/ChecklistItem.tsx";
import type { Checklist } from "types/kanban.type.ts";

// ===========================
// CHECKLIST ITEMS
// ===========================

interface ChecklistItemsProps {
  checklist: Checklist;
  onUpdate: (updatedChecklist: Checklist) => void;
}

export const ChecklistItems: React.FC<ChecklistItemsProps> = ({
  checklist,
  onUpdate,
}) => {
  return (
    <StyledChecklistItems>
      {checklist.items.map((item, itemIndex) => (
        <ChecklistItem
          key={`${item.description}-${itemIndex}`}
          item={item}
          index={itemIndex}
          onCheckItem={(checked) => {
            const newChecklist = {
              ...checklist,
              items: checklist.items.map((it, idx) =>
                idx === itemIndex ? { ...it, checked } : it
              ),
            };
            onUpdate(newChecklist);
          }}
          onDeleteItem={() => {
            const newChecklist = {
              ...checklist,
              items: checklist.items.filter((_, idx) => idx !== itemIndex),
            };
            onUpdate(newChecklist);
          }}
          onItemTitleChange={(title) => {
            const newChecklist = {
              ...checklist,
              items: checklist.items.map((it, idx) =>
                idx === itemIndex ? { ...it, description: title } : it
              ),
            };
            onUpdate(newChecklist);
          }}
        />
      ))}
    </StyledChecklistItems>
  );
};
