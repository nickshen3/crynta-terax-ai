/**
 * Lightweight i18n for Terax.
 *
 * Zero external dependencies — built on Zustand + Tauri plugin-store,
 * matching the project's existing architecture.
 *
 * @see {@link ./i18n-design.md} for the full design rationale.
 */

export { LOCALES, useI18nStore } from "./store";
export type { Lang, Locale, Vars } from "./types";
export { t, useT } from "./useT";
