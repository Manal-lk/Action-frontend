import React, {useEffect, useRef, useState} from "react";
import {ChecklistHeader, ChecklistTitleInput, FieldLabel} from "components/dialogs/CreateActionDialog.styled.ts";
import type {ActionForm, Checklist} from "types/kanban.type.ts";
import {type Control, useFieldArray} from "react-hook-form";

interface EditableChecklistNameProps {
    checklist: Checklist;
    checklistIndex: number;
    control: Control<ActionForm, any, ActionForm>
}


export const EditableChecklistName: React.FC<EditableChecklistNameProps> = ({
    checklist,
    checklistIndex,
    control,
}) => {

    const [editValue, setEditValue] = useState<string | null>(null);
    const [isEditing, setIsEditing] = useState(false);
    const checklistTitleInputRef = useRef<HTMLInputElement>(null);

    const { update } = useFieldArray({
        control,
        name: "checkLists",
    });

    useEffect(() => {
        if (isEditing && checklistTitleInputRef.current) {
            checklistTitleInputRef.current.focus();
            checklistTitleInputRef.current.select();
        }
    }, [isEditing]);

    return (
        <ChecklistHeader>
            {isEditing ? (
                <ChecklistTitleInput
                    ref={checklistTitleInputRef}
                    type="text"
                    value={editValue || ""}
                    onChange={(e) => {
                        setEditValue(e.target.value)
                    }}
                    onBlur={() => {
                        update(checklistIndex, {
                            ...checklist,
                            title: editValue || "",
                        });
                        setEditValue(null)
                        setIsEditing(false);
                    }}
                    onKeyDown={(event: any) => {
                        if (event.key === "Enter") {
                            update(checklistIndex, {
                                ...checklist,
                                title: editValue || "",
                            });
                            setEditValue(null);
                            setIsEditing(false);
                        } else if (event.key === "Escape") {
                            setEditValue(null)
                            setIsEditing(false);
                        }
                    }}
                />
            ) : (
                <FieldLabel
                    onClick={() => {
                        setEditValue(checklist.title)
                        setIsEditing(true)
                    }}
                >
                    {editValue || checklist.title}
                </FieldLabel>
            )}
        </ChecklistHeader>
    )
}