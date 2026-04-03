/**
 * useTranslation - Custom hook for FR/EN language switching
 * Place in: src/hooks/useTranslation.ts
 */

import { useState, useCallback } from 'react';
import { translations, type Lang, type TranslationKey } from '../../i18n/i18n.ts';

export const useTranslation = (defaultLang: Lang = 'fr') => {
    const [lang, setLang] = useState<Lang>(defaultLang);

    const t = useCallback(
        (key: TranslationKey): string => translations[lang][key] ?? key,
        [lang]
    );

    const toggleLang = useCallback(() => {
        setLang(prev => (prev === 'fr' ? 'en' : 'fr'));
    }, []);

    return { t, lang, setLang, toggleLang };
};