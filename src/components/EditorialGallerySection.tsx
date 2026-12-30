import React, { useState, useEffect, useRef, useCallback } from "react";
import {
  motion,
  AnimatePresence,
  useScroll,
  useTransform,
  useReducedMotion,
} from "motion/react";
import {
  ChevronLeft,
  ChevronRight,
  Maximize2,
  Pause,
  Play,
  X,
  ZoomIn,
  ZoomOut,
  LayoutGrid,
  BookOpen,
  Film,
} from "lucide-react";

type Locale = "en" | "zh" | "bm";
type GalleryMode = "story" | "grid" | "cinema";

export interface EditorialPlate {
  id: string;
  order: number;
  code: string;
  roman: string;
  src: string;
  downloadName: string;
  objectPosition: string;
  chapter: Record<Locale, string>;
  title: Record<Locale, string>;
  location: Record<Locale, string>;
  caption: Record<Locale, string>;
  note: Record<Locale, string>;
  ambientHex: string;
}

export const EDITORIAL_PLATES: EditorialPlate[] = [
  {
    id: "plate-01",
    order: 1,
    code: "01",
    roman: "I",
    src: "/assets/optimized/photo1_88839942.webp",
    downloadName: "Eddie-Jessie-01-Melaka-Bridge.webp",
    objectPosition: "50% 28%",
    ambientHex: "#5f7f9e",
    chapter: {
      en: "Overture",
      zh: "序章",
      bm: "Pembukaan",
    },
    title: {
      en: "Playful Overture",
      zh: "桥畔序曲",
      bm: "Permulaan Ceria",
    },
    location: {
      en: "Melaka Riverside Bridge",
      zh: "马六甲河畔老桥",
      bm: "Jambatan Tepi Sungai Melaka",
    },
    caption: {
      en: "Black leather, white tulle, and an unscripted bow beneath the Melaka sky.",
      zh: "黑色皮衣与白色蓬纱，在马六甲河畔老桥的蓝天下，用一次俏皮鞠躬拉开序幕。",
      bm: "Jaket kulit hitam, gaun putih, dan gaya ceria kami di bawah langit Melaka.",
    },
    note: {
      en: "Before the formal vows, this is how we move through life—equal parts style, warmth, and never taking ourselves too seriously.",
      zh: "在庄重的誓言之前，这正是我们最真实的相处方式——有型、松弛，也永远充满笑声。",
      bm: "Sebelum lafaz rasmi, inilah sisi sebenar kami—ringkas, bergaya, dan sentiasa penuh gelak tawa.",
    },
  },
  {
    id: "plate-02",
    order: 2,
    code: "02",
    roman: "II",
    src: "/assets/optimized/photo2_6cb3385d.webp",
    downloadName: "Eddie-Jessie-02-Family-Studio.webp",
    objectPosition: "50% 30%",
    ambientHex: "#a8c0d4",
    chapter: {
      en: "Family",
      zh: "家人",
      bm: "Keluarga",
    },
    title: {
      en: "Ryden Takes the Stage",
      zh: "主角登场",
      bm: "Bintang Kecil Kami",
    },
    location: {
      en: "Daylight Studio",
      zh: "纯白日光影棚",
      bm: "Studio Cahaya Siang",
    },
    caption: {
      en: "Our favourite trio in soft white light—Ryden claiming center frame while mum and dad beam from behind.",
      zh: "最温暖的三人同框——Ryden 稳占镜头 C 位，爸爸妈妈在柔和景深里含笑守护。",
      bm: "Trio kegemaran kami dalam cahaya lembut—Ryden tampil di hadapan dengan senyuman paling manis.",
    },
    note: {
      en: "Every chapter we build begins with him. A portrait of the joy waiting for us at the head table on January 9.",
      zh: "往后余生的每一页都因他而更加圆满。1 月 9 日的主家席，最耀眼的小主角一定少不了他。",
      bm: "Setiap babak kehidupan kami bermula bersamanya. Potret kebahagiaan yang menanti di meja utama pada 9 Januari.",
    },
  },
  {
    id: "plate-03",
    order: 3,
    code: "03",
    roman: "III",
    src: "/assets/optimized/photo3_918a403d.webp",
    downloadName: "Eddie-Jessie-03-Quiet-Horizon.webp",
    objectPosition: "50% 48%",
    ambientHex: "#b8a79c",
    chapter: {
      en: "Stillness",
      zh: "静谧",
      bm: "Ketenangan",
    },
    title: {
      en: "Quiet Horizon",
      zh: "潮声与倒影",
      bm: "Tenang di Persisiran",
    },
    location: {
      en: "Melaka Straits Sandbar",
      zh: "马六甲海峡浅滩",
      bm: "Persisiran Selat Melaka",
    },
    caption: {
      en: "Tailored black, delicate lace, and mirror-calm tide reflections beneath a pearl sky.",
      zh: "礼服与蕾丝长裙并肩立于退潮沙洲，天色如珍珠般柔和，水面映出安静的倒影。",
      bm: "Sut hitam klasik, gaun renda, dan pantulan air laut tenang di bawah langit lembut.",
    },
    note: {
      en: "A quiet exhale between celebrations—just two silhouettes, the open straits, and the promise of coming home to each other.",
      zh: "喧嚣之外的片刻留白——海面开阔，远轮缓缓驶过，而身边的人始终如一。",
      bm: "Detik tenang di antara keriuhan—hanya kami berdua menghadap lautan luas dan janji sehidup semati.",
    },
  },
  {
    id: "plate-04",
    order: 4,
    code: "04",
    roman: "IV",
    src: "/assets/optimized/photo4_598874ac.webp",
    downloadName: "Eddie-Jessie-04-Heritage-Steps.webp",
    objectPosition: "50% 25%",
    ambientHex: "#a87958",
    chapter: {
      en: "Editorial",
      zh: "街拍",
      bm: "Editorial",
    },
    title: {
      en: "Above the Steps",
      zh: "阶梯回眸",
      bm: "Langkah Warisan",
    },
    location: {
      en: "Heritage Bridge Terrace",
      zh: "古桥红砖阶梯",
      bm: "Tangga Jambatan Warisan",
    },
    caption: {
      en: "Diagonal sunlight across warm terracotta steps, windswept tulle, and black opera gloves.",
      zh: "斜照日光落在红砖阶梯与鹅黄栏杆之间，黑色长手套与白纱裙摆定格复古电影感。",
      bm: "Cahaya petang di tangga warisan, gaun putih beralun, dan sarung tangan hitam klasik.",
    },
    note: {
      en: "Rooted in our hometown Melaka—familiar railings and open skies turned into a magazine frame of our own.",
      zh: "取景自我们最熟悉的故乡马六甲——寻常的老桥与天光，被爱意拍成专属的时尚画报。",
      bm: "Berlatarkan kampung halaman kami di Melaka—tangga biasa yang bertukar menjadi memori klasik.",
    },
  },
  {
    id: "plate-05",
    order: 5,
    code: "05",
    roman: "V",
    src: "/assets/optimized/photo5_1f22c02e.webp",
    downloadName: "Eddie-Jessie-05-Ivory-Champagne.webp",
    objectPosition: "50% 26%",
    ambientHex: "#c9bba6",
    chapter: {
      en: "Finale",
      zh: "终章",
      bm: "Penutup",
    },
    title: {
      en: "Ivory & Champagne",
      zh: "象牙白与香槟金",
      bm: "Gading & Champagne",
    },
    location: {
      en: "Minimalist Studio Suite",
      zh: "极简光影主厅",
      bm: "Studio Minimalis",
    },
    caption: {
      en: "Sculptural white orchids, luminous satin, and tailored champagne wool—the formal portrait for our next chapter.",
      zh: "兰花花环、缎面主纱与香槟色三件套西装，以最干净的构图收藏这段崭新篇章。",
      bm: "Orkid putih, satin mewah, dan sut champagne—potret rasmi untuk lembaran baharu kami.",
    },
    note: {
      en: "The calm elegance that inspired this entire evening—we cannot wait to welcome every one of you in Melaka on January 9, 2027.",
      zh: "整场晚宴灵感与色调的原点——2027 年 1 月 9 日，诚挚期待与你在马六甲新海天相见。",
      bm: "Sentuhan elegan yang menjadi inspirasi malam majlis—jumpa anda di Melaka pada 9 Januari 2027.",
    },
  },
];

const UI_COPY: Record<
  Locale,
  {
    kicker: string;
    title: string;
    subtitle: string;
    modeStory: string;
    modeGrid: string;
    modeCinema: string;
    viewFull: string;
    plateLabel: string;
    sequenceLabel: string;
    previous: string;
    next: string;
    play: string;
    pause: string;
    close: string;
    download: string;
    zoomIn: string;
    zoomOut: string;
    openLightbox: string;
    lightboxHint: string;
    monographLabel: string;
    fallbackLabel: string;
  }
> = {
  en: {
    kicker: "02 / Anthology",
    title: "Portraits",
    subtitle:
      "Five vertical plates sequenced from photo 01 to 05. Scroll the monograph, browse the contact sheet, or step inside the darkroom viewer.",
    modeStory: "Story",
    modeGrid: "Grid",
    modeCinema: "Cinema",
    viewFull: "Inspect",
    plateLabel: "Plate",
    sequenceLabel: "Sequence",
    previous: "Previous",
    next: "Next",
    play: "Autoplay",
    pause: "Pause",
    close: "Close",
    download: "Save",
    zoomIn: "Zoom",
    zoomOut: "Reset",
    openLightbox: "Open Fullscreen",
    lightboxHint: "Use ← → keys to navigate · Esc to close",
    monographLabel: "Eddie & Jessie · 09.01.2027",
    fallbackLabel: "Portrait loading",
  },
  zh: {
    kicker: "02 / 影像典藏",
    title: "岁月留影",
    subtitle:
      "依 photo 01 至 05 顺序编排的五幅竖版画册。可循序漫游叙事版面、总览陈列网格，或切换剧场轮播细赏。",
    modeStory: "叙事",
    modeGrid: "网格",
    modeCinema: "剧场",
    viewFull: "放大细赏",
    plateLabel: "第",
    sequenceLabel: "顺序",
    previous: "上一张",
    next: "下一张",
    play: "自动放映",
    pause: "暂停",
    close: "关闭",
    download: "保存",
    zoomIn: "放大",
    zoomOut: "还原",
    openLightbox: "全屏查看",
    lightboxHint: "键盘 ← → 切换 · Esc 关闭",
    monographLabel: "Eddie & Jessie · 2027.01.09",
    fallbackLabel: "影像加载中",
  },
  bm: {
    kicker: "02 / Antologi",
    title: "Potret",
    subtitle:
      "Lima potret menegak mengikut urutan foto 01 hingga 05. Telusuri kisah, paparan grid, atau mod tayangan sinema.",
    modeStory: "Kisah",
    modeGrid: "Grid",
    modeCinema: "Sinema",
    viewFull: "Lihat Penuh",
    plateLabel: "Foto",
    sequenceLabel: "Urutan",
    previous: "Sebelum",
    next: "Seterusnya",
    play: "Main Auto",
    pause: "Henti",
    close: "Tutup",
    download: "Simpan",
    zoomIn: "Zum",
    zoomOut: "Asal",
    openLightbox: "Skrin Penuh",
    lightboxHint: "Guna kekunci ← → · Esc untuk tutup",
    monographLabel: "Eddie & Jessie · 09.01.2027",
    fallbackLabel: "Memuatkan potret",
  },
};

function SmoothPlateImage({
  plate,
  alt,
  className = "",
  priority = false,
  onClick,
  style,
}: {
  plate: EditorialPlate;
  alt: string;
  className?: string;
  priority?: boolean;
  onClick?: () => void;
  style?: React.CSSProperties;
}) {
  const [loaded, setLoaded] = useState(false);
  const [failed, setFailed] = useState(false);
  const imgRef = useRef<HTMLImageElement | null>(null);

  useEffect(() => {
    setFailed(false);
    if (imgRef.current && imgRef.current.complete && imgRef.current.naturalWidth > 0) {
      setLoaded(true);
    } else {
      setLoaded(false);
    }
  }, [plate.src]);

  return (
    <div
      className="relative w-full h-full overflow-hidden bg-[#E5DEC0]"
      onClick={onClick}
    >
      {/* Warm parchment tone-matched backdrop shown until high-res JPEG paints */}
      {!loaded && !failed && (
        <div
          className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center transition-opacity duration-500"
          style={{
            background: `linear-gradient(155deg, #F6F2DE 0%, ${plate.ambientHex}28 100%)`,
          }}
        >
          <span className="font-mono text-xs tracking-[0.22em] text-[#5B0202]/55 tabular-nums">
            {plate.code} / 05
          </span>
        </div>
      )}

      {!failed ? (
        <img
          ref={imgRef}
          src={plate.src}
          alt={alt}
          loading={priority ? "eager" : "lazy"}
          decoding="async"
          fetchPriority={priority ? "high" : "auto"}
          referrerPolicy="no-referrer"
          onLoad={() => setLoaded(true)}
          onError={() => setFailed(true)}
          style={{ objectPosition: plate.objectPosition, ...style }}
          className={`w-full h-full object-cover transition-opacity duration-700 ease-out ${
            loaded ? "opacity-100" : "opacity-0"
          } ${className}`}
        />
      ) : (
        <div
          className="w-full h-full flex flex-col items-center justify-center p-8 text-center"
          style={{
            background: `linear-gradient(155deg, #5B0202 0%, #200E01 100%)`,
          }}
        >
          <p className="font-mono text-xs tracking-[0.22em] text-[#D4AF37] tabular-nums">
            {plate.code} / 05
          </p>
          <p className="font-serif italic text-xl text-[#EDE7C7] mt-2">
            {alt}
          </p>
        </div>
      )}
    </div>
  );
}

function StoryPlateCard({
  plate,
  index,
  locale,
  t,
  onOpen,
  onVisible,
  registerRef,
}: {
  plate: EditorialPlate;
  index: number;
  locale: Locale;
  t: (typeof UI_COPY)[Locale];
  onOpen: (idx: number) => void;
  onVisible: (idx: number) => void;
  registerRef: (el: HTMLElement | null) => void;
}) {
  const prefersReduced = useReducedMotion();
  const wrapperRef = useRef<HTMLDivElement | null>(null);

  const { scrollYProgress } = useScroll({
    target: wrapperRef,
    offset: ["start end", "end start"],
  });

  const parallaxY = useTransform(
    scrollYProgress,
    [0, 1],
    prefersReduced ? [0, 0] : [-18, 18]
  );

  useEffect(() => {
    const el = wrapperRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            onVisible(index);
          }
        });
      },
      { rootMargin: "-30% 0px -35% 0px", threshold: 0.05 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [index, onVisible]);

  return (
    <motion.article
      ref={(el) => {
        wrapperRef.current = el as HTMLDivElement | null;
        registerRef(el);
      }}
      data-plate-index={index}
      initial={prefersReduced ? false : { opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.14 }}
      transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
      className="group scroll-mt-28"
    >
      {/* Clean single-elevation architectural monograph frame */}
      <div className="bg-[#F6F2DE] border border-[#D4AF37]/65 p-3 sm:p-5 md:p-6 transition-colors duration-300 group-hover:border-[#8B0000]/65">
        {/* Top unboxed archival hairline meta */}
        <div className="flex items-center justify-between gap-4 pb-3 sm:pb-4 mb-3 sm:mb-4 border-b border-[#D4AF37]/40 text-[11px] sm:text-xs text-[#5B0202]/75">
          <div className="flex items-center gap-2 font-mono tracking-[0.14em] tabular-nums min-w-0">
            <span className="text-[#8B0000] font-semibold shrink-0">
              {plate.code}
            </span>
            <span aria-hidden="true" className="text-[#D4AF37]">
              /
            </span>
            <span className="shrink-0">05</span>
            <span aria-hidden="true" className="text-[#5B0202]/35">
              ·
            </span>
            <span className="truncate font-sans tracking-normal text-[#5B0202]/80">
              {plate.chapter[locale]}
            </span>
          </div>

          <button
            type="button"
            onClick={() => onOpen(index)}
            className="inline-flex items-center gap-1.5 text-[11px] font-medium text-[#5B0202] hover:text-[#8B0000] transition-colors cursor-pointer whitespace-nowrap shrink-0 min-h-[32px] px-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8B0000]"
            aria-label={`${t.viewFull} ${plate.title[locale]}`}
          >
            <span>{t.viewFull}</span>
            <Maximize2 className="w-3.5 h-3.5 text-[#8B0000]" />
          </button>
        </div>

        {/* Uncropped 2:3 Portrait Stage with compositor-only parallax */}
        <button
          type="button"
          onClick={() => onOpen(index)}
          className="relative block w-full aspect-[2/3] overflow-hidden border border-[#D4AF37]/45 bg-[#200E01]/5 cursor-zoom-in text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8B0000]"
        >
          <motion.div
            style={{ y: parallaxY }}
            className="w-full h-[106%] -mt-[3%] will-change-transform"
          >
            <SmoothPlateImage
              plate={plate}
              alt={plate.title[locale]}
              priority={index === 0}
              className="transition-transform duration-700 ease-out group-hover:scale-[1.025]"
            />
          </motion.div>

          {/* Subtle bottom contrast scrim only on hover so faces and composition stay unobstructed */}
          <div className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#200E01]/65 via-[#200E01]/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end justify-between p-4 sm:p-5 text-[#EDE7C7]">
            <span className="font-serif italic text-base sm:text-lg">
              {plate.location[locale]}
            </span>
            <span className="font-mono text-[11px] tracking-[0.14em] tabular-nums">
              {plate.code} · 2:3
            </span>
          </div>
        </button>

        {/* Quiet Editorial Caption below image (never competing over faces) */}
        <div className="pt-4 sm:pt-5 mt-4 sm:mt-5 border-t border-[#D4AF37]/40 flex flex-col sm:flex-row sm:items-end justify-between gap-3">
          <div className="space-y-1.5 min-w-0">
            <h3 className="font-serif text-2xl sm:text-[28px] font-medium text-[#5B0202] leading-tight">
              {plate.title[locale]}
            </h3>
            <p className="text-xs sm:text-sm text-[#5B0202]/78 leading-relaxed max-w-[54ch]">
              {plate.caption[locale]}
            </p>
          </div>
          <p className="text-[11px] sm:text-xs font-serif italic text-[#8B0000] shrink-0 sm:text-right">
            {plate.location[locale]}
          </p>
        </div>
      </div>
    </motion.article>
  );
}

export default function EditorialGallerySection({
  locale,
}: {
  locale: Locale;
}) {
  const t = UI_COPY[locale];
  const prefersReduced = useReducedMotion();

  const [mode, setMode] = useState<GalleryMode>("story");
  const [activeIndex, setActiveIndex] = useState<number>(0);
  const [cinemaPlaying, setCinemaPlaying] = useState<boolean>(true);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [lightboxZoomed, setLightboxZoomed] = useState<boolean>(false);
  const [zoomOrigin, setZoomOrigin] = useState<{ x: number; y: number }>({
    x: 50,
    y: 35,
  });

  const plateRefs = useRef<(HTMLElement | null)[]>([]);
  const touchStartXRef = useRef<number | null>(null);

  const handlePlateVisible = useCallback((idx: number) => {
    setActiveIndex(idx);
  }, []);

  const jumpToPlate = useCallback(
    (idx: number) => {
      setActiveIndex(idx);
      if (mode === "story") {
        const el = plateRefs.current[idx];
        if (el) {
          el.scrollIntoView({
            behavior: prefersReduced ? "auto" : "smooth",
            block: "center",
          });
        }
      }
    },
    [mode, prefersReduced]
  );

  // Cinema mode autoplay
  useEffect(() => {
    if (mode !== "cinema" || !cinemaPlaying || lightboxIndex !== null) return;
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % EDITORIAL_PLATES.length);
    }, 4800);
    return () => window.clearInterval(timer);
  }, [mode, cinemaPlaying, lightboxIndex]);

  // Lightbox keyboard navigation + body scroll lock
  useEffect(() => {
    if (lightboxIndex === null) return;
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setLightboxIndex(null);
        setLightboxZoomed(false);
      } else if (e.key === "ArrowRight") {
        setLightboxZoomed(false);
        setLightboxIndex((prev) =>
          prev === null ? null : (prev + 1) % EDITORIAL_PLATES.length
        );
      } else if (e.key === "ArrowLeft") {
        setLightboxZoomed(false);
        setLightboxIndex((prev) =>
          prev === null
            ? null
            : (prev - 1 + EDITORIAL_PLATES.length) % EDITORIAL_PLATES.length
        );
      }
    };

    window.addEventListener("keydown", handleKey);
    return () => {
      document.body.style.overflow = originalOverflow;
      window.removeEventListener("keydown", handleKey);
    };
  }, [lightboxIndex]);

  const activePlate = EDITORIAL_PLATES[activeIndex] ?? EDITORIAL_PLATES[0];
  const currentLightboxPlate =
    lightboxIndex !== null ? EDITORIAL_PLATES[lightboxIndex] : null;

  const openLightbox = useCallback((idx: number) => {
    setActiveIndex(idx);
    setLightboxZoomed(false);
    setLightboxIndex(idx);
  }, []);

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartXRef.current = e.touches[0]?.clientX ?? null;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartXRef.current === null || lightboxIndex === null) return;
    const delta =
      (e.changedTouches[0]?.clientX ?? touchStartXRef.current) -
      touchStartXRef.current;
    touchStartXRef.current = null;
    if (Math.abs(delta) < 48) return;
    setLightboxZoomed(false);
    if (delta < 0) {
      setLightboxIndex((lightboxIndex + 1) % EDITORIAL_PLATES.length);
    } else {
      setLightboxIndex(
        (lightboxIndex - 1 + EDITORIAL_PLATES.length) % EDITORIAL_PLATES.length
      );
    }
  };

  const handleLightboxImageMove = (
    e: React.MouseEvent<HTMLDivElement, MouseEvent>
  ) => {
    if (!lightboxZoomed) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = Math.max(0, Math.min(100, ((e.clientX - rect.left) / rect.width) * 100));
    const y = Math.max(0, Math.min(100, ((e.clientY - rect.top) / rect.height) * 100));
    setZoomOrigin({ x, y });
  };

  return (
    <>
      <div className="w-full bg-[#F7F3E3] border-b border-[#D4AF37]/40">
        <section
          id="gallery"
          className="scroll-reveal max-w-[1440px] w-full mx-auto px-4 sm:px-8 md:px-14 lg:px-16 py-16 sm:py-22 md:py-28"
        >
          {/* Editorial Section Header + Functional Mode Switcher */}
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 border-b border-[#D4AF37]/55 pb-6 sm:pb-8 mb-8 sm:mb-12">
            <div className="space-y-2.5 max-w-xl">
              <p className="text-[11px] sm:text-xs tracking-[0.2em] text-[#8B0000] font-medium">
                {t.kicker}
              </p>
              <h2
                className="font-serif section-display-title font-medium text-[#5B0202]"
                style={{ textWrap: "balance" }}
              >
                {t.title}
              </h2>
              <p className="text-xs sm:text-sm text-[#5B0202]/78 leading-relaxed">
                {t.subtitle}
              </p>
            </div>

            {/* Interactive View Mode Segmented Control */}
            <div
              role="tablist"
              aria-label="Gallery view mode"
              className="inline-flex items-center p-1 bg-[#F6F2DE] border border-[#D4AF37]/60 self-start lg:self-end shrink-0"
            >
              {(
                [
                  { id: "story", label: t.modeStory, Icon: BookOpen },
                  { id: "grid", label: t.modeGrid, Icon: LayoutGrid },
                  { id: "cinema", label: t.modeCinema, Icon: Film },
                ] as const
              ).map(({ id, label, Icon }) => {
                const selected = mode === id;
                return (
                  <button
                    key={id}
                    role="tab"
                    type="button"
                    aria-selected={selected}
                    onClick={() => setMode(id)}
                    className={`relative inline-flex items-center gap-1.5 px-3.5 sm:px-4 py-2 min-h-[38px] text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8B0000] ${
                      selected
                        ? "text-[#EDE7C7]"
                        : "text-[#5B0202]/75 hover:text-[#5B0202]"
                    }`}
                  >
                    {selected && (
                      <motion.span
                        layoutId="galleryModeActive"
                        transition={{
                          type: "spring",
                          stiffness: 420,
                          damping: 32,
                        }}
                        className="absolute inset-0 bg-[#5B0202]"
                      />
                    )}
                    <Icon className="w-3.5 h-3.5 relative z-10" />
                    <span className="relative z-10">{label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Quiet Typographic Sequence Ribbon (strict 01 -> 05) */}
          <div className="mb-8 sm:mb-12 flex items-center gap-x-4 gap-y-2 flex-wrap text-[11px] sm:text-xs text-[#5B0202]/70 pb-4 border-b border-[#D4AF37]/35">
            {EDITORIAL_PLATES.map((plate, idx) => (
              <React.Fragment key={plate.id}>
                <button
                  type="button"
                  onClick={() => {
                    if (mode === "grid") {
                      openLightbox(idx);
                    } else {
                      jumpToPlate(idx);
                    }
                  }}
                  className={`inline-flex items-center gap-1.5 whitespace-nowrap transition-colors cursor-pointer ${
                    activeIndex === idx
                      ? "text-[#5B0202] font-semibold"
                      : "text-[#5B0202]/60 hover:text-[#8B0000]"
                  }`}
                >
                  <span className="font-mono tabular-nums text-[#8B0000]">
                    {plate.code}
                  </span>
                  <span>{plate.title[locale]}</span>
                </button>
                {idx < EDITORIAL_PLATES.length - 1 && (
                  <span aria-hidden="true" className="text-[#D4AF37]/80">
                    ·
                  </span>
                )}
              </React.Fragment>
            ))}
          </div>

          {/* ================= MODE 1: STICKY CURATORIAL STORY (01 -> 05) ================= */}
          {mode === "story" && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
              {/* Left 4 Columns: Pinned Editorial Rail */}
              <aside className="lg:col-span-4 lg:sticky lg:top-28 space-y-6 sm:space-y-7">
                {/* Active Plate Counter & Smooth Gold Progress Rule */}
                <div className="space-y-3">
                  <div className="flex items-baseline justify-between gap-4">
                    <div className="flex items-baseline gap-2 font-mono tabular-nums">
                      <span className="font-serif text-5xl sm:text-6xl font-medium text-[#5B0202] leading-none">
                        {activePlate.code}
                      </span>
                      <span className="text-sm text-[#8B0000]/75">/ 05</span>
                    </div>
                    <span className="text-xs text-[#5B0202]/65 font-mono tracking-[0.12em]">
                      {activePlate.chapter[locale]}
                    </span>
                  </div>

                  <div className="relative h-[2px] w-full bg-[#D4AF37]/30 overflow-hidden">
                    <motion.div
                      className="absolute inset-y-0 left-0 w-full bg-[#8B0000] origin-left"
                      animate={{ scaleX: (activeIndex + 1) / EDITORIAL_PLATES.length }}
                      transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                    />
                  </div>
                </div>

                {/* Animated Curatorial Note for Active Plate */}
                <div className="min-h-[150px] sm:min-h-[168px]">
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={`${activePlate.id}-${locale}`}
                      initial={prefersReduced ? false : { opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={prefersReduced ? undefined : { opacity: 0, y: -8 }}
                      transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                      className="space-y-3"
                    >
                      <p className="text-xs text-[#8B0000] font-medium">
                        {activePlate.location[locale]}
                      </p>
                      <h3 className="font-serif text-3xl sm:text-[34px] font-medium text-[#5B0202] leading-[1.12]">
                        {activePlate.title[locale]}
                      </h3>
                      <p className="text-sm text-[#5B0202]/80 leading-relaxed">
                        {activePlate.note[locale]}
                      </p>
                    </motion.div>
                  </AnimatePresence>
                </div>

                {/* Direct 01–05 Plate Index List (Hidden on small mobile to reduce vertical scroll bloat) */}
                <nav
                  aria-label="Portrait index"
                  className="hidden lg:block border-t border-[#D4AF37]/45 divide-y divide-[#D4AF37]/30"
                >
                  {EDITORIAL_PLATES.map((plate, idx) => {
                    const isActive = idx === activeIndex;
                    return (
                      <button
                        key={plate.id}
                        type="button"
                        onClick={() => jumpToPlate(idx)}
                        className={`w-full flex items-center justify-between gap-3 py-3 text-left transition-colors cursor-pointer group/row focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8B0000] ${
                          isActive
                            ? "text-[#5B0202]"
                            : "text-[#5B0202]/55 hover:text-[#5B0202]"
                        }`}
                      >
                        <div className="flex items-center gap-3 min-w-0">
                          <div className="w-9 h-12 shrink-0 overflow-hidden border border-[#D4AF37]/50 bg-[#E5DEC0]">
                            <img
                              src={plate.src}
                              alt=""
                              loading="lazy"
                              decoding="async"
                              style={{ objectPosition: plate.objectPosition }}
                              className={`w-full h-full object-cover transition-opacity duration-300 ${
                                isActive ? "opacity-100" : "opacity-60 group-hover/row:opacity-90"
                              }`}
                            />
                          </div>
                          <div className="min-w-0">
                            <p className="font-mono text-[11px] tracking-[0.14em] text-[#8B0000] tabular-nums">
                              {plate.code}
                            </p>
                            <p
                              className={`font-serif text-base truncate ${
                                isActive ? "font-semibold" : "font-normal"
                              }`}
                            >
                              {plate.title[locale]}
                            </p>
                          </div>
                        </div>
                        <ChevronRight
                          className={`w-4 h-4 shrink-0 transition-transform duration-200 ${
                            isActive
                              ? "text-[#8B0000] translate-x-0.5"
                              : "text-[#D4AF37] opacity-0 group-hover/row:opacity-100"
                          }`}
                        />
                      </button>
                    );
                  })}
                </nav>

                {/* Primary Rail Action */}
                <div className="flex items-center gap-2.5 pt-1">
                  <button
                    type="button"
                    onClick={() => openLightbox(activeIndex)}
                    className="luxury-btn bg-[#5B0202] hover:bg-[#8B0000] text-[#EDE7C7] px-5 py-3 min-h-[42px] text-xs font-medium inline-flex items-center gap-2 cursor-pointer whitespace-nowrap"
                  >
                    <Maximize2 className="w-3.5 h-3.5 text-[#D4AF37]" />
                    <span>{t.openLightbox}</span>
                  </button>

                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() =>
                        jumpToPlate(
                          (activeIndex - 1 + EDITORIAL_PLATES.length) %
                            EDITORIAL_PLATES.length
                        )
                      }
                      aria-label={t.previous}
                      className="w-10 h-10 min-h-[42px] border border-[#D4AF37]/65 bg-[#F6F2DE] hover:bg-[#5B0202] text-[#5B0202] hover:text-[#EDE7C7] inline-flex items-center justify-center transition-colors cursor-pointer"
                    >
                      <ChevronLeft className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        jumpToPlate((activeIndex + 1) % EDITORIAL_PLATES.length)
                      }
                      aria-label={t.next}
                      className="w-10 h-10 min-h-[42px] border border-[#D4AF37]/65 bg-[#F6F2DE] hover:bg-[#5B0202] text-[#5B0202] hover:text-[#EDE7C7] inline-flex items-center justify-center transition-colors cursor-pointer"
                    >
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </aside>

              {/* Right 8 Columns: Sequential Vertical 2:3 Plates (01 -> 05) */}
              <div className="lg:col-span-8 space-y-10 sm:space-y-14 lg:space-y-20">
                {EDITORIAL_PLATES.map((plate, idx) => (
                  <StoryPlateCard
                    key={plate.id}
                    plate={plate}
                    index={idx}
                    locale={locale}
                    t={t}
                    onOpen={openLightbox}
                    onVisible={handlePlateVisible}
                    registerRef={(el) => {
                      plateRefs.current[idx] = el;
                    }}
                  />
                ))}
              </div>
            </div>
          )}

          {/* ================= MODE 2: MUSEUM CONTACT SHEET GRID (01 -> 05) ================= */}
          {mode === "grid" && (
            <motion.div
              initial={prefersReduced ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
              className="space-y-6 sm:space-y-8"
            >
              {/* Top Row: Plates 01, 02, 03 */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-7">
                {EDITORIAL_PLATES.slice(0, 3).map((plate, idx) => (
                  <figure
                    key={plate.id}
                    onClick={() => openLightbox(idx)}
                    className="group bg-[#F6F2DE] border border-[#D4AF37]/60 p-3 sm:p-4 cursor-pointer transition-colors duration-200 hover:border-[#8B0000]/75 flex flex-col"
                  >
                    <div className="relative w-full aspect-[2/3] overflow-hidden border border-[#D4AF37]/45">
                      <SmoothPlateImage
                        plate={plate}
                        alt={plate.title[locale]}
                        priority={idx === 0}
                        className="transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                      />
                    </div>
                    <figcaption className="pt-3.5 mt-3.5 border-t border-[#D4AF37]/40 flex items-baseline justify-between gap-2">
                      <div className="min-w-0">
                        <p className="font-mono text-[11px] tracking-[0.16em] text-[#8B0000] tabular-nums">
                          {plate.code} · {plate.chapter[locale]}
                        </p>
                        <h3 className="font-serif text-xl font-medium text-[#5B0202] truncate">
                          {plate.title[locale]}
                        </h3>
                      </div>
                      <Maximize2 className="w-3.5 h-3.5 text-[#8B0000]/70 group-hover:text-[#8B0000] shrink-0" />
                    </figcaption>
                  </figure>
                ))}
              </div>

              {/* Bottom Balanced Duo: Plates 04 & 05 */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 sm:gap-7 lg:max-w-[68%] lg:mx-auto">
                {EDITORIAL_PLATES.slice(3, 5).map((plate, offset) => {
                  const idx = offset + 3;
                  return (
                    <figure
                      key={plate.id}
                      onClick={() => openLightbox(idx)}
                      className="group bg-[#F6F2DE] border border-[#D4AF37]/60 p-3 sm:p-4 cursor-pointer transition-colors duration-200 hover:border-[#8B0000]/75 flex flex-col"
                    >
                      <div className="relative w-full aspect-[2/3] overflow-hidden border border-[#D4AF37]/45">
                        <SmoothPlateImage
                          plate={plate}
                          alt={plate.title[locale]}
                          className="transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                        />
                      </div>
                      <figcaption className="pt-3.5 mt-3.5 border-t border-[#D4AF37]/40 flex items-baseline justify-between gap-2">
                        <div className="min-w-0">
                          <p className="font-mono text-[11px] tracking-[0.16em] text-[#8B0000] tabular-nums">
                            {plate.code} · {plate.chapter[locale]}
                          </p>
                          <h3 className="font-serif text-xl font-medium text-[#5B0202] truncate">
                            {plate.title[locale]}
                          </h3>
                        </div>
                        <Maximize2 className="w-3.5 h-3.5 text-[#8B0000]/70 group-hover:text-[#8B0000] shrink-0" />
                      </figcaption>
                    </figure>
                  );
                })}
              </div>
            </motion.div>
          )}

          {/* ================= MODE 3: INTERACTIVE CINEMA SPOTLIGHT (01 -> 05) ================= */}
          {mode === "cinema" && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
              {/* Main 2:3 Projected Portrait Stage */}
              <div className="lg:col-span-6 flex justify-center">
                <div className="w-full max-w-[460px] bg-[#F6F2DE] border border-[#D4AF37]/70 p-3 sm:p-5">
                  <div className="relative aspect-[2/3] overflow-hidden border border-[#D4AF37]/45 bg-[#200E01]/5">
                    <AnimatePresence mode="wait">
                      <motion.div
                        key={activePlate.id}
                        initial={
                          prefersReduced
                            ? false
                            : { opacity: 0, scale: 1.04 }
                        }
                        animate={{
                          opacity: 1,
                          scale: cinemaPlaying && !prefersReduced ? 1.05 : 1,
                        }}
                        exit={prefersReduced ? undefined : { opacity: 0 }}
                        transition={{
                          opacity: { duration: 0.45, ease: [0.16, 1, 0.3, 1] },
                          scale: { duration: 4.8, ease: "linear" },
                        }}
                        className="w-full h-full will-change-transform"
                      >
                        <SmoothPlateImage
                          plate={activePlate}
                          alt={activePlate.title[locale]}
                          priority
                          onClick={() => openLightbox(activeIndex)}
                          className="cursor-zoom-in"
                        />
                      </motion.div>
                    </AnimatePresence>
                  </div>

                  {/* Thin Autoplay Progress Hairline */}
                  <div className="relative h-[2px] w-full bg-[#D4AF37]/30 mt-4 overflow-hidden">
                    <motion.div
                      key={`${activePlate.id}-${cinemaPlaying}`}
                      className="h-full bg-[#8B0000] origin-left"
                      initial={{ scaleX: 0 }}
                      animate={{ scaleX: cinemaPlaying ? 1 : (activeIndex + 1) / 5 }}
                      transition={{
                        duration: cinemaPlaying ? 4.8 : 0.35,
                        ease: "linear",
                      }}
                    />
                  </div>
                </div>
              </div>

              {/* Right 6 Columns: Projection Controls & Filmstrip Selector */}
              <div className="lg:col-span-6 space-y-6 sm:space-y-8">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={`${activePlate.id}-copy-${locale}`}
                    initial={prefersReduced ? false : { opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={prefersReduced ? undefined : { opacity: 0, y: -8 }}
                    transition={{ duration: 0.32, ease: [0.16, 1, 0.3, 1] }}
                    className="space-y-3"
                  >
                    <p className="font-mono text-xs tracking-[0.18em] text-[#8B0000] tabular-nums">
                      {activePlate.code} / 05 · {activePlate.location[locale]}
                    </p>
                    <h3 className="font-serif text-3xl sm:text-5xl font-medium text-[#5B0202] leading-[1.08]">
                      {activePlate.title[locale]}
                    </h3>
                    <p className="text-sm sm:text-base text-[#5B0202]/80 leading-relaxed max-w-prose">
                      {activePlate.caption[locale]}
                    </p>
                    <p className="text-xs sm:text-sm font-serif italic text-[#5B0202]/70 leading-relaxed max-w-prose">
                      {activePlate.note[locale]}
                    </p>
                  </motion.div>
                </AnimatePresence>

                {/* Playback & Nav Bar */}
                <div className="flex flex-wrap items-center gap-2.5">
                  <button
                    type="button"
                    onClick={() => setCinemaPlaying((p) => !p)}
                    className="luxury-btn bg-[#5B0202] hover:bg-[#8B0000] text-[#EDE7C7] px-5 py-3 min-h-[42px] text-xs font-medium inline-flex items-center gap-2 cursor-pointer whitespace-nowrap"
                  >
                    {cinemaPlaying ? (
                      <>
                        <Pause className="w-3.5 h-3.5 text-[#D4AF37]" />
                        <span>{t.pause}</span>
                      </>
                    ) : (
                      <>
                        <Play className="w-3.5 h-3.5 text-[#D4AF37]" />
                        <span>{t.play}</span>
                      </>
                    )}
                  </button>

                  <button
                    type="button"
                    onClick={() => openLightbox(activeIndex)}
                    className="px-4 py-3 min-h-[42px] border border-[#D4AF37]/70 bg-[#F6F2DE] hover:bg-[#5B0202]/8 text-[#5B0202] text-xs font-medium inline-flex items-center gap-2 cursor-pointer whitespace-nowrap"
                  >
                    <Maximize2 className="w-3.5 h-3.5 text-[#8B0000]" />
                    <span>{t.viewFull}</span>
                  </button>

                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() =>
                        setActiveIndex(
                          (activeIndex - 1 + EDITORIAL_PLATES.length) %
                            EDITORIAL_PLATES.length
                        )
                      }
                      aria-label={t.previous}
                      className="w-10 h-10 min-h-[42px] border border-[#D4AF37]/65 bg-[#F6F2DE] hover:bg-[#5B0202] text-[#5B0202] hover:text-[#EDE7C7] inline-flex items-center justify-center transition-colors cursor-pointer"
                    >
                      <ChevronLeft className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        setActiveIndex(
                          (activeIndex + 1) % EDITORIAL_PLATES.length
                        )
                      }
                      aria-label={t.next}
                      className="w-10 h-10 min-h-[42px] border border-[#D4AF37]/65 bg-[#F6F2DE] hover:bg-[#5B0202] text-[#5B0202] hover:text-[#EDE7C7] inline-flex items-center justify-center transition-colors cursor-pointer"
                    >
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                {/* 5-Plate Contact Filmstrip */}
                <div className="grid grid-cols-5 gap-2.5 sm:gap-3 pt-2">
                  {EDITORIAL_PLATES.map((plate, idx) => {
                    const selected = idx === activeIndex;
                    return (
                      <button
                        key={plate.id}
                        type="button"
                        onClick={() => {
                          setActiveIndex(idx);
                          setCinemaPlaying(false);
                        }}
                        className={`group/thumb text-left space-y-1.5 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8B0000]`}
                      >
                        <div
                          className={`aspect-[2/3] overflow-hidden border transition-all duration-200 ${
                            selected
                              ? "border-[#8B0000] ring-1 ring-[#8B0000]/50 opacity-100"
                              : "border-[#D4AF37]/45 opacity-55 group-hover/thumb:opacity-90"
                          }`}
                        >
                          <img
                            src={plate.src}
                            alt={plate.title[locale]}
                            loading="lazy"
                            decoding="async"
                            style={{ objectPosition: plate.objectPosition }}
                            className="w-full h-full object-cover"
                          />
                        </div>
                        <p
                          className={`font-mono text-[11px] tracking-[0.14em] tabular-nums text-center ${
                            selected ? "text-[#8B0000] font-semibold" : "text-[#5B0202]/55"
                          }`}
                        >
                          {plate.code}
                        </p>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          )}
        </section>
      </div>

      {/* ================= AMBIENT DARKROOM FULL-SCREEN LIGHTBOX ================= */}
      <AnimatePresence>
        {currentLightboxPlate && lightboxIndex !== null && (
          <motion.div
            key="darkroom-lightbox"
            role="dialog"
            aria-modal="true"
            aria-label={currentLightboxPlate.title[locale]}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={() => {
              setLightboxIndex(null);
              setLightboxZoomed(false);
            }}
            onTouchStart={handleTouchStart}
            onTouchEnd={handleTouchEnd}
            className="fixed inset-0 z-50 bg-[#140802]/95 flex flex-col justify-between p-3 sm:p-6 md:p-8 overflow-hidden"
          >
            {/* Ambient color-tinted backdrop softly reflecting the active photograph */}
            <div
              className="pointer-events-none absolute inset-0 opacity-28 transition-colors duration-700"
              style={{
                background: `radial-gradient(circle at 42% 45%, ${currentLightboxPlate.ambientHex} 0%, transparent 62%)`,
              }}
            />

            {/* Top Bar */}
            <div
              onClick={(e) => e.stopPropagation()}
              className="relative z-10 max-w-[1360px] w-full mx-auto flex items-center justify-between gap-3 pb-3 border-b border-[#D4AF37]/35 text-[#EDE7C7]"
            >
              <div className="flex items-center gap-2.5 min-w-0 text-xs">
                <span className="font-mono tracking-[0.18em] text-[#D4AF37] tabular-nums shrink-0">
                  {currentLightboxPlate.code} / 05
                </span>
                <span aria-hidden="true" className="text-[#D4AF37]/40">
                  ·
                </span>
                <span className="font-serif italic text-base sm:text-lg text-[#EDE7C7]/90 truncate">
                  {currentLightboxPlate.location[locale]}
                </span>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() => setLightboxZoomed((z) => !z)}
                  className="inline-flex items-center gap-1.5 px-3 py-2 min-h-[38px] border border-[#D4AF37]/45 bg-[#200E01]/70 hover:bg-[#5B0202]/80 text-xs text-[#EDE7C7] transition-colors cursor-pointer whitespace-nowrap"
                >
                  {lightboxZoomed ? (
                    <>
                      <ZoomOut className="w-3.5 h-3.5 text-[#D4AF37]" />
                      <span className="hidden sm:inline">{t.zoomOut}</span>
                    </>
                  ) : (
                    <>
                      <ZoomIn className="w-3.5 h-3.5 text-[#D4AF37]" />
                      <span className="hidden sm:inline">{t.zoomIn}</span>
                    </>
                  )}
                </button>

                <button
                  type="button"
                  onClick={() => {
                    setLightboxIndex(null);
                    setLightboxZoomed(false);
                  }}
                  aria-label={t.close}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 min-h-[38px] border border-[#D4AF37]/65 bg-[#5B0202] hover:bg-[#8B0000] text-xs font-medium text-[#EDE7C7] transition-colors cursor-pointer whitespace-nowrap"
                >
                  <span>{t.close}</span>
                  <X className="w-4 h-4 text-[#D4AF37]" />
                </button>
              </div>
            </div>

            {/* Center Stage */}
            <div
              onClick={(e) => e.stopPropagation()}
              className="relative z-10 max-w-[1360px] w-full mx-auto flex-1 min-h-0 py-4 sm:py-6 grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-8 items-center"
            >
              {/* Framed Portrait */}
              <div className="lg:col-span-8 relative flex items-center justify-center h-full min-h-0">
                <div
                  onClick={() => setLightboxZoomed((z) => !z)}
                  onMouseMove={handleLightboxImageMove}
                  className={`relative p-2 sm:p-3 bg-[#F6F2DE] border border-[#D4AF37]/90 shadow-[0_32px_90px_rgba(0,0,0,0.68)] max-h-full aspect-[2/3] h-full w-auto max-w-full overflow-hidden ${
                    lightboxZoomed ? "cursor-zoom-out" : "cursor-zoom-in"
                  }`}
                >
                  <AnimatePresence mode="wait">
                    <motion.img
                      key={currentLightboxPlate.id}
                      src={currentLightboxPlate.src}
                      alt={currentLightboxPlate.title[locale]}
                      referrerPolicy="no-referrer"
                      initial={{ opacity: 0, scale: 0.985 }}
                      animate={{
                        opacity: 1,
                        scale: lightboxZoomed ? 1.7 : 1,
                      }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                      style={{
                        transformOrigin: `${zoomOrigin.x}% ${zoomOrigin.y}%`,
                      }}
                      className="w-full h-full object-contain border border-[#D4AF37]/35 select-none"
                    />
                  </AnimatePresence>
                </div>

                {/* Prev / Next arrows */}
                <button
                  type="button"
                  onClick={() => {
                    setLightboxZoomed(false);
                    setLightboxIndex(
                      (lightboxIndex - 1 + EDITORIAL_PLATES.length) %
                        EDITORIAL_PLATES.length
                    );
                  }}
                  aria-label={t.previous}
                  className="absolute left-1 sm:left-3 w-11 h-11 border border-[#D4AF37]/70 bg-[#140802]/85 hover:bg-[#5B0202] text-[#EDE7C7] inline-flex items-center justify-center transition-colors cursor-pointer"
                >
                  <ChevronLeft className="w-5 h-5 text-[#D4AF37]" />
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setLightboxZoomed(false);
                    setLightboxIndex(
                      (lightboxIndex + 1) % EDITORIAL_PLATES.length
                    );
                  }}
                  aria-label={t.next}
                  className="absolute right-1 sm:right-3 w-11 h-11 border border-[#D4AF37]/70 bg-[#140802]/85 hover:bg-[#5B0202] text-[#EDE7C7] inline-flex items-center justify-center transition-colors cursor-pointer"
                >
                  <ChevronRight className="w-5 h-5 text-[#D4AF37]" />
                </button>
              </div>

              {/* Curator Notes & 5-Plate Filmstrip */}
              <div className="hidden lg:flex lg:col-span-4 flex-col justify-between gap-6 border border-[#D4AF37]/40 bg-[#1c0c04]/75 p-6 xl:p-7 text-[#EDE7C7]">
                <div className="space-y-4">
                  <p className="font-mono text-[11px] tracking-[0.18em] text-[#D4AF37]">
                    {currentLightboxPlate.code} · {currentLightboxPlate.chapter[locale]}
                  </p>
                  <h3 className="font-serif text-3xl xl:text-4xl font-medium leading-tight text-[#EDE7C7]">
                    {currentLightboxPlate.title[locale]}
                  </h3>
                  <div className="w-12 h-px bg-[#D4AF37]/60" />
                  <p className="text-sm text-[#EDE7C7]/85 leading-relaxed">
                    {currentLightboxPlate.caption[locale]}
                  </p>
                  <p className="text-xs font-serif italic text-[#EDE7C7]/65 leading-relaxed">
                    {currentLightboxPlate.note[locale]}
                  </p>
                </div>

                <div className="space-y-3 pt-4 border-t border-[#D4AF37]/30">
                  <p className="font-mono text-[11px] tracking-[0.18em] text-[#D4AF37]/80">
                    {t.sequenceLabel} · 01–05
                  </p>
                  <div className="grid grid-cols-5 gap-2">
                    {EDITORIAL_PLATES.map((thumb, idx) => {
                      const active = idx === lightboxIndex;
                      return (
                        <button
                          key={thumb.id}
                          type="button"
                          onClick={() => {
                            setLightboxZoomed(false);
                            setLightboxIndex(idx);
                          }}
                          className={`aspect-[2/3] overflow-hidden border transition cursor-pointer ${
                            active
                              ? "border-[#D4AF37] ring-1 ring-[#D4AF37] opacity-100"
                              : "border-[#D4AF37]/30 opacity-50 hover:opacity-85"
                          }`}
                        >
                          <img
                            src={thumb.src}
                            alt={thumb.title[locale]}
                            style={{ objectPosition: thumb.objectPosition }}
                            className="w-full h-full object-cover"
                          />
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>

            {/* Bottom Mobile-Friendly Filmstrip & Hint */}
            <div
              onClick={(e) => e.stopPropagation()}
              className="relative z-10 max-w-[1360px] w-full mx-auto pt-3 border-t border-[#D4AF37]/30 flex flex-col sm:flex-row items-center justify-between gap-2 text-[11px] text-[#EDE7C7]/70"
            >
              <div className="flex items-center gap-2 lg:hidden">
                {EDITORIAL_PLATES.map((thumb, idx) => (
                  <button
                    key={thumb.id}
                    type="button"
                    onClick={() => {
                      setLightboxZoomed(false);
                      setLightboxIndex(idx);
                    }}
                    className={`w-8 h-11 overflow-hidden border transition cursor-pointer ${
                      idx === lightboxIndex
                        ? "border-[#D4AF37] opacity-100"
                        : "border-[#D4AF37]/30 opacity-45"
                    }`}
                  >
                    <img
                      src={thumb.src}
                      alt=""
                      style={{ objectPosition: thumb.objectPosition }}
                      className="w-full h-full object-cover"
                    />
                  </button>
                ))}
              </div>
              <span className="font-mono tracking-[0.14em]">
                {t.monographLabel}
              </span>
              <span className="hidden sm:inline font-mono">
                {t.lightboxHint}
              </span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
