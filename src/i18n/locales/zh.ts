import type { Locale } from "../types";

/**
 * Simplified Chinese (简体中文).
 * Must mirror every key in `en.ts`.
 */
export const zh: Locale = {
  // ── 通用 ────────────────────────────────────────────────
  "common.ok": "确定",
  "common.cancel": "取消",
  "common.save": "保存",
  "common.close": "关闭",
  "common.search": "搜索",
  "common.delete": "删除",
  "common.rename": "重命名",
  "common.confirm": "确认",
  "common.yes": "是",
  "common.no": "否",
  "common.error": "错误",
  "common.loading": "加载中…",
  "common.none": "无",
  "common.auto": "自动",
  "common.unavailable": "不可用",

  // ── 语言切换 ────────────────────────────────────────────
  "settings.language.title": "语言",
  "settings.language.description": "界面语言。切换后即时生效，无需重启。",

  // ── 设置 → 通用 ─────────────────────────────────────────
  "settings.general._title": "通用",
  "settings.general._description": "外观、终端与启动。",
  "settings.general.appearance": "外观",
  "settings.general.appearanceHint": "如需主题、背景和自定义，请查看",
  "settings.general.appearanceHintLink": "主题",
  "settings.general.appearanceHintSuffix": "标签页。",
  "settings.general.zoom": "缩放",
  "settings.general.zoomLevel": "界面缩放级别",
  "settings.general.explorer": "文件浏览器",
  "settings.general.explorer.showHidden": "显示隐藏文件",
  "settings.general.explorer.showHiddenDesc":
    "在文件浏览器和搜索中包含以点开头的文件和文件夹（.env、.gitignore、.config）。",
  "settings.general.explorer.gitDecorations": "Git 标记",
  "settings.general.explorer.gitDecorationsDesc":
    "在文件浏览器中为已修改的文件着色，并淡化被 gitignore 的条目。",
  "settings.general.terminal": "终端",
  "settings.general.agents": "智能体",
  "settings.general.startup": "启动",
};
