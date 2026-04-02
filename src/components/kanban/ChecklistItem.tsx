import React, {useEffect, useRef, useState} from "react";
import {
    ChecklistItemText,
    ChecklistItemTextInput,
    ChecklistRequiredAsterisk,
    DeleteItemButton,
    StyledChecklistItem,
    StyledCheckmark
} from "components/dialogs/CreateActionDialog.styled.ts";
import CloseIcon from '@/assets/icons/action-close.svg?react';
import type {IChecklistItem} from "types/kanban.type.ts";

interface ChecklistItemProps {
    item: IChecklistItem;
    index: number;
    onItemTitleChange: (newTitle: string) => void;
    onCheckItem: (checked: boolean) => void;
    onDeleteItem: () => void;
}

const renderChecklistText = (text: string) => {
    const trimmed = text.trim();
    if (trimmed.endsWith('*')) {
        const baseText = trimmed.slice(0, -1).trimEnd();
        return (
            <>
                {baseText}{' '}
                <ChecklistRequiredAsterisk>*</ChecklistRequiredAsterisk>
            </>
        );
    }
    return text;
};

export const ChecklistItem: React.FC<ChecklistItemProps> = ({
    item,
    index,
    onCheckItem,
    onDeleteItem,
    onItemTitleChange,
}) => {

    const [isEditingItemTitle, setIsEditingItemTitle] = useState(false);
    const [editValue, setEditValue] = useState('');
    const itemTitleInputRef = useRef<HTMLInputElement>(null);

    useEffect(() => {
        if (isEditingItemTitle && itemTitleInputRef.current) {
            itemTitleInputRef.current.focus();
            itemTitleInputRef.current.select();
        }
    }, [isEditingItemTitle]);

    return (
        <StyledChecklistItem key={`${item.description}-${index}`} $completed={item.checked}>
            <StyledCheckmark
                checked={item.checked}
                onClick={() => {
                    onCheckItem(!item.checked)}}
                size="sm"
            />
            {isEditingItemTitle ?
                <ChecklistItemTextInput
                    ref={itemTitleInputRef}
                    $completed={item.checked}
                    type="text"
                    value={editValue}
                    onChange={(e) => setEditValue(e.target.value)}
                    onBlur={() => {
                        onItemTitleChange(editValue || '');
                    }}
                    onKeyDown={(event: any) => {
                        if (event.key === 'Enter') {
                            onItemTitleChange(editValue || '');
                            setIsEditingItemTitle(false)
                            setEditValue('')
                        } else if (event.key === 'Escape') {
                            setEditValue(item.description);
                            setIsEditingItemTitle(false);
                        }
                    }}
                /> :
                <ChecklistItemText
                    $completed={item.checked}
                    onClick={() => {
                        setEditValue(item.description)
                        setIsEditingItemTitle(true);
                    }}
                >
                    {editValue || renderChecklistText(item.description)}
                </ChecklistItemText>
            }
            <DeleteItemButton type="button" onClick={() => onDeleteItem()}>
                <CloseIcon/>
            </DeleteItemButton>
        </StyledChecklistItem>
    )
}