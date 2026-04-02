export const isBlank = (value: any) => {
    return value === undefined || value === null || value === '' || value.trim() === '';
};