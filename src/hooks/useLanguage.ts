import { useCallback, useEffect, useState } from 'react';
import type { Language } from '../types';

const LANG_STORAGE_KEY = 'srirangam_home_foods_lang_v1';

export function useLanguage() {
  const [lang, setLang] = useState<Language>(() => {
    try {
      const stored = window.localStorage.getItem(LANG_STORAGE_KEY);
      return stored === 'te' ? 'te' : 'en';
    } catch {
      return 'en';
    }
  });

  useEffect(() => {
    try {
      window.localStorage.setItem(LANG_STORAGE_KEY, lang);
    } catch {
      // Ignore storage errors
    }
    document.documentElement.lang = lang === 'te' ? 'te' : 'en';
  }, [lang]);

  const toggleLanguage = useCallback(() => {
    setLang((prev) => (prev === 'en' ? 'te' : 'en'));
  }, []);

  return { lang, setLang, toggleLanguage };
}
