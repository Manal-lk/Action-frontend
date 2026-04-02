import React from "react";
import { ChecklistHeader, ChecklistTitleInput, FieldLabel } from "components/dialogs/CreateActionDialog.styled.ts";
import type { Checklist } from "types/kanban.type.ts";
import RemoveIcon from "@/assets/icons/remove.svg?react";
import { chakra } from "@chakra-ui/react";

// ===========================
// STYLED COMPONENTS
// ===========================

const DeleteButton = chakra("button", {
  base: {
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    p: "4px",
    flexShrink: 0,
    cursor: "pointer",
    border: "none",
    background: "none",
    color: "createAction.closeIcon",
    transition: "color 0.2s ease",
    
    "& svg": {
      w: "14px",
      h: "14px",
    },
    
    _hover: {
      color: "createAction.closeIconHover",
    },
  },
});

// ===========================
// EDITABLE CHECKLIST NAME
// ===========================

interface EditableChecklistNameProps {
  checklist: Checklist;
  onUpdate: (updatedChecklist: Checklist) => void;
  onDelete?: () => void;
}

export const EditableChecklistName: React.FC<EditableChecklistNameProps> = ({
  checklist,
  onUpdate,
  onDelete,
}) => {
  const [editValue, setEditValue] = React.useState<string | null>(null);
  const [isEditing, setIsEditing] = React.useState(false);
  const checklistTitleInputRef = React.useRef<HTMLInputElement>(null);

  React.useEffect(() => {
    if (isEditing && checklistTitleInputRef.current) {
      checklistTitleInputRef.current.focus();
      checklistTitleInputRef.current.select();
    }
  }, [isEditing]);

  const handleSave = () => {
    onUpdate({
      ...checklist,
      title: editValue || "",
    });
    setEditValue(null);
    setIsEditing(false);
  };

  return (
    <ChecklistHeader>
      {isEditing ? (
        <ChecklistTitleInput
          ref={checklistTitleInputRef}
          type="text"
          value={editValue || ""}
          onChange={(e) => setEditValue(e.target.value)}
          onBlur={handleSave}
          onKeyDown={(event: any) => {
            if (event.key === "Enter") {
              handleSave();
            } else if (event.key === "Escape") {
              setEditValue(null);
              setIsEditing(false);
            }
          }}
        />
      ) : (
        <FieldLabel
          onClick={() => {
            setEditValue(checklist.title);
            setIsEditing(true);
          }}
        >
          {checklist.title}
        </FieldLabel>
      )}
      {onDelete && (
        <DeleteButton onClick={onDelete} type="button" aria-label="Delete checklist">
          <RemoveIcon />
        </DeleteButton>
      )}
    </ChecklistHeader>
  );
};
