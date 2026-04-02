import React from "react";
import { useTranslation } from "react-i18next";
import { useGetActionHistoryQuery } from "services/apis/actions.api.ts";
import { HistoryItem } from "./HistoryItem";
import { DiscussionScrollContainer } from "./UpdateActionDialog.styled";

interface HistoryTabContentProps {
  boardId: string;
  actionId?: number;
}

export const HistoryTabContent: React.FC<HistoryTabContentProps> = ({
  boardId,
  actionId,
}) => {
  const { t } = useTranslation();

  // Fetch history data
  const { data: historyData = [], isLoading } = useGetActionHistoryQuery(
    {
      boardId,
      actionId: actionId!,
    },
    {
      skip: !actionId, // Skip query if actionId is not available
      refetchOnMountOrArgChange: true,
    },
  );

  // Show loading state
  if (isLoading) {
    return (
      <div
        style={{
          marginTop: "12px",
          padding: "20px",
          textAlign: "center",
          opacity: 0.5,
        }}
      >
        {t("common.loading", "Loading...")}
      </div>
    );
  }

  // Show empty state if no history
  if (!historyData || historyData.length === 0) {
    return (
      <div
        style={{
          marginTop: "12px",
          padding: "20px",
          textAlign: "center",
          opacity: 0.5,
        }}
      >
        {t("action.history.noHistory", "No history available")}
      </div>
    );
  }

  return (
    <DiscussionScrollContainer>
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          gap: "16px",
        }}
      >
        {historyData.map((historyItem, index) => (
          <HistoryItem
            key={`${historyItem.concernedUser.id}-${index}`}
            details={historyItem.details}
            concernedUser={historyItem.concernedUser}
            timestamp={historyItem.timestamp}
            changedFields={historyItem.changedFields}
            isBulkUpdate={historyItem.isBulkUpdate}
            isCreation={historyItem.isCreation}
          />
        ))}
      </div>
    </DiscussionScrollContainer>
  );
};
