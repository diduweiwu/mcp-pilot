/**
 * 顶部居中通知条（TopToast）：用于快捷键触发的边界提示等轻量全局反馈。
 *
 * 自包含状态管理：调用方只需 `showTopToast(message)`，组件自动渲染到顶部居中位置，
 * 1.8s 后淡出消失（与既有动画时长/缓动风格一致，零第三方依赖）。
 *
 * 与 Drawer / Modal 的区别：
 * - 纯展示、无遮罩、无交互（pointer-events-none），不打断当前操作；
 * - 同一时刻只保留一条（后到的覆盖前一条）；
 * - 自动消失，无需手动关闭。
 *
 * 使用示例：
 * ```tsx
 * showTopToast("界面大小已调到最大");
 * ```
 */
import { createPortal } from "react-dom";
import { useEffect, useState } from "react";

interface TopToastState {
  visible: boolean;
  message: string;
  closing: boolean;
}

/**
 * 顶部通知条（fixed 定位，水平居中，z-55 覆盖 Modal 层之上）。
 *
 * 生命周期：
 * - 入场：`anim-top-toast-in` 播放（自顶部滑下 + 淡入）
 * - 显示中：保持 1.8s
 * - 退场：`anim-fade-out` 播放（淡出），播完后卸载
 */
function TopToastImpl({ state }: { state: TopToastState }) {
  const [mounted, setMounted] = useState(false);

  /* 挂载：可见时（含退场帧，退场帧 visible 仍为 true，组件保留播放淡出）；
     隐藏完成后（visible=false）卸载 */
  useEffect(() => {
    if (state.visible) setMounted(true);
    else setMounted(false);
  }, [state.visible]);

  if (!mounted || !state.message) return null;

  return createPortal(
    <div
      role="alert"
      aria-live="polite"
      className={`pointer-events-none fixed left-1/2 top-3 z-[55] -translate-x-1/2 ${
        state.closing ? "anim-fade-out" : "anim-top-toast-in"
      }`}
    >
      <div className="card flex items-center px-4 py-2 shadow-lg">
        <span className="text-[calc(13px*var(--ui-scale))] text-ink">{state.message}</span>
      </div>
    </div>,
    document.body,
  );
}

/* ---------- 模块级单例 ---------- */

let toastState: TopToastState = { visible: false, message: "", closing: false };
let showTimer: number | undefined;
let hideTimer: number | undefined;
/** 保留最近一次消息文案：退场帧（visible=true, closing=true）不清空 message，
    淡出动画期间持续显示；彻底隐藏后才清空 */
let lastMessage = "";
const listeners = new Set<() => void>();

function notify() {
  listeners.forEach((fn) => fn());
}

/**
 * 显示顶部通知条（覆盖已有内容并重置时长）。
 * @param message 提示文案
 */
export function showTopToast(message: string) {
  if (showTimer !== undefined) window.clearTimeout(showTimer);
  if (hideTimer !== undefined) window.clearTimeout(hideTimer);
  lastMessage = message;

  toastState = { visible: true, message, closing: false };
  notify();

  showTimer = window.setTimeout(() => {
    /* 退场帧：保留 message（从 lastMessage 恢复，防止快速连按时被新内容覆盖后
       退场帧读到空），仅置 closing 触发淡出 */
    toastState = { visible: true, message: lastMessage, closing: true };
    notify();
    hideTimer = window.setTimeout(() => {
      /* 彻底隐藏：此时已卸载，message 可安全清空 */
      toastState = { visible: false, message: "", closing: false };
      lastMessage = "";
      notify();
    }, 220);
  }, 1800);
}

/** 订阅顶部通知条状态（TopToastHost 调用） */
function useTopToastState(): TopToastState {
  const [, force] = useState(0);
  useEffect(() => {
    const fn = () => force((n) => n + 1);
    listeners.add(fn);
    return () => {
      listeners.delete(fn);
    };
  }, []);
  return toastState;
}

/** 挂载到 App 根，自动渲染当前通知条 */
export function TopToastHost() {
  const state = useTopToastState();
  return <TopToastImpl state={state} />;
}
