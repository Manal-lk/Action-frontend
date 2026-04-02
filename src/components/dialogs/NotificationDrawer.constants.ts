export type NotificationType = 'action_assigned' | 'comment_mention' | 'sla_breached';

export interface NotificationItemData {
    id: string;
    type: NotificationType;
    title: string;
    description: string;
    timestamp: string;
    timestampParams?: { count: number };
    unread: boolean;
}

export const DEFAULT_NOTIFICATIONS: NotificationItemData[] = [
    {
        id: '1',
        type: 'action_assigned',
        title: 'notification.newActionAssigned',
        description: 'notification.newActionAssignedDesc',
        timestamp: 'notification.minAgo',
        timestampParams: { count: 2 },
        unread: true,
    },
    {
        id: '2',
        type: 'comment_mention',
        title: 'notification.commentMention',
        description: 'notification.commentMentionDesc',
        timestamp: 'notification.minAgo',
        timestampParams: { count: 15 },
        unread: true,
    },
    {
        id: '3',
        type: 'sla_breached',
        title: 'notification.slaBreached',
        description: 'notification.slaBreachedDesc',
        timestamp: 'notification.daysAgo',
        timestampParams: { count: 3 },
        unread: false,
    },
    {
        id: '4',
        type: 'action_assigned',
        title: 'notification.newActionAssigned',
        description: 'notification.newActionAssignedDesc',
        timestamp: 'notification.minAgo',
        timestampParams: { count: 45 },
        unread: true,
    },
    {
        id: '5',
        type: 'comment_mention',
        title: 'notification.commentMention',
        description: 'notification.commentMentionDesc',
        timestamp: 'notification.daysAgo',
        timestampParams: { count: 1 },
        unread: false,
    },
    {
        id: '6',
        type: 'sla_breached',
        title: 'notification.slaBreached',
        description: 'notification.slaBreachedDesc',
        timestamp: 'notification.daysAgo',
        timestampParams: { count: 5 },
        unread: true,
    },
    {
        id: '7',
        type: 'action_assigned',
        title: 'notification.newActionAssigned',
        description: 'notification.newActionAssignedDesc',
        timestamp: 'notification.daysAgo',
        timestampParams: { count: 2 },
        unread: false,
    },
];
