import React from "react";
import {StyledChecklistItems} from "components/dialogs/CreateActionDialog.styled.ts";
import type {ActionForm} from "types/kanban.type.ts";
import {type Control, useFieldArray, useWatch} from "react-hook-form";
import {ChecklistItem} from "components/kanban/ChecklistItem.tsx";

interface ChecklistItemsProps {
    checklistIndex: number;
    control: Control<ActionForm, any, ActionForm>;
}

export const ChecklistItems: React.FC<ChecklistItemsProps> = ({
    checklistIndex,
    control,
}) => {

    const {update} = useFieldArray({
        control,
        name: `checkLists`
    })

    const checklists = useWatch({
        control,
        name: `checkLists`
    })

    return (
        <StyledChecklistItems>
            {checklists?.[checklistIndex].items.map((item, itemIndex) => (
                <ChecklistItem
                    key={`${item.description}-${itemIndex}`}
                    item={item}
                    index={itemIndex}
                    onCheckItem={(checked) => {
                        const newChecklist = {
                            ...checklists[checklistIndex],
                        }
                        newChecklist.items[itemIndex] = {
                            ...newChecklist.items[itemIndex],
                            checked: checked,
                        }

                        update(checklistIndex, newChecklist)
                    }}
                    onDeleteItem={() => {
                        const newChecklist = {
                            ...checklists[checklistIndex],
                        }
                        newChecklist.items.splice(itemIndex, 1)

                        update(checklistIndex, newChecklist)
                    }}
                    onItemTitleChange={(title) => {
                        const newChecklist = {
                            ...checklists[checklistIndex],
                        }
                        newChecklist.items[itemIndex] = {
                            ...newChecklist.items[itemIndex],
                            description: title,
                        }

                        update(checklistIndex, newChecklist)
                    }}
                />
            ))}
        </StyledChecklistItems>
    )
}