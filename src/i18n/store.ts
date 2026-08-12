import { emit, listen } from "@tauri-apps/api/event";
import { LazyStore } from "@tauri-apps/plugin-store";
import { create } from "zustand";
import { en } from "./locales/en";
import { zh } from "./locales/zh";
import type { Lang, Locale } from "./types";

const STORE_PATH = "terax-i18n.json";
const KEY_LANG = "language";
const LANG_CHANGED_EVENT = "terax://lang-changed";

/** All locales keyed by language code. */
export const LOCALES: Record<Lang, Locale> = { en, zh };

const store = new LazyStore(STORE_PATH, { defaults: {}, autoSave: 200 });

/** Detect default language from the browser/OS locale. */
function detectLang(): Lang {
  if (typeof navigator === "undefined") return "en";
  return navigator.language.toLowerCase().startsWith("zh") ? "zh" : "en";
}

type State = {
  lang: Lang;
  hydrated: boolean;
  /** Load persisted language and subscribe to cross-window changes. Idempotent. */
  init: () => Promise<void>;
  /** Persist and broadcast a language change. */
  setLang: (lang: Lang) => Promise<void>;
};

let initPromise: Promise<void> | null = null;
let unlisten: (() => void) | null = null;

export const useI18nStore = create<State>((set) => ({
  lang: detectLang(),
  hydrated: false,

  init: () => {
    if (initPromise) return initPromise;
    initPromise = (async () => {
      try {
        const stored = await store.get<Lang>(KEY_LANG);
        set({ lang: stored ?? detectLang(), hydrated: true });

        // Cross-window sync — the settings page lives in a separate webview.
        if (!unlisten) {
          unlisten = await listen<{ lang: Lang }>(LANG_CHANGED_EVENT, (e) => {
            set({ lang: e.payload.lang });
          });
        }
      } catch {
        set({ hydrated: true });
        initPromise = null;
      }
    })();
    return initPromise;
  },

  setLang: async (lang) => {
    set({ lang });
    try {
      await store.set(KEY_LANG, lang);
      await store.save();
      await emit(LANG_CHANGED_EVENT, { lang });
    } catch {
      /* ignore persistence errors */
    }
  },
}));
