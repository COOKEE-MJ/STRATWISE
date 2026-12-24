import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";

import { LANGUAGES, TRANSLATIONS, type LangCode, type TranslationKey } from "@/i18n/translations";

export const LANG_STORAGE_KEY = "stratwise_lang";

type TranslateParams = Record<string, string | number>;

type LanguageContextValue = {
  lang: LangCode;
  setLang: (next: LangCode) => void;
  t: (key: TranslationKey, params?: TranslateParams) => string;
  voiceLang: string;
};

const LanguageContext = createContext<LanguageContextValue | null>(null);

function isValidLang(value: string | null): value is LangCode {
  return value !== null && LANGUAGES.some((l) => l.code === value);
}

function interpolate(template: string, params?: TranslateParams): string {
  if (!params) return template;
  return template.replace(/\{(\w+)\}/g, (_, k: string) =>
    params[k] !== undefined ? String(params[k]) : `{${k}}`,
  );
}

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<LangCode>("en");

  useEffect(() => {
    if (typeof window === "undefined") return;
    try {
      const saved = window.localStorage.getItem(LANG_STORAGE_KEY);
      if (isValidLang(saved)) {
        setLangState(saved);
      }
    } catch {
      // Ignore storage read errors in private mode.
    }
  }, []);

  useEffect(() => {
    if (typeof document !== "undefined") {
      document.documentElement.lang = lang;
    }
  }, [lang]);

  const setLang = useCallback((next: LangCode) => {
    setLangState(next);
    if (typeof window === "undefined") return;
    try {
      window.localStorage.setItem(LANG_STORAGE_KEY, next);
    } catch {
      // Ignore storage write errors in private mode.
    }
  }, []);

  const t = useCallback(
    (key: TranslationKey, params?: TranslateParams): string => {
      const dict = TRANSLATIONS[lang];
      const value = dict[key];
      if (!value) {
        if (import.meta.env.DEV && lang !== "en") {
          console.warn(`[i18n] Missing translation for "${key}" in "${lang}"`);
        }
        return interpolate(TRANSLATIONS.en[key], params);
      }
      return interpolate(value, params);
    },
    [lang],
  );

  const voiceLang = useMemo(
    () => LANGUAGES.find((l) => l.code === lang)?.voiceLang ?? "en-IN",
    [lang],
  );

  const value = useMemo<LanguageContextValue>(
    () => ({ lang, setLang, t, voiceLang }),
    [lang, setLang, t, voiceLang],
  );

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

const DEFAULT_FALLBACK: LanguageContextValue = {
  lang: "en",
  setLang: () => {},
  t: (key, params) => interpolate(TRANSLATIONS.en[key], params),
  voiceLang: "en-IN",
};

export function useLanguage(): LanguageContextValue {
  const ctx = useContext(LanguageContext);
  return ctx ?? DEFAULT_FALLBACK;
}
