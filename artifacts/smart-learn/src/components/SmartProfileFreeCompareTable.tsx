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
    featureEn: "Unified Learner Profile Layout",
    featureAr: "تصميم الملف الشخصي الموحد",
    freeEn: "Modern responsive profile card",
    freeAr: "بطاقة ملف شخصي عصرية متجاوبة",
    proEn: "Full interactive command center & dark glassmorphism",
    proAr: "لوحة تحكم تفاعلية كاملة مع تصميم زجاجي عصري",
  },
  {
    featureEn: "Performance & Analytics Overview",
    featureAr: "نظرة عامة على الأداء والتحليلات",
    freeEn: "Basic summary stats",
    freeAr: "إحصائيات ملخصة أساسية",
    proEn: "Full performance dashboard & learning insights",
    proAr: "لوحة أداء كاملة ورؤى تعليمية مفصلة",
  },
  {
    featureEn: "Enrolled & Completed Courses",
    featureAr: "المقررات المسجلة والمكتملة",
    freeEn: "Course list & completion status",
    freeAr: "قائمة المقررات وحالة الإكمال",
    proEn: "Visual progress tracking & completed courses showcase",
    proAr: "تتبع بصري للتقدم ومعرض للمقررات المكتملة",
  },
  {
    featureEn: "Badges & Certificates Showcase",
    featureAr: "عرض الأوسمة والشهادات",
    freeEn: "Basic badge display",
    freeAr: "عرض أساسي للأوسمة",
    proEn: "Full badge & verified certificate showcase",
    proAr: "عرض متكامل للأوسمة والشهادات الموثقة",
  },
  {
    featureEn: "Academic Endorsements",
    featureAr: "التوصيات الأكاديمية",
    freeEn: "—",
    freeAr: "—",
    proEn: "Included",
    proAr: "مضمّن",
  },
  {
    featureEn: "Generated Portfolio / PDF Export",
    featureAr: "تصدير السيرة الذاتية / PDF",
    freeEn: "—",
    freeAr: "—",
    proEn: "Included",
    proAr: "مضمّن",
  },
  {
    featureEn: "LinkedIn Profile & Certificate Sharing",
    featureAr: "مشاركة الشهادات على LinkedIn",
    freeEn: "—",
    freeAr: "—",
    proEn: "Included",
    proAr: "مضمّن",
  },
  {
    featureEn: "Granular Privacy Controls",
    featureAr: "إعدادات الخصوصية التفصيلية",
    freeEn: "Standard Moodle privacy",
    freeAr: "إعدادات خصوصية موودل القياسية",
    proEn: "Per-section visibility & sharing controls",
    proAr: "تحكم في إظهار ومشاركة كل قسم بشكل مستقل",
  },
  {
    featureEn: "Upgrade Path",
    featureAr: "الترقية",
    freeEn: "In-place drop-in compatible",
    freeAr: "متوافق مع الترقية المباشرة",
    proEn: "Preserves all Free profile data & settings",
    proAr: "يحافظ على جميع بيانات وإعدادات النسخة المجانية",
  },
];

const PRO_IMAGES = [
  { file: "0-main banner.png", labelEn: "Smart Profile Pro Overview", labelAr: "نظرة عامة على Smart Profile Pro" },
  { file: "1- performance.png", labelEn: "Performance Dashboard", labelAr: "لوحة الأداء" },
  { file: "2- completed courses.png", labelEn: "Completed Courses Showcase", labelAr: "معرض المقررات المكتملة" },
  { file: "3- lerning progress.png", labelEn: "Learning Progress Tracking", labelAr: "تتبع التقدم التعليمي" },
  { file: "4- academic endorsment.png", labelEn: "Academic Endorsements", labelAr: "التوصيات الأكاديمية" },
  { file: "5- generated pf.png", labelEn: "Generated PDF Portfolio", labelAr: "ملف PDF مولّد تلقائياً" },
  { file: "6- linkedin share.png", labelEn: "LinkedIn Sharing", labelAr: "المشاركة عبر LinkedIn" },
  { file: "7- Privacy.png", labelEn: "Privacy Controls", labelAr: "إعدادات الخصوصية" },
  { file: "7- Privacy-2.png", labelEn: "Section Visibility Settings", labelAr: "إعدادات إظهار الأقسام" },
  { file: "8- certificate.png", labelEn: "Certificates Showcase", labelAr: "عرض الشهادات" },
];

const COPY = {
  en: {
    heading: "Free vs. Pro Comparison",
    subheading: "A factual overview of what is included in Smart Profile Free and what is added in Smart Profile Pro.",
    colFeature: "Feature",
    colFree: "Smart Profile Free",
    colPro: "Smart Profile Pro",
    upgradePrefix: "Optional in-place upgrade:",
    upgradeLink: "Learn more about Smart Profile Pro",
    proGalleryHeading: "Smart Profile Pro Screenshots",
    proGallerySubheading: "Visual preview of the additional profile, analytics, and sharing tools available in Smart Profile Pro.",
    close: "Close",
    prev: "Previous image",
    next: "Next image",
  },
  ar: {
    heading: "مقارنة بين Smart Profile Free و Smart Profile Pro",
    subheading: "نظرة موضوعية على الميزات المتوفرة في النسخة المجانية والميزات الإضافية في النسخة الاحترافية.",
    colFeature: "الميزة",
    colFree: "Smart Profile Free",
    colPro: "Smart Profile Pro",
    upgradePrefix: "ترقية اختيارية مباشرة دون فقدان البيانات:",
    upgradeLink: "تعرّف على Smart Profile Pro",
    proGalleryHeading: "لقطات شاشة Smart Profile Pro",
    proGallerySubheading: "معاينة بصرية لأدوات الملف الشخصي والتحليلات والمشاركة الإضافية المتوفرة في Smart Profile Pro.",
    close: "إغلاق",
    prev: "الصورة السابقة",
    next: "الصورة التالية",
  },
};

function renderCellValue(value: string): ReactNode {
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
  return <span>{value}</span>;
}

export function SmartProfileFreeCompareTable() {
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
                    {renderCellValue(lang === "ar" ? row.freeAr : row.freeEn)}
                  </td>
                  <td className="py-3.5 px-5 text-sm text-[#1E293B] bg-[#ECFDF5] leading-relaxed align-top">
                    {renderCellValue(lang === "ar" ? row.proAr : row.proEn)}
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
              href="/services/plugins/local_smartprofile"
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
            const src = `/plugins/local_smartprofile/${encodeURIComponent(img.file)}`;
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
                src={`/plugins/local_smartprofile/${encodeURIComponent(PRO_IMAGES[lightboxIndex].file)}`}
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
