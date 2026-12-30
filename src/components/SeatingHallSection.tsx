/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useMemo, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  Search,
  X,
  ZoomIn,
  ZoomOut,
  RotateCcw,
  Maximize2,
  MapPin,
  Users,
  Copy,
  Check,
  ChevronLeft,
  ChevronRight,
  LayoutGrid,
  Map as MapIcon,
  FileText,
  Baby,
  ArrowUpRight,
  Navigation,
} from "lucide-react";
import {
  SEATING_TABLES,
  ACTIVE_GUEST_TABLES,
  TOTAL_GUESTS_COUNT,
  TOTAL_CAPACITY_COUNT,
  ZONE_LABELS,
  FLOOR_PLAN_PDF_URL,
  FLOOR_PLAN_UPDATED_DATE,
  getWalkingDirection,
  type SeatingTable,
  type TableZone,
} from "../data/seatingData";

type Locale = "en" | "zh" | "bm";
type FilterKey =
  | "all"
  | "vip"
  | "jessie"
  | "eddie-friends"
  | "eddie-family"
  | "community"
  | "open-seats"
  | "baby-chairs";

type ViewMode = "map" | "directory";

interface SeatingHallSectionProps {
  locale: Locale;
}

const COPY: Record<
  Locale,
  {
    kicker: string;
    title: string;
    desc: string;
    statGuests: string;
    statTables: string;
    searchPlaceholder: string;
    viewMap: string;
    viewDirectory: string;
    allTables: string;
    filterVip: string;
    filterJessie: string;
    filterEddieFriends: string;
    filterFamily: string;
    filterCommunity: string;
    stageLabel: string;
    entranceLabel: string;
    aisleLabel: string;
    fullBadge: string;
    openSeatsLabel: string;
    seatedLabel: string;
    fromEntrance: string;
    guestRoster: string;
    copyInfo: string;
    copied: string;
    prevTable: string;
    nextTable: string;
    noMatches: string;
    clearSearch: string;
    matchingResults: string;
    seatsTotal: string;
    openOriginalFloorPlan: string;
    expandMap: string;
    close: string;
    utilityNoteStaff: string;
    utilityNoteReserve: string;
    legendTitle: string;
    clickTip: string;
    updatedLabel: string;
    floorPlanTab: string;
    directoryShowing: string;
  }
> = {
  en: {
    kicker: "03 / Banquet Hall & Seating",
    title: "Hall & Guest List",
    desc: "Explore the New Lagoon banquet hall floor plan and find your exact table, seat roster, and walking path from the main entrance.",
    statGuests: "Seated Guests",
    statTables: "Active Tables",
    searchPlaceholder: "Search your name",
    viewMap: "Floor Plan",
    viewDirectory: "Guest Directory",
    allTables: "All Tables",
    filterVip: "VIP 主家席",
    filterJessie: "Jessie's Side",
    filterEddieFriends: "Eddie's Crew",
    filterFamily: "Family",
    filterCommunity: "Schools & Groups",
    stageLabel: "STAGE 舞台",
    entranceLabel: "ENTRANCE 入口",
    aisleLabel: "GRAND AISLE",
    fullBadge: "Full Table",
    openSeatsLabel: "open seat(s)",
    seatedLabel: "Seated",
    fromEntrance: "Direction from Entrance",
    guestRoster: "Guest Roster",
    copyInfo: "Copy Table Info",
    copied: "Copied",
    prevTable: "Prev",
    nextTable: "Next",
    noMatches: "No guest or table matched your search.",
    clearSearch: "Clear Search",
    matchingResults: "Matching Guests & Tables",
    seatsTotal: "total seats",
    openOriginalFloorPlan: "Original Floor Plan PDF",
    expandMap: "Full Screen",
    close: "Close",
    utilityNoteStaff: "No table number assigned. Dedicated seating for wedding crew, photographers & production.",
    utilityNoteReserve: "Standby spare table positioned beside the entrance for last-minute or overflow seating.",
    legendTitle: "Hall Legend",
    clickTip: "Select any table to inspect its guest list & walking route",
    updatedLabel: "Floor plan updated",
    floorPlanTab: "Interactive Map",
    directoryShowing: "Showing",
  },
  zh: {
    kicker: "03 / 宴会厅与席位表",
    title: "席位与宾客",
    desc: "查看马六甲新海天（New Lagoon）宴会厅实时平面图，输入姓名或桌号即可快速定位您的餐桌、同桌亲友与入场路线。",
    statGuests: "已排宾客",
    statTables: "正式席桌",
    searchPlaceholder: "搜索您的姓名",
    viewMap: "大厅平面图",
    viewDirectory: "完整宾客名册",
    allTables: "全部桌位",
    filterVip: "主家席 VIP",
    filterJessie: "女方亲友",
    filterEddieFriends: "Eddie 好友",
    filterFamily: "男方亲属",
    filterCommunity: "学校与社团",
    stageLabel: "STAGE 舞台",
    entranceLabel: "ENTRANCE 入口",
    aisleLabel: "中央红毯走道",
    fullBadge: "已满座",
    openSeatsLabel: "个空位",
    seatedLabel: "已安排",
    fromEntrance: "从主入口步行指引",
    guestRoster: "同桌宾客名单",
    copyInfo: "复制桌位信息",
    copied: "已复制",
    prevTable: "上一桌",
    nextTable: "下一桌",
    noMatches: "未找到匹配的宾客姓名或桌号。",
    clearSearch: "清除搜索",
    matchingResults: "搜索匹配结果",
    seatsTotal: "总席位",
    openOriginalFloorPlan: "查看原始平面图 PDF",
    expandMap: "全屏查看",
    close: "关闭",
    utilityNoteStaff: "不设桌号，供婚礼摄影、化妆及工作人员使用。",
    utilityNoteReserve: "位于入口旁的机动备桌，供临时增加的宾客使用。",
    legendTitle: "区域图例",
    clickTip: "点击任意圆桌即可查看同桌名单与入场路线",
    updatedLabel: "平面图更新于",
    floorPlanTab: "互动平面图",
    directoryShowing: "当前显示",
  },
  bm: {
    kicker: "03 / Pelan Dewan & Tempat Duduk",
    title: "Dewan & Tetamu",
    desc: "Terokai pelan lantai dewan jamuan New Lagoon dan cari nombor meja, senarai tetamu, serta arah laluan dari pintu masuk utama.",
    statGuests: "Tetamu Berdaftar",
    statTables: "Meja Aktif",
    searchPlaceholder: "Cari nama anda",
    viewMap: "Pelan Lantai",
    viewDirectory: "Direktori Tetamu",
    allTables: "Semua Meja",
    filterVip: "VIP 主家席",
    filterJessie: "Pihak Jessie",
    filterEddieFriends: "Rakan Eddie",
    filterFamily: "Keluarga",
    filterCommunity: "Sekolah & Kelab",
    stageLabel: "PENTAS 舞台",
    entranceLabel: "PINTU MASUK 入口",
    aisleLabel: "LALUAN UTAMA",
    fullBadge: "Penuh",
    openSeatsLabel: "kerusi kosong",
    seatedLabel: "Duduk",
    fromEntrance: "Arah dari Pintu Masuk",
    guestRoster: "Senarai Tetamu Meja",
    copyInfo: "Salin Info Meja",
    copied: "Disalin",
    prevTable: "Sebelum",
    nextTable: "Seterusnya",
    noMatches: "Tiada nama tetamu atau meja ditemui.",
    clearSearch: "Padam Carian",
    matchingResults: "Hasil Carian Sepadan",
    seatsTotal: "jumlah kerusi",
    openOriginalFloorPlan: "PDF Pelan Lantai Asal",
    expandMap: "Skrin Penuh",
    close: "Tutup",
    utilityNoteStaff: "Tiada nombor meja. Dikhaskan untuk krew dan urusetia majlis.",
    utilityNoteReserve: "Meja simpanan berhampiran pintu masuk untuk tetamu tambahan.",
    legendTitle: "Petunjuk Zon",
    clickTip: "Klik mana-mana meja untuk senarai tetamu & arah laluan",
    updatedLabel: "Pelan dikemas kini",
    floorPlanTab: "Peta Interaktif",
    directoryShowing: "Memaparkan",
  },
};

// ===================== SVG COORDINATE GEOMETRY (MATCHING UPLOADED PDF) =====================
const SVG_W = 840;
const SVG_H = 1040;
const AISLE_X = 420;
const ENTRANCE_Y = 968;

function getTableCenter(table: SeatingTable): { x: number; y: number; r: number } {
  if (table.wing === "head") {
    const xs = [180, 290, 420, 550, 660];
    return {
      x: xs[table.col] ?? 420,
      y: 138,
      r: table.col === 2 ? 50 : 39,
    };
  }
  const leftCols = [94, 198, 302];
  const rightCols = [538, 642, 746];
  const y = 232 + (table.row - 1) * 86;
  const x = table.wing === "left" ? leftCols[table.col] ?? 94 : rightCols[table.col] ?? 538;
  return { x, y, r: 36 };
}

/** Orthogonal dashed walking route from Entrance 入口 up the central aisle to the selected table */
function getRoutePath(table: SeatingTable): string {
  const { x, y, r } = getTableCenter(table);
  if (table.wing === "head" && table.col === 2) {
    return `M ${AISLE_X} ${ENTRANCE_Y - 22} L ${AISLE_X} ${y + r + 8}`;
  }
  const turnY = y;
  const targetX = table.wing === "left" || (table.wing === "head" && table.col < 2) ? x + r + 5 : x - r - 5;
  if (table.wing === "head") {
    const approachY = y + 58;
    return `M ${AISLE_X} ${ENTRANCE_Y - 22} L ${AISLE_X} ${approachY} L ${x} ${approachY} L ${x} ${y + r + 5}`;
  }
  return `M ${AISLE_X} ${ENTRANCE_Y - 22} L ${AISLE_X} ${turnY} L ${targetX} ${turnY}`;
}

function getZoneVisuals(zone: TableZone) {
  switch (zone) {
    case "vip":
      return {
        fill: "#FFF8E7",
        stroke: "#8B0000",
        text: "#5B0202",
        sub: "#8B0000",
        badgeBg: "bg-[#5B0202]",
        badgeText: "text-[#EDE7C7]",
        swatch: "bg-[#FFF8E7] border-[#8B0000]",
      };
    case "jessie":
      return {
        fill: "#CFEBE4",
        stroke: "#1D6F66",
        text: "#0E3F39",
        sub: "#1D6F66",
        badgeBg: "bg-[#1D6F66]",
        badgeText: "text-white",
        swatch: "bg-[#CFEBE4] border-[#1D6F66]",
      };
    case "eddie-friends":
      return {
        fill: "#F4DD8C",
        stroke: "#9A720C",
        text: "#452C00",
        sub: "#7A5704",
        badgeBg: "bg-[#A88116]",
        badgeText: "text-white",
        swatch: "bg-[#F4DD8C] border-[#9A720C]",
      };
    case "staff":
      return {
        fill: "#D8E0E5",
        stroke: "#5E6E7C",
        text: "#24313D",
        sub: "#475569",
        badgeBg: "bg-[#475569]",
        badgeText: "text-white",
        swatch: "bg-[#D8E0E5] border-[#5E6E7C]",
      };
    case "reserve":
      return {
        fill: "#C4CBD0",
        stroke: "#475569",
        text: "#1E293B",
        sub: "#334155",
        badgeBg: "bg-[#334155]",
        badgeText: "text-white",
        swatch: "bg-[#C4CBD0] border-[#475569]",
      };
    case "community":
      return {
        fill: "#FCF7E8",
        stroke: "#7B4F28",
        text: "#431D08",
        sub: "#7B4F28",
        badgeBg: "bg-[#7B4F28]",
        badgeText: "text-[#FCF7E8]",
        swatch: "bg-[#FCF7E8] border-[#7B4F28]",
      };
    default:
      return {
        fill: "#FFFFFF",
        stroke: "#6B4E3D",
        text: "#3B130B",
        sub: "#6E4B3A",
        badgeBg: "bg-[#5B0202]/85",
        badgeText: "text-[#EDE7C7]",
        swatch: "bg-white border-[#6B4E3D]",
      };
  }
}

function tableMatchesQuery(table: SeatingTable, normalizedQuery: string): boolean {
  if (!normalizedQuery) return true;
  if (table.code.toLowerCase().includes(normalizedQuery)) return true;
  if (table.title.toLowerCase().includes(normalizedQuery)) return true;
  if (table.subtitle && table.subtitle.toLowerCase().includes(normalizedQuery)) return true;
  if (table.keywords?.some((k) => k.toLowerCase().includes(normalizedQuery))) return true;
  if (table.guests.some((g) => g.toLowerCase().includes(normalizedQuery))) return true;
  return false;
}

function tableMatchesFilter(table: SeatingTable, filter: FilterKey): boolean {
  if (filter === "all") return true;
  if (filter === "open-seats") return Boolean(table.notFull);
  if (filter === "baby-chairs") return Boolean(table.babyChairs);
  return table.zone === filter;
}

/** Architectural miniature 10/11-seat round table diagram for the inspector panel */
function MiniSeatRing({ table }: { table: SeatingTable }) {
  if (table.capacity === 0) return null;
  const total = table.capacity;
  const filled = table.guests.length;
  const size = 92;
  const cx = size / 2;
  const cy = size / 2;
  const tableR = 23;
  const seatRingR = 35;

  return (
    <svg
      width={size}
      height={size}
      viewBox={`0 0 ${size} ${size}`}
      aria-label={`${filled} of ${total} seats filled`}
      className="shrink-0"
    >
      {/* Center round table */}
      <circle
        cx={cx}
        cy={cy}
        r={tableR}
        fill={getZoneVisuals(table.zone).fill}
        stroke={getZoneVisuals(table.zone).stroke}
        strokeWidth="1.5"
      />
      <text
        x={cx}
        y={cy + 3.5}
        textAnchor="middle"
        fontSize="10"
        fontWeight="600"
        fill={getZoneVisuals(table.zone).text}
        className="font-mono"
      >
        {filled}/{total}
      </text>
      {/* Surrounding seats */}
      {Array.from({ length: total }).map((_, i) => {
        const angle = (i / total) * Math.PI * 2 - Math.PI / 2;
        const sx = cx + Math.cos(angle) * seatRingR;
        const sy = cy + Math.sin(angle) * seatRingR;
        const isFilled = i < filled;
        return (
          <circle
            key={i}
            cx={sx}
            cy={sy}
            r={isFilled ? 4.4 : 4.2}
            fill={isFilled ? "#8B0000" : "#F6F2DE"}
            stroke={isFilled ? "#5B0202" : "#D4AF37"}
            strokeWidth={isFilled ? 1 : 1.2}
            strokeDasharray={isFilled ? undefined : "2 1.5"}
          />
        );
      })}
    </svg>
  );
}

export default function SeatingHallSection({ locale }: SeatingHallSectionProps) {
  const c = COPY[locale];

  const [viewMode, setViewMode] = useState<ViewMode>("map");
  const [filter, setFilter] = useState<FilterKey>("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedTableId, setSelectedTableId] = useState<string>("vip-main");
  const [hoveredTableId, setHoveredTableId] = useState<string | null>(null);
  const [zoom, setZoom] = useState<number>(1);
  const [isFullscreenMap, setIsFullscreenMap] = useState(false);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [showSearchDropdown, setShowSearchDropdown] = useState(false);

  const inspectorRef = useRef<HTMLDivElement>(null);
  const searchWrapperRef = useRef<HTMLDivElement>(null);

  const normalizedQuery = searchQuery.trim().toLowerCase();

  // Close search dropdown on outside click
  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (
        searchWrapperRef.current &&
        !searchWrapperRef.current.contains(e.target as Node)
      ) {
        setShowSearchDropdown(false);
      }
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  // ESC closes fullscreen map
  useEffect(() => {
    if (!isFullscreenMap) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIsFullscreenMap(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [isFullscreenMap]);

  const selectedTable = useMemo(
    () => SEATING_TABLES.find((t) => t.id === selectedTableId) ?? SEATING_TABLES[2],
    [selectedTableId]
  );

  const hoveredTable = useMemo(
    () => (hoveredTableId ? SEATING_TABLES.find((t) => t.id === hoveredTableId) ?? null : null),
    [hoveredTableId]
  );

  // Instant search results: list exact matching guest entries & table matches
  const searchResults = useMemo(() => {
    if (!normalizedQuery) return [];
    const results: Array<{
      table: SeatingTable;
      matchedGuests: Array<{ name: string; seatIndex: number }>;
    }> = [];

    for (const table of SEATING_TABLES) {
      const matchedGuests = table.guests
        .map((name, idx) => ({ name, seatIndex: idx + 1 }))
        .filter((g) => g.name.toLowerCase().includes(normalizedQuery));

      const tableDirectMatch =
        table.code.toLowerCase().includes(normalizedQuery) ||
        table.title.toLowerCase().includes(normalizedQuery) ||
        (table.subtitle && table.subtitle.toLowerCase().includes(normalizedQuery)) ||
        table.keywords?.some((k) => k.toLowerCase().includes(normalizedQuery));

      if (matchedGuests.length > 0 || tableDirectMatch) {
        results.push({ table, matchedGuests });
      }
    }
    return results;
  }, [normalizedQuery]);

  // Tables matching both zone filter & search query
  const matchingTableIds = useMemo(() => {
    const ids = new Set<string>();
    for (const t of SEATING_TABLES) {
      if (tableMatchesFilter(t, filter) && tableMatchesQuery(t, normalizedQuery)) {
        ids.add(t.id);
      }
    }
    return ids;
  }, [filter, normalizedQuery]);

  const filteredDirectoryTables = useMemo(
    () =>
      ACTIVE_GUEST_TABLES.filter(
        (t) => tableMatchesFilter(t, filter) && tableMatchesQuery(t, normalizedQuery)
      ),
    [filter, normalizedQuery]
  );

  const isAnyFilterActive = filter !== "all" || normalizedQuery.length > 0;

  const handleSelectTable = (table: SeatingTable, scrollMobile = false) => {
    setSelectedTableId(table.id);
    if (scrollMobile && typeof window !== "undefined" && window.innerWidth < 1024) {
      setTimeout(() => {
        inspectorRef.current?.scrollIntoView({ behavior: "smooth", block: "nearest" });
      }, 60);
    }
  };

  const handlePickSearchResult = (table: SeatingTable) => {
    setSelectedTableId(table.id);
    setFilter("all");
    setShowSearchDropdown(false);
    setViewMode("map");
    if (typeof window !== "undefined" && window.innerWidth < 1024) {
      setTimeout(() => {
        inspectorRef.current?.scrollIntoView({ behavior: "smooth", block: "nearest" });
      }, 80);
    }
  };

  const handleStepTable = (delta: number) => {
    const idx = SEATING_TABLES.findIndex((t) => t.id === selectedTableId);
    const nextIdx = (idx + delta + SEATING_TABLES.length) % SEATING_TABLES.length;
    setSelectedTableId(SEATING_TABLES[nextIdx].id);
  };

  const handleCopyTableInfo = async (table: SeatingTable) => {
    const zoneLabel = ZONE_LABELS[table.zone][locale];
    const dir = getWalkingDirection(table, locale);
    const lines = [
      `Eddie & Jessie Wedding Dinner — ${table.title}`,
      `${zoneLabel}`,
      `${dir}`,
      table.capacity > 0 ? `Seats: ${table.guests.length} / ${table.capacity}` : "",
      table.guests.length > 0
        ? `\nGuests:\n${table.guests.map((g, i) => `${i + 1}. ${g}`).join("\n")}`
        : "",
    ]
      .filter(Boolean)
      .join("\n");

    try {
      await navigator.clipboard.writeText(lines);
    } catch {
      const textarea = document.createElement("textarea");
      textarea.value = lines;
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand("copy");
      document.body.removeChild(textarea);
    }
    setCopiedId(table.id);
    setTimeout(() => setCopiedId((prev) => (prev === table.id ? null : prev)), 2000);
  };

  const zoneTitle = (zone: TableZone) => ZONE_LABELS[zone][locale];

  /** Renders the interactive architectural hall SVG map */
  const renderFloorPlanSvg = (interactiveSizeClass = "w-full") => {
    const activeRoute = selectedTable ? getRoutePath(selectedTable) : "";

    return (
      <svg
        viewBox={`0 0 ${SVG_W} ${SVG_H}`}
        role="img"
        aria-label="New Lagoon Kota Laksamana Wedding Banquet Hall Floor Plan"
        className={`${interactiveSizeClass} h-auto select-none block mx-auto`}
      >
        <defs>
          <pattern
            id="hallDraftGrid"
            width="28"
            height="28"
            patternUnits="userSpaceOnUse"
          >
            <path
              d="M 28 0 L 0 0 0 28"
              fill="none"
              stroke="#D4AF37"
              strokeOpacity="0.11"
              strokeWidth="0.6"
            />
          </pattern>
          <linearGradient id="stageGoldGrad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#5B0202" />
            <stop offset="50%" stopColor="#720404" />
            <stop offset="100%" stopColor="#430202" />
          </linearGradient>
          <linearGradient id="aisleCarpet" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#8B0000" stopOpacity="0.09" />
            <stop offset="50%" stopColor="#D4AF37" stopOpacity="0.12" />
            <stop offset="100%" stopColor="#8B0000" stopOpacity="0.13" />
          </linearGradient>
        </defs>

        {/* Subtle Architectural Drafting Background */}
        <rect
          x="12"
          y="12"
          width={SVG_W - 24}
          height={SVG_H - 24}
          fill="#F9F5E3"
          stroke="#D4AF37"
          strokeOpacity="0.7"
          strokeWidth="1.2"
        />
        <rect
          x="18"
          y="18"
          width={SVG_W - 36}
          height={SVG_H - 36}
          fill="url(#hallDraftGrid)"
          stroke="#D4AF37"
          strokeOpacity="0.3"
          strokeWidth="0.7"
        />

        {/* Grand Central Aisle Carpet */}
        <rect
          x={AISLE_X - 42}
          y="196"
          width="84"
          height="744"
          fill="url(#aisleCarpet)"
          stroke="#D4AF37"
          strokeOpacity="0.35"
          strokeDasharray="4 4"
          strokeWidth="0.8"
        />
        <text
          x={AISLE_X}
          y="580"
          textAnchor="middle"
          fontSize="10"
          letterSpacing="5"
          fill="#8B0000"
          fillOpacity="0.36"
          transform={`rotate(-90 ${AISLE_X} 580)`}
          className="font-mono"
        >
          {c.aisleLabel}
        </text>

        {/* Wing Headers */}
        <text
          x="198"
          y="200"
          textAnchor="middle"
          fontSize="9.5"
          letterSpacing="2.4"
          fill="#5B0202"
          fillOpacity="0.48"
          className="font-mono"
        >
          {locale === "zh" ? "左侧席区 · LEFT WING" : locale === "bm" ? "SAYAP KIRI" : "LEFT WING"}
        </text>
        <text
          x="642"
          y="200"
          textAnchor="middle"
          fontSize="9.5"
          letterSpacing="2.4"
          fill="#5B0202"
          fillOpacity="0.48"
          className="font-mono"
        >
          {locale === "zh" ? "右侧席区 · RIGHT WING" : locale === "bm" ? "SAYAP KANAN" : "RIGHT WING"}
        </text>

        {/* STAGE BANNER */}
        <g>
          <rect
            x="166"
            y="34"
            width="508"
            height="42"
            fill="url(#stageGoldGrad)"
            stroke="#D4AF37"
            strokeWidth="1.4"
          />
          <rect
            x="171"
            y="39"
            width="498"
            height="32"
            fill="none"
            stroke="#D4AF37"
            strokeOpacity="0.45"
            strokeWidth="0.7"
          />
          <text
            x={AISLE_X}
            y="60"
            textAnchor="middle"
            fontSize="15"
            fontWeight="600"
            letterSpacing="3"
            fill="#EDE7C7"
            className="font-serif"
          >
            {c.stageLabel}
          </text>
        </g>

        {/* Animated Dashed Gold Walking Route from Entrance to Selected Table */}
        {activeRoute && (
          <g pointerEvents="none">
            <path
              d={activeRoute}
              fill="none"
              stroke="#8B0000"
              strokeOpacity="0.28"
              strokeWidth="6"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <motion.path
              key={`route-${selectedTableId}`}
              d={activeRoute}
              fill="none"
              stroke="#8B0000"
              strokeWidth="2.4"
              strokeDasharray="7 5"
              strokeLinecap="round"
              strokeLinejoin="round"
              initial={{ pathLength: 0, opacity: 0.4 }}
              animate={{ pathLength: 1, opacity: 1 }}
              transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            />
            {/* Starting dot at Entrance */}
            <circle
              cx={AISLE_X}
              cy={ENTRANCE_Y - 22}
              r="5"
              fill="#8B0000"
              stroke="#EDE7C7"
              strokeWidth="1.5"
            />
          </g>
        )}

        {/* Render ALL 57 Banquet Hall Tables */}
        {SEATING_TABLES.map((table) => {
          const { x, y, r } = getTableCenter(table);
          const visuals = getZoneVisuals(table.zone);
          const isSelected = table.id === selectedTableId;
          const isHovered = table.id === hoveredTableId;
          const isMatch = matchingTableIds.has(table.id);
          const isDimmed = isAnyFilterActive && !isMatch && !isSelected;

          const codeFontSize =
            table.zone === "vip"
              ? 16
              : table.code.length >= 6
                ? 11
                : table.code.length >= 4
                  ? 12
                  : 13.5;

          return (
            <g
              key={table.id}
              transform={`translate(${x}, ${y})`}
              onClick={() => handleSelectTable(table, true)}
              onMouseEnter={() => setHoveredTableId(table.id)}
              onMouseLeave={() => setHoveredTableId(null)}
              role="button"
              tabIndex={0}
              aria-label={`${table.title} (${table.guests.length}/${table.capacity || "—"} seated)`}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  handleSelectTable(table, true);
                }
              }}
              style={{
                cursor: "pointer",
                opacity: isDimmed ? 0.22 : 1,
                transition: "opacity 220ms ease",
              }}
              className="focus:outline-none"
            >
              {/* Selection / Search Match Halo Ring */}
              {(isSelected || (isAnyFilterActive && isMatch)) && (
                <circle
                  r={r + 7}
                  fill="none"
                  stroke={isSelected ? "#8B0000" : "#D4AF37"}
                  strokeWidth={isSelected ? 2.4 : 2}
                  strokeDasharray={isSelected ? undefined : "4 3"}
                  opacity={isSelected ? 0.95 : 0.85}
                />
              )}

              {/* Subtle Hover Lift Glow */}
              {isHovered && !isSelected && (
                <circle
                  r={r + 4.5}
                  fill="#D4AF37"
                  fillOpacity="0.18"
                  stroke="#D4AF37"
                  strokeWidth="1.2"
                />
              )}

              {/* Main Table Surface */}
              <circle
                r={r}
                fill={visuals.fill}
                stroke={isSelected ? "#5B0202" : visuals.stroke}
                strokeWidth={isSelected ? 2.4 : table.zone === "vip" ? 2.2 : 1.35}
              />

              {/* VIP Double Inner Ring */}
              {table.zone === "vip" && (
                <circle
                  r={r - 6}
                  fill="none"
                  stroke="#D4AF37"
                  strokeWidth="1"
                  strokeOpacity="0.85"
                />
              )}

              {/* Table Code Text */}
              <text
                y={table.subtitle ? -3 : 4.5}
                textAnchor="middle"
                fontSize={codeFontSize}
                fontWeight="700"
                fill={visuals.text}
                className={table.zone === "vip" ? "font-serif" : "font-sans"}
              >
                {table.code}
              </text>

              {/* Optional Secondary Table Name */}
              {table.subtitle && (
                <text
                  y={12}
                  textAnchor="middle"
                  fontSize={table.subtitle.length >= 6 ? 8.8 : 10}
                  fontWeight="500"
                  fill={visuals.sub}
                  className="font-sans"
                >
                  {table.subtitle}
                </text>
              )}

            </g>
          );
        })}

        {/* ENTRANCE MARKER */}
        <g transform={`translate(${AISLE_X}, ${ENTRANCE_Y})`}>
          <line
            x1="-120"
            y1="-6"
            x2="-78"
            y2="-6"
            stroke="#D4AF37"
            strokeWidth="1.2"
            strokeOpacity="0.65"
          />
          <line
            x1="78"
            y1="-6"
            x2="120"
            y2="-6"
            stroke="#D4AF37"
            strokeWidth="1.2"
            strokeOpacity="0.65"
          />
          <rect
            x="-78"
            y="-20"
            width="156"
            height="34"
            fill="#F6F2DE"
            stroke="#5B0202"
            strokeWidth="1.2"
          />
          <text
            y="1"
            textAnchor="middle"
            fontSize="12"
            fontWeight="600"
            letterSpacing="2"
            fill="#5B0202"
            className="font-serif"
          >
            {c.entranceLabel}
          </text>
        </g>

        {/* Archival Update Stamp Bottom-Left */}
        <text
          x="38"
          y={SVG_H - 34}
          fontSize="10"
          fill="#5B0202"
          fillOpacity="0.58"
          className="font-mono"
        >
          {c.updatedLabel}: {FLOOR_PLAN_UPDATED_DATE}
        </text>

        {/* Subtle Scale/Capacity Stamp Bottom-Right */}
        <text
          x={SVG_W - 38}
          y={SVG_H - 34}
          textAnchor="end"
          fontSize="10"
          fill="#5B0202"
          fillOpacity="0.58"
          className="font-mono"
        >
          NEW LAGOON · {ACTIVE_GUEST_TABLES.length} TABLES
        </text>
      </svg>
    );
  };

  /** Renders the active selected table detail card */
  const renderInspector = () => {
    const visuals = getZoneVisuals(selectedTable.zone);
    const openSeats = Math.max(0, selectedTable.capacity - selectedTable.guests.length);
    const isCopied = copiedId === selectedTable.id;

    return (
      <div
        ref={inspectorRef}
        className="bg-[#F6F2DE] border border-[#D4AF37] p-5 sm:p-6 flex flex-col gap-5 lg:sticky lg:top-20"
      >
        {/* Top Row: Zone Kicker + Prev/Next Table Controls */}
        <div className="flex items-center justify-between gap-2 pb-3 border-b border-[#D4AF37]/50">
          <span className="font-mono text-[11px] tracking-[0.14em] uppercase text-[#8B0000] truncate">
            {zoneTitle(selectedTable.zone)}
          </span>

          <div className="flex items-center gap-1 shrink-0">
            <button
              type="button"
              onClick={() => handleStepTable(-1)}
              aria-label={c.prevTable}
              className="w-10 h-10 sm:w-9 sm:h-9 border border-[#D4AF37]/70 bg-[#EDE7C7]/70 hover:bg-[#5B0202] hover:text-[#EDE7C7] text-[#5B0202] flex items-center justify-center transition-colors cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => handleStepTable(1)}
              aria-label={c.nextTable}
              className="w-10 h-10 sm:w-9 sm:h-9 border border-[#D4AF37]/70 bg-[#EDE7C7]/70 hover:bg-[#5B0202] hover:text-[#EDE7C7] text-[#5B0202] flex items-center justify-center transition-colors cursor-pointer"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Table Header + Mini Seat Ring */}
        <div className="flex items-center justify-between gap-4">
          <div className="min-w-0">
            <div className="flex items-center gap-2.5 flex-wrap">
              <span
                className={`inline-flex items-center justify-center px-2.5 py-1 text-xs font-mono font-semibold ${visuals.badgeBg} ${visuals.badgeText}`}
              >
                {selectedTable.code}
              </span>
              {!selectedTable.notFull && selectedTable.capacity > 0 && (
                <span className="font-mono text-[11px] text-[#5B0202]/65">
                  · {c.fullBadge}
                </span>
              )}
            </div>

            <h3 className="font-serif text-2xl sm:text-3xl font-medium text-[#5B0202] mt-2 leading-tight">
              {selectedTable.title}
            </h3>

            {selectedTable.capacity > 0 && (
              <p className="text-xs text-[#5B0202]/75 mt-1 tabular-nums">
                {selectedTable.guests.length} / {selectedTable.capacity} {c.seatedLabel}
                {openSeats > 0 ? ` · ${openSeats} ${c.openSeatsLabel}` : ""}
              </p>
            )}
          </div>

          <MiniSeatRing table={selectedTable} />
        </div>

        {/* Notes */}
        {selectedTable.note && (
          <div className="py-3 px-3.5 bg-[#EDE7C7]/75 border border-[#D4AF37]/55 space-y-1.5 text-xs text-[#5B0202]">
            <p className="text-[#5B0202]/80 leading-relaxed">{selectedTable.note}</p>
          </div>
        )}

        {/* Walking Direction From Entrance */}
        <div className="flex items-start gap-2.5 pb-4 border-b border-[#D4AF37]/45">
          <Navigation className="w-4 h-4 text-[#8B0000] mt-0.5 shrink-0" />
          <div className="text-xs leading-relaxed">
            <p className="font-mono text-[11px] tracking-[0.14em] uppercase text-[#8B0000] mb-0.5">
              {c.fromEntrance}
            </p>
            <p className="text-[#5B0202]/90">
              {getWalkingDirection(selectedTable, locale)}
            </p>
          </div>
        </div>

        {/* Numbered Guest Roster */}
        <div className="space-y-2.5">
          <div className="flex items-center justify-between">
            <span className="font-mono text-[11px] tracking-[0.16em] uppercase text-[#5B0202]/75">
              {c.guestRoster}
            </span>
            <span className="font-mono text-[11px] text-[#8B0000] tabular-nums">
              {selectedTable.guests.length} {c.seatedLabel.toUpperCase()}
            </span>
          </div>

          {selectedTable.guests.length > 0 ? (
            <ul className="divide-y divide-[#D4AF37]/35 border-y border-[#D4AF37]/50 max-h-[340px] overflow-y-auto custom-scrollbar pr-1">
              {selectedTable.guests.map((guest, idx) => {
                const isGuestMatch =
                  normalizedQuery.length > 0 &&
                  guest.toLowerCase().includes(normalizedQuery);
                return (
                  <li
                    key={`${selectedTable.id}-g-${idx}`}
                    className={`py-2.5 px-2 flex items-center gap-3 text-sm transition-colors ${
                      isGuestMatch
                        ? "bg-[#F4DD8C]/55 text-[#5B0202] font-semibold"
                        : "text-[#5B0202]"
                    }`}
                  >
                    <span className="font-mono text-[11px] text-[#8B0000]/75 w-6 shrink-0 tabular-nums">
                      {String(idx + 1).padStart(2, "0")}.
                    </span>
                    <span className="leading-snug break-words flex-1">{guest}</span>
                  </li>
                );
              })}
              {/* Empty open seat placeholders for *NOT FULL tables */}
              {selectedTable.notFull &&
                Array.from({ length: openSeats }).map((_, idx) => (
                  <li
                    key={`${selectedTable.id}-open-${idx}`}
                    className="py-2.5 px-2 flex items-center gap-3 text-xs italic text-[#8B0000]/75"
                  >
                    <span className="font-mono text-[11px] w-6 shrink-0 tabular-nums">
                      {String(selectedTable.guests.length + idx + 1).padStart(2, "0")}.
                    </span>
                    <span>Open Seat · Available</span>
                  </li>
                ))}
            </ul>
          ) : (
            <div className="py-5 px-4 border border-dashed border-[#D4AF37]/65 bg-[#EDE7C7]/45 text-xs text-[#5B0202]/80 leading-relaxed">
              {selectedTable.zone === "staff" ? c.utilityNoteStaff : c.utilityNoteReserve}
            </div>
          )}
        </div>

        {/* Action Button: Copy Table Info */}
        <motion.button
          type="button"
          whileHover={{ scale: 1.015 }}
          whileTap={{ scale: 0.96 }}
          onClick={() => handleCopyTableInfo(selectedTable)}
          className="w-full py-3 px-4 border border-[#D4AF37] bg-[#5B0202] hover:bg-[#8B0000] text-[#EDE7C7] text-xs font-mono uppercase tracking-[0.16em] inline-flex items-center justify-center gap-2 transition-colors cursor-pointer"
        >
          {isCopied ? (
            <>
              <Check className="w-4 h-4 text-[#D4AF37]" />
              <span>{c.copied}</span>
            </>
          ) : (
            <>
              <Copy className="w-3.5 h-3.5 text-[#D4AF37]" />
              <span>{c.copyInfo}</span>
            </>
          )}
        </motion.button>
      </div>
    );
  };

  return (
    <div className="w-full bg-[#EDE7C7]">
      <section
        id="seating"
        className="scroll-reveal max-w-[1440px] w-full mx-auto px-4 sm:px-8 md:px-14 lg:px-16 py-16 sm:py-22 md:py-28"
      >
        {/* ================= 1. SECTION EDITORIAL HEADER ================= */}
        <div className="scroll-gold-rule flex flex-col md:flex-row md:items-end justify-between mb-6 sm:mb-8 gap-4 sm:gap-6 border-b border-[#D4AF37]/50 pb-6 sm:pb-8">
          <div>
            <p className="text-[11px] sm:text-xs tracking-[0.2em] text-[#8B0000] font-medium mb-2 sm:mb-3">
              {c.kicker}
            </p>
            <h2 className="font-serif section-display-title font-medium text-[#5B0202]">
              {c.title}
            </h2>
          </div>
          <p className="text-xs sm:text-sm text-[#5B0202]/80 max-w-md leading-relaxed">
            {c.desc}
          </p>
        </div>

        {/* ================= 2. 3-COLUMN LIVE HALL SUMMARY LEDGER ================= */}
        <div className="grid grid-cols-1 sm:grid-cols-3 border border-[#D4AF37]/60 bg-[#F6F2DE]/75 divide-y sm:divide-y-0 sm:divide-x divide-[#D4AF37]/45 mb-6 sm:mb-8">
          <div className="p-4 sm:p-5">
            <p className="font-serif text-3xl sm:text-4xl font-medium text-[#5B0202] tabular-nums leading-none">
              {TOTAL_GUESTS_COUNT}
            </p>
            <p className="mt-2 font-mono text-[11px] tracking-[0.14em] uppercase text-[#5B0202]/70">
              {c.statGuests} · / {TOTAL_CAPACITY_COUNT}
            </p>
          </div>

          <div className="p-4 sm:p-5">
            <p className="font-serif text-3xl sm:text-4xl font-medium text-[#5B0202] tabular-nums leading-none">
              {ACTIVE_GUEST_TABLES.length}
            </p>
            <p className="mt-2 font-mono text-[11px] tracking-[0.14em] uppercase text-[#5B0202]/70">
              {c.statTables} · +2 Utility
            </p>
          </div>

          <div className="p-4 sm:p-5">
            <p className="font-serif text-3xl sm:text-4xl font-medium text-[#8B0000] tabular-nums leading-none">
              19:00
            </p>
            <p className="mt-2 font-mono text-[11px] tracking-[0.14em] uppercase text-[#5B0202]/70">
              {locale === "zh"
                ? "晚宴开席 · 18:00 迎宾"
                : locale === "bm"
                  ? "Makan Malam · Koktel 18:00"
                  : "Banquet Dinner · Cocktails 18:00"}
            </p>
          </div>
        </div>

        {/* ================= 3. INSTANT GUEST FINDER + VIEW SWITCHER ================= */}
        <div className="flex flex-col lg:flex-row lg:items-center gap-3 sm:gap-4 mb-6 pb-6 border-b border-[#D4AF37]/45">
          {/* Search Input + Dropdown */}
          <div ref={searchWrapperRef} className="relative flex-1">
            <Search className="w-4 h-4 text-[#8B0000] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={searchQuery}
              onFocus={() => setShowSearchDropdown(true)}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                setShowSearchDropdown(true);
              }}
              placeholder={c.searchPlaceholder}
              className="w-full pl-10 pr-10 py-3 bg-[#F6F2DE] border border-[#D4AF37]/80 focus:border-[#8B0000] focus:outline-none text-sm text-[#5B0202] placeholder:text-[#5B0202]/45 transition-colors"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => {
                  setSearchQuery("");
                  setShowSearchDropdown(false);
                }}
                aria-label={c.clearSearch}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-[#5B0202]/60 hover:text-[#8B0000] p-1 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            )}

            {/* Instant Search Results Dropdown */}
            <AnimatePresence>
              {showSearchDropdown && normalizedQuery.length > 0 && (
                <motion.div
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 4 }}
                  transition={{ duration: 0.16 }}
                  className="absolute z-30 left-0 right-0 mt-1 bg-[#F6F2DE] border border-[#D4AF37] shadow-[0_18px_40px_-10px_rgba(32,14,1,0.22)] max-h-[340px] overflow-y-auto custom-scrollbar"
                >
                  <div className="px-4 py-2 border-b border-[#D4AF37]/45 flex items-center justify-between text-[11px] font-mono uppercase tracking-[0.14em] text-[#8B0000]">
                    <span>{c.matchingResults}</span>
                    <span>{searchResults.length} tables</span>
                  </div>

                  {searchResults.length === 0 ? (
                    <div className="p-5 text-center text-xs text-[#5B0202]/70">
                      {c.noMatches}
                    </div>
                  ) : (
                    <div className="divide-y divide-[#D4AF37]/35">
                      {searchResults.map(({ table, matchedGuests }) => {
                        const vis = getZoneVisuals(table.zone);
                        return (
                          <button
                            key={table.id}
                            type="button"
                            onClick={() => handlePickSearchResult(table)}
                            className="w-full px-4 py-3 text-left hover:bg-[#EDE7C7] flex items-start justify-between gap-3 transition-colors cursor-pointer"
                          >
                            <div className="min-w-0">
                              <div className="flex items-center gap-2 flex-wrap">
                                <span
                                  className={`px-2 py-0.5 text-[11px] font-mono font-semibold ${vis.badgeBg} ${vis.badgeText}`}
                                >
                                  {table.code}
                                </span>
                                <span className="font-serif text-base font-medium text-[#5B0202]">
                                  {table.title}
                                </span>
                              </div>
                              {matchedGuests.length > 0 && (
                                <p className="text-xs text-[#5B0202]/80 mt-1 line-clamp-2">
                                  {matchedGuests
                                    .slice(0, 4)
                                    .map((g) => `#${g.seatIndex} ${g.name}`)
                                    .join(" · ")}
                                  {matchedGuests.length > 4
                                    ? ` · +${matchedGuests.length - 4} more`
                                    : ""}
                                </p>
                              )}
                            </div>
                            <span className="shrink-0 font-mono text-[11px] text-[#8B0000] uppercase tracking-wider mt-1">
                              Locate →
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  )}
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Segmented View Toggle: Floor Plan vs Full Guest Directory */}
          <div className="inline-flex border border-[#D4AF37]/75 bg-[#F6F2DE] p-0.5 shrink-0 self-start lg:self-auto">
            <button
              type="button"
              onClick={() => setViewMode("map")}
              className={`px-4 py-2.5 text-xs font-medium tracking-[0.08em] inline-flex items-center gap-2 transition-colors whitespace-nowrap cursor-pointer ${
                viewMode === "map"
                  ? "bg-[#5B0202] text-[#EDE7C7]"
                  : "text-[#5B0202]/80 hover:text-[#5B0202]"
              }`}
            >
              <MapIcon className="w-3.5 h-3.5" />
              <span>{c.viewMap}</span>
            </button>
            <button
              type="button"
              onClick={() => setViewMode("directory")}
              className={`px-4 py-2.5 text-xs font-medium tracking-[0.08em] inline-flex items-center gap-2 transition-colors whitespace-nowrap cursor-pointer ${
                viewMode === "directory"
                  ? "bg-[#5B0202] text-[#EDE7C7]"
                  : "text-[#5B0202]/80 hover:text-[#5B0202]"
              }`}
            >
              <LayoutGrid className="w-3.5 h-3.5" />
              <span>{c.viewDirectory}</span>
            </button>
          </div>
        </div>

        {/* ================= 5. MAIN CONTENT: FLOOR PLAN OR DIRECTORY ================= */}
        {viewMode === "map" ? (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-start">
            {/* Left 8 Columns: Interactive Architectural Hall Floor Plan */}
            <div className="lg:col-span-8 flex flex-col gap-4">
              {/* Map Toolbar: Tip + Zoom & Expand Controls */}
              <div className="flex flex-wrap items-center justify-between gap-3 px-3.5 py-2.5 bg-[#F6F2DE]/90 border border-[#D4AF37]/65">
                <div className="flex items-center gap-2 text-xs text-[#5B0202]/80">
                  <MapPin className="w-3.5 h-3.5 text-[#8B0000] shrink-0" />
                  <span>{c.clickTip}</span>
                </div>

                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => setZoom((z) => Math.max(0.75, +(z - 0.15).toFixed(2)))}
                    aria-label="Zoom out"
                    className="w-10 h-10 sm:w-9 sm:h-9 border border-[#D4AF37]/70 bg-[#EDE7C7]/70 hover:bg-[#5B0202] hover:text-[#EDE7C7] text-[#5B0202] flex items-center justify-center transition-colors cursor-pointer"
                  >
                    <ZoomOut className="w-3.5 h-3.5" />
                  </button>
                  <span className="font-mono text-[11px] text-[#5B0202] w-11 text-center tabular-nums">
                    {Math.round(zoom * 100)}%
                  </span>
                  <button
                    type="button"
                    onClick={() => setZoom((z) => Math.min(1.85, +(z + 0.15).toFixed(2)))}
                    aria-label="Zoom in"
                    className="w-10 h-10 sm:w-9 sm:h-9 border border-[#D4AF37]/70 bg-[#EDE7C7]/70 hover:bg-[#5B0202] hover:text-[#EDE7C7] text-[#5B0202] flex items-center justify-center transition-colors cursor-pointer"
                  >
                    <ZoomIn className="w-3.5 h-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setZoom(1)}
                    aria-label="Reset zoom"
                    className="w-10 h-10 sm:w-9 sm:h-9 border border-[#D4AF37]/70 bg-[#EDE7C7]/70 hover:bg-[#5B0202] hover:text-[#EDE7C7] text-[#5B0202] flex items-center justify-center transition-colors cursor-pointer"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setIsFullscreenMap(true)}
                    className="h-10 sm:h-9 px-3 border border-[#D4AF37]/70 bg-[#EDE7C7]/70 hover:bg-[#5B0202] hover:text-[#EDE7C7] text-[#5B0202] inline-flex items-center gap-1.5 text-[11px] font-mono transition-colors cursor-pointer"
                  >
                    <Maximize2 className="w-3.5 h-3.5" />
                    <span className="hidden sm:inline">{c.expandMap}</span>
                  </button>
                </div>
              </div>

              {/* Scrollable / Zoomable Floor Plan Viewport */}
              <div className="relative bg-[#F6F2DE] border border-[#D4AF37] overflow-auto max-h-[820px] custom-scrollbar p-2 sm:p-4">
                <div
                  style={{
                    width: zoom === 1 ? "100%" : `${Math.round(zoom * 100)}%`,
                    minWidth: zoom > 1 ? undefined : "540px",
                    transition: "width 180ms ease",
                  }}
                  className="mx-auto"
                >
                  {renderFloorPlanSvg()}
                </div>

                {/* Subtle Floating Hover Quick-Preview (Desktop) */}
                <AnimatePresence>
                  {hoveredTable && hoveredTable.id !== selectedTableId && (
                    <motion.div
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 4 }}
                      transition={{ duration: 0.14 }}
                      className="hidden md:block pointer-events-none sticky bottom-3 left-3 ml-auto mr-3 max-w-[260px] bg-[#200E01]/92 text-[#EDE7C7] border border-[#D4AF37] px-3.5 py-2.5 shadow-xl"
                    >
                      <p className="font-mono text-[11px] tracking-[0.14em] uppercase text-[#D4AF37]">
                        {ZONE_LABELS[hoveredTable.zone][locale]}
                      </p>
                      <p className="font-serif text-base font-medium leading-tight mt-0.5">
                        {hoveredTable.title}
                      </p>
                      <p className="text-[11px] text-[#EDE7C7]/80 mt-1 tabular-nums">
                        {hoveredTable.capacity > 0
                          ? `${hoveredTable.guests.length} / ${hoveredTable.capacity} ${c.seatedLabel}`
                          : hoveredTable.zone === "staff"
                            ? "Crew Table"
                            : "Standby Reserve"}
                      </p>
                      {hoveredTable.guests.length > 0 && (
                        <p className="text-[11px] text-[#EDE7C7]/65 mt-1 truncate">
                          {hoveredTable.guests.slice(0, 3).join(", ")}
                        </p>
                      )}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Clean Editorial Zone Legend */}
              <div className="px-4 py-3.5 bg-[#F6F2DE]/80 border border-[#D4AF37]/55 flex flex-wrap items-center gap-x-5 gap-y-2.5 text-xs text-[#5B0202]/85">
                <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#8B0000]">
                  {c.legendTitle}:
                </span>
                {(
                  [
                    ["vip", c.filterVip],
                    ["jessie", c.filterJessie],
                    ["eddie-friends", c.filterEddieFriends],
                    ["eddie-family", c.filterFamily],
                    ["staff", ZONE_LABELS.staff[locale]],
                    ["reserve", ZONE_LABELS.reserve[locale]],
                  ] as Array<[TableZone, string]>
                ).map(([zone, label]) => (
                  <span key={zone} className="inline-flex items-center gap-1.5">
                    <span
                      className={`w-3 h-3 rounded-full border ${getZoneVisuals(zone).swatch}`}
                    />
                    <span>{label}</span>
                  </span>
                ))}
              </div>
            </div>

            {/* Right 4 Columns: Live Table Roster & Seat Inspector */}
            <div className="lg:col-span-4">{renderInspector()}</div>
          </div>
        ) : (
          /* ================= DIRECTORY / FULL GUEST LEDGER VIEW ================= */
          <div className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#5B0202]/75 pb-2 border-b border-[#D4AF37]/40">
              <span className="font-mono uppercase tracking-[0.12em]">
                {c.directoryShowing} {filteredDirectoryTables.length} / {ACTIVE_GUEST_TABLES.length} tables
              </span>
              {isAnyFilterActive && (
                <button
                  type="button"
                  onClick={() => {
                    setFilter("all");
                    setSearchQuery("");
                  }}
                  className="font-mono text-[11px] text-[#8B0000] hover:underline cursor-pointer"
                >
                  {c.clearSearch}
                </button>
              )}
            </div>

            {filteredDirectoryTables.length === 0 ? (
              <div className="py-12 px-6 text-center bg-[#F6F2DE] border border-[#D4AF37]/60 text-sm text-[#5B0202]/80">
                {c.noMatches}
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4 sm:gap-5">
                {filteredDirectoryTables.map((table) => {
                  const vis = getZoneVisuals(table.zone);
                  const openSeats = Math.max(0, table.capacity - table.guests.length);
                  return (
                    <div
                      key={table.id}
                      className="bg-[#F6F2DE] border border-[#D4AF37]/65 p-4 sm:p-5 flex flex-col justify-between gap-3"
                    >
                      <div>
                        <div className="flex items-start justify-between gap-2 pb-2.5 border-b border-[#D4AF37]/45">
                          <div className="min-w-0">
                            <div className="flex items-center gap-2 flex-wrap">
                              <span
                                className={`px-2 py-0.5 text-[11px] font-mono font-semibold ${vis.badgeBg} ${vis.badgeText}`}
                              >
                                {table.code}
                              </span>
                              <span className="font-mono text-[11px] text-[#5B0202]/65 tabular-nums">
                                {table.guests.length}/{table.capacity}
                              </span>
                            </div>
                            <h3 className="font-serif text-xl font-medium text-[#5B0202] mt-1.5 leading-snug">
                              {table.title}
                            </h3>
                          </div>

                          <button
                            type="button"
                            onClick={() => {
                              setSelectedTableId(table.id);
                              setViewMode("map");
                            }}
                            title="Show on Floor Plan"
                            className="shrink-0 w-10 h-10 sm:w-9 sm:h-9 border border-[#D4AF37]/70 hover:bg-[#5B0202] hover:text-[#EDE7C7] text-[#5B0202] flex items-center justify-center transition-colors cursor-pointer"
                          >
                            <MapPin className="w-3.5 h-3.5" />
                          </button>
                        </div>

                        <ol className="mt-2.5 space-y-1 text-xs text-[#5B0202]/90">
                          {table.guests.map((guest, idx) => {
                            const hit =
                              normalizedQuery.length > 0 &&
                              guest.toLowerCase().includes(normalizedQuery);
                            return (
                              <li
                                key={`${table.id}-dir-${idx}`}
                                className={`flex items-baseline gap-2 py-0.5 px-1 ${
                                  hit ? "bg-[#F4DD8C]/60 font-semibold text-[#5B0202]" : ""
                                }`}
                              >
                                <span className="font-mono text-[11px] text-[#8B0000]/70 w-5 shrink-0 tabular-nums">
                                  {String(idx + 1).padStart(2, "0")}.
                                </span>
                                <span className="leading-snug">{guest}</span>
                              </li>
                            );
                          })}
                        </ol>
                      </div>

                      <div className="pt-2.5 border-t border-[#D4AF37]/35 flex items-center justify-between gap-2">
                        <span className="text-[11px] text-[#5B0202]/65 truncate">
                          {table.wing === "head"
                            ? "Front Row"
                            : `${table.wing === "left" ? "Left" : "Right"} · R${table.row}`}
                        </span>
                        <button
                          type="button"
                          onClick={() => handleCopyTableInfo(table)}
                          className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#8B0000] hover:text-[#5B0202] inline-flex items-center gap-1 cursor-pointer"
                        >
                          {copiedId === table.id ? (
                            <>
                              <Check className="w-3 h-3" />
                              <span>{c.copied}</span>
                            </>
                          ) : (
                            <>
                              <Copy className="w-3 h-3" />
                              <span>{c.copyInfo}</span>
                            </>
                          )}
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        )}

        {/* ================= 6. OFFICIAL PDF REFERENCE STRIP ================= */}
        <div className="mt-8 pt-5 border-t border-[#D4AF37]/50 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs text-[#5B0202]/80">
          <div className="flex items-center gap-2">
            <Users className="w-4 h-4 text-[#8B0000] shrink-0" />
            <span>
              New Lagoon Kota Laksamana · {c.updatedLabel} {FLOOR_PLAN_UPDATED_DATE}
            </span>
          </div>
          <div className="flex flex-wrap items-center gap-3 sm:gap-5">
            <a
              href={FLOOR_PLAN_PDF_URL}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.1em] text-[#5B0202] hover:text-[#8B0000] transition-colors"
            >
              <FileText className="w-3.5 h-3.5" />
              <span>{c.openOriginalFloorPlan}</span>
              <ArrowUpRight className="w-3 h-3" />
            </a>
          </div>
        </div>
      </section>

      {/* ================= FULL-SCREEN INTERACTIVE FLOOR PLAN MODAL ================= */}
      <AnimatePresence>
        {isFullscreenMap && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-[#200E01]/92 backdrop-blur-md flex flex-col p-3 sm:p-6"
            role="dialog"
            aria-modal="true"
            aria-label="Full Screen Banquet Hall Floor Plan"
          >
            <div className="max-w-[1440px] w-full mx-auto flex items-center justify-between gap-4 pb-3 border-b border-[#D4AF37]/45 text-[#EDE7C7] shrink-0">
              <div className="min-w-0">
                <p className="font-mono text-[11px] tracking-[0.18em] uppercase text-[#D4AF37]">
                  NEW LAGOON KOTA LAKSAMANA · {TOTAL_GUESTS_COUNT} GUESTS
                </p>
                <h3 className="font-serif text-xl sm:text-2xl font-medium truncate">
                  {selectedTable.title}
                </h3>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() => setZoom((z) => Math.max(0.75, +(z - 0.15).toFixed(2)))}
                  className="w-10 h-10 border border-[#D4AF37]/60 text-[#EDE7C7] hover:bg-[#5B0202] flex items-center justify-center cursor-pointer"
                  aria-label="Zoom out"
                >
                  <ZoomOut className="w-4 h-4" />
                </button>
                <span className="font-mono text-xs w-11 text-center tabular-nums">
                  {Math.round(zoom * 100)}%
                </span>
                <button
                  type="button"
                  onClick={() => setZoom((z) => Math.min(2, +(z + 0.15).toFixed(2)))}
                  className="w-10 h-10 border border-[#D4AF37]/60 text-[#EDE7C7] hover:bg-[#5B0202] flex items-center justify-center cursor-pointer"
                  aria-label="Zoom in"
                >
                  <ZoomIn className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => setIsFullscreenMap(false)}
                  className="inline-flex items-center gap-1.5 px-3.5 h-9 border border-[#D4AF37] bg-[#5B0202] hover:bg-[#8B0000] text-xs font-mono uppercase tracking-widest cursor-pointer"
                >
                  <span>{c.close}</span>
                  <X className="w-4 h-4 text-[#D4AF37]" />
                </button>
              </div>
            </div>

            <div className="max-w-[1440px] w-full mx-auto flex-1 mt-4 grid grid-cols-1 lg:grid-cols-12 gap-4 min-h-0">
              <div className="lg:col-span-8 bg-[#F6F2DE] border border-[#D4AF37] overflow-auto custom-scrollbar p-2 sm:p-4">
                <div
                  style={{
                    width: zoom === 1 ? "100%" : `${Math.round(zoom * 100)}%`,
                    maxWidth: zoom === 1 ? "760px" : undefined,
                    minWidth: "520px",
                  }}
                  className="mx-auto"
                >
                  {renderFloorPlanSvg()}
                </div>
              </div>
              <div className="lg:col-span-4 overflow-y-auto custom-scrollbar">
                {renderInspector()}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
