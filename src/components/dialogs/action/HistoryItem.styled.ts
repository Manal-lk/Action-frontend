import styled from "styled-components";

export const HistoryItemWrapper = styled.div`
  display: flex;
  gap: 15px;
  width: 100%;
  align-items: flex-start;
`;

export const AvatarContainer = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  flex-shrink: 0;
`;

export const Avatar = styled.div<{ $bgColor?: string }>`
  min-width: 40px;
  width: 40px;
  height: 40px;
  border-radius: 50%;
  background: #eeebff;
  border: 1.18px solid #5b45ff;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 1.18px;
  flex-shrink: 0;
`;

export const AvatarInner = styled.div<{ $bgColor?: string }>`
  width: 100%;
  height: 100%;
  border-radius: 50%;
  background-color: ${(props) => props.$bgColor || "#5B45FF"};
  display: flex;
  align-items: center;
  justify-content: center;
`;

export const AvatarText = styled.span`
  color: #ffffff;
  font-size: 10px;
  font-weight: 600;
  text-transform: uppercase;
  user-select: none;
  font-family: "Poppins", sans-serif;
`;

export const HistoryCard = styled.div<{ $isCreation?: boolean }>`
  flex: 1;
  background: ${(props) => (props.$isCreation ? "#FFFFFF" : "#F4F4FA")};
  border: 1.18px solid ${(props) => (props.$isCreation ? "#E6E6F2" : "#F4F4FA")};
  border-radius: 10px;
  padding: 16px;
  display: flex;
  flex-direction: column;
  gap: 8px;
`;

export const HistoryContent = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  gap: 12px;
`;

export const HistoryLeftContent = styled.div`
  display: flex;
  flex-direction: column;
  gap: 4px;
  flex: 1;
  min-width: 0;
`;

export const HistoryRightContent = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;
  flex-shrink: 0;
`;

export const UserName = styled.div`
  font-family: "Poppins", sans-serif;
  font-size: 13px;
  font-weight: 600;
  line-height: 19.5px;
  color: #121271;
  display: flex;
  align-items: center;
  gap: 8px;
`;

export const ActionText = styled.div`
  font-family: "Poppins", sans-serif;
  font-size: 12px;
  line-height: 18px;
  color: #6f6fb6;
`;

export const Timestamp = styled.div`
  font-family: "Poppins", sans-serif;
  font-size: 11px;
  line-height: 16.5px;
  color: #c7c7e3;
  white-space: nowrap;
`;

export const MenuButton = styled.button`
  width: 20px;
  height: 20px;
  border: none;
  background: transparent;
  cursor: pointer;
  padding: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  opacity: 0.6;
  transition: opacity 0.2s;

  &:hover {
    opacity: 1;
  }

  svg {
    width: 16px;
    height: 16px;
    color: #6f6fb6;
  }
`;

export const TagsContainer = styled.div`
  display: flex;
  gap: 8px;
  flex-wrap: wrap;
`;

export const Tag = styled.div`
  background: #f4f4fa;
  border-radius: 6px;
  padding: 4px 8px;
  font-family: "Poppins", sans-serif;
  font-size: 10px;
  font-weight: 500;
  line-height: 15px;
  color: #6f6fb6;
`;

export const BulkUpdateBadge = styled.div`
  background: #fff7e6;
  border: 1px solid #ea965e;
  border-radius: 4px;
  padding: 1px 7px;
  font-family: "Poppins", sans-serif;
  font-size: 10px;
  font-weight: 500;
  line-height: 15px;
  color: #ea965e;
`;
