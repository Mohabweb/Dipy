import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export type Language = 'en' | 'ar';

function detectInitialLanguage(): Language {
  if (typeof window === 'undefined') return 'en';
  try {
    const stored = window.localStorage.getItem('dipy-app-state');
    if (stored) {
      const parsed = JSON.parse(stored);
      if (parsed?.state?.lang === 'ar' || parsed?.state?.lang === 'en') {
        return parsed.state.lang;
      }
    }
    const navLang = navigator.language || '';
    if (navLang.toLowerCase().startsWith('ar')) {
      return 'ar';
    }
  } catch {
    // Fallback to English if storage or navigator is unavailable
  }
  return 'en';
}

export function applyDocumentLanguage(lang: Language): void {
  if (typeof document === 'undefined') return;
  const html = document.documentElement;
  html.lang = lang;
  html.dir = lang === 'ar' ? 'rtl' : 'ltr';
}

interface AppState {
  lang: Language;
  setLang: (lang: Language) => void;
  toggleLang: () => void;
}

export const useAppStore = create<AppState>()(
  persist(
    (set, get) => ({
      lang: detectInitialLanguage(),
      setLang: (lang) => {
        applyDocumentLanguage(lang);
        set({ lang });
      },
      toggleLang: () => {
        const next: Language = get().lang === 'en' ? 'ar' : 'en';
        applyDocumentLanguage(next);
        set({ lang: next });
      }
    }),
    {
      name: 'dipy-app-state',
      partialize: (state) => ({ lang: state.lang }),
      onRehydrateStorage: () => (state) => {
        if (state) applyDocumentLanguage(state.lang);
      }
    }
  )
);
