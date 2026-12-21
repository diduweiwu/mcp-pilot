/**
 * 资源树节点自定义图标注册表：key -> Kubai 彩色图标组件。
 *
 * key 持久化到数据库 tree_nodes.icon 列，并随同步目录的 tree.json 分发（跨设备恢复）。
 * key 集合只增不改名；旧数据/新仓库里出现未知 key 时查表返回 undefined，调用方回退默认图标，
 * 绝不因未知 key 报错或丢节点。
 *
 * 图标来自 Kubai Icons（https://icons.kubai.design/，MIT）：
 * 分层彩色图标，整套配色由单一强调色（color）派生，每个图标配一个语义色。
 */
import type { KubaiIconComponent } from "kubai-icons-react";

/* 默认图标（未设置自定义图标的目录 / Server，按类型与传输协议区分） */
import Folder from "kubai-icons-react/icons/folder";
import FolderOpen from "kubai-icons-react/icons/folder-open";
import Terminal from "kubai-icons-react/icons/terminal";
import Globe from "kubai-icons-react/icons/globe";

/* 自定义图标全集（按 key 一一对应，仅打包用到的图标） */
import Activity from "kubai-icons-react/icons/activity";
import Anchor from "kubai-icons-react/icons/anchor";
import Aperture from "kubai-icons-react/icons/aperture";
import Apple from "kubai-icons-react/icons/apple";
import Award from "kubai-icons-react/icons/award";
import Banknote from "kubai-icons-react/icons/banknote";
import Beer from "kubai-icons-react/icons/beer";
import Bell from "kubai-icons-react/icons/bell";
import Bicycle from "kubai-icons-react/icons/bicycle";
import Binary from "kubai-icons-react/icons/binary";
import Bird from "kubai-icons-react/icons/bird";
import Bluetooth from "kubai-icons-react/icons/bluetooth";
import BookMarked from "kubai-icons-react/icons/book-marked";
import BookOpen from "kubai-icons-react/icons/book-open";
import Bot from "kubai-icons-react/icons/bot";
import Braces from "kubai-icons-react/icons/braces";
import Brain from "kubai-icons-react/icons/brain";
import Briefcase from "kubai-icons-react/icons/briefcase";
import Bug from "kubai-icons-react/icons/bug";
import Building from "kubai-icons-react/icons/building";
import Cable from "kubai-icons-react/icons/cable";
import Calculator from "kubai-icons-react/icons/calculator";
import Calendar from "kubai-icons-react/icons/calendar";
import Camera from "kubai-icons-react/icons/camera";
import Car from "kubai-icons-react/icons/car";
import Cat from "kubai-icons-react/icons/cat";
import ChartBar from "kubai-icons-react/icons/chart-bar";
import ChartLine from "kubai-icons-react/icons/chart-line";
import Clock from "kubai-icons-react/icons/clock";
import Cloud from "kubai-icons-react/icons/cloud";
import CloudRain from "kubai-icons-react/icons/cloud-rain";
import Code from "kubai-icons-react/icons/code";
import Coffee from "kubai-icons-react/icons/coffee";
import Coins from "kubai-icons-react/icons/coins";
import Compass from "kubai-icons-react/icons/compass";
import Cpu from "kubai-icons-react/icons/cpu";
import CreditCard from "kubai-icons-react/icons/credit-card";
import Crown from "kubai-icons-react/icons/crown";
import Cube from "kubai-icons-react/icons/cube";
import Database from "kubai-icons-react/icons/database";
import Dog from "kubai-icons-react/icons/dog";
import Dumbbell from "kubai-icons-react/icons/dumbbell";
import Export from "kubai-icons-react/icons/export";
import Eye from "kubai-icons-react/icons/eye";
import FileArchive from "kubai-icons-react/icons/file-archive";
import FileCode from "kubai-icons-react/icons/file-code";
import FileText from "kubai-icons-react/icons/file-text";
import Film from "kubai-icons-react/icons/film";
import Fingerprint from "kubai-icons-react/icons/fingerprint";
import Fish from "kubai-icons-react/icons/fish";
import Flag from "kubai-icons-react/icons/flag";
import Flame from "kubai-icons-react/icons/flame";
import Flower from "kubai-icons-react/icons/flower";
import Gamepad from "kubai-icons-react/icons/gamepad";
import Gauge from "kubai-icons-react/icons/gauge";
import Gem from "kubai-icons-react/icons/gem";
import GitBranch from "kubai-icons-react/icons/git-branch";
import GitCommit from "kubai-icons-react/icons/git-commit";
import GitMerge from "kubai-icons-react/icons/git-merge";
import Glasses from "kubai-icons-react/icons/glasses";
import Hammer from "kubai-icons-react/icons/hammer";
import HardDrive from "kubai-icons-react/icons/hard-drive";
import Headphones from "kubai-icons-react/icons/headphones";
import Heart from "kubai-icons-react/icons/heart";
import Home from "kubai-icons-react/icons/home";
import Hospital from "kubai-icons-react/icons/hospital";
import Hourglass from "kubai-icons-react/icons/hourglass";
import ImageIcon from "kubai-icons-react/icons/image";
import Import from "kubai-icons-react/icons/import";
import Inbox from "kubai-icons-react/icons/inbox";
import KeyRound from "kubai-icons-react/icons/key-round";
import Laptop from "kubai-icons-react/icons/laptop";
import Layers from "kubai-icons-react/icons/layers";
import Leaf from "kubai-icons-react/icons/leaf";
import Lightbulb from "kubai-icons-react/icons/lightbulb";
import Link from "kubai-icons-react/icons/link";
import Lock from "kubai-icons-react/icons/lock";
import Mail from "kubai-icons-react/icons/mail";
import MapIcon from "kubai-icons-react/icons/map";
import Medal from "kubai-icons-react/icons/medal";
import MessageSquare from "kubai-icons-react/icons/message-square";
import Mic from "kubai-icons-react/icons/mic";
import Monitor from "kubai-icons-react/icons/monitor";
import Moon from "kubai-icons-react/icons/moon";
import Music from "kubai-icons-react/icons/music";
import Network from "kubai-icons-react/icons/network";
import Package from "kubai-icons-react/icons/package";
import Paintbrush from "kubai-icons-react/icons/paintbrush";
import Palette from "kubai-icons-react/icons/palette";
import Paperclip from "kubai-icons-react/icons/paperclip";
import PenTool from "kubai-icons-react/icons/pen-tool";
import Pencil from "kubai-icons-react/icons/pencil";
import Phone from "kubai-icons-react/icons/phone";
import PiggyBank from "kubai-icons-react/icons/piggy-bank";
import Pill from "kubai-icons-react/icons/pill";
import Pin from "kubai-icons-react/icons/pin";
import Pizza from "kubai-icons-react/icons/pizza";
import Plane from "kubai-icons-react/icons/plane";
import Plug from "kubai-icons-react/icons/plug";
import Power from "kubai-icons-react/icons/power";
import Puzzle from "kubai-icons-react/icons/puzzle";
import Radio from "kubai-icons-react/icons/radio";
import Receipt from "kubai-icons-react/icons/receipt";
import Rocket from "kubai-icons-react/icons/rocket";
import Router from "kubai-icons-react/icons/router";
import Rss from "kubai-icons-react/icons/rss";
import Ruler from "kubai-icons-react/icons/ruler";
import Satellite from "kubai-icons-react/icons/satellite";
import Scan from "kubai-icons-react/icons/scan";
import ScanQr from "kubai-icons-react/icons/scan-qr";
import Scissors from "kubai-icons-react/icons/scissors";
import Search from "kubai-icons-react/icons/search";
import Send from "kubai-icons-react/icons/send";
import Server from "kubai-icons-react/icons/server";
import Shield from "kubai-icons-react/icons/shield";
import ShieldCheck from "kubai-icons-react/icons/shield-check";
import Ship from "kubai-icons-react/icons/ship";
import ShoppingCart from "kubai-icons-react/icons/shopping-cart";
import Sigma from "kubai-icons-react/icons/sigma";
import Smartphone from "kubai-icons-react/icons/smartphone";
import Snowflake from "kubai-icons-react/icons/snowflake";
import Sparkles from "kubai-icons-react/icons/sparkles";
import Speaker from "kubai-icons-react/icons/speaker";
import Star from "kubai-icons-react/icons/star";
import Stethoscope from "kubai-icons-react/icons/stethoscope";
import Store from "kubai-icons-react/icons/store";
import Sun from "kubai-icons-react/icons/sun";
import Table from "kubai-icons-react/icons/table";
import Tablet from "kubai-icons-react/icons/tablet";
import Tag from "kubai-icons-react/icons/tag";
import Target from "kubai-icons-react/icons/target";
import Timer from "kubai-icons-react/icons/timer";
import TreePine from "kubai-icons-react/icons/tree-pine";
import TrendingUp from "kubai-icons-react/icons/trending-up";
import Trophy from "kubai-icons-react/icons/trophy";
import Truck from "kubai-icons-react/icons/truck";
import Tv from "kubai-icons-react/icons/tv";
import Umbrella from "kubai-icons-react/icons/umbrella";
import Usb from "kubai-icons-react/icons/usb";
import Users from "kubai-icons-react/icons/users";
import Video from "kubai-icons-react/icons/video";
import Wallet from "kubai-icons-react/icons/wallet";
import Webhook from "kubai-icons-react/icons/webhook";
import Wifi from "kubai-icons-react/icons/wifi";
import Workflow from "kubai-icons-react/icons/workflow";
import Wrench from "kubai-icons-react/icons/wrench";
import Zap from "kubai-icons-react/icons/zap";

/** 目录默认图标配色（琥珀色） */
export const DEFAULT_FOLDER_COLOR = "#F59E0B";
/** Server 默认图标配色：stdio 终端绿 / Streamable HTTP 地球紫 */
export const DEFAULT_STDIO_COLOR = "#10B981";
export const DEFAULT_HTTP_COLOR = "#8B5CF6";

/** 未设置自定义图标时的目录默认图标（展开/收起两态） */
export const DefaultFolderIcon: KubaiIconComponent = Folder;
export const DefaultFolderOpenIcon: KubaiIconComponent = FolderOpen;
/** Server 默认图标（按传输协议） */
export const DefaultStdioIcon: KubaiIconComponent = Terminal;
export const DefaultHttpIcon: KubaiIconComponent = Globe;

/** 单个可选图标的定义 */
export interface NodeIconDef {
  /** 持久化 key（数据库 / tree.json 存储，只增不改名） */
  key: string;
  /** 中文语义名（选择器悬浮提示用） */
  label: string;
  /** Kubai 图标组件 */
  Icon: KubaiIconComponent;
  /** 强调色（Kubai 图标整套明暗配色由它派生） */
  color: string;
}

/** 可选图标全集（按语义分组排列，选择器网格顺序即此顺序） */
export const NODE_ICONS: NodeIconDef[] = [
  /* ---------- 基础设施 ---------- */
  { key: "database", label: "数据库", Icon: Database, color: "#3B82F6" },
  { key: "cloud", label: "云服务", Icon: Cloud, color: "#0EA5E9" },
  { key: "globe", label: "网络", Icon: Globe, color: "#06B6D4" },
  { key: "server", label: "服务器", Icon: Server, color: "#6366F1" },
  { key: "terminal", label: "终端", Icon: Terminal, color: "#10B981" },
  { key: "hard-drive", label: "磁盘", Icon: HardDrive, color: "#64748B" },
  { key: "wifi", label: "无线", Icon: Wifi, color: "#0EA5E9" },
  { key: "link", label: "链接", Icon: Link, color: "#3B82F6" },
  { key: "network", label: "网络拓扑", Icon: Network, color: "#6366F1" },
  { key: "router", label: "路由", Icon: Router, color: "#14B8A6" },
  { key: "cable", label: "网线", Icon: Cable, color: "#64748B" },
  { key: "plug", label: "插头", Icon: Plug, color: "#F59E0B" },
  { key: "plug-zap", label: "电源", Icon: Power, color: "#EAB308" },
  { key: "radio", label: "无线电", Icon: Radio, color: "#F43F5E" },
  { key: "satellite", label: "卫星", Icon: Satellite, color: "#8B5CF6" },
  { key: "bluetooth", label: "蓝牙", Icon: Bluetooth, color: "#3B82F6" },
  { key: "usb", label: "USB", Icon: Usb, color: "#64748B" },
  { key: "scan-line", label: "扫描", Icon: Scan, color: "#06B6D4" },
  { key: "qr-code", label: "二维码", Icon: ScanQr, color: "#64748B" },
  { key: "webhook", label: "Webhook", Icon: Webhook, color: "#8B5CF6" },
  { key: "workflow", label: "工作流", Icon: Workflow, color: "#6366F1" },
  { key: "cpu", label: "芯片", Icon: Cpu, color: "#F97316" },
  { key: "zap", label: "闪电", Icon: Zap, color: "#F59E0B" },
  { key: "gauge", label: "仪表盘", Icon: Gauge, color: "#14B8A6" },
  { key: "activity", label: "监控", Icon: Activity, color: "#22C55E" },

  /* ---------- 开发 ---------- */
  { key: "bot", label: "机器人", Icon: Bot, color: "#8B5CF6" },
  { key: "brain-circuit", label: "AI", Icon: Brain, color: "#EC4899" },
  { key: "sparkles", label: "魔法", Icon: Sparkles, color: "#D946EF" },
  { key: "code", label: "代码", Icon: Code, color: "#3B82F6" },
  { key: "binary", label: "二进制", Icon: Binary, color: "#64748B" },
  { key: "braces", label: "花括号", Icon: Braces, color: "#F97316" },
  { key: "file-json", label: "JSON 文件", Icon: FileCode, color: "#F59E0B" },
  { key: "git-branch", label: "分支", Icon: GitBranch, color: "#F97316" },
  { key: "git-commit-horizontal", label: "提交", Icon: GitCommit, color: "#F97316" },
  { key: "git-merge", label: "合并", Icon: GitMerge, color: "#F97316" },
  { key: "bug", label: "调试", Icon: Bug, color: "#EF4444" },
  { key: "wrench", label: "工具", Icon: Wrench, color: "#64748B" },
  { key: "package", label: "包", Icon: Package, color: "#F59E0B" },
  { key: "layers", label: "图层", Icon: Layers, color: "#6366F1" },
  { key: "box", label: "盒子", Icon: Cube, color: "#06B6D4" },
  { key: "puzzle", label: "扩展", Icon: Puzzle, color: "#A855F7" },
  { key: "key-round", label: "密钥", Icon: KeyRound, color: "#F59E0B" },
  { key: "lock", label: "锁", Icon: Lock, color: "#64748B" },
  { key: "shield", label: "安全", Icon: Shield, color: "#3B82F6" },
  { key: "shield-check", label: "认证", Icon: ShieldCheck, color: "#10B981" },
  { key: "fingerprint", label: "指纹", Icon: Fingerprint, color: "#8B5CF6" },
  { key: "sigma", label: "公式", Icon: Sigma, color: "#A855F7" },
  { key: "bar-chart-3", label: "柱状图", Icon: ChartBar, color: "#3B82F6" },

  /* ---------- 图表 ---------- */
  { key: "line-chart", label: "折线图", Icon: ChartLine, color: "#14B8A6" },
  { key: "trending-up", label: "趋势", Icon: TrendingUp, color: "#22C55E" },
  { key: "table-2", label: "表格", Icon: Table, color: "#06B6D4" },
  { key: "calculator", label: "计算器", Icon: Calculator, color: "#64748B" },
  { key: "briefcase", label: "工作", Icon: Briefcase, color: "#B45309" },

  /* ---------- 商务 ---------- */
  { key: "building-2", label: "组织", Icon: Building, color: "#64748B" },
  { key: "users", label: "团队", Icon: Users, color: "#3B82F6" },
  { key: "wallet", label: "钱包", Icon: Wallet, color: "#F59E0B" },
  { key: "credit-card", label: "银行卡", Icon: CreditCard, color: "#6366F1" },
  { key: "banknote", label: "钞票", Icon: Banknote, color: "#22C55E" },
  { key: "coins", label: "硬币", Icon: Coins, color: "#EAB308" },
  { key: "piggy-bank", label: "存钱罐", Icon: PiggyBank, color: "#EC4899" },
  { key: "receipt", label: "收据", Icon: Receipt, color: "#64748B" },
  { key: "shopping-cart", label: "购物车", Icon: ShoppingCart, color: "#10B981" },
  { key: "store", label: "商店", Icon: Store, color: "#F97316" },
  { key: "tag", label: "标签", Icon: Tag, color: "#14B8A6" },
  { key: "target", label: "目标", Icon: Target, color: "#EF4444" },
  { key: "award", label: "奖章", Icon: Award, color: "#F59E0B" },
  { key: "trophy", label: "奖杯", Icon: Trophy, color: "#EAB308" },
  { key: "medal", label: "勋章", Icon: Medal, color: "#F97316" },
  { key: "crown", label: "皇冠", Icon: Crown, color: "#EAB308" },
  { key: "gem", label: "宝石", Icon: Gem, color: "#06B6D4" },
  { key: "mail", label: "邮件", Icon: Mail, color: "#0EA5E9" },

  /* ---------- 文档与沟通 ---------- */
  { key: "message-square", label: "消息", Icon: MessageSquare, color: "#06B6D4" },
  { key: "send", label: "发送", Icon: Send, color: "#3B82F6" },
  { key: "phone", label: "电话", Icon: Phone, color: "#10B981" },
  { key: "bell", label: "铃铛", Icon: Bell, color: "#F59E0B" },
  { key: "book-open", label: "文档", Icon: BookOpen, color: "#6366F1" },
  { key: "file-text", label: "文件", Icon: FileText, color: "#64748B" },
  { key: "bookmark", label: "书签", Icon: BookMarked, color: "#F43F5E" },
  { key: "folder-open", label: "打开的目录", Icon: FolderOpen, color: "#F59E0B" },
  { key: "archive", label: "归档", Icon: FileArchive, color: "#64748B" },
  { key: "inbox", label: "收件箱", Icon: Inbox, color: "#3B82F6" },
  { key: "download", label: "下载", Icon: Import, color: "#22C55E" },
  { key: "upload", label: "上传", Icon: Export, color: "#3B82F6" },
  { key: "smartphone", label: "手机", Icon: Smartphone, color: "#64748B" },

  /* ---------- 设备 ---------- */
  { key: "tablet", label: "平板", Icon: Tablet, color: "#64748B" },
  { key: "monitor", label: "显示器", Icon: Monitor, color: "#6366F1" },
  { key: "laptop", label: "笔记本", Icon: Laptop, color: "#64748B" },
  { key: "tv", label: "电视", Icon: Tv, color: "#A855F7" },
  { key: "camera", label: "相机", Icon: Camera, color: "#F43F5E" },
  { key: "image", label: "图片", Icon: ImageIcon, color: "#8B5CF6" },
  { key: "music", label: "音乐", Icon: Music, color: "#EC4899" },
  { key: "video", label: "视频", Icon: Video, color: "#EF4444" },
  { key: "film", label: "影视", Icon: Film, color: "#A855F7" },
  { key: "mic", label: "麦克风", Icon: Mic, color: "#F43F5E" },
  { key: "headphones", label: "耳机", Icon: Headphones, color: "#6366F1" },
  { key: "speaker", label: "音箱", Icon: Speaker, color: "#F97316" },
  { key: "aperture", label: "光圈", Icon: Aperture, color: "#06B6D4" },
  { key: "rss", label: "订阅", Icon: Rss, color: "#F97316" },
  { key: "glasses", label: "眼镜", Icon: Glasses, color: "#64748B" },
  { key: "eye", label: "眼睛", Icon: Eye, color: "#3B82F6" },
  { key: "coffee", label: "咖啡", Icon: Coffee, color: "#92400E" },

  /* ---------- 生活 ---------- */
  { key: "beer", label: "啤酒", Icon: Beer, color: "#F59E0B" },
  { key: "pizza", label: "披萨", Icon: Pizza, color: "#F97316" },
  { key: "apple", label: "苹果", Icon: Apple, color: "#EF4444" },
  { key: "home", label: "家", Icon: Home, color: "#10B981" },
  { key: "plane", label: "飞机", Icon: Plane, color: "#0EA5E9" },
  { key: "car", label: "汽车", Icon: Car, color: "#3B82F6" },
  { key: "truck", label: "卡车", Icon: Truck, color: "#64748B" },
  { key: "bike", label: "自行车", Icon: Bicycle, color: "#14B8A6" },
  { key: "ship", label: "轮船", Icon: Ship, color: "#3B82F6" },
  { key: "map", label: "地图", Icon: MapIcon, color: "#10B981" },
  { key: "compass", label: "指南针", Icon: Compass, color: "#F97316" },
  { key: "umbrella", label: "雨伞", Icon: Umbrella, color: "#8B5CF6" },
  { key: "sun", label: "太阳", Icon: Sun, color: "#F59E0B" },
  { key: "moon", label: "月亮", Icon: Moon, color: "#6366F1" },
  { key: "cloud-rain", label: "雨天", Icon: CloudRain, color: "#0EA5E9" },
  { key: "snowflake", label: "雪花", Icon: Snowflake, color: "#06B6D4" },
  { key: "flame", label: "火焰", Icon: Flame, color: "#F97316" },
  { key: "leaf", label: "叶子", Icon: Leaf, color: "#22C55E" },
  { key: "flower-2", label: "花朵", Icon: Flower, color: "#EC4899" },
  { key: "tree-pine", label: "松树", Icon: TreePine, color: "#10B981" },
  { key: "bird", label: "小鸟", Icon: Bird, color: "#0EA5E9" },
  { key: "cat", label: "猫", Icon: Cat, color: "#F59E0B" },
  { key: "dog", label: "狗", Icon: Dog, color: "#B45309" },
  { key: "fish", label: "鱼", Icon: Fish, color: "#06B6D4" },
  { key: "hospital", label: "医院", Icon: Hospital, color: "#EF4444" },
  { key: "pill", label: "药丸", Icon: Pill, color: "#F43F5E" },
  { key: "stethoscope", label: "听诊器", Icon: Stethoscope, color: "#14B8A6" },
  { key: "dumbbell", label: "哑铃", Icon: Dumbbell, color: "#64748B" },
  { key: "gamepad-2", label: "游戏", Icon: Gamepad, color: "#8B5CF6" },
  { key: "clock", label: "时钟", Icon: Clock, color: "#64748B" },

  /* ---------- 时间与装饰 ---------- */
  { key: "timer", label: "计时器", Icon: Timer, color: "#F97316" },
  { key: "hourglass", label: "沙漏", Icon: Hourglass, color: "#F59E0B" },
  { key: "calendar", label: "日历", Icon: Calendar, color: "#EF4444" },
  { key: "rocket", label: "火箭", Icon: Rocket, color: "#6366F1" },
  { key: "star", label: "星标", Icon: Star, color: "#EAB308" },
  { key: "heart", label: "喜爱", Icon: Heart, color: "#F43F5E" },
  { key: "flag", label: "旗帜", Icon: Flag, color: "#EF4444" },
  { key: "lightbulb", label: "灵感", Icon: Lightbulb, color: "#F59E0B" },
  { key: "search", label: "搜索", Icon: Search, color: "#64748B" },
  { key: "hammer", label: "锤子", Icon: Hammer, color: "#64748B" },
  { key: "scissors", label: "剪刀", Icon: Scissors, color: "#F43F5E" },
  { key: "ruler", label: "尺子", Icon: Ruler, color: "#F59E0B" },
  { key: "paintbrush", label: "画笔", Icon: Paintbrush, color: "#EC4899" },
  { key: "palette", label: "调色板", Icon: Palette, color: "#A855F7" },
  { key: "pencil", label: "铅笔", Icon: Pencil, color: "#F59E0B" },
  { key: "pen-tool", label: "钢笔", Icon: PenTool, color: "#6366F1" },
  { key: "paperclip", label: "回形针", Icon: Paperclip, color: "#64748B" },
  { key: "pin", label: "图钉", Icon: Pin, color: "#EF4444" },
  { key: "anchor", label: "锚", Icon: Anchor, color: "#3B82F6" },
];

/** key -> 定义索引（查表渲染用） */
const byKey = new Map(NODE_ICONS.map((d) => [d.key, d]));

/**
 * 按 key 查图标定义；未注册（旧数据 / 后续版本移除）返回 undefined，调用方回退默认图标。
 *
 * @example
 * const def = nodeIconByKey(node.icon); // undefined = 用默认图标
 */
export function nodeIconByKey(key?: string | null): NodeIconDef | undefined {
  return key ? byKey.get(key) : undefined;
}

/**
 * 随机取一个图标定义（「一键随机」按钮用）。
 *
 * @example
 * const def = randomNodeIcon(); // { key: "rocket", ... }
 */
export function randomNodeIcon(): NodeIconDef {
  return NODE_ICONS[Math.floor(Math.random() * NODE_ICONS.length)];
}
