import { en } from "./locales/en";
import { LOCALES, useI18nStore } from "./store";
import type { Lang, Vars } from "./types";

/** Replace `{placeholder}` tokens with values from `vars`. */
function interpolate(str: string, vars?: Vars): string {
  if (!vars) return str;
  return str.replace(/\{(\w+)\}/g, (_, k) => String(vars[k] ?? `{${k}}`));
}

/**
 * Translation hook.
 *
 * ```tsx
 * const { t, lang } = useT();
 * t("settings.general._title");           // → "通用"
 * t("common.welcome", { name: "Terax" }); // → "Welcome, Terax"
 * ```
 *
 * Missing keys fall back to English, then to the key itself.
 */
export function useT(): {
  t: (key: string, vars?: Vars) => string;
  lang: Lang;
} {
  const lang = useI18nStore((s) => s.lang);
  const locale = LOCALES[lang] ?? en;

  const t = (key: string, vars?: Vars): string => {
    const value = locale[key] ?? en[key] ?? key;
    return interpolate(value, vars);
  };

  return { t, lang };
}

/**
 * Non-hook translator for use outside React components (event handlers,
 * Tauri command callbacks, etc.). Uses the current store state.
 */
export function t(key: string, vars?: Vars): string {
  const lang = useI18nStore.getState().lang;
  const locale = LOCALES[lang] ?? en;
  const value = locale[key] ?? en[key] ?? key;
  return interpolate(value, vars);
}
