export interface TPage<T> {
    content: T[];
    totalElements: number;
    totalPages: number;
    size: number;
    number: number;
}

export interface TPageCriteria {
    size: number;
    page: number;
}
