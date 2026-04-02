export interface TActionOverview {
  total: number;
  completed: number;
  overdue: number;
  completionRate: number;
}

export interface TActionStatusBreakdown {
  completedCount: number;
  completedRate: number;
  openRate: number;
  openCount: number;
}

export interface TActionOverdueBreakdown {
  oneToThreeDays: number;
  fourToSevenDays: number;
  eightToFourteenDays: number;
  fifteenPlusDays: number;
}

export interface  TAverageResolutionTime{
    averageResolutionTime: number;
}

export interface TActionTopAssignee {
  assigneeName: string;
  completedCount: number;
}

export interface TActionUpcomingDeadline {
  actionName: string;
  daysRemaining: number;
}

export interface TCompletionRateByPriority {
    priority: string;
    completionRate: number;
    total: number;
    completed: number;
}

export  interface  TActionTrend {
    year: number;
    month: number;
    completedCount: number;
    createdCount: number;
    monthName: string;
}