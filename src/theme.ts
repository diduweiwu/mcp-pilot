/**
 * 主题：明暗模式、主题色与界面大小管理。
 *
 * 主题色（accent color）为可选项（设置 → 外观），色值写入根元素 CSS 变量
 * --c-primary；按钮、选中高亮、悬浮反馈等全部从该变量派生（见 index.css）。
 * 明暗模式支持 亮色 / 暗色 / 跟随系统 三态，选择持久化到后端 settings。
 */
import { useSyncExternalStore } from "react";

/** 明暗模式：system = 跟随系统 */
export type ThemeMode = "light" | "dark" | "system";

/** 主题色选项（设置 → 外观）：key 持久化到 settings，color 写入 --c-primary */
export const ACCENT_COLOR_OPTIONS: Array<{ key: string; label: string; color: string }> = [
  { key: "sky", label: "天蓝", color: "#38bdf8" },
  { key: "cyan", label: "青碧", color: "#06b6d4" },
  { key: "indigo", label: "靛蓝", color: "#6366f1" },
  { key: "violet", label: "紫罗兰", color: "#8b5cf6" },
  { key: "rose", label: "玫红", color: "#f43f5e" },
  { key: "emerald", label: "翠绿", color: "#10b981" },
  { key: "amber", label: "琥珀", color: "#f59e0b" },
];

/** Server 标签栏位置：top/bottom = 上下，left/right = 左右 */
export type TabPosition = "top" | "bottom" | "left" | "right";

/** 标签栏位置选项（设置 → 外观） */
export const TAB_POSITION_OPTIONS: Array<{ key: TabPosition; label: string }> = [
  { key: "top", label: "顶部" },
  { key: "bottom", label: "底部" },
  { key: "left", label: "左侧" },
  { key: "right", label: "右侧" },
];

/** 标签栏位置默认 key */
export const DEFAULT_TAB_POSITION: TabPosition = "top";

/** 按 key 解析标签栏位置；未知 key 返回 undefined（回退默认顶部） */
export function resolveTabPosition(key: string | undefined): TabPosition | undefined {
  return TAB_POSITION_OPTIONS.find((o) => o.key === key)?.key;
}

/** 标签栏横向溢出时的处理方式：scroll = 横向滚动条，wrap = 自动换行 */
export type TabOverflow = "scroll" | "wrap";

/** 标签栏溢出方式选项（设置 → 外观） */
export const TAB_OVERFLOW_OPTIONS: Array<{ key: TabOverflow; label: string }> = [
  { key: "scroll", label: "横向滚动" },
  { key: "wrap", label: "自动换行" },
];

/** 标签栏溢出方式默认 key */
export const DEFAULT_TAB_OVERFLOW: TabOverflow = "scroll";

/** 按 key 解析标签栏溢出方式；未知 key 返回 undefined（回退默认横向滚动） */
export function resolveTabOverflow(key: string | undefined): TabOverflow | undefined {
  return TAB_OVERFLOW_OPTIONS.find((o) => o.key === key)?.key;
}

/** 标签宽度模式：auto = 按标题内容自适应（带上限），fixed = 固定宽度（用户可设） */
export type TabWidthMode = "auto" | "fixed";

/** 标签宽度模式选项（设置 → 外观） */
export const TAB_WIDTH_MODE_OPTIONS: Array<{ key: TabWidthMode; label: string }> = [
  { key: "auto", label: "自适应宽度" },
  { key: "fixed", label: "固定宽度" },
];

/** 标签宽度模式默认 key */
export const DEFAULT_TAB_WIDTH_MODE: TabWidthMode = "fixed";

/** 固定宽度默认值（px，标准缩放档） */
export const DEFAULT_TAB_WIDTH_PX = 150;

/** 固定宽度可设范围（px，标准缩放档） */
export const TAB_WIDTH_MIN_PX = 100;
export const TAB_WIDTH_MAX_PX = 320;

/** 自适应宽度的最大上限（px，标准缩放档） */
export const TAB_AUTO_MAX_WIDTH_PX = 300;

/** 按 key 解析标签宽度模式；未知 key 返回 undefined（回退默认固定宽度） */
export function resolveTabWidthMode(key: string | undefined): TabWidthMode | undefined {
  return TAB_WIDTH_MODE_OPTIONS.find((o) => o.key === key)?.key;
}

/** 把标签固定宽度收敛到合法范围（100 ~ 320px，整数） */
export function clampTabWidthPx(raw: string | number | undefined): number {
  const n = typeof raw === "number" ? raw : raw === undefined || raw.trim() === "" ? NaN : Number(raw);
  if (!Number.isFinite(n)) return DEFAULT_TAB_WIDTH_PX;
  return Math.min(TAB_WIDTH_MAX_PX, Math.max(TAB_WIDTH_MIN_PX, Math.round(n)));
}

/** 主题色默认 key（未设置 / 设置了未知 key 时回退） */
export const DEFAULT_ACCENT_KEY = "sky";

/**
 * 按 key 解析主题色色值；未知 key 返回 undefined（回退默认色）。
 *
 * @example
 * applyAccentColor(resolveAccentColor(settings["accent_color"])); // 启动恢复
 */
export function resolveAccentColor(key: string | undefined): string | undefined {
  return ACCENT_COLOR_OPTIONS.find((o) => o.key === key)?.color;
}

/**
 * 应用主题色：把色值写入根元素内联 CSS 变量 --c-primary（优先级高于 :root 默认值）。
 *
 * 色值非法（非 6 位 hex）时不写入并清除内联值回退默认，防止 color-mix 派生链
 * （--c-primary-strong / --c-hover）整体失效。
 *
 * @example
 * applyAccentColor("#f43f5e"); // 玫红
 * applyAccentColor(undefined); // 回退默认天蓝
 */
export function applyAccentColor(color: string | undefined) {
  const root = document.documentElement;
  const valid = color != null && /^#[0-9a-fA-F]{6}$/.test(color.trim());
  if (valid) root.style.setProperty("--c-primary", color!.trim());
  else root.style.removeProperty("--c-primary");
}

/** 三态选项（顶栏下拉与设置弹窗共用） */
export const THEME_MODE_OPTIONS: Array<{ key: ThemeMode; label: string }> = [
  { key: "light", label: "亮色" },
  { key: "dark", label: "暗色" },
  { key: "system", label: "系统" },
];

/**
 * 界面大小选项（设置 → 外观）：key 持久化到 settings，scale 写入根元素
 * CSS 变量 --ui-scale；全站字号、组件高度/间距与图标统一随 --ui-scale 缩放。
 *
 * 标准 = 现有尺寸（scale 1），后四档逐级放大约 10% / 20% / 35% / 50%。
 */
export const UI_SCALE_OPTIONS: Array<{ key: string; label: string; scale: number }> = [
  { key: "standard", label: "标准", scale: 1 },
  { key: "large", label: "大", scale: 1.1 },
  { key: "larger", label: "更大", scale: 1.2 },
  { key: "xlarge", label: "超大", scale: 1.35 },
  { key: "huge", label: "巨大", scale: 1.5 },
];

/** 界面大小默认 key（未设置 / 设置了未知 key 时回退） */
export const DEFAULT_UI_SCALE_KEY = "standard";

/**
 * 按 key 解析界面缩放系数；未知 key 返回 undefined（回退默认 1）。
 *
 * @example
 * applyUiScale(resolveUiScale(settings["ui_scale"]) ?? 1); // 启动恢复
 */
export function resolveUiScale(key: string | undefined): number | undefined {
  return UI_SCALE_OPTIONS.find((o) => o.key === key)?.scale;
}

/** 界面大小变化事件（JS 定位/测高类组件订阅后重算内联像素值） */
const UI_SCALE_CHANGE_EVENT = "mcp-ui-scale-change";

/**
 * 应用界面大小：把缩放系数写入根元素内联 CSS 变量 --ui-scale（优先级高于 :root 默认 1）。
 *
 * 非法值（非有限正数）时不写入并清除内联值回退标准尺寸，防止字号整体塌成 0。
 *
 * @example
 * applyUiScale(1.2); // 更大
 * applyUiScale(1);   // 标准
 */
export function applyUiScale(scale: number | undefined) {
  const root = document.documentElement;
  const valid = scale != null && Number.isFinite(scale) && scale > 0 && scale <= 3;
  if (valid) root.style.setProperty("--ui-scale", String(scale));
  else root.style.removeProperty("--ui-scale");
  window.dispatchEvent(new Event(UI_SCALE_CHANGE_EVENT));
}

/**
 * 读取当前界面缩放系数（JS 定位/测高计算用；未设置或非法时回退 1）。
 *
 * @example
 * const scale = currentUiScale(); // 1.2
 */
export function currentUiScale(): number {
  if (typeof document === "undefined") return 1;
  const raw = getComputedStyle(document.documentElement).getPropertyValue("--ui-scale");
  const scale = parseFloat(raw);
  return Number.isFinite(scale) && scale > 0 ? scale : 1;
}

/**
 * 把标准尺寸（px）按当前界面缩放系数换算为实际 CSS 像素（JS 定位/限高常量用）。
 *
 * @example
 * const margin = scaledPx(8); // 标准档 8，更大档 9.6
 */
export function scaledPx(px: number): number {
  return px * currentUiScale();
}

/**
 * 把标准尺寸（px）转成随 --ui-scale 缩放的 CSS calc 表达式（内联样式用）。
 *
 * @example
 * style={{ maxWidth: scaledCssPx(420) }} // calc(420px * var(--ui-scale))
 */
export function scaledCssPx(px: number): string {
  return `calc(${px}px * var(--ui-scale))`;
}

/** 订阅界面缩放变量变化（applyUiScale 写入后派发） */
function subscribeUiScale(onChange: () => void): () => void {
  window.addEventListener(UI_SCALE_CHANGE_EVENT, onChange);
  return () => window.removeEventListener(UI_SCALE_CHANGE_EVENT, onChange);
}

/** 订阅当前界面缩放系数（切换档位时触发使用 JS 测高/定位的组件重算） */
export function useUiScale(): number {
  return useSyncExternalStore(subscribeUiScale, currentUiScale, () => 1);
}

/** 明暗模式对应的图标名（UI 层映射 lucide 图标用） */
export function modeIconName(mode: ThemeMode): "sun" | "moon" | "monitor" {
  return mode === "dark" ? "moon" : mode === "system" ? "monitor" : "sun";
}

/** 切换明暗模式（system 时查询系统偏好；给 html 加/去掉 dark 类） */
export function applyThemeMode(mode: ThemeMode) {
  const dark =
    mode === "dark" ||
    (mode === "system" &&
      window.matchMedia("(prefers-color-scheme: dark)").matches);
  document.documentElement.classList.toggle("dark", dark);
}

/** 订阅系统明暗变化（themeMode = system 时实时生效） */
export function watchSystemTheme(cb: () => void): () => void {
  const mq = window.matchMedia("(prefers-color-scheme: dark)");
  mq.addEventListener("change", cb);
  return () => mq.removeEventListener("change", cb);
}

/** 明暗模式循环顺序：亮色 -> 暗色 -> 跟随系统 */
export function nextThemeMode(mode: ThemeMode): ThemeMode {
  return mode === "light" ? "dark" : mode === "dark" ? "system" : "light";
}
