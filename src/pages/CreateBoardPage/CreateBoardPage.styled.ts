import styled from "styled-components";

export const PageContainer = styled.div`
  display: flex;
  width: 100vw;
  height: 100vh;
  overflow: hidden;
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
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 24px; 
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
    top: 8%;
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
  align-items: flex-start;
  width: 100%;
  position: relative;
`;

export const CloseButtonWrapper = styled.button`
  position: absolute;
  right: 0;
  top: 0;
  background: none;
  border: none;
  padding: 0;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  color: var(--chakra-colors-createWorkspace-closButtonColor);
  transition: color 0.2s ease;
  z-index: 10;

  &:hover {
    color: var(--chakra-colors-createWorkspace-closeButtonHoverColor);
  }

  svg {
    width: 24px;
    height: 24px;
    color: currentColor;
  }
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
  height: 40px;
  padding: 8px 12px;
  font-family: "Poppins", sans-serif;
  font-size: 14px;
  font-weight: 400;
  color: #6f6fb6;
  background-color: white;
  border: 1px solid #e6e6f2;
  border-radius: 10px;
  outline: none;
  transition: border-color 0.2s ease, background-color 0.2s ease;

  &::placeholder {
    color: #c7c7e3;
  }

  &:focus {
    border-color: #5b45ff;
    background-color: white;
  }

  &:hover {
    border-color: #d4d4e6;
  }
`;

export const SelectWrapper = styled.div`
  position: relative;
  width: 100%;
  display: flex;
  align-items: center;
`;

export const SelectInputContainer = styled.div`
  position: relative;
  width: 100%;
  display: flex;
  align-items: center;
  height: 40px;
  padding: 8px 14px;
  padding-right: 40px;
  font-family: "Poppins", sans-serif;
  font-size: 14px;
  font-weight: 400;
  color: #6f6fb6;
  background-color: white;
  border: 1px solid #e6e6f2;
  border-radius: 10px;
  outline: none;
  cursor: pointer;
  user-select: none;
  transition: border-color 0.2s ease, background-color 0.2s ease;
  gap: 12px;
  flex-wrap: wrap;

  &:hover {
    border-color: #d4d4e6;
  }

  &:focus-within {
    border-color: #5b45ff;
    background-color: white;
  }
`;

export const SelectInput = styled.input`
  width: 100%;
  height: 40px;
  padding: 8px 14px;
  padding-right: 40px;
  font-family: "Poppins", sans-serif;
  font-size: 14px;
  font-weight: 400;
  color: #6f6fb6;
  background-color: white;
  border: 1px solid #e6e6f2;
  border-radius: 10px;
  outline: none;
  cursor: pointer;
  user-select: none;
  transition: border-color 0.2s ease, background-color 0.2s ease;

  &::placeholder {
    color: #c7c7e3;
  }

  &:focus {
    border-color: #5b45ff;
    background-color: white;
  }

  &:hover {
    border-color: #d4d4e6;
  }
`;

export const SelectIconWrapper = styled.div`
  position: absolute;
  right: 1em;
  display: flex;
  align-items: center;
  justify-content: center;
  color: var(--chakra-colors-createWorkspace-selectIconColor);
  pointer-events: none;

  svg {
    width: 1.2em;
    height: 1.2em;
    color: currentColor;
  }
`;

export const DropdownMenu = styled.div<{ $isOpen: boolean }>`
  position: absolute;
  top: calc(100% + 4px);
  left: 0;
  right: 0;
  background-color: white;
  border: 1px solid #e6e6f2;
  border-radius: 10px;
  box-shadow: 0 4px 12px rgba(10, 13, 18, 0.1);
  z-index: 10;
  max-height: 250px;
  overflow-y: auto;
  display: ${(props) => (props.$isOpen ? "block" : "none")};

  &::-webkit-scrollbar {
    width: 6px;
  }

  &::-webkit-scrollbar-track {
    background: transparent;
  }

  &::-webkit-scrollbar-thumb {
    background: #ddd;
    border-radius: 3px;
  }
`;

export const DropdownItem = styled.div`
  padding: 10px 12px;
  font-family: "Poppins", sans-serif;
  font-size: 14px;
  font-weight: 400;
  color: #6f6fb6;
  cursor: pointer;
  transition: background-color 0.2s ease;

  &:hover {
    background-color: #f5f5f8;
  }

  &:first-child {
    border-radius: 10px 10px 0 0;
  }

  &:last-child {
    border-radius: 0 0 10px 10px;
  }
`;

export const TextArea = styled.textarea`
  width: 100%;
  height: 100px;
  padding: 8px 12px;
  font-family: "Poppins", sans-serif;
  font-size: 14px;
  font-weight: 400;
  color: #6f6fb6;
  background-color: white;
  border: 1px solid #e6e6f2;
  border-radius: 10px;
  outline: none;
  resize: vertical;
  transition: border-color 0.2s ease, background-color 0.2s ease;

  &::placeholder {
    color: #c7c7e3;
  }

  &:focus {
    border-color: #5b45ff;
    background-color: white;
  }

  &:hover {
    border-color: #d4d4e6;
  }
`;

export const MemberTagContainer = styled.div`
  display: flex;
  gap: 12px;
  align-items: center;
  width: 100%;
`;

export const MemberTag = styled.div`
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 4px 8px;
  background-color: #eeebff;
  border-radius: 4px;
  flex-shrink: 0;
  font-size: 12px;
  line-height: 18px;
`;

export const MemberTagIcon = styled.div`
  display: flex;
  align-i#5b45ff;
  flex-shrink: 0
  justify-content: center;
  color: var(--chakra-colors-createWorkspace-memberTagIconColor);

  svg {
    width: 14px;
    height: 14px;
    color: currentColor;
  }
`;

export const MemberTagText = styled.span`
  font-family: "Poppins", sans-serif;
  font-size: clamp(11px, 1.3vw, 12px);
  font-weight: 400;
  color: var(--chakra-colors-createWorkspace-memberTagTextColor);
  line-height: 1.2;
`;

export const MemberPlaceholder = styled.span`
  font-family: "Poppins", sans-serif;
  font-size: clamp(13px, 1.5vw, 14px);
  font-weight: 400;
  color: var(--chakra-colors-createWorkspace-inputPlaceholderColor);
`;

export const ButtonContainer = styled.div`
  width: 100%;
  display: flex;
  justify-content: center;
  padding-top: 1.5rem;
  margin-top: auto;
`;

export const CreateButton = styled.button<{ disabled?: boolean }>`
  width: 100%;
  max-width: 550px;
  height: 2.8em;
  border-radius: 8px;
  background-color: ${(props) =>
    props.disabled
      ? "var(--chakra-colors-createWorkspace-createButtonDisabledBg)"
      : "var(--chakra-colors-createWorkspace-createButtonBg)"};
  border: 1px solid ${(props) =>
    props.disabled
      ? "var(--chakra-colors-createWorkspace-createButtonDisabledBg)"
      : "var(--chakra-colors-createWorkspace-createButtonBorder)"};
  color: ${(props) =>
    props.disabled
      ? "var(--chakra-colors-createWorkspace-createButtonDisabledText)"
      : "var(--chakra-colors-createWorkspace-createButtonText)"};
  font-family: "Poppins", sans-serif;
  font-size: clamp(12px, 1.5vw, 14px);
  font-weight: 500;
  cursor: ${(props) => (props.disabled ? "not-allowed" : "pointer")};
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.5em;
  transition: all 0.2s ease;
  box-shadow: var(--chakra-shadows-createWorkspace-createButtonShadow);

  &:hover:not(:disabled) {
    background-color: var(--chakra-colors-createWorkspace-createButtonBgHover);
    border-color: var(--chakra-colors-createWorkspace-createButtonBgHover);
  }

  &:active:not(:disabled) {
    transform: scale(0.98);
  }

  &:disabled {
    opacity: 0.6;
  }
`;

export const ButtonText = styled.span<{ disabled?: boolean }>`
  font-family: "Poppins", sans-serif;
  font-size: 14px;
  font-weight: 500;
  color: ${(props) =>
    props.disabled
      ? "#999999"
      : "#f4f4fa"};
  letter-spacing: -0.14px;
`;

