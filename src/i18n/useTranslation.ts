import en from './en.json';
import ar from './ar.json';
import { useAppStore, type Language } from '../stores/useAppStore';

export type Translations = typeof en;

const DICTIONARIES: Record<Language, Translations> = {
  en,
  ar
};

export function useTranslation() {
  const lang = useAppStore((s) => s.lang);
  const setLang = useAppStore((s) => s.setLang);
  const toggleLang = useAppStore((s) => s.toggleLang);

  return {
    lang,
    isRtl: lang === 'ar',
    t: DICTIONARIES[lang],
    setLang,
    toggleLang
  };
}
