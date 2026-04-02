export enum USER_ROLE_ENUM {
    SUPER_ADMIN = 'SUPER_ADMIN',
    ADMIN = 'ADMIN',
}

export enum ACK_MODE {
    CLIENT = 'client',
    CLIENT_INDIVIDUAL = 'client-individual',
    AUTO = 'auto'
}

export enum HttpStatus {
    UNAUTHORIZED = '401',
    FORBIDDEN = '403',
}

export const CONSECUTIVE_SLASH_PATTERN: RegExp = /\/{2}/;

export const HTTP_METHOD = {
    GET: 'GET',
    POST: 'POST',
    PUT: 'PUT',
    DELETE: 'DELETE',
    PATCH: 'PATCH',
}

export const SPACE_TYPE = {
    BOARD: 'Board',
    WORKSPACE: 'Workspace',
}

export const NOTIFICATION_STATUS = {
    UNREAD: 'UNREAD',
    READ: 'READ',
}

export const MAX_PAGE_SIZE = 2147483647;
