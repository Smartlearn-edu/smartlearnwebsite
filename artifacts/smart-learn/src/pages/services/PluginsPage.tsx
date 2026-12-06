import { useState } from "react";
import { AnimatePresence } from "framer-motion";
import {
  Puzzle, Check, Search, X, BarChart2, ArrowUpRight,
  Coins, RotateCcw, PlayCircle, Layers,
  LayoutGrid, Palette, ClipboardCheck, Sparkles, UserPlus, BarChart3, CreditCard, Wrench,
  type LucideIcon,
} from "lucide-react";
import { Helmet } from "react-helmet-async";
import { Link } from "wouter";
import { Navbar } from "@/components/Navbar";
import { type Category, type CategoryAr, type Plugin } from "@/data/plugins";
import { usePlugins } from "@/hooks/usePlugins";
import { useT } from "@/i18n";
import { DirectionalArrow } from "@/components/DirectionalArrow";
import { ComparisonBar, ComparisonModal } from "@/components/PluginCompare";
import { extractYouTubeId } from "@/lib/youtube";

const typeColors: Record<string, { bg: string; text: string; border: string }> = {
  local:       { bg: "#EFF6FF", text: "#1D4ED8", border: "#BFDBFE" },
  mod:         { bg: "#ECFDF3", text: "#15803D", border: "#BBF7D0" },
  report:      { bg: "#FFFBEB", text: "#B45309", border: "#FDE68A" },
  gradereport: { bg: "#FFFBEB", text: "#B45309", border: "#FDE68A" },
  paygw:       { bg: "#FDF2F8", text: "#BE185D", border: "#FBCFE8" },
  enrol:       { bg: "#F5EFFA", text: "#581C87", border: "#E9D5FF" },
  theme:       { bg: "#FFF3EB", text: "#C2410C", border: "#FED7AA" },
};

const VERIFIED_PLUGIN_THUMBS: Record<string, string> = {
  theme_smartlearn: "/plugins/theme_smartlearn/0.png",
  local_smartdashboard: "/plugins/local_smartdashboard/0.jpg",
  local_smartgradeai: "/plugins/local_smartgradeai/ai-proposed-score.png",
  local_airubricgenerator: "/plugins/local_airubricgenerator/0.jpg",
  local_chatwithassignment: "/plugins/local_chatwithassignment/0.jpg",
  local_smartcatalog: "/plugins/local_smartcatalog/1.png",
  local_smartcoursepage: "/plugins/local_smartcoursepage/0- banner.png",
  mod_adaptiveplan: "/plugins/mod_adaptiveplan/0.jpg",
  mod_gapclose: "/plugins/mod_gapclose/0.jpg",
};

type CategoryMeta = {
  en: Category;
  ar: CategoryAr;
  image: string;
  icon: LucideIcon;
};

const CATEGORY_META: CategoryMeta[] = [
  { en: "All", ar: "الكل", image: "/img/categories/all.webp", icon: LayoutGrid },
  { en: "Theme & Smart Pages", ar: "القالب والصفحات الذكية", image: "/img/categories/theme-smart-pages.webp", icon: Palette },
  { en: "Assignment & Quiz Tools", ar: "أدوات الواجبات والاختبارات", image: "/img/categories/assignment-quiz.webp", icon: ClipboardCheck },
  { en: "Moodle Activities", ar: "أنشطة Moodle", image: "/img/categories/moodle-activities.webp", icon: Sparkles },
  { en: "Enrollment", ar: "التسجيل والالتحاق", image: "/img/categories/enrollment.webp", icon: UserPlus },
  { en: "Reporting", ar: "التقارير والتحليلات", image: "/img/categories/reporting.webp", icon: BarChart3 },
  { en: "Payment Gateways", ar: "بوابات الدفع", image: "/img/categories/payment-gateways.webp", icon: CreditCard },
  { en: "Others", ar: "أدوات أخرى", image: "/img/categories/others.webp", icon: Wrench },
];

const PRICE_RANGES = [
  { id: "all", en: "All Prices", ar: "جميع الأسعار" },
  { id: "free", en: "Free", ar: "مجاني" },
  { id: "0-20", en: "$0 – $20", ar: "0 – 20 $" },
  { id: "20-50", en: "$20 – $50", ar: "20 – 50 $" },
  { id: "50-100", en: "$50 – $100", ar: "50 – 100 $" },
  { id: "100-200", en: "$100 – $200", ar: "100 – 200 $" },
  { id: "200+", en: "> $200", ar: "أكثر من 200 $" },
];

function matchPrice(p: Plugin, rangeId: string): boolean {
  if (rangeId === "all") return true;
  if (rangeId === "free") return p.free || p.price === null || p.price === 0;
  const price = p.price ?? 0;
  if (rangeId === "0-20") return !p.free && price > 0 && price <= 20;
  if (rangeId === "20-50") return !p.free && price >= 20 && price <= 50;
  if (rangeId === "50-100") return !p.free && price >= 50 && price <= 100;
  if (rangeId === "100-200") return !p.free && price >= 100 && price <= 200;
  if (rangeId === "200+") return !p.free && price > 200;
  return true;
}

export function PluginsPage() {
  const { lang, t, isRTL } = useT();
  const { data: plugins = [], isPlaceholderData: isLoading } = usePlugins();
  const [searchQuery, setSearchQuery] = useState("");

  const purelyFreeCount = plugins.filter((p) => p.free && !p.paidSupport).length;
  const freeSupportCount = plugins.filter((p) => p.free && p.paidSupport).length;
  const premiumCount = plugins.filter((p) => !p.free).length;

  const heroData = {
    en: {
      badge: "Smart Learn · Moodle Plugin Directory",
      title: "Moodle ",
      titleGradient: "Plugin Library",
      subtitle: `${plugins.length} production plugins across themes, AI grading, interactive activities, enrolment, and reporting — built to Moodle 4.0+ & 5.x standards.`,
      freePlugins: `${purelyFreeCount} Free Plugins`,
      freeSupportPlugins: `${freeSupportCount} Free + Support`,
      premiumPlugins: `${premiumCount} Commercial Plugins`,
      ctaTitle: "Need a plugin customized or built from scratch?",
      ctaDesc: "Share your Moodle version and workflow — I'll scope a clean, upgrade-safe plugin tailored to your institution.",
      ctaBtn: "Request Custom Plugin",
      comingSoon: "Full details coming soon — contact me to learn more.",
      freeBadge: "Free",
      freeSupportBadge: "Free + Support",
      premiumBadge: "Commercial",
      getPlugin: "Get Plugin",
      contactPricing: "Contact for Pricing",
      learnMore: "Learn More",
      filterByPrice: "Price",
      allPrices: "All Prices",
      clearFilters: "Reset Filters",
      showing: "Showing",
      of: "of",
      pluginsCount: "plugins",
      noMatches: "No plugins match your current filters.",
    },
    ar: {
      badge: "Smart Learn · دليل إضافات موودل",
      title: "مكتبة إضافات ",
      titleGradient: "Moodle",
      subtitle: `${plugins.length} إضافة جاهزة للإنتاج تشمل القوالب والصفحات الذكية، أدوات التصحيح والاختبارات بالذكاء الاصطناعي، الأنشطة، التسجيل، والتقارير لـ Moodle 4.0+ و5.x.`,
      freePlugins: `${purelyFreeCount} إضافات مجانية`,
      freeSupportPlugins: `${freeSupportCount} مجاني مع دعم`,
      premiumPlugins: `${premiumCount} إضافة تجارية`,
      ctaTitle: "هل تحتاج تخصيص إضافة أو بناء إضافة من الصفر؟",
      ctaDesc: "شاركني إصدار موودل لديك وسير العمل المطلوب — وسأبني لك إضافة نظيفة وآمنة للترقيات المستقبلية.",
      ctaBtn: "اطلب إضافة مخصصة",
      comingSoon: "التفاصيل الكاملة قريباً — تواصل معي لمعرفة المزيد.",
      freeBadge: "مجانية",
      freeSupportBadge: "مجانية + دعم",
      premiumBadge: "تجارية",
      getPlugin: "احصل على الإضافة",
      contactPricing: "تواصل للتسعير",
      learnMore: "اعرف المزيد",
      filterByPrice: "السعر",
      allPrices: "جميع الأسعار",
      clearFilters: "إعادة ضبط الفلاتر",
      showing: "عرض",
      of: "من إجمالي",
      pluginsCount: "إضافات",
      noMatches: "لا توجد إضافات تطابق معايير البحث المحددة.",
    },
  };

  const hero = heroData[lang];

  const [activeCategory, setActiveCategory] = useState<Category>("All");
  const [activePriceRange, setActivePriceRange] = useState<string>("all");

  const [showFree, setShowFree] = useState(true);
  const [showFreeSupport, setShowFreeSupport] = useState(true);
  const [showPaid, setShowPaid] = useState(true);

  const [compareIds, setCompareIds] = useState<string[]>([]);
  const [showCompareModal, setShowCompareModal] = useState(false);

  const toggleCompare = (slug: string) => {
    setCompareIds((prev) => {
      if (prev.includes(slug)) return prev.filter((id) => id !== slug);
      if (prev.length >= 3) return [...prev.slice(1), slug];
      return [...prev, slug];
    });
  };

  const selectedPlugins = compareIds
    .map((id) => plugins.find((p) => p.slug === id))
    .filter(Boolean) as Plugin[];

  const activeMeta = CATEGORY_META.find((c) => c.en === activeCategory);
  const byCat =
    activeCategory === "All"
      ? plugins
      : plugins.filter((p) => p.category === activeCategory || (activeMeta && p.categoryAr === activeMeta.ar));

  const allOff = !showFree && !showFreeSupport && !showPaid;
  const byType = allOff
    ? byCat
    : byCat.filter((p) => {
        if (!p.free) return showPaid;
        if (p.paidSupport) return showFreeSupport;
        return showFree;
      });

  const q = searchQuery.trim().toLowerCase();

  const filtered = byType.filter((p) => {
    if (!matchPrice(p, activePriceRange)) return false;
    if (q) {
      const name = (lang === "en" ? p.name : p.nameAr).toLowerCase();
      const slug = p.slug.toLowerCase();
      const desc = (lang === "en" ? p.description : p.descriptionAr).toLowerCase();
      const feats = (lang === "en" ? p.features : p.featuresAr).join(" ").toLowerCase();
      const tags = ((p.tags ?? []).join(" ") + " " + (p.tagsAr ?? []).join(" ")).toLowerCase();
      if (!name.includes(q) && !slug.includes(q) && !desc.includes(q) && !feats.includes(q) && !tags.includes(q)) {
        return false;
      }
    }
    return true;
  });

  const isFiltered =
    activeCategory !== "All" ||
    activePriceRange !== "all" ||
    searchQuery.trim() !== "" ||
    !showFree ||
    !showFreeSupport ||
    !showPaid;

  const resetAllFilters = () => {
    setActiveCategory("All");
    setActivePriceRange("all");
    setSearchQuery("");
    setShowFree(true);
    setShowFreeSupport(true);
    setShowPaid(true);
  };

  return (
    <>
      <Helmet>
        <title>Moodle Plugins — Smart Learn</title>
        <meta
          name="description"
          content={`${plugins.length} Moodle plugins by Mohammad Nabil: SmartLearn Theme, AI grading tools, dashboards, grade reports, payment gateways and more.`}
        />
        <link rel="canonical" href="https://services.smartlearn.education/services/plugins" />
      </Helmet>

      <div className="min-h-screen bg-[#FAF8F4] text-[#18181B]" dir={isRTL ? "rtl" : "ltr"}>
        <Navbar />

        {/* Header */}
        <section className="pt-28 pb-12 px-5 sm:px-6 workbench-grid-bg border-b border-[#E2DBD0]">
          <div className="max-w-4xl mx-auto text-center">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-[#E2DBD0] bg-white text-xs font-bold uppercase tracking-wider text-[#C2410C] mb-5">
              <Puzzle size={14} aria-hidden="true" />
              <span>{hero.badge}</span>
            </div>

            <h1 className="font-display text-4xl md:text-5xl font-bold text-[#18181B] mb-4">
              {hero.title}
              <span className="text-[#C2410C]">{hero.titleGradient}</span>
            </h1>

            <p className="text-base sm:text-lg text-[#3F3F46] max-w-2xl mx-auto leading-relaxed mb-7">
              {hero.subtitle}
            </p>

            <div className="flex items-center justify-center gap-3 flex-wrap">
              <button
                type="button"
                aria-pressed={showFree}
                onClick={() => setShowFree((v) => !v)}
                className={`flex items-center gap-2 px-4 py-2 rounded-full text-xs sm:text-sm font-bold border transition-colors cursor-pointer ${
                  showFree
                    ? "bg-[#ECFDF3] border-[#86EFAC] text-[#15803D]"
                    : "bg-white border-[#E2DBD0] text-[#52525B]"
                }`}
              >
                <Check size={14} aria-hidden="true" />
                <span>{hero.freePlugins}</span>
              </button>

              <button
                type="button"
                aria-pressed={showFreeSupport}
                onClick={() => setShowFreeSupport((v) => !v)}
                className={`flex items-center gap-2 px-4 py-2 rounded-full text-xs sm:text-sm font-bold border transition-colors cursor-pointer ${
                  showFreeSupport
                    ? "bg-[#FFFBEB] border-[#FDE68A] text-[#B45309]"
                    : "bg-white border-[#E2DBD0] text-[#52525B]"
                }`}
              >
                <Check size={14} aria-hidden="true" />
                <span>{hero.freeSupportPlugins}</span>
              </button>

              <button
                type="button"
                aria-pressed={showPaid}
                onClick={() => setShowPaid((v) => !v)}
                className={`flex items-center gap-2 px-4 py-2 rounded-full text-xs sm:text-sm font-bold border transition-colors cursor-pointer ${
                  showPaid
                    ? "bg-[#FFF3EB] border-[#FED7AA] text-[#C2410C]"
                    : "bg-white border-[#E2DBD0] text-[#52525B]"
                }`}
              >
                <Check size={14} aria-hidden="true" />
                <span>{hero.premiumPlugins}</span>
              </button>
            </div>
          </div>
        </section>

        {/* Category Image Boxes Grid */}
        <section
          aria-label={lang === "ar" ? "تصفية حسب التصنيف" : "Filter by category"}
          className="px-5 sm:px-6 pt-8 pb-6 border-b border-[#E2DBD0] bg-[#FAF8F4]"
        >
          <div className="max-w-6xl mx-auto">
            <div
              role="group"
              aria-label={lang === "ar" ? "تصنيفات الإضافات" : "Plugin categories"}
              className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4"
            >
              {CATEGORY_META.map((cat) => {
                const isActive = activeCategory === cat.en;
                const count =
                  cat.en === "All"
                    ? plugins.length
                    : plugins.filter((p) => p.category === cat.en || p.categoryAr === cat.ar).length;
                return (
                  <CategoryCard
                    key={cat.en}
                    cat={cat}
                    lang={lang}
                    count={count}
                    isActive={isActive}
                    onSelect={() => setActiveCategory(cat.en)}
                  />
                );
              })}
            </div>
          </div>
        </section>

        {/* Search & Price Range Toolbar */}
        <div className="px-5 sm:px-6 pt-6 pb-2">
          <div className="max-w-6xl mx-auto space-y-3">
            <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-3">
              <div className="relative flex-1 max-w-md">
                <Search
                  size={16}
                  className="absolute top-1/2 -translate-y-1/2 pointer-events-none text-[#52525B] start-3.5"
                  aria-hidden="true"
                />
                <input
                  type="search"
                  aria-label={lang === "ar" ? "ابحث في الإضافات" : "Search plugins"}
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder={lang === "ar" ? "ابحث بالاسم أو الكود البرمجي أو الميزة..." : "Search by name, slug, or feature..."}
                  className="w-full py-2.5 ps-10 pe-9 rounded-xl text-sm text-[#18181B] bg-white border border-[#C9C0B2] placeholder:text-[#71717A] focus:border-[#C2410C]"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => setSearchQuery("")}
                    className="absolute top-1/2 -translate-y-1/2 end-3 text-[#52525B] hover:text-[#18181B] cursor-pointer"
                    aria-label={lang === "ar" ? "مسح البحث" : "Clear search"}
                  >
                    <X size={15} aria-hidden="true" />
                  </button>
                )}
              </div>

              <div className="flex items-center gap-1.5 flex-wrap">
                <span className="text-xs font-bold text-[#52525B] flex items-center gap-1 flex-shrink-0 me-1">
                  <Coins size={14} className="text-[#C2410C]" aria-hidden="true" />
                  {hero.filterByPrice}:
                </span>
                {PRICE_RANGES.map((pr) => {
                  const isSelected = activePriceRange === pr.id;
                  return (
                    <button
                      key={pr.id}
                      type="button"
                      aria-pressed={isSelected}
                      onClick={() => setActivePriceRange(pr.id)}
                      className={`flex-shrink-0 px-3 py-1.5 rounded-lg text-xs font-bold border transition-colors cursor-pointer ${
                        isSelected
                          ? "bg-[#FFF3EB] border-[#C2410C] text-[#C2410C]"
                          : "bg-white border-[#E2DBD0] text-[#3F3F46] hover:border-[#C9C0B2]"
                      }`}
                    >
                      {lang === "ar" ? pr.ar : pr.en}
                    </button>
                  );
                })}
              </div>

              {isFiltered && (
                <button
                  type="button"
                  onClick={resetAllFilters}
                  className="flex-shrink-0 inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl text-xs font-bold border border-red-200 bg-red-50 text-red-700 hover:bg-red-100 transition-colors cursor-pointer"
                >
                  <RotateCcw size={12} aria-hidden="true" />
                  <span>{hero.clearFilters}</span>
                </button>
              )}
            </div>

            {isFiltered && (
              <div className="text-xs text-[#52525B] pt-1">
                {hero.showing}{" "}
                <strong className="text-[#C2410C] font-bold">{filtered.length}</strong>{" "}
                {hero.of} {plugins.length} {hero.pluginsCount}
              </div>
            )}
          </div>
        </div>

        {/* Plugin Grid */}
        <section className="py-8 px-5 sm:px-6">
          <div className="max-w-6xl mx-auto">
            {isLoading ? (
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
                {Array.from({ length: 6 }).map((_, i) => (
                  <div key={i} className="h-80 rounded-2xl border border-[#E2DBD0] bg-[#F2EEE6]" />
                ))}
              </div>
            ) : filtered.length === 0 ? (
              <div className="text-center py-20 rounded-2xl border border-[#E2DBD0] bg-white">
                <p className="text-[#3F3F46] text-base mb-4">{hero.noMatches}</p>
                <button
                  type="button"
                  onClick={resetAllFilters}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-bold text-white bg-[#C2410C] hover:bg-[#9A3412] cursor-pointer"
                >
                  <RotateCcw size={14} aria-hidden="true" />
                  <span>{hero.clearFilters}</span>
                </button>
              </div>
            ) : (
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
                {filtered.map((plugin) => (
                  <PluginCard
                    key={plugin.slug}
                    plugin={plugin}
                    lang={lang}
                    hero={hero}
                    isCompared={compareIds.includes(plugin.slug)}
                    onToggleCompare={toggleCompare}
                  />
                ))}
              </div>
            )}
          </div>
        </section>

        {/* Bottom Custom Plugin CTA */}
        <section className="py-12 px-5 sm:px-6">
          <div className="max-w-3xl mx-auto text-center rounded-2xl py-10 px-6 sm:px-10 bg-[#F2EEE6] border border-[#E2DBD0]">
            <h2 className="font-display text-2xl md:text-3xl font-bold text-[#18181B] mb-2.5">
              {hero.ctaTitle}
            </h2>
            <p className="text-[#3F3F46] mb-6 max-w-xl mx-auto leading-relaxed">{hero.ctaDesc}</p>
            <a
              href="/#contact"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl font-bold text-sm text-white bg-[#C2410C] hover:bg-[#9A3412] transition-colors"
            >
              <span>{hero.ctaBtn}</span>
              <DirectionalArrow size={16} />
            </a>
          </div>
        </section>

        <footer className="pt-8 pb-24 px-6 text-center border-t border-[#E2DBD0]">
          <p className="text-sm text-[#52525B]">© {new Date().getFullYear()} {t.footer}</p>
        </footer>

        <ComparisonBar
          selected={selectedPlugins}
          onClear={() => setCompareIds([])}
          onRemove={(slug) => setCompareIds((prev) => prev.filter((id) => id !== slug))}
          onCompare={() => setShowCompareModal(true)}
        />
      </div>

      <AnimatePresence>
        {showCompareModal && (
          <ComparisonModal
            selected={selectedPlugins}
            onClose={() => setShowCompareModal(false)}
            onClear={() => {
              setCompareIds([]);
              setShowCompareModal(false);
            }}
          />
        )}
      </AnimatePresence>
    </>
  );
}

type HeroStrings = {
  comingSoon: string;
  freeBadge: string;
  freeSupportBadge: string;
  premiumBadge: string;
  getPlugin: string;
  contactPricing: string;
  learnMore: string;
};

function CategoryCard({
  cat,
  lang,
  count,
  isActive,
  onSelect,
}: {
  cat: CategoryMeta;
  lang: "en" | "ar";
  count: number;
  isActive: boolean;
  onSelect: () => void;
}) {
  const [imgFailed, setImgFailed] = useState(false);
  const Icon = cat.icon;
  const label = lang === "ar" ? cat.ar : cat.en;

  return (
    <button
      type="button"
      aria-pressed={isActive}
      onClick={onSelect}
      className={`group relative flex flex-col overflow-hidden rounded-2xl text-start border-2 transition-all duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C2410C] focus-visible:ring-offset-2 ${
        isActive
          ? "border-[#C2410C] bg-[#FFF3EB] ring-2 ring-[#C2410C]/20 shadow-sm"
          : "border-[#E2DBD0] bg-white hover:border-[#C9C0B2] hover:shadow-sm"
      }`}
    >
      <div className="relative w-full aspect-[16/9] bg-[#F2EEE6] overflow-hidden border-b border-[#E2DBD0]/80">
        {!imgFailed ? (
          <img
            src={cat.image}
            alt=""
            aria-hidden="true"
            width={640}
            height={360}
            loading="eager"
            decoding="async"
            className="block w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
            onError={() => setImgFailed(true)}
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center bg-[#F2EEE6]">
            <div className="w-11 h-11 rounded-xl bg-white border border-[#E2DBD0] flex items-center justify-center text-[#C2410C]">
              <Icon size={22} aria-hidden="true" />
            </div>
          </div>
        )}

        {isActive && (
          <span
            aria-hidden="true"
            className="absolute top-2 start-2 w-5 h-5 rounded-full bg-[#C2410C] text-white flex items-center justify-center shadow-xs"
          >
            <Check size={12} strokeWidth={3} />
          </span>
        )}

        <span
          className={`absolute top-2 end-2 text-[11px] font-bold px-2 py-0.5 rounded-full shadow-xs ${
            isActive
              ? "bg-[#C2410C] text-white"
              : "bg-white/95 text-[#18181B] border border-[#E2DBD0]"
          }`}
        >
          {count}
        </span>
      </div>

      <div className="px-3 py-2.5 flex items-center justify-between gap-2">
        <span
          className={`text-xs sm:text-sm font-bold leading-snug line-clamp-1 transition-colors ${
            isActive ? "text-[#9A3412]" : "text-[#18181B] group-hover:text-[#C2410C]"
          }`}
        >
          {label}
        </span>
      </div>
    </button>
  );
}

function PluginCard({
  plugin,
  lang,
  hero,
  isCompared,
  onToggleCompare,
}: {
  plugin: Plugin;
  lang: "en" | "ar";
  hero: HeroStrings;
  isCompared: boolean;
  onToggleCompare: (slug: string) => void;
}) {
  const [imgFailed, setImgFailed] = useState(false);
  const typeStyle = typeColors[plugin.type] ?? { bg: "#F5EFFA", text: "#581C87", border: "#E9D5FF" };
  const name = lang === "en" ? plugin.name : plugin.nameAr;
  const features = lang === "en" ? plugin.features : plugin.featuresAr;
  const thumb = VERIFIED_PLUGIN_THUMBS[plugin.slug]
    ? VERIFIED_PLUGIN_THUMBS[plugin.slug]
    : plugin.images?.[0]
    ? `/plugins/${plugin.slug}/${plugin.images[0]}`
    : null;
  const hasVideo = Boolean(extractYouTubeId(plugin.videoUrl));
  const compareLabel = lang === "ar" ? "قارن" : "Compare";
  const videoLabel = lang === "ar" ? "فيديو" : "Video";

  return (
    <article
      className={`group rounded-2xl flex flex-col overflow-hidden bg-white border transition-all duration-150 ${
        isCompared ? "border-[#C2410C] ring-2 ring-[#C2410C]/15" : "border-[#E2DBD0] hover:border-[#C9C0B2] hover:shadow-md"
      }`}
    >
      {/* Visual header: Real screenshot OR clean architectural spec header */}
      <div className="relative w-full overflow-hidden flex-shrink-0 bg-[#F2EEE6] border-b border-[#E2DBD0]">
        <Link href={`/services/plugins/${plugin.slug}`} className="block w-full aspect-video">
          {thumb && !imgFailed ? (
            <img
              src={thumb}
              alt={name}
              loading="lazy"
              className="w-full h-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.02]"
              onError={() => setImgFailed(true)}
            />
          ) : (
            <div className="w-full h-full flex flex-col items-center justify-center p-4 text-center">
              <div className="w-10 h-10 rounded-xl bg-white border border-[#E2DBD0] flex items-center justify-center text-[#581C87] mb-2">
                <Layers size={18} aria-hidden="true" />
              </div>
              <span className="font-mono-slug text-xs font-semibold text-[#18181B]">
                {plugin.slug}
              </span>
              <span className="text-[11px] text-[#52525B] mt-0.5">{plugin.moodle}</span>
            </div>
          )}
        </Link>

        <button
          type="button"
          onClick={(e) => {
            e.preventDefault();
            onToggleCompare(plugin.slug);
          }}
          className={`absolute top-2.5 start-2.5 flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-bold border transition-colors z-10 cursor-pointer ${
            isCompared
              ? "bg-[#C2410C] border-[#C2410C] text-white"
              : "bg-white/95 border-[#E2DBD0] text-[#3F3F46] hover:text-[#18181B]"
          }`}
          aria-label={`${compareLabel} ${name}`}
          aria-pressed={isCompared}
        >
          <BarChart2 size={12} aria-hidden="true" />
          <span>{compareLabel}</span>
        </button>

        {hasVideo && (
          <Link
            href={`/services/plugins/${plugin.slug}/video`}
            className="absolute top-2.5 end-2.5 flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-bold bg-[#18181B] text-white hover:bg-[#C2410C] transition-colors z-10"
            aria-label={`${videoLabel} — ${name}`}
          >
            <PlayCircle size={12} aria-hidden="true" />
            <span>{videoLabel}</span>
          </Link>
        )}
      </div>

      <div className="p-5 flex flex-col flex-1">
        <div className="flex items-start justify-between gap-2 mb-2">
          <Link
            href={`/services/plugins/${plugin.slug}`}
            className="font-sans text-lg font-bold text-[#18181B] hover:text-[#C2410C] transition-colors leading-snug flex-1"
          >
            {name}
          </Link>
          <Link
            href={`/services/plugins/${plugin.slug}`}
            aria-label={`${hero.learnMore} ${name}`}
            className="w-7 h-7 rounded-lg border border-[#E2DBD0] bg-[#FAF8F4] flex items-center justify-center text-[#52525B] group-hover:text-[#C2410C] flex-shrink-0"
          >
            <ArrowUpRight size={14} aria-hidden="true" />
          </Link>
        </div>

        <p className="font-mono-slug text-xs text-[#52525B] mb-3">{plugin.slug}</p>

        <div className="flex items-center justify-between gap-2 flex-wrap mb-3">
          <div className="flex flex-wrap items-center gap-1.5">
            <span
              className="font-mono-slug text-xs font-bold px-2 py-0.5 rounded border"
              style={{
                background: typeStyle.bg,
                color: typeStyle.text,
                borderColor: typeStyle.border,
              }}
            >
              {plugin.type}
            </span>
            <span className="text-xs font-medium px-2 py-0.5 rounded bg-[#FAF8F4] border border-[#E2DBD0] text-[#3F3F46]">
              {plugin.moodle}
            </span>
          </div>

          {!plugin.free ? (
            <span className="text-xs font-bold px-2.5 py-0.5 rounded-full bg-[#FFF3EB] border border-[#FED7AA] text-[#C2410C]">
              {plugin.price !== null && plugin.price > 0 ? `$${plugin.price}` : hero.premiumBadge}
            </span>
          ) : plugin.paidSupport ? (
            <span className="text-xs font-bold px-2.5 py-0.5 rounded-full bg-[#FFFBEB] border border-[#FDE68A] text-[#B45309]">
              {hero.freeSupportBadge}
            </span>
          ) : (
            <span className="text-xs font-bold px-2.5 py-0.5 rounded-full bg-[#ECFDF3] border border-[#BBF7D0] text-[#15803D]">
              {hero.freeBadge}
            </span>
          )}
        </div>

        <div className="flex-1">
          {plugin.placeholder && (!features || features.length === 0) ? (
            <div className="px-3 py-2.5 rounded-xl text-xs bg-[#F2EEE6] border border-[#E2DBD0] text-[#52525B]">
              {hero.comingSoon}
            </div>
          ) : (
            <ul className="space-y-1.5">
              {features.slice(0, 3).map((feat) => (
                <li key={feat} className="flex items-start gap-2 text-sm text-[#3F3F46] leading-snug">
                  <Check size={14} className="flex-shrink-0 mt-0.5 text-[#15803D]" aria-hidden="true" />
                  <span>{feat}</span>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </article>
  );
}
