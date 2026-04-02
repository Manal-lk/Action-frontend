import styled from 'styled-components';

export const DialogOverlay = styled.div`
    position: fixed;
    inset: 0;
    background: var(--chakra-colors-overlay-bg);
    display: flex;
    align-items: center;
    justify-content: center;
    z-index: 1000;
    padding: 24px;
`;

export const DialogContainer = styled.div`
    width: 100%;
    max-width: 600px;
    max-height: 90vh;
    background: var(--chakra-colors-dialog-containerBg);
    border-radius: 16px;
    box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.1),
    0 10px 10px -5px rgba(0, 0, 0, 0.04);
    display: flex;
    flex-direction: column;
    overflow: hidden;
`;

export const DialogContent = styled.div`
    flex: 1;
    overflow-y: auto;
    padding: 32px;

    &::-webkit-scrollbar {
        width: 6px;
    }

    &::-webkit-scrollbar-track {
        background: transparent;
    }

    &::-webkit-scrollbar-thumb {
        background-color: var(--chakra-colors-kanban-columnBorder);
        border-radius: 3px;

        &:hover {
            background-color: var(--chakra-colors-kanban-headerText);
        }
    }
`;

export const DialogHeader = styled.div`
    display: flex;
    flex-direction: column;
    gap: 8px;
    margin-bottom: 32px;
    position: relative;
`;

export const CloseButton = styled.button`
    position: absolute;
    top: -8px;
    right: -8px;
    width: 40px;
    height: 40px;
    border-radius: 50%;
    border: none;
    background: var(--chakra-colors-dialog-closeButtonBg);
    box-shadow: var(--chakra-colors-dialog-closeButtonShadow);
    cursor: pointer;
    display: flex;
    align-items: center;
    justify-content: center;
    transition: all 0.2s ease;

    svg {
        width: 24px;
        height: 24px;
    }

    &:hover {
        box-shadow: var(--chakra-colors-dialog-closeButtonHoverShadow);
        transform: translateY(-2px);
    }

    &:active {
        transform: translateY(0);
    }
`;

export const DialogTitle = styled.h2`
    font-family: Poppins, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
    font-size: 24px;
    font-weight: 600;
    color: var(--chakra-colors-kanban-headerText);
    margin: 0;
    line-height: 1.3;
`;

export const DialogSubtitle = styled.p`
    font-family: Poppins, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
    font-size: 14px;
    font-weight: 400;
    color: var(--chakra-colors-createWorkspace-formSubtitle);
    margin: 0;
    line-height: 1.5;
`;

export const FormFieldsContainer = styled.div`
    display: flex;
    flex-direction: column;
    gap: 24px;
`;

export const FieldWrapper = styled.div`
    display: flex;
    flex-direction: column;
    gap: 8px;
`;

export const FieldLabel = styled.label`
    font-family: Poppins, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
    font-size: 14px;
    font-weight: 500;
    color: var(--chakra-colors-kanban-headerText);
    line-height: 1.4;
`;

export const StyledInput = styled.input`
    width: 100%;
    padding: 12px 16px;
    font-family: Poppins, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
    font-size: 14px;
    font-weight: 400;
    color: var(--chakra-colors-kanban-cardText);
    background: var(--chakra-colors-dialog-containerBg);
    border: 1px solid var(--chakra-colors-kanban-columnBorder);
    border-radius: 10px;
    outline: none;
    transition: all 0.2s ease;

    &::placeholder {
        color: var(--chakra-colors-kanban-cardDescriptionText);
        opacity: 0.6;
    }

    &:focus {
        border-color: var(--chakra-colors-kanban-headerCountText);
        box-shadow: 0 0 0 3px var(--chakra-colors-dialog-focusShadowColor);
    }

    &:disabled {
        background: var(--chakra-colors-kanban-columnPadding);
        cursor: not-allowed;
    }
`;

export const SelectContainer = styled.div`
    position: relative;
    width: 100%;
`;

export const SelectInput = styled.input`
    width: 100%;
    padding: 12px 40px 12px 16px;
    font-family: Poppins, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
    font-size: 14px;
    font-weight: 400;
    color: var(--chakra-colors-kanban-cardText);
    background: var(--chakra-colors-dialog-containerBg);
    border: 1px solid var(--chakra-colors-kanban-columnBorder);
    border-radius: 10px;
    outline: none;
    cursor: pointer;
    transition: all 0.2s ease;

    &::placeholder {
        color: var(--chakra-colors-kanban-cardDescriptionText);
        opacity: 0.6;
    }

    &:focus {
        border-color: var(--chakra-colors-kanban-headerCountText);
        box-shadow: 0 0 0 3px var(--chakra-colors-dialog-focusShadowColor);
    }
`;

export const SelectIconWrapper = styled.div`
    position: absolute;
    right: 16px;
    top: 50%;
    transform: translateY(-50%);
    pointer-events: none;
    display: flex;
    align-items: center;
    justify-content: center;

    svg {
        width: 20px;
        height: 20px;
        color: var(--chakra-colors-kanban-cardDescriptionText);
    }
`;

interface DropdownMenuProps {
    $isOpen: boolean;
}

export const DropdownMenu = styled.div<DropdownMenuProps>`
    position: absolute;
    top: calc(100% + 8px);
    left: 0;
    right: 0;
    background: var(--chakra-colors-dialog-containerBg);
    border: 1px solid var(--chakra-colors-kanban-columnBorder);
    border-radius: 10px;
    box-shadow: 0 4px 8px rgba(0, 0, 0, 0.15);
    max-height: 240px;
    overflow-y: auto;
    z-index: 10;
    display: ${({$isOpen}) => ($isOpen ? 'block' : 'none')};

    &::-webkit-scrollbar {
        width: 6px;
    }

    &::-webkit-scrollbar-track {
        background: transparent;
    }

    &::-webkit-scrollbar-thumb {
        background-color: var(--chakra-colors-kanban-columnBorder);
        border-radius: 3px;

        &:hover {
            background-color: var(--chakra-colors-kanban-headerText);
        }
    }
`;

interface DropdownItemProps {
    $isSelected?: boolean;
}

export const DropdownItem = styled.div<DropdownItemProps>`
    padding: 12px 16px;
    font-family: Poppins, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
    font-size: 14px;
    font-weight: 400;
    color: var(--chakra-colors-kanban-cardText);
    cursor: pointer;
    transition: background-color 0.2s ease;
    background-color: ${({$isSelected}) =>
            $isSelected ? 'var(--chakra-colors-kanban-columnPadding)' : 'transparent'};

    &:hover {
        background-color: var(--chakra-colors-kanban-columnPadding);
    }

    &:first-child {
        border-radius: 10px 10px 0 0;
    }

    &:last-child {
        border-radius: 0 0 10px 10px;
    }
`;

export const StyledTextarea = styled.textarea`
    width: 100%;
    min-height: 100px;
    padding: 12px 16px;
    font-family: Poppins, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
    font-size: 14px;
    font-weight: 400;
    color: var(--chakra-colors-kanban-cardText);
    background: var(--chakra-colors-dialog-containerBg);
    border: 1px solid var(--chakra-colors-kanban-columnBorder);
    border-radius: 10px;
    outline: none;
    resize: vertical;
    transition: all 0.2s ease;

    &::placeholder {
        color: var(--chakra-colors-kanban-cardDescriptionText);
        opacity: 0.6;
    }

    &:focus {
        border-color: var(--chakra-colors-kanban-headerCountText);
        box-shadow: 0 0 0 3px var(--chakra-colors-dialog-focusShadowColor);
    }
`;

export const VisibilityContainer = styled.div`
    display: flex;
    flex-direction: column;
    gap: 12px;
`;

export const VisibilityLabel = styled.div`
    font-family: Poppins, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
    font-size: 14px;
    font-weight: 500;
    color: var(--chakra-colors-kanban-headerText);
    line-height: 1.4;
`;

export const VisibilityOptionsWrapper = styled.div`
    display: flex;
    gap: 12px;
`;

interface VisibilityOptionProps {
    $isSelected: boolean;
}

export const VisibilityOption = styled.button<VisibilityOptionProps>`
    flex: 1;
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 8px;
    padding: 16px 12px;
    background: ${({$isSelected}) =>
            $isSelected
                    ? 'var(--chakra-colors-kanban-headerCountText)'
                    : 'var(--chakra-colors-dialog-containerBg)'};
    border: 1px solid ${({$isSelected}) =>
            $isSelected
                    ? 'var(--chakra-colors-kanban-headerCountText)'
                    : 'var(--chakra-colors-kanban-columnBorder)'};
    border-radius: 10px;
    cursor: pointer;
    transition: all 0.2s ease;

    &:hover {
        border-color: var(--chakra-colors-kanban-headerCountText);
        box-shadow: 0 2px 4px var(--chakra-colors-dialog-focusShadowColor);
    }
`;

export const VisibilityIconWrapper = styled.div<VisibilityOptionProps>`
    width: 32px;
    height: 32px;
    display: flex;
    align-items: center;
    justify-content: center;

    svg {
        width: 24px;
        height: 24px;
        color: ${({$isSelected}) =>
                $isSelected ? 'white' : 'var(--chakra-colors-kanban-headerText)'};
    }
`;

export const VisibilityOptionLabel = styled.span<VisibilityOptionProps>`
    font-family: Poppins, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
    font-size: 12px;
    font-weight: 500;
    color: ${({$isSelected}) =>
            $isSelected ? 'white' : 'var(--chakra-colors-kanban-headerText)'};
    line-height: 1.4;
`;

export const VisibilityHelpText = styled.p`
    font-family: Poppins, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
    font-size: 12px;
    font-weight: 400;
    color: var(--chakra-colors-kanban-cardDescriptionText);
    margin: 0;
    line-height: 1.5;
`;

export const DialogFooter = styled.div`
    padding: 24px 0px 4px;
    display: flex;
    justify-content: flex-end;
`;

export const CreateButton = styled.button`
    padding: 12px 24px;
    font-family: Poppins, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
    font-size: 14px;
    font-weight: 500;
    color: white;
    background: var(--chakra-colors-kanban-headerCountText);
    border: none;
    border-radius: 8px;
    cursor: pointer;
    transition: all 0.2s ease;
    box-shadow: var(--chakra-colors-dialog-closeButtonShadow);

    &:hover:not(:disabled) {
        background: var(--chakra-colors-kanban-plusIconColor);
        box-shadow: 0 4px 8px rgba(91, 69, 255, 0.2);
        transform: translateY(-1px);
    }

    &:active:not(:disabled) {
        transform: translateY(0);
    }

    &:disabled {
        opacity: 0.5;
        cursor: not-allowed;
    }
`;
