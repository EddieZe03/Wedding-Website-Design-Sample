/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "motion/react";
import SeatingHallSection from "./components/SeatingHallSection";
import EditorialGallerySection, {
  EDITORIAL_PLATES,
} from "./components/EditorialGallerySection";
import {
  ACTIVE_GUEST_TABLES,
  FLOOR_PLAN_PDF_URL,
  TOTAL_GUESTS_COUNT,
} from "./data/seatingData";
import {
  ArrowUpRight,
  ArrowUp,
  CalendarPlus,
  Copy,
  Check,
  Download,
} from "lucide-react";

const HERO_IMAGE_URL = "/assets/optimized/photo5_1f22c02e.webp";
const TARGET_DATE = new Date("2027-01-09T19:00:00+08:00").getTime();
const VENUE_ADDRESS =
  "New Lagoon Restaurant, Taman Kota Laksamana, 75200 Melaka, Malaysia";

type Locale = "en" | "zh" | "bm";

interface TranslationSet {
  navHome: string;
  navDossier: string;
  navGallery: string;
  navConcierge: string;
  confirmRsvp: string;
  backToHome: string;
  issueMeta: string;
  marriageCelebrationOf: string;
  heroSubtitle: string;
  countdownLabel: string;
  days: string;
  hours: string;
  mins: string;
  secs: string;
  enterSalon: string;
  hallPdfCta: string;
  saveGoogleCal: string;
  downloadIcs: string;
  dossierKicker: string;
  dossierTitle: string;
  dossierDesc: string;
  row1Title: string;
  row2Title: string;
  row3Title: string;
  row4Title: string;
  dossierQuote: string;
  eveningDate: string;
  cocktailTime: string;
  dinnerTime: string;
  copyAddress: string;
  addressCopied: string;
  dressCodeTitle: string;
  dressCodeDesc: string;
  parkingTitle: string;
  parkingDesc: string;
  heroMetaDate: string;
  editionBadge: string;
  melakaLabel: string;
  tablesGuestsLabel: (tables: number, guests: number) => string;
  sharpLabel: string;
  tonightMessage: string;
  marqueeVenue: string;
  marqueeSchedule: string;
  footerSubline: string;
  footerDateLine: string;
  navMetaPlates: (count: number) => string;
  navMetaTables: (count: number) => string;
  navMetaTop: string;
}

const TRANSLATIONS: Record<Locale, TranslationSet> = {
  en: {
    navHome: "Home",
    navDossier: "The Evening",
    navGallery: "Portraits",
    navConcierge: "Hall & Guests",
    confirmRsvp: "Find Your Seat",
    backToHome: "Back to Home",
    issueMeta: "VIP Friends Edition · Interactive Monograph",
    marriageCelebrationOf: "The Marriage Celebration Of",
    heroSubtitle:
      "Your seat is already confirmed. Join us in Melaka for an intimate evening of sunset cocktails, banquet dining, and explore the interactive hall floor plan and full guest directory below.",
    countdownLabel: "Countdown to Banquet Reception",
    days: "Days",
    hours: "Hours",
    mins: "Mins",
    secs: "Secs",
    enterSalon: "Find Your Table & Guests",
    hallPdfCta: "Hall Floor Plan PDF",
    saveGoogleCal: "Add to Google Calendar",
    downloadIcs: "Apple / Outlook (.ics)",
    dossierKicker: "01 / Details",
    dossierTitle: "The Evening",
    dossierDesc:
      "Your attendance and table seats are already confirmed. Here is everything you need for an effortless arrival on Saturday night.",
    row1Title: "Order of the Evening",
    row2Title: "The Sanctuary",
    row3Title: "Sartorial Code",
    row4Title: "Arrival & Carriages",
    dossierQuote:
      "Dress cleanly and comfortably, arrive early for cocktails, and check your table number ahead of time for a smooth welcome.",
    eveningDate: "Saturday, 9 January 2027",
    cocktailTime: "Cocktail Reception",
    dinnerTime: "Banquet Dinner Starts Promptly",
    copyAddress: "Copy Address",
    addressCopied: "Address Copied",
    dressCodeTitle: "Clean · Tidy (Smart Casual / Evening Wear)",
    dressCodeDesc:
      "Tailored, effortless silhouettes suited for an air-conditioned evening banquet and celebration.",
    parkingTitle: "Kota Laksamana Street Parking & Private Ride Drop-off",
    parkingDesc:
      "Street parking surrounds New Lagoon Restaurant, though Saturday evenings in Melaka are lively. We recommend arriving slightly before 6:30 PM or travelling via Grab with friends.",
    heroMetaDate: "Saturday, 9 January 2027 · Kota Laksamana, Melaka",
    editionBadge: "Edition 2027",
    melakaLabel: "Melaka",
    tablesGuestsLabel: (tables, guests) => `${tables} Tables · ${guests} Guests`,
    sharpLabel: "19:00 SHARP",
    tonightMessage: "Tonight is the Night — Cocktails commence at 6:00 PM at New Lagoon.",
    marqueeVenue: "New Lagoon · Kota Laksamana",
    marqueeSchedule: "18:00 Cocktails · 19:00 Banquet",
    footerSubline: "The Wedding Celebration",
    footerDateLine: "Saturday, 9 January 2027 · Kota Laksamana, Melaka",
    navMetaPlates: (count) => `${count} PLATES`,
    navMetaTables: (count) => `${count} TABLES`,
    navMetaTop: "TOP",
  },
  zh: {
    navHome: "首页",
    navDossier: "晚宴详情",
    navGallery: "岁月留影",
    navConcierge: "席位与宾客",
    confirmRsvp: "查询席位",
    backToHome: "返回首页",
    issueMeta: "挚友专属 · 婚宴典藏特刊",
    marriageCelebrationOf: "诚挚欢迎各位挚友莅临婚礼晚宴",
    heroSubtitle:
      "大家的席位都已全部安排妥当！期待与你在马六甲相聚，下滑即可查看完整宴会厅平面图与所有宾客桌位名单。",
    countdownLabel: "距离婚礼晚宴倒计时",
    days: "天",
    hours: "时",
    mins: "分",
    secs: "秒",
    enterSalon: "查看席位与平面图",
    hallPdfCta: "查看原始平面图 PDF",
    saveGoogleCal: "加入 Google 日历",
    downloadIcs: "下载日历提醒 (.ics)",
    dossierKicker: "01 / 指南",
    dossierTitle: "晚宴详情",
    dossierDesc:
      "您的出席与人数已由新人贴心确认完毕，只需带着好心情准时赴约，共度马六甲微醺之夜。",
    row1Title: "晚宴时间流程",
    row2Title: "婚宴地点",
    row3Title: "着装要求",
    row4Title: "停车与出行建议",
    dossierQuote:
      "着装清爽得体，欢迎提早莅临享用迎宾鸡尾酒，并提前查询您的桌号，轻松入席共庆良宵。",
    eveningDate: "2027 年 1 月 9 日（星期六）",
    cocktailTime: "迎宾鸡尾酒",
    dinnerTime: "婚宴准时开席",
    copyAddress: "复制地址",
    addressCopied: "地址已复制",
    dressCodeTitle: "清爽 · 得体（商务休闲 / 晚宴便装）",
    dressCodeDesc: "冷气宴会厅环境舒适，建议选择利落大方的穿搭，与亲友尽情拍照留念。",
    parkingTitle: "哥打拉沙马那周边泊车与电召车接送",
    parkingDesc:
      "新海天酒家周边设有街边泊车位；马六甲周六傍晚较为热闹，建议于 6:30 PM 前抵达，或与亲友共乘 Grab 前往。",
    heroMetaDate: "2027 年 1 月 9 日（星期六）· 马六甲哥打拉沙马那",
    editionBadge: "2027 典藏版",
    melakaLabel: "马六甲",
    tablesGuestsLabel: (tables, guests) => `${tables} 席 · ${guests} 位宾客`,
    sharpLabel: "19:00 准时开席",
    tonightMessage: "今夜盛典开启 — 6:00 PM 新海天酒家迎宾鸡尾酒恭候光临。",
    marqueeVenue: "新海天酒家 · 哥打拉沙马那",
    marqueeSchedule: "18:00 鸡尾酒 · 19:00 准时开席",
    footerSubline: "婚礼晚宴",
    footerDateLine: "2027 年 1 月 9 日（星期六）· 马六甲哥打拉沙马那",
    navMetaPlates: (count) => `${count} 组影集`,
    navMetaTables: (count) => `${count} 席`,
    navMetaTop: "顶部",
  },
  bm: {
    navHome: "Utama",
    navDossier: "Malam Majlis",
    navGallery: "Potret",
    navConcierge: "Dewan & Tetamu",
    confirmRsvp: "Cari Meja",
    backToHome: "Kembali ke Utama",
    issueMeta: "Edisi Khas Rakan VIP · Monograf",
    marriageCelebrationOf: "Meraikan Majlis Perkahwinan",
    heroSubtitle:
      "Tempat duduk anda telah pun disahkan. Raikan malam bahagia bersama kami di Melaka dan semak pelan lantai dewan serta senarai meja penuh di bawah.",
    countdownLabel: "Kiraan Detik ke Majlis Makan Malam",
    days: "Hari",
    hours: "Jam",
    mins: "Min",
    secs: "Saat",
    enterSalon: "Lihat Pelan Dewan & Meja",
    hallPdfCta: "PDF Pelan Lantai",
    saveGoogleCal: "Tambah ke Google Calendar",
    downloadIcs: "Muat Turun Kalendar (.ics)",
    dossierKicker: "01 / Butiran",
    dossierTitle: "Malam Majlis",
    dossierDesc:
      "Kehadiran anda telah pun disahkan sepenuhnya. Berikut adalah panduan ringkas untuk malam majlis nanti.",
    row1Title: "Atur Cara Majlis",
    row2Title: "Lokasi Majlis",
    row3Title: "Etika Pakaian",
    row4Title: "Parkir & Ketibaan",
    dossierQuote:
      "Berpakaian kemas dan selesa, tiba awal untuk koktel sambutan, dan semak nombor meja anda lebih awal sebelum ketibaan.",
    eveningDate: "Sabtu, 9 Januari 2027",
    cocktailTime: "Koktel Sambutan",
    dinnerTime: "Jamuan Makan Malam Bermula Tepat",
    copyAddress: "Salin Alamat",
    addressCopied: "Alamat Disalin",
    dressCodeTitle: "Kemas · Rapi (Smart Casual / Pakaian Malam)",
    dressCodeDesc:
      "Gaya ringkas dan kemas yang sesuai untuk jamuan makan malam berhawa dingin.",
    parkingTitle: "Parkir Awam Kota Laksamana & Turun Penumpang",
    parkingDesc:
      "Parkir jalanan tersedia di sekitar Restoran New Lagoon. Memandangkan malam Sabtu di Melaka agak sibuk, kami mengesyorkan tiba sebelum 6:30 PM atau menaiki Grab bersama rakan.",
    heroMetaDate: "Sabtu, 9 Januari 2027 · Kota Laksamana, Melaka",
    editionBadge: "Edisi 2027",
    melakaLabel: "Melaka",
    tablesGuestsLabel: (tables, guests) => `${tables} Meja · ${guests} Tetamu`,
    sharpLabel: "19:00 TEPAT",
    tonightMessage: "Malam Ini Harinya — Koktel bermula jam 6:00 PM di New Lagoon.",
    marqueeVenue: "New Lagoon · Kota Laksamana",
    marqueeSchedule: "18:00 Koktel · 19:00 Jamuan",
    footerSubline: "Majlis Makan Malam Perkahwinan",
    footerDateLine: "Sabtu, 9 Januari 2027 · Kota Laksamana, Melaka",
    navMetaPlates: (count) => `${count} POTRET`,
    navMetaTables: (count) => `${count} MEJA`,
    navMetaTop: "ATAS",
  },
};

export default function App() {
  const [locale, setLocale] = useState<Locale>("en");
  const t = TRANSLATIONS[locale];

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [showBackToTop, setShowBackToTop] = useState(false);
  const [copiedAddress, setCopiedAddress] = useState(false);
  const [heroImageError, setHeroImageError] = useState(false);

  const [countdown, setCountdown] = useState({
    days: "00",
    hours: "00",
    minutes: "00",
    seconds: "00",
    isTonight: false,
  });

  const heroImageRef = useRef<HTMLImageElement>(null);
  const scrollProgressRef = useRef<HTMLDivElement>(null);

  // Keep <html lang="..."> synced with the active language
  useEffect(() => {
    document.documentElement.lang =
      locale === "zh" ? "zh-Hans" : locale === "bm" ? "ms" : "en";
  }, [locale]);

  // Subtle hero parallax, top gold reading progress bar, and calm reveal-once scroll choreography
  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const revealElements = document.querySelectorAll(
      ".scroll-reveal, .scroll-ledger-row, .scroll-gold-rule"
    );

    let observer: IntersectionObserver | null = null;
    if (!prefersReducedMotion && "IntersectionObserver" in window) {
      observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add("is-visible");
              observer?.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.08, rootMargin: "0px 0px -24px 0px" }
      );
      revealElements.forEach((el) => observer?.observe(el));
    } else {
      revealElements.forEach((el) => el.classList.add("is-visible"));
    }

    let rafId: number | null = null;

    const updateScrollEffects = () => {
      const scrollY = window.scrollY;
      setShowBackToTop(scrollY > 360);

      if (!prefersReducedMotion && heroImageRef.current) {
        const offset = Math.min(scrollY * 0.08, 34);
        heroImageRef.current.style.transform = `translate3d(0, ${offset}px, 0) scale(1.035)`;
      }

      if (scrollProgressRef.current) {
        const docHeight =
          document.documentElement.scrollHeight -
          document.documentElement.clientHeight;
        const progress =
          docHeight > 0 ? Math.min(Math.max(scrollY / docHeight, 0), 1) : 0;
        scrollProgressRef.current.style.transform = `scaleX(${progress})`;
      }

      rafId = null;
    };

    const onScroll = () => {
      if (rafId === null) {
        rafId = window.requestAnimationFrame(updateScrollEffects);
      }
    };

    updateScrollEffects();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId);
      }
      observer?.disconnect();
    };
  }, []);

  // Live countdown timer to Saturday, 9 January 2027 19:00 MYT
  useEffect(() => {
    function updateTimer() {
      const diff = TARGET_DATE - Date.now();
      if (diff <= 0) {
        setCountdown({
          days: "00",
          hours: "00",
          minutes: "00",
          seconds: "00",
          isTonight: true,
        });
        return;
      }

      const d = Math.floor(diff / (1000 * 60 * 60 * 24));
      const h = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
      const m = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
      const s = Math.floor((diff % (1000 * 60)) / 1000);

      setCountdown({
        days: String(d).padStart(2, "0"),
        hours: String(h).padStart(2, "0"),
        minutes: String(m).padStart(2, "0"),
        seconds: String(s).padStart(2, "0"),
        isTonight: false,
      });
    }

    updateTimer();
    const interval = window.setInterval(updateTimer, 1000);
    return () => window.clearInterval(interval);
  }, []);

  // Auto-close mobile navigation drawer when scrolling, pressing Escape, or resizing to desktop
  useEffect(() => {
    if (!mobileMenuOpen) return;
    const initialScrollY = window.scrollY;

    const handleScrollClose = () => {
      if (Math.abs(window.scrollY - initialScrollY) > 6) {
        setMobileMenuOpen(false);
      }
    };
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileMenuOpen(false);
    };
    const handleResize = () => {
      if (window.innerWidth >= 768) setMobileMenuOpen(false);
    };

    window.addEventListener("scroll", handleScrollClose, { passive: true });
    window.addEventListener("wheel", handleScrollClose, { passive: true });
    window.addEventListener("keydown", handleKeyDown);
    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("scroll", handleScrollClose);
      window.removeEventListener("wheel", handleScrollClose);
      window.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener("resize", handleResize);
    };
  }, [mobileMenuOpen]);

  const googleCalendarUrl =
    "https://calendar.google.com/calendar/render?action=TEMPLATE&text=" +
    encodeURIComponent("Eddie & Jessie's Wedding Dinner") +
    "&dates=20270109T100000Z/20270109T143000Z" +
    "&details=" +
    encodeURIComponent(
      "Join us for Eddie & Jessie's Wedding Dinner!\n\nCocktail Reception: 6:00 PM MYT\nBanquet Dinner: 7:00 PM Sharp\nDress Code: Clean | Tidy (Smart Casual / Evening Wear)\nVenue: New Lagoon Restaurant, Kota Laksamana, Melaka."
    ) +
    "&location=" +
    encodeURIComponent(VENUE_ADDRESS);

  const handleDownloadIcs = () => {
    const icsLines = [
      "BEGIN:VCALENDAR",
      "VERSION:2.0",
      "PRODID:-//Eddie and Jessie Wedding//EN",
      "BEGIN:VEVENT",
      "UID:eddie-jessie-20270109@wedding",
      "DTSTAMP:20261108T000000Z",
      "DTSTART:20270109T100000Z",
      "DTEND:20270109T143000Z",
      "SUMMARY:Eddie & Jessie's Wedding Dinner",
      "DESCRIPTION:Cocktail Reception at 6:00 PM MYT, Dinner starts promptly at 7:00 PM MYT. Dress Code: Clean | Tidy.",
      `LOCATION:${VENUE_ADDRESS}`,
      "END:VEVENT",
      "END:VCALENDAR",
    ].join("\r\n");

    const blob = new Blob([icsLines], { type: "text/calendar;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.setAttribute("download", "Eddie-and-Jessie-Wedding-2027.ics");
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
  };

  const handleCopyAddress = () => {
    navigator.clipboard?.writeText(VENUE_ADDRESS);
    setCopiedAddress(true);
    window.setTimeout(() => setCopiedAddress(false), 2200);
  };

  return (
    <div className="min-h-screen relative flex flex-col bg-[#EDE7C7] text-[#5B0202] w-full pt-14 sm:pt-16">
      {/* ================= TOP BAR (Responsive 3-Zone Editorial Contract) ================= */}
      <header className="fixed top-0 inset-x-0 z-50 flex items-center justify-between gap-4 sm:gap-8 px-4 sm:px-8 md:px-14 h-14 sm:h-16 bg-[#EDE7C7]/95 backdrop-blur-md border-b border-[#D4AF37]/60">
        <div
          ref={scrollProgressRef}
          aria-hidden="true"
          className="pointer-events-none absolute bottom-0 left-0 right-0 h-[2px] bg-gradient-to-r from-[#D4AF37] via-[#8B0000] to-[#D4AF37] origin-left scale-x-0 transition-transform duration-75 ease-out"
        />

        <a
          href="#top"
          onClick={() => setMobileMenuOpen(false)}
          className="font-serif text-xl sm:text-2xl md:text-3xl font-semibold tracking-tight text-[#5B0202] whitespace-nowrap shrink-0"
        >
          Eddie &amp; Jessie
        </a>

        <nav className="hidden md:flex items-center gap-8 lg:gap-11 text-[11px] tracking-[0.16em] uppercase font-medium text-[#5B0202]/80">
          <a
            href="#top"
            className="editorial-nav-link hover:text-[#8B0000] transition-colors whitespace-nowrap shrink-0 py-2"
          >
            {t.navHome}
          </a>
          <a
            href="#details"
            className="editorial-nav-link hover:text-[#8B0000] transition-colors whitespace-nowrap shrink-0 py-2"
          >
            {t.navDossier}
          </a>
          <a
            href="#gallery"
            className="editorial-nav-link hover:text-[#8B0000] transition-colors whitespace-nowrap shrink-0 py-2"
          >
            {t.navGallery}
          </a>
          <a
            href="#seating"
            className="editorial-nav-link hover:text-[#8B0000] transition-colors whitespace-nowrap shrink-0 py-2"
          >
            {t.navConcierge}
          </a>
        </nav>

        <div className="flex items-center gap-2.5 shrink-0">
          <motion.a
            href="#seating"
            whileHover={{ scale: 1.025 }}
            whileTap={{ scale: 0.95 }}
            transition={{ type: "spring", stiffness: 450, damping: 24 }}
            onClick={() => setMobileMenuOpen(false)}
            className="luxury-btn bg-[#5B0202] hover:bg-[#8B0000] border border-[#D4AF37]/50 text-[#EDE7C7] font-medium px-3.5 sm:px-5 py-2 sm:py-2.5 text-[11px] sm:text-xs tracking-[0.12em] whitespace-nowrap shrink-0 inline-flex items-center justify-center"
          >
            {t.confirmRsvp}
          </motion.a>

          <motion.button
            type="button"
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.91 }}
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className={`md:hidden relative w-10 h-10 flex items-center justify-center border transition-colors duration-300 cursor-pointer overflow-hidden ${
              mobileMenuOpen
                ? "bg-[#5B0202] border-[#D4AF37] text-[#EDE7C7] shadow-[0_8px_22px_-4px_rgba(91,2,2,0.45)]"
                : "bg-[#F6F2DE]/90 hover:bg-[#F6F2DE] border-[#D4AF37]/75 text-[#5B0202] shadow-xs"
            }`}
            aria-label={mobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={mobileMenuOpen}
          >
            <AnimatePresence>
              {mobileMenuOpen && (
                <motion.span
                  key="menu-pulse"
                  initial={{ scale: 0.4, opacity: 0.75 }}
                  animate={{ scale: 1.5, opacity: 0 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.55, ease: "easeOut" }}
                  className="pointer-events-none absolute inset-0 border border-[#D4AF37]"
                />
              )}
            </AnimatePresence>

            <div className="relative w-4 h-3.5 flex flex-col justify-between items-center">
              <motion.span
                animate={
                  mobileMenuOpen
                    ? { rotate: 45, y: 6, backgroundColor: "#D4AF37" }
                    : { rotate: 0, y: 0, backgroundColor: "#5B0202" }
                }
                transition={{ type: "spring", stiffness: 380, damping: 26 }}
                className="w-4 h-[1.5px] block origin-center rounded-full"
              />
              <motion.span
                animate={
                  mobileMenuOpen
                    ? { scaleX: 0, opacity: 0, backgroundColor: "#D4AF37" }
                    : { scaleX: 1, opacity: 1, backgroundColor: "#8B0000" }
                }
                transition={{ duration: 0.2, ease: "easeInOut" }}
                className="w-3 h-[1.5px] block origin-center rounded-full"
              />
              <motion.span
                animate={
                  mobileMenuOpen
                    ? { rotate: -45, y: -6, backgroundColor: "#D4AF37" }
                    : { rotate: 0, y: 0, backgroundColor: "#5B0202" }
                }
                transition={{ type: "spring", stiffness: 380, damping: 26 }}
                className="w-4 h-[1.5px] block origin-center rounded-full"
              />
            </div>
          </motion.button>
        </div>
      </header>

      {/* Animated Mobile Navigation Drawer + Auto-Close Backdrop */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <>
            <motion.div
              key="mobile-nav-backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.22 }}
              onClick={() => setMobileMenuOpen(false)}
              className="md:hidden fixed inset-0 top-14 sm:top-16 z-30 bg-[#200E01]/25 backdrop-blur-[2px]"
            />

            <motion.div
              key="mobile-nav-sheet"
              initial={{ opacity: 0, y: -16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -14 }}
              transition={{ type: "spring", stiffness: 360, damping: 30 }}
              className="md:hidden fixed inset-x-0 top-14 sm:top-16 z-40 bg-[#F6F2DE]/98 backdrop-blur-xl border-b border-[#D4AF37] px-5 py-3 shadow-[0_24px_48px_-12px_rgba(32,14,1,0.28)]"
            >
              <nav className="flex flex-col divide-y divide-[#D4AF37]/35 text-sm font-medium text-[#5B0202]">
                {[
                  { num: "00", label: t.navHome, meta: t.navMetaTop, href: "#top" },
                  { num: "01", label: t.navDossier, meta: "18:00 MYT", href: "#details" },
                  {
                    num: "02",
                    label: t.navGallery,
                    meta: t.navMetaPlates(EDITORIAL_PLATES.length),
                    href: "#gallery",
                  },
                  {
                    num: "03",
                    label: t.navConcierge,
                    meta: t.navMetaTables(ACTIVE_GUEST_TABLES.length),
                    href: "#seating",
                  },
                ].map((item, idx) => (
                  <motion.a
                    key={item.num}
                    href={item.href}
                    onClick={() => setMobileMenuOpen(false)}
                    initial={{ opacity: 0, x: -12 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: idx * 0.045, duration: 0.25 }}
                    className="py-3.5 flex items-center justify-between group hover:text-[#8B0000] active:bg-[#D4AF37]/15 px-1 transition-colors"
                  >
                    <span className="inline-flex items-center gap-2.5">
                      <span className="font-mono text-xs text-[#8B0000]/80">
                        {item.num} /
                      </span>
                      <span className="group-hover:translate-x-1 transition-transform">
                        {item.label}
                      </span>
                    </span>
                    <span className="font-mono text-xs text-[#8B0000] inline-flex items-center gap-1">
                      <span>{item.meta}</span>
                      <ArrowUpRight className="w-3.5 h-3.5 opacity-60 group-hover:opacity-100 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
                    </span>
                  </motion.a>
                ))}
              </nav>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* ================= EDITORIAL FULL-BLEED SPLIT HERO SECTION ================= */}
      <div className="w-full bg-[#EDE7C7] border-b border-[#D4AF37]/45">
        <section
          id="top"
          className="scroll-reveal is-visible relative max-w-[1440px] w-full mx-auto px-4 sm:px-8 md:px-14 lg:px-16 pt-6 sm:pt-9 pb-12 sm:pb-16 lg:pb-20"
        >
          {/* Top Archival Issue Meta Strip + Interactive Language Switcher */}
          <div className="flex flex-wrap items-center justify-between gap-3 pb-5 mb-8 sm:mb-12 border-b border-[#5B0202]/16 text-[11px] sm:text-xs tracking-[0.12em] text-[#5B0202]/72">
            <span className="font-mono uppercase text-[11px] tracking-[0.16em]">
              {t.issueMeta}
            </span>

            <div className="flex items-center gap-1 border border-[#D4AF37]/65 bg-[#F6F2DE] p-0.5">
              {(
                [
                  { id: "en", label: "EN" },
                  { id: "zh", label: "中文" },
                  { id: "bm", label: "BM" },
                ] as const
              ).map((lang) => (
                <button
                  key={lang.id}
                  type="button"
                  onClick={() => setLocale(lang.id)}
                  className={`px-3 py-1.5 min-h-[34px] text-xs font-medium transition cursor-pointer ${
                    locale === lang.id
                      ? "bg-[#5B0202] text-[#EDE7C7]"
                      : "text-[#5B0202]/80 hover:text-[#5B0202]"
                  }`}
                >
                  {lang.label}
                </button>
              ))}
            </div>

            <span className="hidden md:inline text-[#5B0202]/80">
              {t.heroMetaDate}
            </span>
          </div>

          {/* 12-Column Editorial Split */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-10 lg:gap-14 items-stretch">
            {/* Left 7 Columns: Sculptural Typography & Invitation Statement */}
            <div className="lg:col-span-7 flex flex-col justify-between">
              <div>
                <p className="text-[11px] sm:text-xs tracking-[0.2em] text-[#8B0000] font-medium mb-3 sm:mb-5 hero-animate">
                  {t.marriageCelebrationOf}
                </p>

                <h1
                  className="font-serif hero-display-title font-medium tracking-tight text-[#5B0202] mb-5 sm:mb-8 hero-animate delay-150"
                  style={{ textWrap: "balance" }}
                >
                  Eddie{" "}
                  <span className="italic font-normal text-[#8B0000] px-0.5 sm:px-1">
                    &amp;
                  </span>{" "}
                  Jessie
                </h1>

                <p className="text-[#5B0202]/85 text-sm sm:text-base md:text-lg max-w-xl leading-relaxed font-normal mb-6 sm:mb-8 hero-animate delay-300">
                  {t.heroSubtitle}
                </p>

                {/* Quick Calendar Save Strip */}
                <div className="flex flex-wrap items-center gap-3 mb-6 sm:mb-8 hero-animate delay-300">
                  <a
                    href={googleCalendarUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-medium text-[#8B0000] hover:text-[#5B0202] border-b border-[#D4AF37] pb-0.5 whitespace-nowrap"
                  >
                    <CalendarPlus className="w-3.5 h-3.5" />
                    <span>{t.saveGoogleCal}</span>
                  </a>
                  <span className="text-[#D4AF37]">·</span>
                  <button
                    type="button"
                    onClick={handleDownloadIcs}
                    className="inline-flex items-center gap-1.5 text-xs font-medium text-[#5B0202]/80 hover:text-[#8B0000] border-b border-[#D4AF37]/60 pb-0.5 whitespace-nowrap cursor-pointer"
                  >
                    <Download className="w-3.5 h-3.5" />
                    <span>{t.downloadIcs}</span>
                  </button>
                </div>
              </div>

              {/* Bottom Left: Swiss-Editorial Countdown Hairline Ledger + Primary Actions */}
              <div className="pt-6 sm:pt-8 border-t border-[#D4AF37]/55 hero-animate delay-450">
                <div className="flex items-center justify-between mb-3">
                  <span className="text-[11px] sm:text-xs tracking-[0.13em] text-[#5B0202]/70">
                    {t.countdownLabel}
                  </span>
                  <span className="text-[11px] sm:text-xs font-mono text-[#8B0000]">
                    09 · 01 · 2027
                  </span>
                </div>

                {countdown.isTonight ? (
                  <div className="p-5 sm:p-6 luxury-surface mb-6 sm:mb-8">
                    <p className="font-serif text-xl sm:text-2xl italic text-[#8B0000]">
                      {t.tonightMessage}
                    </p>
                  </div>
                ) : (
                  <div
                    id="countdown"
                    className="hero-countdown-ledger grid grid-cols-4 mb-7 sm:mb-9"
                  >
                    {[
                      { id: "days", value: countdown.days, label: t.days, accent: false },
                      { id: "hours", value: countdown.hours, label: t.hours, accent: false },
                      {
                        id: "minutes",
                        value: countdown.minutes,
                        label: t.mins,
                        accent: false,
                      },
                      {
                        id: "seconds",
                        value: countdown.seconds,
                        label: t.secs,
                        accent: true,
                      },
                    ].map((unit) => (
                      <div key={unit.id} className="py-4 px-1 sm:py-6 sm:px-3 text-center">
                        <span
                          id={unit.id}
                          className={`font-serif text-3xl sm:text-5xl font-medium block tabular-nums leading-none tracking-tight ${
                            unit.accent ? "text-[#8B0000]" : "text-[#5B0202]"
                          }`}
                        >
                          {unit.value}
                        </span>
                        <span
                          className={`font-mono uppercase text-[11px] tracking-[0.14em] mt-2 block ${
                            unit.accent ? "text-[#8B0000]" : "text-[#5B0202]/75"
                          }`}
                        >
                          {unit.label}
                        </span>
                      </div>
                    ))}
                  </div>
                )}

                <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 sm:gap-4">
                  <motion.a
                    href="#seating"
                    whileHover={{ scale: 1.025 }}
                    whileTap={{ scale: 0.95 }}
                    transition={{ type: "spring", stiffness: 450, damping: 24 }}
                    className="luxury-btn bg-[#5B0202] hover:bg-[#8B0000] border border-[#D4AF37]/55 text-[#EDE7C7] font-medium px-6 sm:px-8 py-3.5 sm:py-4 min-h-[46px] flex items-center justify-center text-xs tracking-[0.14em] text-center whitespace-nowrap"
                  >
                    {t.enterSalon}
                  </motion.a>
                  <motion.a
                    href={FLOOR_PLAN_PDF_URL}
                    target="_blank"
                    rel="noreferrer"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.95 }}
                    transition={{ type: "spring", stiffness: 450, damping: 24 }}
                    className="luxury-btn border border-[#D4AF37]/70 px-6 sm:px-7 py-3.5 sm:py-4 min-h-[46px] text-xs tracking-[0.14em] font-medium inline-flex items-center justify-center gap-2 whitespace-nowrap bg-[#F6F2DE]/60 hover:bg-[#5B0202]/8 text-[#5B0202]"
                  >
                    <span>{t.hallPdfCta}</span>
                    <ArrowUpRight className="w-3.5 h-3.5 text-[#8B0000]" />
                  </motion.a>
                </div>
              </div>
            </div>

            {/* Right 5 Columns: Couture Architectural Monograph Portrait Plinth */}
            <div className="lg:col-span-5 flex flex-col justify-center pr-2 sm:pr-3 pb-2 sm:pb-3">
              <div className="hero-monograph-wrap">
                <figure className="hero-monograph-card hero-corner-tick p-3 sm:p-4 md:p-5 flex flex-col">
                  <div className="flex items-center justify-between gap-2 pb-2.5 mb-2.5 border-b border-[#5B0202]/12 font-mono text-[11px] tracking-[0.16em] uppercase text-[#5B0202]/75">
                    <span>{t.editionBadge}</span>
                    <span className="text-[#8B0000]">{t.melakaLabel}</span>
                  </div>

                  <div className="hero-monograph-window aspect-[2/3] w-full max-h-[590px]">
                    {!heroImageError ? (
                      <img
                        ref={heroImageRef}
                        src={HERO_IMAGE_URL}
                        alt="Eddie and Jessie in ivory satin gown with white orchid hoop and tailored champagne suit"
                        decoding="async"
                        fetchPriority="high"
                        referrerPolicy="no-referrer"
                        onError={() => setHeroImageError(true)}
                        style={{ objectPosition: "50% 24%" }}
                        className="w-full h-full object-cover contrast-[1.02] saturate-[1.02] will-change-transform transition-transform duration-150 ease-out scale-[1.035]"
                      />
                    ) : (
                      <div className="w-full h-full bg-gradient-to-br from-[#5B0202] via-[#8B0000] to-[#200E01] flex items-center justify-center p-8 text-center">
                        <p className="font-serif italic text-2xl text-[#EDE7C7]">
                          Eddie &amp; Jessie · 09.01.2027
                        </p>
                      </div>
                    )}
                  </div>

                  <figcaption className="pt-3 mt-3 border-t border-[#5B0202]/14 flex items-baseline justify-between gap-3">
                    <div className="min-w-0">
                      <p className="font-serif italic text-sm sm:text-base text-[#5B0202] truncate">
                        New Lagoon, Kota Laksamana
                      </p>
                      <p className="font-mono text-[11px] tracking-[0.08em] text-[#5B0202]/75 mt-0.5 tabular-nums">
                        {t.tablesGuestsLabel(ACTIVE_GUEST_TABLES.length, TOTAL_GUESTS_COUNT)}
                      </p>
                    </div>
                    <span className="font-mono text-[11px] tracking-[0.12em] text-[#8B0000] shrink-0 tabular-nums">
                      {t.sharpLabel}
                    </span>
                  </figcaption>
                </figure>
              </div>
            </div>
          </div>
        </section>
      </div>

      {/* ================= EDITORIAL MARQUEE RIBBON ================= */}
      <div
        aria-hidden="true"
        className="editorial-marquee-wrapper w-full overflow-hidden bg-[#1D0505] border-y border-[#D4AF37]/30 py-3.5 sm:py-4 text-[#EDE7C7]/85 select-none"
      >
        <div className="editorial-marquee-track font-mono text-[11px] tracking-[0.22em] uppercase items-center gap-10 sm:gap-14">
          {[0, 1].map((dup) => (
            <div key={dup} className="flex items-center gap-10 sm:gap-14 shrink-0">
              <span>Eddie &amp; Jessie</span>
              <span className="text-[#D4AF37]">✦</span>
              <span>{t.eveningDate}</span>
              <span className="text-[#D4AF37]">✦</span>
              <span>{t.marqueeVenue}</span>
              <span className="text-[#D4AF37]">✦</span>
              <span>{t.melakaLabel}</span>
              <span className="text-[#D4AF37]">✦</span>
              <span className="tabular-nums">
                {t.tablesGuestsLabel(ACTIVE_GUEST_TABLES.length, TOTAL_GUESTS_COUNT)}
              </span>
              <span className="text-[#D4AF37]">✦</span>
              <span>{t.marqueeSchedule}</span>
              <span className="text-[#D4AF37]">✦</span>
            </div>
          ))}
        </div>
      </div>

      {/* ================= 01. THE EVENING DOSSIER (DEEP IMPERIAL BURGUNDY) ================= */}
      <div
        className="w-full relative overflow-hidden"
        style={{
          background:
            "radial-gradient(ellipse 80% 60% at 15% 15%, rgba(139,0,0,0.28) 0%, transparent 65%), #260606",
        }}
      >
        <section
          id="details"
          className="scroll-reveal max-w-[1440px] w-full mx-auto px-4 sm:px-8 md:px-14 lg:px-16 py-16 sm:py-22 md:py-28 text-[#F6F2DE]"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 sm:gap-14 lg:gap-16 items-start">
            <div className="lg:col-span-4 space-y-5 sm:space-y-7 scroll-reveal">
              <p className="font-mono text-[11px] sm:text-xs tracking-[0.22em] uppercase text-[#D4AF37] font-medium">
                {t.dossierKicker}
              </p>
              <h2
                className="font-serif section-display-title font-medium text-[#F6F2DE]"
                style={{ textWrap: "balance" }}
              >
                {t.dossierTitle}
              </h2>
              <p className="text-sm text-[#EDE7C7]/75 leading-relaxed">
                {t.dossierDesc}
              </p>

              <div className="pt-6 sm:pt-7 border-t border-[#D4AF37]/30 scroll-gold-rule">
                <p className="font-serif italic text-xl sm:text-2xl text-[#F6F2DE]/95 leading-relaxed">
                  &ldquo;{t.dossierQuote}&rdquo;
                </p>
                <p className="font-mono text-[11px] tracking-[0.18em] uppercase text-[#D4AF37] mt-4">
                  — Eddie &amp; Jessie
                </p>
              </div>
            </div>

            <div className="lg:col-span-8 border-t border-[#D4AF37]/35 divide-y divide-[#D4AF37]/20">
              {/* Row I: Date & Order of Events */}
              <div
                style={{ "--stagger-delay": "60ms" } as React.CSSProperties}
                className="scroll-ledger-row group py-6 sm:py-8 px-2 -mx-2 transition-colors duration-300 hover:bg-[#F6F2DE]/[0.035] grid grid-cols-1 sm:grid-cols-12 gap-2.5 sm:gap-4 items-baseline"
              >
                <div className="sm:col-span-4 flex items-baseline gap-3">
                  <span className="font-mono text-xs text-[#D4AF37]">I.</span>
                  <h3 className="font-serif text-2xl sm:text-[26px] font-medium text-[#F6F2DE] transition-transform duration-300 group-hover:translate-x-1">
                    {t.row1Title}
                  </h3>
                </div>
                <div className="sm:col-span-8 space-y-2">
                  <p className="text-sm sm:text-base font-medium text-[#F6F2DE]">
                    {t.eveningDate}
                  </p>
                  <div className="flex flex-col sm:flex-row sm:flex-wrap sm:items-center gap-1 sm:gap-x-6 text-xs sm:text-sm text-[#EDE7C7]/75 tabular-nums">
                    <span>
                      <strong className="text-[#D4AF37] font-medium">6:00 PM</strong> —{" "}
                      {t.cocktailTime}
                    </span>
                    <span className="hidden sm:inline text-[#D4AF37]/40">·</span>
                    <span>
                      <strong className="text-[#D4AF37] font-medium">7:00 PM</strong> —{" "}
                      {t.dinnerTime}
                    </span>
                  </div>
                </div>
              </div>

              {/* Row II: The Venue */}
              <div
                style={{ "--stagger-delay": "140ms" } as React.CSSProperties}
                className="scroll-ledger-row group py-6 sm:py-8 px-2 -mx-2 transition-colors duration-300 hover:bg-[#F6F2DE]/[0.035] grid grid-cols-1 sm:grid-cols-12 gap-3 sm:gap-4 items-baseline"
              >
                <div className="sm:col-span-4 flex items-baseline gap-3">
                  <span className="font-mono text-xs text-[#D4AF37]">II.</span>
                  <h3 className="font-serif text-2xl sm:text-[26px] font-medium text-[#F6F2DE] transition-transform duration-300 group-hover:translate-x-1">
                    {t.row2Title}
                  </h3>
                </div>
                <div className="sm:col-span-8 flex flex-col sm:flex-row sm:items-center justify-between gap-3 sm:gap-4">
                  <div>
                    <p className="text-sm sm:text-base font-medium text-[#F6F2DE]">
                      New Lagoon Restaurant
                    </p>
                    <p className="text-xs sm:text-sm text-[#EDE7C7]/70 mt-1">
                      Kota Laksamana, 75200 Melaka, Malaysia
                    </p>
                  </div>
                  <div className="flex flex-wrap items-center gap-3">
                    <button
                      type="button"
                      onClick={handleCopyAddress}
                      className="inline-flex items-center gap-1.5 text-xs tracking-[0.1em] font-medium text-[#F6F2DE] hover:text-[#200E01] border border-[#D4AF37]/55 bg-transparent hover:bg-[#D4AF37] px-3.5 py-2 transition-colors whitespace-nowrap cursor-pointer"
                    >
                      {copiedAddress ? (
                        <>
                          <Check className="w-3.5 h-3.5" />
                          <span>{t.addressCopied}</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5" />
                          <span>{t.copyAddress}</span>
                        </>
                      )}
                    </button>
                    <a
                      href="https://www.google.com/maps/search/?api=1&query=New+Lagoon+Restaurant+Kota+Laksamana+Melaka"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs tracking-[0.12em] font-medium text-[#D4AF37] hover:text-[#F6F2DE] border-b border-[#D4AF37]/55 pb-0.5 transition-colors whitespace-nowrap"
                    >
                      <span>Google Maps</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </div>
              </div>

              {/* Row III: Dress Code */}
              <div
                style={{ "--stagger-delay": "220ms" } as React.CSSProperties}
                className="scroll-ledger-row group py-6 sm:py-8 px-2 -mx-2 transition-colors duration-300 hover:bg-[#F6F2DE]/[0.035] grid grid-cols-1 sm:grid-cols-12 gap-2.5 sm:gap-4 items-baseline"
              >
                <div className="sm:col-span-4 flex items-baseline gap-3">
                  <span className="font-mono text-xs text-[#D4AF37]">III.</span>
                  <h3 className="font-serif text-2xl sm:text-[26px] font-medium text-[#F6F2DE] transition-transform duration-300 group-hover:translate-x-1">
                    {t.row3Title}
                  </h3>
                </div>
                <div className="sm:col-span-8">
                  <p className="text-sm sm:text-base font-medium text-[#F6F2DE]">
                    {t.dressCodeTitle}
                  </p>
                  <p className="text-xs sm:text-sm text-[#EDE7C7]/72 mt-1 leading-relaxed">
                    {t.dressCodeDesc}
                  </p>
                </div>
              </div>

              {/* Row IV: Arrival & Parking */}
              <div
                style={{ "--stagger-delay": "300ms" } as React.CSSProperties}
                className="scroll-ledger-row group py-6 sm:py-8 px-2 -mx-2 transition-colors duration-300 hover:bg-[#F6F2DE]/[0.035] grid grid-cols-1 sm:grid-cols-12 gap-2.5 sm:gap-4 items-baseline"
              >
                <div className="sm:col-span-4 flex items-baseline gap-3">
                  <span className="font-mono text-xs text-[#D4AF37]">IV.</span>
                  <h3 className="font-serif text-2xl sm:text-[26px] font-medium text-[#F6F2DE] transition-transform duration-300 group-hover:translate-x-1">
                    {t.row4Title}
                  </h3>
                </div>
                <div className="sm:col-span-8">
                  <p className="text-sm sm:text-base font-medium text-[#F6F2DE]">
                    {t.parkingTitle}
                  </p>
                  <p className="text-xs sm:text-sm text-[#EDE7C7]/72 mt-1 leading-relaxed">
                    {t.parkingDesc}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>

      {/* ================= 02. 5-PLATE EDITORIAL ANTHOLOGY (PHOTO 01 → 05) ================= */}
      <EditorialGallerySection locale={locale} />

      {/* ================= 03. INTERACTIVE BANQUET HALL FLOOR PLAN & GUEST DIRECTORY ================= */}
      <SeatingHallSection locale={locale} />

      {/* ================= SCULPTURAL CLOSING MONOGRAPH FOOTER ================= */}
      <footer className="scroll-reveal mt-auto bg-[#190805] border-t border-[#D4AF37]/35 text-[#F6F2DE] px-4 sm:px-8 md:px-14 lg:px-16 pt-14 sm:pt-20 pb-10 sm:pb-12">
        <div className="max-w-[1440px] mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 pb-10 sm:pb-12 border-b border-[#D4AF37]/20">
            <div>
              <p className="font-mono text-[11px] tracking-[0.2em] uppercase text-[#D4AF37] mb-3">
                09 · 01 · 2027 · {t.marqueeVenue}
              </p>
              <p
                className="font-serif font-medium tracking-tight text-[#F6F2DE] leading-[0.94]"
                style={{ fontSize: "clamp(2.5rem, 6vw, 5rem)" }}
              >
                Eddie <span className="italic font-normal text-[#D4AF37]">&amp;</span> Jessie
              </p>
            </div>
            <motion.button
              type="button"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.95 }}
              transition={{ type: "spring", stiffness: 450, damping: 24 }}
              onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
              className="self-start md:self-auto inline-flex items-center gap-2.5 px-5 py-3 min-h-[44px] border border-[#D4AF37]/60 bg-transparent hover:bg-[#D4AF37] text-[#F6F2DE] hover:text-[#190805] font-mono text-[11px] uppercase tracking-[0.18em] transition-colors cursor-pointer"
            >
              <ArrowUp className="w-3.5 h-3.5" />
              <span>{t.backToHome}</span>
            </motion.button>
          </div>
          <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-[11px] font-mono tracking-[0.14em] text-[#EDE7C7]/75 uppercase">
            <span>{t.footerSubline}</span>
            <span>{t.footerDateLine}</span>
          </div>
        </div>
      </footer>

      {/* ================= FLOATING BACK TO HOME BUTTON ================= */}
      <AnimatePresence>
        {showBackToTop && (
          <motion.button
            key="floating-back-to-home"
            type="button"
            initial={{ opacity: 0, y: 18, scale: 0.92 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 14, scale: 0.92 }}
            whileHover={{ scale: 1.04, y: -2 }}
            whileTap={{ scale: 0.94 }}
            transition={{ type: "spring", stiffness: 420, damping: 26 }}
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            aria-label={t.backToHome}
            className="fixed bottom-4 right-4 sm:bottom-8 sm:right-8 z-40 inline-flex items-center justify-center gap-2.5 w-11 h-11 sm:w-auto sm:h-auto sm:px-4.5 sm:py-3 bg-[#F6F2DE]/95 hover:bg-[#5B0202] text-[#5B0202] hover:text-[#EDE7C7] border border-[#D4AF37] shadow-[0_14px_34px_-8px_rgba(32,14,1,0.28)] backdrop-blur-md transition-colors duration-300 cursor-pointer group"
          >
            <span className="w-6 h-6 flex items-center justify-center sm:border sm:border-[#D4AF37]/60 sm:bg-[#EDE7C7]/70 sm:group-hover:bg-[#8B0000] sm:group-hover:border-[#D4AF37] transition-colors">
              <ArrowUp className="w-4 h-4 sm:w-3.5 sm:h-3.5 text-[#8B0000] group-hover:text-[#EDE7C7] group-hover:-translate-y-0.5 transition-all" />
            </span>
            <span className="hidden sm:inline font-mono text-[11px] uppercase tracking-[0.16em] font-medium">
              {t.backToHome}
            </span>
          </motion.button>
        )}
      </AnimatePresence>
    </div>
  );
}
