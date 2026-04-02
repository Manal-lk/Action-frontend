import React, { useEffect, useRef } from 'react';
import EditIcon from '@/assets/icons/edit.svg?react';
import DeleteIcon from '@/assets/icons/delete.svg?react';
import {
  MenuContainer,
  MenuItem,
  MenuItemIcon,
  MenuItemText,
  MenuDivider,
} from './ContextMenu.styled';

export interface ContextMenuAction {
  id: string;
  label: string;
  icon?: React.FC<React.SVGProps<SVGSVGElement>>;
  variant?: 'default' | 'danger';
  onClick: () => void;
}

interface ContextMenuProps {
  isOpen: boolean;
  onClose: () => void;
  actions: ContextMenuAction[];
  anchorEl?: HTMLElement | null;
}

export const ContextMenu: React.FC<ContextMenuProps> = ({
  isOpen,
  onClose,
  actions,
  anchorEl,
}) => {
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        menuRef.current &&
        !menuRef.current.contains(event.target as Node) &&
        anchorEl &&
        !anchorEl.contains(event.target as Node)
      ) {
        onClose();
      }
    };

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside);
      document.addEventListener('keydown', handleEscape);
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleEscape);
    };
  }, [isOpen, onClose, anchorEl]);

  if (!isOpen || !anchorEl) return null;

  const rect = anchorEl.getBoundingClientRect();
  const menuStyle: React.CSSProperties = {
    position: 'fixed',
    top: `${rect.bottom + 8}px`,
    right: `${window.innerWidth - rect.right}px`,
  };

  return (
    <MenuContainer ref={menuRef} style={menuStyle}>
      {actions.map((action, index) => (
        <React.Fragment key={action.id}>
          <MenuItem
            $variant={action.variant || 'default'}
            onClick={() => {
              action.onClick();
              onClose();
            }}
          >
            {action.icon && (
              <MenuItemIcon as={action.icon} $variant={action.variant || 'default'} />
            )}
            <MenuItemText $variant={action.variant || 'default'}>
              {action.label}
            </MenuItemText>
          </MenuItem>
          {index < actions.length - 1 && action.variant === 'default' && actions[index + 1]?.variant === 'danger' && (
            <MenuDivider />
          )}
        </React.Fragment>
      ))}
    </MenuContainer>
  );
};

export default ContextMenu;
