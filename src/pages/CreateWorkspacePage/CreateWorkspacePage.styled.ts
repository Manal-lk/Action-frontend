import styled from 'styled-components';

export const PageContainer = styled.div`
    display: flex;
    width: 100vw;
    height: 100vh;
    background: var(--chakra-colors-createWorkspace-pageBg);
`;

export const LeftSection = styled.div`
    flex: 0 0 50%;
    height: 100vh;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: flex-start;
    padding: 24px;
    background: var(--chakra-colors-createWorkspace-leftSectionBg);
    overflow-y: auto;
`;

export const RightSection = styled.div`
    flex: 0 0 50%;
    height: 100vh;
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 24px;
    background: var(--chakra-colors-createWorkspace-rightSectionBg);
    overflow-y: auto;
`;

export const LogoContainer = styled.div`
    display: flex;
    align-items: center;
    padding: 1.5% 5% 1.5% 4%;
    width: 100%;
    height: auto;
    min-height: 101px;
`;

export const LogoWrapper = styled.div`
    display: flex;
    align-items: center;
    gap: 14px;
    width: auto;
    flex: 1;
`;

export const LogoIconWrapper = styled.div`
    width: 4%;
    height: auto;
    aspect-ratio: 42 / 43;
    flex-shrink: 0;
    min-width: 40px;
`;

export const LogoTextWrapper = styled.div`
    display: flex;
    flex-direction: column;
`;

export const LogoTitle = styled.span`
    font-family: 'Poppins', sans-serif;
    font-weight: 600;
    font-size: clamp(18px, 4vw, 24px);
    line-height: 1.01;
    color: var(--chakra-colors-createWorkspace-logoTitleColor);
`;

export const LogoSubtitle = styled.span`
    font-family: 'Poppins', sans-serif;
    font-weight: 500;
    font-size: clamp(14px, 3vw, 18px);
    line-height: 1.09;
    letter-spacing: clamp(3px, 1vw, 5px);
    text-transform: uppercase;
    color: var(--chakra-colors-createWorkspace-logoSubtitleColor);
`;

export const IllustrationContainer = styled.div`
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 40px;
    width: 85%;
    max-width: 450px;
    margin: auto 0;
`;


export const IllustrationWrapper = styled.div`
    position: relative;
    width: 100%;
    aspect-ratio: 425 / 318;
`;

export const IllustrationImage = styled.img`
    width: 100%;
    height: 100%;
    object-fit: contain;
`;

export const IllustrationTagline = styled.p`
    font-family: 'Poppins', sans-serif;
    font-weight: 300;
    font-size: clamp(14px, 2vw, 16px);
    line-height: 1.22;
    letter-spacing: -0.0762px;
    text-align: center;
    color: var(--chakra-colors-createWorkspace-illustrationTagline);
    width: 100%;
`;

export const ModalContainer = styled.div`
    position: relative;
    width: 95%;
    max-width: 800px;
    height: calc(100vh - 48px);
    max-height: 850px;
    aspect-ratio: 654 / 717;
`;

export const ModalBackgroundOuter = styled.div`
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background: var(--chakra-colors-createWorkspace-modalBgOuter);
    border: 1px solid var(--chakra-colors-createWorkspace-modalBorder);
    border-radius: 36px;
    box-shadow: var(--chakra-colors-createWorkspace-modalShadow);
`;

export const ModalBackgroundMiddle = styled.div`
    position: absolute;
    top: 0.5%;
    left: 0.5%;
    width: calc(100% - 1%);
    height: calc(100% - 1%);
    background: var(--chakra-colors-createWorkspace-modalBgMiddle);
    border: 1px solid var(--chakra-colors-createWorkspace-modalBorder);
    border-radius: 4%;
`;

export const ModalBackgroundInner = styled.div`
    position: absolute;
    top: 1.7%;
    left: 2%;
    width: calc(100% - 4%);
    height: calc(100% - 3.4%);
    background: var(--chakra-colors-createWorkspace-modalBgInner);
    border: 1px solid var(--chakra-colors-createWorkspace-modalBorder);
    border-radius: 2.5%;
`;

export const ModalContent = styled.div`
    position: absolute;
    top: 20%;
    left: 15%;
    display: flex;
    flex-direction: column;
    gap: 40px;
    width: 70%;
    max-width: 550px;
`;

export const FormHeader = styled.div`
    position: relative;
    width: 100%;
`;

export const TitleWrapper = styled.div`
    display: flex;
    flex-direction: column;
    gap: 4px;
    width: 100%;
    position: relative;
`;

export const FormTitle = styled.h1`
    font-weight: 600;
    font-size: clamp(20px, 3.5vw, 28px);
    line-height: 1.2;
    letter-spacing: -0.01em;
    color: var(--chakra-colors-createWorkspace-formTitle);
    margin: 0;
`;

export const FormSubtitle = styled.p`
    font-weight: 400;
    font-size: clamp(14px, 2vw, 16px);
    line-height: 1.25;
    letter-spacing: -0.01em;
    color: var(--chakra-colors-createWorkspace-formSubtitle);
    margin: 0;
`;

export const FormFieldsContainer = styled.div`
    display: flex;
    flex-direction: column;
    gap: 20px;
    width: 100%;
`;

export const FieldWrapper = styled.div`
    display: flex;
    flex-direction: column;
    width: 100%;
`;

export const FieldLabel = styled.label`
    font-family: 'Poppins', sans-serif;
    font-weight: 500;
    font-size: clamp(11px, 1.5vw, 13px);
    line-height: 1.5;
    color: var(--chakra-colors-createWorkspace-formLabel);
    margin-bottom: 0.3em;
`;

export const TextInput = styled.input`
    width: 100%;
    height: 3em;
    padding: 0.8em 1em;
    background: var(--chakra-colors-createWorkspace-inputBg);
    border: 1px solid var(--chakra-colors-createWorkspace-inputBorder);
    border-radius: 0.7em;
    font-family: 'Poppins', sans-serif;
    font-weight: 400;
    font-size: clamp(13px, 1.5vw, 14px);
    line-height: 1.4;
    letter-spacing: -0.01em;
    color: var(--chakra-colors-createWorkspace-inputText);
    outline: none;
    transition: border-color 0.2s ease;

    &::placeholder {
        color: var(--chakra-colors-createWorkspace-inputPlaceholder);
    }

    &:focus {
        border-color: var(--chakra-colors-createWorkspace-inputBorderFocus);
    }
`;

export const SelectWrapper = styled.div`
    position: relative;
    width: 100%;
`;

export const SelectInputWrapper = styled.div`
    position: relative;
    width: 100%;
`;

export const SelectInput = styled.input`
    width: 100%;
    height: 3em;
    padding: 0.8em 1em;
    padding-right: 3.2em;
    background: var(--chakra-colors-createWorkspace-inputBg);
    border: 1px solid var(--chakra-colors-createWorkspace-inputBorder);
    border-radius: 0.7em;
    font-family: 'Poppins', sans-serif;
    font-weight: 400;
    font-size: clamp(13px, 1.5vw, 14px);
    line-height: 1.4;
    letter-spacing: -0.01em;
    color: var(--chakra-colors-createWorkspace-inputText);
    outline: none;
    cursor: pointer;
    user-select: none;
    transition: border-color 0.2s ease;

    &::placeholder {
        color: var(--chakra-colors-createWorkspace-inputPlaceholder);
    }

    &:focus {
        border-color: var(--chakra-colors-createWorkspace-inputBorderFocus);
    }
`;

export const SelectIconWrapper = styled.div`
    position: absolute;
    right: 1em;
    top: 50%;
    transform: translateY(-50%);
    width: 1.5em;
    height: 1.5em;
    display: flex;
    align-items: center;
    justify-content: center;
    pointer-events: none;
    color: var(--chakra-colors-createWorkspace-dropdownIconColor);

    svg {
        width: 100%;
        height: 100%;
    }
`;

export const DropdownMenu = styled.div<{ $isOpen: boolean }>`
    position: absolute;
    top: calc(100% + 4px);
    left: 0;
    width: 100%;
    max-height: 200px;
    overflow-y: auto;
    background: var(--chakra-colors-createWorkspace-inputBg);
    border: 1px solid var(--chakra-colors-createWorkspace-inputBorder);
    border-radius: 0.7em;
    box-shadow: 0px 4px 12px rgba(0, 0, 0, 0.1);
    z-index: 10;
    display: ${(props) => (props.$isOpen ? 'block' : 'none')};
`;

export const DropdownItem = styled.div`
    padding: 0.7em 1em;
    font-family: 'Poppins', sans-serif;
    font-weight: 400;
    font-size: clamp(13px, 1.5vw, 14px);
    color: var(--chakra-colors-createWorkspace-inputText);
    cursor: pointer;
    transition: background-color 0.2s ease;

    &:hover {
        background: var(--chakra-colors-createWorkspace-inputBorder);
    }

    &:first-child {
        border-radius: 0.7em 0.7em 0 0;
    }

    &:last-child {
        border-radius: 0 0 0.7em 0.7em;
    }
`;

export const TextArea = styled.textarea`
    width: 100%;
    height: 7.5em;
    padding: 0.8em 1em;
    background: var(--chakra-colors-createWorkspace-inputBg);
    border: 1px solid var(--chakra-colors-createWorkspace-inputBorder);
    border-radius: 0.7em;
    font-family: 'Poppins', sans-serif;
    font-weight: 400;
    font-size: clamp(13px, 1.5vw, 14px);
    line-height: 1.5;
    letter-spacing: -0.01em;
    color: var(--chakra-colors-createWorkspace-inputText);
    outline: none;
    resize: none;
    transition: border-color 0.2s ease;

    &::placeholder {
        color: var(--chakra-colors-createWorkspace-inputPlaceholder);
    }

    &:focus {
        border-color: var(--chakra-colors-createWorkspace-inputBorderFocus);
    }
`;

export const VisibilityContainer = styled.div`
    display: flex;
    flex-direction: column;
    gap: 1em;
    width: 100%;
`;

export const VisibilityFieldWrapper = styled.div`
    display: flex;
    flex-direction: column;
    gap: 1em;
    width: 100%;
`;

export const VisibilityLabel = styled.label`
    font-family: 'Poppins', sans-serif;
    font-weight: 500;
    font-size: clamp(11px, 1.5vw, 13px);
    line-height: 1.5;
    color: var(--chakra-colors-createWorkspace-formLabel);
    height: auto;
`;

export const VisibilityOptionsWrapper = styled.div`
    display: flex;
    gap: 1.2em;
    width: 100%;
    height: 5em;
`;

export const VisibilityOption = styled.button<{ $isSelected: boolean }>`
    flex: 1;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: flex-start;
    padding-top: 1em;
    height: 100%;
    background: var(--chakra-colors-createWorkspace-visibilityOptionBg);
    border: 1px solid ${(props) => 
        props.$isSelected 
            ? 'var(--chakra-colors-createWorkspace-visibilityOptionBorderActive)' 
            : 'var(--chakra-colors-createWorkspace-visibilityOptionBorder)'
    };
    border-radius: 0.7em;
    cursor: pointer;
    transition: border-color 0.2s ease;

    &:hover {
        border-color: var(--chakra-colors-createWorkspace-visibilityOptionBorderActive);
    }
`;

export const VisibilityIconWrapper = styled.div<{ $isSelected: boolean }>`
    width: 1.3em;
    height: 1.3em;
    display: flex;
    align-items: center;
    justify-content: center;
    color: ${(props) => 
        props.$isSelected 
            ? 'var(--chakra-colors-createWorkspace-visibilityIconColor)' 
            : 'var(--chakra-colors-createWorkspace-visibilityIconColorInactive)'
    };

    svg {
        width: 100%;
        height: 100%;
    }
`;

export const VisibilityOptionLabel = styled.span<{ $isSelected: boolean }>`
    font-family: 'Poppins', sans-serif;
    font-weight: 500;
    font-size: clamp(10px, 1.5vw, 12px);
    line-height: 1.5;
    text-align: center;
    margin-top: 0.5em;
    color: ${(props) => 
        props.$isSelected 
            ? 'var(--chakra-colors-createWorkspace-visibilityLabelActive)' 
            : 'var(--chakra-colors-createWorkspace-visibilityLabelInactive)'
    };
`;

export const VisibilityHelpText = styled.p`
    font-family: 'Poppins', sans-serif;
    font-weight: 400;
    font-size: clamp(10px, 1.5vw, 11px);
    line-height: 1.5;
    letter-spacing: 0.0645px;
    color: var(--chakra-colors-createWorkspace-visibilityHelpText);
    margin: 0;
    width: 100%;
`;

export const ButtonContainer = styled.div`
    display: flex;
    align-items: center;
    justify-content: center;
    width: 100%;
    padding-top: 1.5rem;
`;

export const CreateButton = styled.button<{ disabled?: boolean }>`
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 0.6em;
    width: 100%;
    max-width: 550px;
    height: 2.8em;
    padding: 0.7em 1.3em;
    background: ${(props) => 
        props.disabled 
            ? 'var(--chakra-colors-createWorkspace-createButtonDisabledBg)' 
            : 'var(--chakra-colors-createWorkspace-createButtonBg)'
    };
    border: 1px solid ${(props) => 
        props.disabled 
            ? 'var(--chakra-colors-createWorkspace-createButtonDisabledBg)' 
            : 'var(--chakra-colors-createWorkspace-createButtonBorder)'
    };
    border-radius: 8px;
    box-shadow: var(--chakra-colors-createWorkspace-createButtonShadow);
    cursor: ${(props) => (props.disabled ? 'not-allowed' : 'pointer')};
    transition: background-color 0.2s ease;

    &:hover:not(:disabled) {
        background: var(--chakra-colors-createWorkspace-createButtonBgHover);
    }
`;

export const ButtonText = styled.span<{ disabled?: boolean }>`
    font-weight: 500;
    font-size: clamp(13px, 1.5vw, 14px);
    line-height: 1.4;
    letter-spacing: -0.01em;
    color: ${(props) => 
        props.disabled 
            ? 'white' 
            : 'var(--chakra-colors-createWorkspace-createButtonText)'
    };
`;

export const ButtonIconWrapper = styled.div`
    width: 1.2em;
    height: 1.2em;
    display: flex;
    align-items: center;
    justify-content: center;
    color: inherit;

    svg {
        width: 100%;
        height: 100%;
    }
`;

export const CloseButtonWrapper = styled.button`
    position: absolute;
    right: 0;
    top: 0;
    width: 1.5em;
    height: 1.5em;
    background: transparent;
    border: none;
    cursor: pointer;
    padding: 0;
    display: flex;
    align-items: center;
    justify-content: center;
    color: var(--chakra-colors-createWorkspace-closeIconColor);
    transition: color 0.2s ease;

    &:hover {
        color: var(--chakra-colors-createWorkspace-closeIconColorHover);
    }

    svg {
        width: 100%;
        height: 100%;
    }
`;
