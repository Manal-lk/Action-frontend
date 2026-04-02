import React, { useEffect, useMemo, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import i18n from '@/i18n/config';
import ChevronDownIcon from '@/assets/icons/chevron-down.svg?react';
import GlobeIcon from '@/assets/icons/globe.svg?react';
import {
  LanguageSwitcherWrapper,
  Control,
  Trigger,
  SelectedValue,
  ChevronIconBox,
  Options,
  OptionItem,
  Globe,
} from './LanguageSwitcher.styled';

export const LanguageSwitcher: React.FC = () => {
  const { t } = useTranslation();
  const [isOpen, setIsOpen] = useState(false);
  const wrapperRef = useRef<HTMLDivElement>(null);

  const options = useMemo(() => (
    [
      { value: 'en', label: t('common.languages.en') },
      { value: 'fr', label: t('common.languages.fr') },
    ]
  ), [t, i18n.language]);

  const current = options.find((opt) => i18n.language?.startsWith(opt.value)) ?? options[0];

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (wrapperRef.current && !wrapperRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleSelect = (lng: string) => {
    i18n.changeLanguage(lng);
    setIsOpen(false);
  };

  return (
    <LanguageSwitcherWrapper ref={wrapperRef} aria-label={t('common.language')}>
      <Control>
        <Trigger
          $isOpen={isOpen}
          onClick={() => setIsOpen((prev) => !prev)}
          aria-haspopup="listbox"
          aria-expanded={isOpen}
          aria-label={t('common.language')}
          title={t('common.language')}
        >
          <Globe role="img" aria-hidden="true">
            <GlobeIcon />
          </Globe>
          <SelectedValue>{current?.value?.toUpperCase()}</SelectedValue>
          <ChevronIconBox as={ChevronDownIcon} $isOpen={isOpen} />
        </Trigger>
        <Options $isOpen={isOpen} role="listbox">
          {options.map((opt) => (
            <OptionItem
              key={opt.value}
              $isActive={opt.value === current?.value}
              role="option"
              aria-selected={opt.value === current?.value}
              onClick={() => handleSelect(opt.value)}
            >
              {opt.label}
            </OptionItem>
          ))}
        </Options>
      </Control>
    </LanguageSwitcherWrapper>
  );
};

export default LanguageSwitcher;
