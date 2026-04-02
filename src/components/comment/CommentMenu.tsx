import React from 'react';
import { useTranslation } from 'react-i18next';
import {
  MenuBackdrop,
  MenuContainer,
  MenuEditButton,
  MenuDeleteButton,
} from './CommentMenu.styled';

export interface CommentMenuProps {
  onEdit: () => void;
  onDelete: () => void;
  onClose: () => void;
  position?: { top: number; right: number };
}

export const CommentMenu: React.FC<CommentMenuProps> = ({
  onEdit,
  onDelete,
  onClose,
  position = { top: 0, right: 0 },
}) => {
  const { t } = useTranslation();
  
  const handleEdit = () => {
    onEdit();
    onClose();
  };

  const handleDelete = () => {
    onDelete();
    onClose();
  };

  return (
    <>
      <MenuBackdrop onClick={onClose} />
      
      <MenuContainer $top={position.top} $right={position.right}>
        <MenuEditButton
          variant="ghost"
          onClick={handleEdit}
        >
          {t('comment.edit', 'Edit')}
        </MenuEditButton>
        <MenuDeleteButton
          variant="ghost"
          onClick={handleDelete}
        >
          {t('comment.delete', 'Delete')}
        </MenuDeleteButton>
      </MenuContainer>
    </>
  );
};
