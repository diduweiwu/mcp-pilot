/**
 * Server 标签栏：展示已打开的 MCP Server，点击切换、中键或悬浮关闭图标关闭。
 * 位置由设置中的「标签栏位置」决定（顶部 / 底部 / 左侧 / 右侧），
 * 横向位置超出窗口时可按设置横向滚动或自动换行。
 */
import { useEffect, useRef } from "react";
import { X } from "lucide-react";
import { useAppStore } from "../store";
import { nodeIconByKey } from "../lib/node-icons";
import { TAB_AUTO_MAX_WIDTH_PX } from "../theme";
import type { ConnStatus } from "../types";
import { StatusDot, Tooltip } from "./ui";


/** 计算标签栏在指定位置下的容器类名 */
function containerClass(position: string, wrap: boolean): string {
  const vertical = position === "left" || position === "right";
  if (vertical) {
    return `flex h-full w-[calc(168px*var(--ui-scale))] shrink-0 flex-col bg-panel p-1 ${
      position === "left" ? "border-r" : "border-l"
    } border-line`;
  }
  if (wrap) {
    return `flex shrink-0 items-stretch bg-panel ${
      position === "top" ? "border-b" : "border-t"
    } border-line`;
  }
  return `flex h-10 shrink-0 items-stretch bg-panel p-1 ${
    position === "top" ? "border-b" : "border-t"
  } border-line`;
}

/** 单个标签 */
function ServerTab({
  id,
  active,
  vertical,
}: {
  id: number;
  active: boolean;
  vertical: boolean;
}) {
  const node = useAppStore((s) => s.nodes.find((n) => n.id === id));
  const status = useAppStore((s) => (s.connStates[id] ?? "disconnected") as ConnStatus);
  const toolName = useAppStore((s) =>
    s.selectedNodeId === id ? (s.selectedToolName ?? s.lastToolByNode[id]) : s.lastToolByNode[id],
  );
  const selectNode = useAppStore((s) => s.selectNode);
  const closeTab = useAppStore((s) => s.closeTab);
  const widthMode = useAppStore((s) => s.tabWidthMode);
  const widthPx = useAppStore((s) => s.tabWidthPx);
  const ref = useRef<HTMLDivElement>(null);

  /* 激活标签变化时滚动到可视区（标签多到溢出时保证当前项可见） */
  useEffect(() => {
    if (active) ref.current?.scrollIntoView({ block: "nearest", inline: "nearest" });
  }, [active]);

  if (!node) return null;

  /** 自定义图标（注册表查不到的旧 key 回退 undefined，不显示图标） */
  const customIcon = nodeIconByKey(node.icon);
  /** 标签完整标题：连接成功且选中工具时追加工具名 */
  const title = status === "connected" && toolName ? `${node.name} · ${toolName}` : node.name;

  return (
    <div
      ref={ref}
      role="tab"
      aria-selected={active}
      tabIndex={0}
      onMouseDown={(e) => {
        // 鼠标中键关闭标签
        if (e.button === 1) {
          e.preventDefault();
          closeTab(id);
        }
      }}
      onAuxClick={(e) => {
        if (e.button === 1) e.preventDefault();
      }}
      onClick={() => void selectNode(id)}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          void selectNode(id);
        }
      }}
      style={
        !vertical && widthMode === "fixed"
          ? { width: `calc(${widthPx}px * var(--ui-scale))` }
          : undefined
      }
      className={`group relative flex shrink-0 cursor-pointer select-none items-center gap-1.5 rounded-md border border-line text-[calc(12px*var(--ui-scale))] transition-colors ${
        vertical
          ? "h-9 w-full px-2.5"
          : widthMode === "auto"
            ? `h-full w-max min-w-[calc(80px*var(--ui-scale))] max-w-[calc(${TAB_AUTO_MAX_WIDTH_PX}px*var(--ui-scale))] px-2.5`
            : "h-full px-2.5"
      } ${active ? "border-primary/50 bg-primarysoft font-medium text-primarystrong shadow-sm" : "bg-panel2 text-inksoft hover:bg-hover hover:text-ink"}`}
    >
      {customIcon && (
        <customIcon.Icon
          size={15}
          color={customIcon.color}
          trigger="parent"
          className="shrink-0"
        />
      )}
      <StatusDot status={status} />
      <Tooltip content={title} className="min-w-0 flex-1 overflow-hidden">
        <span className="block w-full truncate">{title}</span>
      </Tooltip>
      <button
        type="button"
        aria-label={`关闭 ${node.name}`}
        title="关闭标签"
        className="rounded p-0.5 opacity-0 transition-opacity hover:bg-hover focus-visible:opacity-100 group-hover:opacity-100"
        onClick={(e) => {
          e.stopPropagation();
          closeTab(id);
        }}
      >
        <X size={12} />
      </button>
      {active && (
        <span
          className={`absolute rounded-full bg-primary ${
            vertical ? "bottom-1.5 right-0 top-1.5 w-0.5" : "bottom-0 left-2 right-2 h-0.5"
          }`}
        />
      )}
    </div>
  );
}

/** Server 标签栏（无已打开标签时不占空间） */
export function ServerTabs() {
  const openTabs = useAppStore((s) => s.openTabs);
  const selectedNodeId = useAppStore((s) => s.selectedNodeId);
  const position = useAppStore((s) => s.tabPosition);
  const tabOverflow = useAppStore((s) => s.tabOverflow);
  const widthMode = useAppStore((s) => s.tabWidthMode);
  const widthPx = useAppStore((s) => s.tabWidthPx);
  if (openTabs.length === 0) return null;

  const vertical = position === "left" || position === "right";
  const wrap = !vertical && tabOverflow === "wrap";
  return (
    <div
      className={containerClass(position, wrap)}
      style={
        vertical && widthMode === "fixed"
          ? { width: `calc(${widthPx + 8}px * var(--ui-scale))` }
          : undefined
      }
    >
      <div
        role="tablist"
        aria-orientation={vertical ? "vertical" : "horizontal"}
        className={`flex min-h-0 min-w-0 flex-1 gap-1 ${
          vertical
            ? "flex-col overflow-y-auto"
            : wrap
              ? "flex-wrap p-1"
              : "items-stretch overflow-x-auto"
        }`}
      >
        {openTabs.map((id) => (
          <ServerTab key={id} id={id} active={selectedNodeId === id} vertical={vertical} />
        ))}
      </div>
    </div>
  );
}
