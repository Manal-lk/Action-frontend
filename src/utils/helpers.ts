export const formatCurrency = (value: number, currency = 'USD') =>
  new Intl.NumberFormat(undefined, { style: 'currency', currency }).format(value);

export const formatDate = (iso: string) => new Date(iso).toLocaleString();

export const abbreviateText = (text: string) => {
    return text.split(' ').map(word => word.charAt(0).toUpperCase()).join('');
}
