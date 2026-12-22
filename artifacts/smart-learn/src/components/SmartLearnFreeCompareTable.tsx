import { useState, type ReactNode } from "react";
import { Link } from "wouter";
import { ArrowLeft, ArrowRight, X, ChevronLeft, ChevronRight, ImageIcon } from "lucide-react";
import { useT } from "@/i18n";

interface ComparisonRow {
  featureEn: string;
  featureAr: string;
  freeEn: string;
  freeAr: string;
  proEn: string;
  proAr: string;
}

const COMPARISON_ROWS: ComparisonRow[] = [
  {
    featureEn: "Dual-Mode Style Presets",
    featureAr: "أنماط الوضع الفاتح والداكن",
    freeEn: "8 curated presets",
    freeAr: "8 أنماط منتقاة",
    proEn: "30+ presets",
    proAr: "30+ نمطاً جاهزاً",
  },
  {
    featureEn: "Brand Color Controls",
    featureAr: "تخصيص ألوان العلامة التجارية",
    freeEn: "Primary color (Light & Dark)",
    freeAr: "اللون الأساسي (فاتح وداكن)",
    proEn: "Full 24-token studio + WCAG AA/AAA Auto-Fix",
    proAr: "استوديو كامل بـ 24 متغيراً + تصحيح تلقائي WCAG AA/AAA",
  },
  {
    featureEn: "Student Theme Personalization",
    featureAr: "تخصيص النمط للطالب",
    freeEn: "—",
    freeAr: "—",
    proEn: "Included",
    proAr: "مضمّن",
  },
  {
    featureEn: "Typography & Fonts",
    featureAr: "الخطوط",
    freeEn: "Curated Google, Arabic & Accessibility fonts",
    freeAr: "خطوط Google وخطوط عربية وإمكانية الوصول",
    proEn: "+ Custom font uploader (.woff2/.ttf/.otf)",
    proAr: "+ رافع خطوط مخصصة (.woff2/.ttf/.otf)",
  },
  {
    featureEn: "Homepage Canvas Sections",
    featureAr: "أقسام الصفحة الرئيسية",
    freeEn: "4 starter sections (01, 02, 03, 15) + Gallery",
    freeAr: "4 أقسام أساسية (01, 02, 03, 15) + المعرض",
    proEn: "15 sections + Live Visual Editor + JSON Import/Export + Autofill",
    proAr: "15 قسماً + محرر مرئي مباشر + استيراد/تصدير JSON + ملء تلقائي",
  },
  {
    featureEn: "Custom Landing Pages",
    featureAr: "صفحات مخصصة مستقلة",
    freeEn: "—",
    freeAr: "—",
    proEn: "Unlimited pages with clean URLs",
    proAr: "صفحات غير محدودة بروابط نظيفة",
  },
  {
    featureEn: "Login Layouts",
    featureAr: "تصاميم صفحة تسجيل الدخول",
    freeEn: "Split & Fullscreen",
    freeAr: "مقسم وشاشة كاملة",
    proEn: "+ AI-Generated Custom Login Builder",
    proAr: "+ منشئ صفحات دخول مخصصة بالذكاء الاصطناعي",
  },
  {
    featureEn: "Navbar Presets & Animations",
    featureAr: "شريط التنقل والحركات",
    freeEn: "3 clean presets",
    freeAr: "3 أنماط نظيفة",
    proEn: "12 presets, custom shapes & 7 micro-animations",
    proAr: "12 نمطاً، أشكال مخصصة و7 حركات دقيقة",
  },
  {
    featureEn: "Sidebar Drawer",
    featureAr: "القائمة الجانبية",
    freeEn: "Core navigation drawer",
    freeAr: "قائمة تنقل أساسية",
    proEn: "+ Deadline Radar & custom items",
    proAr: "+ رادار المواعيد النهائية وعناصر مخصصة",
  },
  {
    featureEn: "News Ticker Announcements",
    featureAr: "شريط الأخبار",
    freeEn: "2 announcements",
    freeAr: "إعلانان",
    proEn: "10 role-targeted announcements + custom colors",
    proAr: "10 إعلانات موجهة حسب الدور + ألوان مخصصة",
  },
  {
    featureEn: "Quiz & Assessment Flavors",
    featureAr: "أنماط واجهة الاختبارات",
    freeEn: "Modern & Calm + Focus Mode",
    freeAr: "حديث وهادئ + وضع التركيز",
    proEn: "10 vertical flavors (CBT, Medical, Kids, Islamic, etc.) + Cross-Out + Audio/Confetti + Health Strip",
    proAr: "10 أنماط متخصصة (CBT، طبي، أطفال، إسلامي، إلخ) + شطب الإجابات + صوت/احتفال + شريط التقدم",
  },
  {
    featureEn: "Accessibility Toolbar",
    featureAr: "شريط إمكانية الوصول",
    freeEn: "Full toolbar + OpenDyslexic",
    freeAr: "شريط كامل + خط OpenDyslexic",
    proEn: "Full toolbar + OpenDyslexic",
    proAr: "شريط كامل + خط OpenDyslexic",
  },
  {
    featureEn: "SEO & AI Discovery",
    featureAr: "تحسين محركات البحث والذكاء الاصطناعي",
    freeEn: "Meta tags, OG image & Twitter/X card",
    freeAr: "وسوم Meta وصورة OG وبطاقة Twitter/X",
    proEn: "+ Schema.org Rich Snippets & full AI/GEO Suite (llms.txt, MCP/A2A, Markdown negotiation)",
    proAr: "+ Schema.org وحزمة AI/GEO الكاملة (llms.txt، MCP/A2A، تفاوض Markdown)",
  },
  {
    featureEn: "Custom CSS / SCSS",
    featureAr: "تخصيص CSS و SCSS",
    freeEn: "Standard scsspre & scss",
    freeAr: "ملفات scsspre و scss القياسية",
    proEn: "+ AI CSS Copilot",
    proAr: "+ مساعد AI CSS Copilot",
  },
  {
    featureEn: "Upgrade Path",
    featureAr: "الترقية",
    freeEn: "In-place drop-in compatible",
    freeAr: "متوافق مع الترقية المباشرة",
    proEn: "Preserves all Free settings, logos & sections",
    proAr: "يحافظ على جميع إعدادات وشعارات وأقسام النسخة المجانية",
  },
];

const PRO_IMAGES = [
  { file: "0.png", labelEn: "SmartLearn Pro Overview", labelAr: "نظرة عامة على SmartLearn Pro" },
  { file: "1-setting.png", labelEn: "Theme Settings", labelAr: "إعدادات القالب" },
  { file: "2-select style.png", labelEn: "Style Presets", labelAr: "الأنماط الجاهزة" },
  { file: "3- login page option.png", labelEn: "Login Page Options", labelAr: "خيارات صفحة تسجيل الدخول" },
  { file: "4- coveride style.png", labelEn: "Color & Style Overrides", labelAr: "تخصيص الألوان والأنماط" },
  { file: "5- navbar.png", labelEn: "Navbar Presets", labelAr: "أنماط شريط التنقل" },
  { file: "6- sections-1.png", labelEn: "Homepage Sections", labelAr: "أقسام الصفحة الرئيسية" },
  { file: "7- sections-selection.png", labelEn: "Section Selection Gallery", labelAr: "معرض اختيار الأقسام" },
  { file: "8- section -live editor.png", labelEn: "Live Visual Section Editor", labelAr: "المحرر المرئي المباشر" },
  { file: "9- section code editor.png", labelEn: "Section Code Editor", labelAr: "محرر كود الأقسام" },
  { file: "10-custompages.png", labelEn: "Custom Landing Pages", labelAr: "الصفحات المخصصة" },
  { file: "11- custom page edit by select sections.png", labelEn: "Custom Page Section Picker", labelAr: "اختيار أقسام الصفحة المخصصة" },
  { file: "12- custom apge code editor.png", labelEn: "Custom Page Code Editor", labelAr: "محرر كود الصفحة المخصصة" },
  { file: "13-1- seo.png", labelEn: "SEO & Schema Settings", labelAr: "إعدادات SEO و Schema" },
  { file: "13-2-seo.png", labelEn: "AI Discovery & GEO Suite", labelAr: "حزمة اكتشاف الذكاء الاصطناعي" },
];

const COPY = {
  en: {
    heading: "Free vs. Pro Comparison",
    subheading: "A factual overview of what is included in SmartLearn Free and what is added in SmartLearn Pro.",
    colFeature: "Feature",
    colFree: "SmartLearn Free",
    colPro: "SmartLearn Pro",
    upgradePrefix: "Optional in-place upgrade:",
    upgradeLink: "Learn more about SmartLearn Pro",
    proGalleryHeading: "SmartLearn Pro Screenshots",
    proGallerySubheading: "Visual preview of the additional customization and builder tools available in SmartLearn Pro.",
    close: "Close",
    prev: "Previous image",
    next: "Next image",
  },
  ar: {
    heading: "مقارنة بين SmartLearn Free و SmartLearn Pro",
    subheading: "نظرة موضوعية على الميزات المتوفرة في النسخة المجانية والميزات الإضافية في النسخة الاحترافية.",
    colFeature: "الميزة",
    colFree: "SmartLearn Free",
    colPro: "SmartLearn Pro",
    upgradePrefix: "ترقية اختيارية مباشرة دون فقدان البيانات:",
    upgradeLink: "تعرّف على SmartLearn Pro",
    proGalleryHeading: "لقطات شاشة SmartLearn Pro",
    proGallerySubheading: "معاينة بصرية لأدوات التخصيص والبناء الإضافية المتوفرة في SmartLearn Pro.",
    close: "إغلاق",
    prev: "الصورة السابقة",
    next: "الصورة التالية",
  },
};

/** Highlight standalone counts/limits with distinct colors for Free vs. Pro. */
function highlightNumbers(text: string, variant: "free" | "pro"): ReactNode {
  const pillClass =
    variant === "free"
      ? "inline-block px-1.5 py-0.5 mx-0.5 rounded-md font-bold text-[#1D4ED8] bg-[#DBEAFE] border border-[#BFDBFE]"
      : "inline-block px-1.5 py-0.5 mx-0.5 rounded-md font-bold text-[#047857] bg-[#D1FAE5] border border-[#A7F3D0]";

  const parts = text.split(/(\b\d+\+|\bUnlimited\b|\bغير محدودة\b|\b\d+(?=-token|\s))/g);
  return parts.map((part, i) => {
    if (!part) return null;
    if (/^(\d+\+|Unlimited|غير محدودة|\d+)$/.test(part)) {
      return (
        <span key={i} className={pillClass}>
          {part}
        </span>
      );
    }
    return <span key={i}>{part}</span>;
  });
}

function renderCellValue(value: string, variant: "free" | "pro") {
  if (value === "—") {
    return (
      <span
        className="inline-flex items-center justify-center px-2.5 py-0.5 rounded-md text-sm font-bold text-[#64748B] bg-[#E2E8F0]/60"
        aria-label="Not included"
      >
        -
      </span>
    );
  }
  if (value === "Included" || value === "مضمّن") {
    return (
      <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#047857]">
        <span aria-hidden="true">✅</span>
        <span>{value}</span>
      </span>
    );
  }
  return highlightNumbers(value, variant);
}

export function SmartLearnFreeCompareTable() {
  const { lang, isRTL } = useT();
  const t = COPY[lang];
  const ArrowIcon = isRTL ? ArrowLeft : ArrowRight;
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const openLightbox = (index: number) => setLightboxIndex(index);
  const closeLightbox = () => setLightboxIndex(null);
  const showPrev = () =>
    setLightboxIndex((i) => (i === null ? null : (i - 1 + PRO_IMAGES.length) % PRO_IMAGES.length));
  const showNext = () =>
    setLightboxIndex((i) => (i === null ? null : (i + 1) % PRO_IMAGES.length));

  return (
    <section className="max-w-5xl mx-auto px-5 sm:px-6 py-6" dir={isRTL ? "rtl" : "ltr"}>
      {/* Comparison Table Card (Light Theme) */}
      <div className="rounded-2xl border border-[#CBD5E1] bg-white overflow-hidden shadow-xs">
        <div className="px-6 py-5 bg-white border-b border-[#CBD5E1]">
          <h2 className="font-sans text-lg font-bold text-[#18181B]">
            {t.heading}
          </h2>
          <p className="text-sm text-[#52525B] mt-1">
            {t.subheading}
          </p>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[640px] border-collapse text-start">
            <thead>
              <tr className="border-b-2 border-[#CBD5E1]">
                <th
                  scope="col"
                  className="py-3.5 px-5 text-start text-xs font-bold uppercase tracking-wider text-[#334155] bg-[#F8FAFC] border-e border-[#CBD5E1] w-[28%]"
                >
                  {t.colFeature}
                </th>
                <th
                  scope="col"
                  className="py-3.5 px-5 text-start text-xs font-bold uppercase tracking-wider text-[#1E40AF] bg-[#DBEAFE] border-e border-[#BFDBFE] w-[33%]"
                >
                  {t.colFree}
                </th>
                <th
                  scope="col"
                  className="py-3.5 px-5 text-start text-xs font-bold uppercase tracking-wider text-[#065F46] bg-[#D1FAE5] w-[39%]"
                >
                  {t.colPro}
                </th>
              </tr>
            </thead>
            <tbody>
              {COMPARISON_ROWS.map((row) => (
                <tr key={row.featureEn} className="border-b border-[#CBD5E1] last:border-b-0">
                  <th
                    scope="row"
                    className="py-3.5 px-5 text-start text-sm font-semibold text-[#18181B] bg-white border-e border-[#CBD5E1] align-top"
                  >
                    {lang === "ar" ? row.featureAr : row.featureEn}
                  </th>
                  <td className="py-3.5 px-5 text-sm text-[#1E293B] bg-[#F0F7FF] border-e border-[#BFDBFE] leading-relaxed align-top">
                    {renderCellValue(lang === "ar" ? row.freeAr : row.freeEn, "free")}
                  </td>
                  <td className="py-3.5 px-5 text-sm text-[#1E293B] bg-[#ECFDF5] leading-relaxed align-top">
                    {renderCellValue(lang === "ar" ? row.proAr : row.proEn, "pro")}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="px-6 py-4 bg-[#F8FAFC] border-t border-[#CBD5E1]">
          <p className="text-sm text-[#475569]">
            {t.upgradePrefix}{" "}
            <Link
              href="/services/plugins/theme_smartlearn"
              className="inline-flex items-center gap-1 font-semibold text-[#047857] underline underline-offset-4 decoration-[#6EE7B7] hover:decoration-[#047857] transition-colors"
            >
              <span>{t.upgradeLink}</span>
              <ArrowIcon size={14} aria-hidden="true" />
            </Link>
          </p>
        </div>
      </div>

      {/* Pro Preview Screenshots Grid */}
      <div className="mt-10">
        <div className="mb-4">
          <h3 className="font-sans text-lg font-bold text-[#18181B] flex items-center gap-2">
            <ImageIcon size={18} className="text-[#52525B]" aria-hidden="true" />
            <span>{t.proGalleryHeading}</span>
          </h3>
          <p className="text-sm text-[#52525B] mt-1">
            {t.proGallerySubheading}
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {PRO_IMAGES.map((img, idx) => {
            const label = lang === "ar" ? img.labelAr : img.labelEn;
            const src = `/plugins/theme_smartlearn/${encodeURIComponent(img.file)}`;
            return (
              <button
                key={img.file}
                type="button"
                onClick={() => openLightbox(idx)}
                className="group text-start rounded-2xl border border-[#CBD5E1] bg-white overflow-hidden hover:border-[#64748B] transition-colors cursor-pointer"
              >
                <div className="aspect-video bg-[#F1F5F9] overflow-hidden">
                  <img
                    src={src}
                    alt={label}
                    loading="lazy"
                    className="w-full h-full object-cover object-top group-hover:scale-[1.02] transition-transform duration-200"
                  />
                </div>
                <div className="px-3.5 py-2.5 border-t border-[#E2E8F0]">
                  <span className="text-xs font-medium text-[#334155]">
                    {label}
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Lightbox Modal */}
      {lightboxIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={lang === "ar" ? PRO_IMAGES[lightboxIndex].labelAr : PRO_IMAGES[lightboxIndex].labelEn}
          className="fixed inset-0 z-[70] bg-black/80 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={closeLightbox}
        >
          <div
            className="relative max-w-5xl w-full bg-white rounded-2xl overflow-hidden border border-[#CBD5E1] shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between px-4 py-3 border-b border-[#E2E8F0]">
              <span className="text-sm font-semibold text-[#18181B]">
                {lang === "ar" ? PRO_IMAGES[lightboxIndex].labelAr : PRO_IMAGES[lightboxIndex].labelEn}{" "}
                <span className="text-xs text-[#64748B] font-normal">
                  ({lightboxIndex + 1} / {PRO_IMAGES.length})
                </span>
              </span>
              <button
                type="button"
                onClick={closeLightbox}
                aria-label={t.close}
                className="w-8 h-8 rounded-lg flex items-center justify-center text-[#52525B] hover:bg-[#F1F5F9] cursor-pointer"
              >
                <X size={18} aria-hidden="true" />
              </button>
            </div>

            <div className="relative bg-[#F1F5F9] flex items-center justify-center">
              <img
                src={`/plugins/theme_smartlearn/${encodeURIComponent(PRO_IMAGES[lightboxIndex].file)}`}
                alt={lang === "ar" ? PRO_IMAGES[lightboxIndex].labelAr : PRO_IMAGES[lightboxIndex].labelEn}
                className="w-full max-h-[75vh] object-contain"
              />
              <button
                type="button"
                onClick={showPrev}
                aria-label={t.prev}
                className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-[#18181B]/75 hover:bg-[#18181B] text-white flex items-center justify-center cursor-pointer"
              >
                <ChevronLeft size={20} aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={showNext}
                aria-label={t.next}
                className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-[#18181B]/75 hover:bg-[#18181B] text-white flex items-center justify-center cursor-pointer"
              >
                <ChevronRight size={20} aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
