import { format } from "date-fns";
import { enUS, fr, type Locale } from "date-fns/locale";
import i18n from "i18next";
import { formatDistance as formatDistanceFn } from "date-fns";

const locales: Record<string, Locale> = { 'en': enUS, 'fr': fr };

// by providing a default string of 'PP' or any of its variants for `formatStr`
// it will format dates in whichever way is appropriate to the locale
export default function (date: any, formatStr = "PP") {
    return format(date, formatStr, {
        locale: locales[i18n.language], // or global.__localeId__
    });
}

export function formatDistance(date: any, baseDate: any) {
    return formatDistanceFn(date, baseDate, { addSuffix: true, locale: locales[i18n.language] });
}