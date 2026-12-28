/**
 * 应用根组件：初始化设置与数据，装配顶栏 + 四栏工作台，订阅连接状态事件。
 */
import { useEffect } from "react";
import { listen } from "@tauri-apps/api/event";
import { useAppStore } from "./store";
import { applyThemeMode, watchSystemTheme } from "./theme";
import { TopBar } from "./components/TopBar";
import { Workspace } from "./components/Workspace";
import { ServerTabs } from "./components/ServerTabs";
import { TopToastHost, showTopToast } from "./components/TopToast";
import type { ConnStateEvent } from "./types";

export default function App() {
  const init = useAppStore((s) => s.init);
  const applyConnState = useAppStore((s) => s.applyConnState);
  const tabPosition = useAppStore((s) => s.tabPosition);

  useEffect(() => {
    void init();
    // 订阅后端连接状态推送
    const unlisten = listen<ConnStateEvent>("conn-state", (ev) => {
      applyConnState(ev.payload);
    });
    // 原生菜单「检查更新」（macOS 应用菜单 / Win·Linux 菜单栏）：打开设置弹窗
    // 并自动切「关于」tab 检查一次（复用设置页的整套检查/下载/安装 UI）
    const unlistenMenu = listen("menu-check-updates", () => {
      useAppStore.getState().openSettings(true);
    });
    // 跟随系统主题：系统明暗变化时若当前为 system 模式则实时切换
    const unwatch = watchSystemTheme(() => {
      if (useAppStore.getState().themeMode === "system") {
        applyThemeMode("system");
      }
    });

    /*
     * 界面大小快捷键：
     *   Win / Linux  →  Ctrl + '+' 放大 / Ctrl + '-' 缩小
     *   macOS        →  Cmd  + '+' 放大 / Cmd  + '-' 缩小
     *
     * 实现说明：
     *   - 使用 window keydown（捕获阶段），避免被输入框等元素先拦截。
     *   - e.metaKey 对应 Cmd，e.ctrlKey 对应 Ctrl；过滤 Alt/Shift 修饰键避免误触。
     *   - '+' 在 Win/Linux 部分键盘上需要 Shift+'=' 产生 '+'，
     *     同时匹配 e.key === '+' 和 e.key === '=' 两种情况（按下时 Shift 可能尚未反映到 key）。
     *   - 到最大 / 最小时仍按快捷键，触发顶部通知提示。
     */
    const handleKeyDown = (e: KeyboardEvent) => {
      const isMac = navigator.platform.includes("Mac");
      const modKey = isMac ? e.metaKey : e.ctrlKey;
      if (!modKey) return;
      if (e.altKey) return;
      if (e.isComposing) return;

      /* 「+」物理键：按 = 键（无 shift，e.key==="="）或 Shift+=（e.key==="+"）均视为放大，
         两种写法兼容不同键盘布局与输入法状态 */
      const isPlus = e.key === "+" || e.key === "=";
      const isMinus = e.key === "-";

      if (!isPlus && !isMinus) return;

      e.preventDefault();
      const { key, atMax, atMin } = useAppStore
        .getState()
        .stepUiScale(isPlus ? 1 : -1);

      if (atMax) {
        showTopToast(`界面大小已调到最大（${key}）`);
      } else if (atMin) {
        showTopToast(`界面大小已调到最小（${key}）`);
      }
    };

    window.addEventListener("keydown", handleKeyDown, true);

    /* 菜单加速器兜底：Tauri 菜单层的 ⌘/Ctrl + = / -（含 Shift）命中后
       经 ui-scale-step 事件转发，前端执行步进；与上方 keydown 互补
       （WebView 拦截了部分组合键时仍能生效；菜单加速器命中时
       浏览器收不到 keydown，两者天然互斥不会重复步进）。 */
    const unlistenScaleStep = listen<"up" | "down">("ui-scale-step", (ev) => {
      const { key, atMax, atMin } = useAppStore
        .getState()
        .stepUiScale(ev.payload === "up" ? 1 : -1);
      if (atMax) showTopToast(`界面大小已调到最大（${key}）`);
      else if (atMin) showTopToast(`界面大小已调到最小（${key}）`);
    });

    return () => {
      void unlisten.then((fn) => fn());
      void unlistenMenu.then((fn) => fn());
      void unlistenScaleStep.then((fn) => fn());
      unwatch();
      window.removeEventListener("keydown", handleKeyDown, true);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div className="flex h-full flex-col bg-bg text-ink">
      <TopBar />
      {tabPosition === "top" && <ServerTabs />}
      {tabPosition === "left" || tabPosition === "right" ? (
        <div className="flex min-h-0 flex-1">
          {tabPosition === "left" && <ServerTabs />}
          <Workspace />
          {tabPosition === "right" && <ServerTabs />}
        </div>
      ) : (
        <Workspace />
      )}
      {tabPosition === "bottom" && <ServerTabs />}
      <TopToastHost />
    </div>
  );
}
