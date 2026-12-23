/**
 * 第二栏：选中 Server 的工具列表（搜索过滤、连接/断开、刷新）。
 */
import { useEffect, useMemo, useRef, useState } from "react";
import {
  AlertCircle,
  Check,
  ChevronDown,
  Clock,
  Copy,
  Globe,
  PanelLeftClose,
  Pencil,
  Plug,
  PlugZap,
  RefreshCw,
  Search,
  Settings2,
  Square,
  Terminal,
  Unplug,
  Wrench,
  X,
} from "lucide-react";
import { activeEnvName, useAppStore } from "../store";
import type { TreeNode } from "../types";
import { copyText } from "../lib/clipboard";
import { isSensitiveKey, parseSensitiveKeys } from "../lib/sensitive";
import { EmptyState, StatusDot, Tooltip, useClickOutside } from "./ui";
import { ServerFormModal } from "./ServerFormModal";

/** 工具列表栏 */
export function ToolPane() {
  const { selectedNodeId, nodes, tools, connStates, connErrors, selectedToolName, selectTool, connect, cancelConnect, disconnect, refreshTools } =
    useAppStore();

  const [keyword, setKeyword] = useState("");
  /** 未连接态配置摘要的「编辑配置」弹窗开关（提在摘要面板外，弹窗不随摘要重渲染卸载） */
  const [editOpen, setEditOpen] = useState(false);
  /** 描述已展开的工具名集合（描述超两行截断，点角标查看全文） */
  const [expandedDescs, setExpandedDescs] = useState<Set<string>>(new Set());

  /** 切换某工具描述的展开/收起 */
  const toggleDesc = (name: string) =>
    setExpandedDescs((s) => {
      const next = new Set(s);
      if (next.has(name)) next.delete(name);
      else next.add(name);
      return next;
    });
  const node = nodes.find((n) => n.id === selectedNodeId) ?? null;
  const list = selectedNodeId != null ? (tools[selectedNodeId] ?? []) : [];
  const status = selectedNodeId != null ? (connStates[selectedNodeId] ?? "disconnected") : "disconnected";
  const err = selectedNodeId != null ? (connErrors[selectedNodeId] ?? "") : "";
  /** 收起动画播放中（淡出结束后才真正折叠；展开重建时由 PaneWrap 播放入场） */
  const [closing, setClosing] = useState(false);

  /** 收起本栏：先播 160ms 淡出，再触发折叠（与资源树栏折叠同一节奏） */
  const collapseWithAnim = () => {
    if (closing) return;
    setClosing(true);
    window.setTimeout(() => {
      useAppStore.getState().toggleToolsCollapsed();
    }, 160);
  };

  /** 栏头右侧的收起按钮（空态/正常态共用） */
  const collapseBtn = (
    <Tooltip content="收起工具列表">
      <button
        className="rounded p-1 text-inksoft transition-colors hover:bg-hover hover:text-ink"
        onClick={collapseWithAnim}
      >
        <PanelLeftClose size={14} />
      </button>
    </Tooltip>
  );
  /** 按关键词过滤（名称 + 描述） */
  const filtered = useMemo(() => {
    const kw = keyword.trim().toLowerCase();
    if (!kw) return list;
    return list.filter(
      (t) =>
        t.name.toLowerCase().includes(kw) ||
        (t.description ?? "").toLowerCase().includes(kw),
    );
  }, [list, keyword]);

  if (!node) {
    return (
      <PaneWrap title="工具列表" className={closing ? "anim-fade-out" : "anim-pane-in"} right={collapseBtn}>
        <EmptyState icon={<Wrench size={36} strokeWidth={1.2} />} text="在左侧选择一个 MCP Server，这里会列出它的全部工具。" />
      </PaneWrap>
    );
  }

  return (
    <PaneWrap title={`工具列表 · ${node.name}`} className={closing ? "anim-fade-out" : "anim-pane-in"} right={collapseBtn}>
      {/* 已连接：「Server 配置」折叠条紧跟栏头标题（固定，不随工具列表滚动） */}
      {status === "connected" && (
        <div className="shrink-0 px-1.5 pt-1.5">
          <ConnectedConfigBar node={node} />
        </div>
      )}

      {/* 状态条 */}
      <div className="flex h-9 shrink-0 items-center justify-between border-b border-line px-2.5">
        <div className="flex min-w-0 items-center gap-1.5 text-[calc(12px*var(--ui-scale))]">
          <StatusDot status={status} />
          <span className="truncate text-inksoft">
            {status === "connected"
              ? `已连接 · ${list.length} 个工具`
              : status === "connecting"
                ? "连接中…"
                : status === "error"
                  ? "连接失败"
                  : "未连接"}
          </span>
        </div>
        <div className="flex shrink-0 items-center gap-1.5">
          <div className="flex items-center gap-0.5">
            {status === "connected" ? (
              <>
                <IconBtn title="刷新工具列表（重连）" onClick={() => void refreshTools(node.id)}>
                  <RefreshCw size={14} />
                </IconBtn>
                <IconBtn title="断开连接" onClick={() => void disconnect(node.id)}>
                  <Unplug size={14} />
                </IconBtn>
              </>
            ) : status === "connecting" ? (
              // 连接中：提供「中断」入口，避免连不上时干等 30s 超时
              <IconBtn title="中断连接（不必等超时）" onClick={() => void cancelConnect(node.id)}>
                <Square size={11} className="fill-current text-err" />
              </IconBtn>
            ) : (
              <IconBtn title="连接" onClick={() => void connect(node.id)}>
                {status === "error" ? <AlertCircle size={14} className="text-err" /> : <PlugZap size={14} />}
              </IconBtn>
            )}
          </div>
        </div>
      </div>

      {/* 搜索框（有输入时显示一键清空 ×） */}
      {status === "connected" && (
        <div className="border-b border-line p-2">
          <div className="relative">
            <Search size={13} className="absolute left-2.5 top-1/2 -translate-y-1/2 text-inksoft" />
            <input
              className={`field !py-1 pl-7 ${keyword ? "pr-7" : ""}`}
              placeholder="搜索工具…"
              value={keyword}
              onChange={(e) => setKeyword(e.target.value)}
            />
            {keyword && (
              <button
                className="absolute right-1 top-1/2 -translate-y-1/2 rounded p-1 text-inksoft transition-colors hover:bg-hover hover:text-ink"
                aria-label="清空搜索"
                onClick={() => setKeyword("")}
              >
                <X size={12} />
              </button>
            )}
          </div>
        </div>
      )}

      {/* 连接错误提示（whitespace-pre-wrap 保留原始换行；break-all 兜底超长无空格行不溢出） */}
      {status === "error" && err && (
        <div className="mx-2 mt-2 whitespace-pre-wrap break-all rounded-md border border-err/30 bg-err/10 p-2 text-[calc(12px*var(--ui-scale))] leading-relaxed text-err selectable">
          {err}
        </div>
      )}

      {/* 未连接：显示配置摘要面板（单击节点即出现）；已连接：工具列表 */}
      <div className="flex-1 overflow-y-auto p-1.5">
        {status !== "connected" && (
          <ServerSummary node={node} status={status} onEdit={() => setEditOpen(true)} />
        )}
        {status === "connected" &&
          (filtered.length === 0 ? (
            <EmptyState text={keyword ? "没有匹配的工具。" : "该 Server 未提供任何工具。"} />
          ) : (
          filtered.map((t) => {
            const active = selectedToolName === t.name;
            const expanded = expandedDescs.has(t.name);
            return (
              // 容器用 div + role/button：卡片内还要嵌展开角标按钮，避免 button 套 button
              <div
                key={t.name}
                role="button"
                tabIndex={0}
                onClick={() => selectTool(t.name)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    selectTool(t.name);
                  }
                }}
                className={`group mb-1 w-full cursor-pointer select-none rounded-md border p-2 text-left transition-colors ${
                  active
                    ? "border-primary bg-primarysoft"
                    : "border-transparent hover:border-line hover:bg-hover"
                }`}
              >
                <div className="flex items-start gap-1">
                  <div
                    className={`min-w-0 flex-1 truncate font-mono text-[calc(12.5px*var(--ui-scale))] font-medium ${active ? "text-primarystrong" : ""}`}
                    title={t.name}
                  >
                    {t.name}
                  </div>
                  {/* 描述展开/收起角标：悬停卡片时出现，点击只切换展开不影响选中 */}
                  {t.description && (
                    <button
                      className={`shrink-0 rounded p-0.5 text-inksoft/60 transition-all hover:bg-hover hover:text-ink ${
                        expanded ? "opacity-100" : "opacity-0 group-hover:opacity-100"
                      }`}
                      title={expanded ? "收起描述" : "查看完整描述"}
                      onClick={(e) => {
                        e.stopPropagation();
                        toggleDesc(t.name);
                      }}
                    >
                      <ChevronDown
                        size={13}
                        className={`transition-transform duration-200 ${expanded ? "rotate-180" : ""}`}
                      />
                    </button>
                  )}
                </div>
                <div
                  className={`mt-0.5 text-[calc(11.5px*var(--ui-scale))] leading-snug text-inksoft ${expanded ? "" : "line-clamp-2"}`}
                  title={t.description || undefined}
                >
                  {t.description || "（无描述）"}
                </div>
              </div>
            );
          })
        ))}
      </div>

      {/* 未连接态的「编辑配置」弹窗：放在摘要面板外，避免与悬浮配置浮层的点击外部关闭互相影响 */}
      {editOpen && <ServerFormModal parentId={null} onClose={() => setEditOpen(false)} />}
    </PaneWrap>
  );
}

/**
 * 已连接状态顶部的配置条：默认收起，点击后以悬浮下拉浮层展示完整配置摘要，
 * 绝对定位盖在下方工具列表之上，不挤压列表布局。
 */
function ConnectedConfigBar({ node }: { node: TreeNode }) {
  const cfg = useAppStore((s) => s.serverConfigs[node.id]);
  const [open, setOpen] = useState(false);
  /** 编辑配置弹窗开关（放在浮层外，打开弹窗时先收起浮层，弹窗不随浮层卸载） */
  const [editOpen, setEditOpen] = useState(false);
  const rootRef = useClickOutside<HTMLDivElement>(() => setOpen(false));

  /* Esc 关闭浮层（过滤输入法组合态） */
  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && !e.isComposing && e.keyCode !== 229) setOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open]);

  /* 配置尚未异步加载完成时只渲染骨架条 */
  if (!cfg) {
    return (
      <div className="mb-1">
        <div className="h-[calc(30px*var(--ui-scale))] animate-pulse rounded-md border border-line bg-panel2" />
      </div>
    );
  }
  return (
    <div className="relative mb-1" ref={rootRef}>
      <button
        className="flex w-full items-center justify-between rounded-md border border-line bg-panel2 px-2 py-1.5 text-[calc(12px*var(--ui-scale))] text-inksoft transition-colors hover:text-ink"
        aria-expanded={open}
        onClick={() => setOpen((v) => !v)}
      >
        <span className="flex items-center gap-1.5">
          <Settings2 size={13} /> Server 配置
        </span>
        <ChevronDown
          size={13}
          className={`transition-transform duration-200 ${open ? "rotate-180" : ""}`}
        />
      </button>
      {/* 悬浮下拉：绝对定位 + 自身滚动，覆盖在工具列表上方而不改变其布局 */}
      {open && (
        <div className="card anim-pop-in absolute left-0 right-0 top-full z-30 mt-1 max-h-[calc(100vh-160px*var(--ui-scale))] overflow-y-auto shadow-xl">
          <ServerSummary
            node={node}
            status="connected"
            onEdit={() => {
              setOpen(false);
              setEditOpen(true);
            }}
          />
        </div>
      )}
      {editOpen && <ServerFormModal parentId={null} onClose={() => setEditOpen(false)} />}
    </div>
  );
}

/** 栏外壳：标题 + 内容（lead 为标题左侧可选元素；right 为标题右侧可选区域；className 透传到根容器承载出入场动画） */
function PaneWrap({
  title,
  children,
  right,
  className,
}: {
  title: string;
  children: React.ReactNode;
  right?: React.ReactNode;
  className?: string;
}) {
  return (
    <div
      className={`flex h-full flex-col overflow-hidden border-r border-line bg-panel/50 ${className ?? ""}`}
    >
      <div className="flex h-9 shrink-0 items-center border-b border-line px-3">
        <span className="min-w-0 truncate text-[calc(12px*var(--ui-scale))] font-semibold text-inksoft">{title}</span>
        <span className="flex-1" />
        {right}
      </div>
      {children}
    </div>
  );
}

/**
 * 图标按钮：悬浮提示统一走 Tooltip 气泡（WKWebView 不渲染原生 title，悬浮无反应）。
 */
function IconBtn({
  children,
  title,
  onClick,
  disabled,
}: {
  children: React.ReactNode;
  title: string;
  onClick: () => void;
  disabled?: boolean;
}) {
  return (
    <Tooltip content={title}>
      <button
        className="rounded p-1.5 text-inksoft transition-colors hover:bg-hover hover:text-ink disabled:opacity-50"
        onClick={onClick}
        disabled={disabled}
      >
        {children}
      </button>
    </Tooltip>
  );
}

/** JSON 对象字符串 -> 键值对数组（非法/为空返回 []） */
function rowsOf(json?: string | null): Array<[string, string]> {
  const s = json?.trim();
  if (!s) return [];
  try {
    const obj = JSON.parse(s) as Record<string, unknown>;
    return Object.entries(obj).map(([k, v]) => [k, String(v)]);
  } catch {
    return [];
  }
}

/** 敏感值的摘要展示形态：固定星号，不显示真实内容 */
const MASKED_VALUE = "******";

/** 键值对行数组 -> 缩进 JSON 字符串（供摘要复制按钮复制完整配置值） */
function rowsToJson(rows: Array<[string, string]>): string {
  return JSON.stringify(Object.fromEntries(rows), null, 2);
}

/** 摘要行：标签行右侧带复制按钮（有可复制值时显示），点击复制并反馈成功/失败 */
function SummaryRow({
  label,
  labelExtra,
  copyValue,
  copyTitle,
  truncate = false,
  fullText,
  children,
}: {
  label: string;
  /** 标签右侧附加元素（如协议徽章） */
  labelExtra?: React.ReactNode;
  /** 复制内容；无值或占位态不传，不显示复制按钮 */
  copyValue?: string;
  /** 悬浮提示文案（默认「复制{label}」） */
  copyTitle?: string;
  /** 单行截断显示（超出宽度显示省略号） */
  truncate?: boolean;
  /** 截断时悬浮展示的完整文本 */
  fullText?: string;
  children: React.ReactNode;
}) {
  const [copyState, setCopyState] = useState<"idle" | "ok" | "fail">("idle");
  const timerRef = useRef<number | undefined>(undefined);

  /* 卸载时清理复位定时器，避免对已卸载组件 setState */
  useEffect(() => () => window.clearTimeout(timerRef.current), []);

  /** 复制内容并短暂展示结果图标 */
  const handleCopy = async () => {
    if (!copyValue) return;
    const ok = await copyText(copyValue);
    setCopyState(ok ? "ok" : "fail");
    window.clearTimeout(timerRef.current);
    timerRef.current = window.setTimeout(() => setCopyState("idle"), 1200);
  };

  const copyLabel = copyTitle ?? `复制${label}`;
  const content = truncate ? (
    <span className="min-w-0 flex-1 truncate">{children}</span>
  ) : (
    children
  );
  return (
    <div className="mb-1.5">
      <div className="mb-0.5 flex items-center gap-1.5">
        <span className="shrink-0 text-[calc(11px*var(--ui-scale))] text-inksoft/70">{label}</span>
        {labelExtra}
        <span className="flex-1" />
        {copyValue && (
          <Tooltip content={copyState === "fail" ? "复制失败" : copyLabel} side="top" align="end">
            <button
              type="button"
              className="rounded p-0.5 text-inksoft/60 transition-colors hover:bg-hover hover:text-ink"
              aria-label={copyLabel}
              onClick={() => void handleCopy()}
            >
              {copyState === "ok" ? (
                <Check size={11} className="text-ok" />
              ) : copyState === "fail" ? (
                <AlertCircle size={11} className="text-err" />
              ) : (
                <Copy size={11} />
              )}
            </button>
          </Tooltip>
        )}
      </div>
      <div
        className={`rounded-md bg-panel2 px-2 py-1 font-mono text-[calc(12px*var(--ui-scale))] selectable ${
          truncate ? "flex min-w-0" : "break-all"
        }`}
      >
        {truncate && fullText ? (
          <Tooltip content={fullText} className="min-w-0 w-full">
            {content}
          </Tooltip>
        ) : (
          content
        )}
      </div>
    </div>
  );
}

/**
 * Server 配置摘要面板。
 *
 * - 未连接：显示连接信息 + 「连接」「编辑配置」按钮；
 * - 已连接（悬浮配置浮层展开时）：显示同样信息，底部按钮换为「重连」「断开」「编辑配置」同行。
 */
function ServerSummary({
  node,
  status,
  onEdit,
}: {
  node: TreeNode;
  status: string;
  /** 打开编辑配置弹窗（由父级持有弹窗状态，避免浮层关闭时连带卸载弹窗） */
  onEdit: () => void;
}) {
  const cfg = useAppStore((s) => s.serverConfigs[node.id]);
  const callTimeoutSecs = useAppStore((s) => s.callTimeoutSecs);
  const { connect, cancelConnect, disconnect, refreshTools } = useAppStore();
  /** 当前全局环境名（连接时配置里的 {{}} 引用按它插值；空串 = 未选择） */
  const envName = useAppStore((s) => activeEnvName(s));
  const connected = status === "connected";

  if (!cfg) {
    return (
      <EmptyState
        icon={<Plug size={32} strokeWidth={1.2} />}
        text={status === "connecting" ? "正在连接 Server…" : "加载配置中…"}
      />
    );
  }

  const isHttp = cfg.transport_type === "streamable_http";
  const connecting = status === "connecting";
  /** 实际生效的调用超时（毫秒）：Server 配置与全局设置（秒）取较大者，与后端 call_tool 一致 */
  const effectiveTimeoutMs = Math.max(cfg.timeout_ms, callTimeoutSecs * 1000);
  const headerRows = rowsOf(cfg.headers);
  const envRows = rowsOf(cfg.env);
  const urlValue = cfg.url?.trim() ? cfg.url : undefined;
  /** 传输类型徽章：放在首行配置（服务地址 / 启动命令）标签右侧 */
  const transportBadge = (
    <span
      className={`chip shrink-0 whitespace-nowrap ${
        isHttp ? "bg-violet-500/10 text-violet-500" : "bg-emerald-500/10 text-emerald-500"
      }`}
    >
      {isHttp ? <Globe size={11} /> : <Terminal size={11} />}
      {isHttp ? "Streamable HTTP" : "stdio"}
    </span>
  );

  return (
    <div className="anim-fade-in p-2">
      {/* 当前环境 + 停用标记 */}
      {(envName || !cfg.enabled) && (
        <div className="mb-2.5 flex items-center gap-1.5">
          {envName && (
            <span className="chip bg-primarysoft text-primarystrong" title={`连接时按环境「${envName}」解析 {{变量名}} 引用`}>
              环境：{envName}
            </span>
          )}
          {!cfg.enabled && <span className="chip bg-warn/10 text-warn">已停用</span>}
        </div>
      )}

      {/* 主要连接信息 */}
      {isHttp ? (
        <SummaryRow
          label="服务地址"
          labelExtra={transportBadge}
          copyValue={urlValue}
          truncate
          fullText={urlValue}
        >
          {cfg.url ?? "（未配置）"}
        </SummaryRow>
      ) : (
        <>
          <SummaryRow
            label="启动命令"
            labelExtra={transportBadge}
            copyValue={cfg.command?.trim() ? cfg.command : undefined}
          >
            {cfg.command ?? "（未配置）"}
          </SummaryRow>
          {cfg.args?.trim() && (
            <SummaryRow label="参数" copyValue={cfg.args}>
              {cfg.args}
            </SummaryRow>
          )}
          {cfg.working_dir?.trim() && (
            <SummaryRow label="工作目录" copyValue={cfg.working_dir}>
              {cfg.working_dir}
            </SummaryRow>
          )}
        </>
      )}

      {headerRows.length > 0 && (
        <SummaryRow
          label="请求头"
          copyValue={rowsToJson(headerRows)}
          copyTitle="复制请求头 JSON（含敏感头明文，注意粘贴场合）"
        >
          {headerRows.map(([k, v]) => (
            <div key={k} className="mb-0.5">
              <span className="text-primarystrong">{k}:</span>{" "}
              {isSensitiveKey(parseSensitiveKeys(cfg.sensitive_headers), k) ? (
                <span className="text-inksoft" title="已标记为敏感信息，值已隐藏">
                  {MASKED_VALUE}
                </span>
              ) : (
                v
              )}
            </div>
          ))}
        </SummaryRow>
      )}
      {envRows.length > 0 && (
        <SummaryRow label="环境变量" copyValue={rowsToJson(envRows)} copyTitle="复制环境变量 JSON">
          {envRows.map(([k, v]) => (
            <div key={k} className="mb-0.5">
              <span className="text-primarystrong">{k}:</span> {v}
            </div>
          ))}
        </SummaryRow>
      )}

      <div className="mb-2.5 flex items-center gap-1 text-[calc(11px*var(--ui-scale))] text-inksoft">
        {/* 全局下限生效时，说明收进时钟图标的悬浮提示，不占行内空间 */}
        <Tooltip
          content={`全局调用超时下限生效（全局设置 ${callTimeoutSecs} 秒），实际按 ${effectiveTimeoutMs} ms 调用`}
          disabled={cfg.timeout_ms >= effectiveTimeoutMs}
        >
          <span
            className={`inline-flex items-center ${
              cfg.timeout_ms < effectiveTimeoutMs ? "cursor-help" : ""
            }`}
          >
            <Clock size={11} />
          </span>
        </Tooltip>{" "}
        调用超时 {effectiveTimeoutMs} ms
      </div>
      {cfg.note?.trim() && (
        <div className="mb-2.5 rounded-md bg-panel2 p-2 text-[calc(12px*var(--ui-scale))] leading-relaxed text-inksoft selectable">
          {cfg.note}
        </div>
      )}

      {/* 操作：已连接 -> 重连 / 断开 / 编辑配置同一行；未连接 -> 连接 / 编辑配置 */}
      {connected ? (
        <div className="grid grid-cols-[1fr_1fr_auto] gap-1">
          <button
            className="btn-primary h-8 !px-1 gap-1 whitespace-nowrap text-[calc(12px*var(--ui-scale))]"
            disabled={connecting}
            onClick={() => void refreshTools(node.id)}
            title="断开并重新连接（刷新工具列表）"
          >
            <RefreshCw size={13} className={connecting ? "animate-spin" : ""} />
            {connecting ? "连接中…" : "重连"}
          </button>
          <button
            className="btn-ghost h-8 !px-1 whitespace-nowrap text-[calc(12px*var(--ui-scale))]"
            onClick={() => void disconnect(node.id)}
          >
            断开
          </button>
          <button
            className="btn-ghost h-8 !px-1 whitespace-nowrap text-[calc(12px*var(--ui-scale))]"
            onClick={onEdit}
          >
            <Pencil size={12} /> 编辑配置
          </button>
        </div>
      ) : (
        <>
          {/* 连接 / 编辑配置同行且平分宽度 */}
          <div className="grid grid-cols-2 gap-1">
            {connecting ? (
              /* 连接中：主按钮切换为「中断连接」，不必干等超时（与状态条小按钮同能力） */
              <button
                className="btn-ghost h-8 !px-1 gap-1 whitespace-nowrap text-[calc(12px*var(--ui-scale))]"
                onClick={() => void cancelConnect(node.id)}
              >
                <Square size={12} className="fill-current text-err" />
                中断连接
              </button>
            ) : (
              <button
                className="btn-primary h-8 !px-1 gap-1 whitespace-nowrap text-[calc(12px*var(--ui-scale))]"
                disabled={!cfg.enabled}
                onClick={() => void connect(node.id)}
              >
                <PlugZap size={14} />
                {status === "error" ? "重试连接" : "连接"}
              </button>
            )}
            <button
              className="btn-ghost h-8 !px-1 whitespace-nowrap text-[calc(12px*var(--ui-scale))]"
              disabled={connecting}
              onClick={onEdit}
            >
              <Pencil size={13} /> 编辑配置
            </button>
          </div>
          <p className="mt-2 text-center text-[calc(11px*var(--ui-scale))] text-inksoft/60">
            提示：双击左侧节点可直接连接
          </p>
        </>
      )}
    </div>
  );
}
