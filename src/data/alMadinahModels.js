import { buildModelScenarios } from "@/data/modelCalculations";

export const UNIT_COUNT = 6;

const studioLabel = {
  ar: "استوديو",
  en: "Studio",
};

export const alMadinahModels = {
  ltr: {
    key: "ltr",
    labelKey: "ltrModel",
    expectedOccupancy: 80,
    unitCount: UNIT_COUNT,
    pricingPeriod: "month",
    title: {
      ar: "نموذج الإيجار طويل الأجل - مشروع المدينة",
      en: "Al Madinah LTR Financial Model",
    },
    contextDescription: {
      ar:
        "يعرض نموذج الإيجار طويل الأجل أداء 6 وحدات استوديو فقط، مع اختبار الإيرادات السنوية وإيراد الوحدة الشهري عند مستويات إشغال 60% و70% و80% و90% عبر السيناريوهات المتشائم والأساسي والأفضل.",
      en:
        "The LTR model evaluates 6 studio units only, testing annual revenue and monthly revenue per unit at 60%, 70%, 80%, and 90% occupancy across Worst Case, Base Case, and Best Case scenarios.",
    },
    opportunitiesChallenges: {
      opportunities: {
        ar: [
          "دخل أكثر استقرارا مع عقود طويلة الأجل",
          "مخاطر تشغيلية أقل مقارنة بالإيجار اليومي",
          "مناسب لمحفظة صغيرة مكونة من 6 وحدات استوديو",
          "وضوح أعلى في توقعات التدفق النقدي السنوي",
        ],
        en: [
          "More stable income through long-term leases",
          "Lower operating volatility than daily rental operations",
          "Well suited to a focused 6-studio inventory",
          "Clearer annual cash-flow visibility",
        ],
      },
      challenges: {
        ar: [
          "سقف الإيراد أقل من نموذج الإيجار قصير الأجل",
          "الحساسية للإشغال تبقى مؤثرة في محفظة صغيرة",
          "يتطلب تسعيرا دقيقا للحفاظ على مستويات إشغال مرتفعة",
        ],
        en: [
          "Lower revenue ceiling than the STR model",
          "Occupancy sensitivity remains material in a small portfolio",
          "Requires disciplined pricing to sustain higher occupancy",
        ],
      },
    },
    pricing: [
      {
        label: studioLabel,
        units: UNIT_COUNT,
        worst: 2100,
        base: 2400,
        best: 2750,
      },
    ],
    scenarios: buildModelScenarios({
      unitCount: UNIT_COUNT,
      scenarios: {
        worst: {
          revenueAt100: 151200,
          revenueByOccupancy: { 60: 90720, 70: 105840, 80: 120960, 90: 136080 },
          revenuePerUnitByOccupancy: { 60: 1260, 70: 1470, 80: 1680, 90: 1890 },
        },
        base: {
          revenueAt100: 172800,
          revenueByOccupancy: { 60: 103680, 70: 120960, 80: 138240, 90: 155520 },
          revenuePerUnitByOccupancy: { 60: 1440, 70: 1680, 80: 1920, 90: 2160 },
        },
        best: {
          revenueAt100: 198000,
          revenueByOccupancy: { 60: 118800, 70: 138600, 80: 158400, 90: 178200 },
          revenuePerUnitByOccupancy: { 60: 1650, 70: 1925, 80: 2200, 90: 2475 },
        },
      },
    }),
  },
  str: {
    key: "str",
    labelKey: "strModel",
    expectedOccupancy: 70,
    unitCount: UNIT_COUNT,
    pricingPeriod: "day",
    title: {
      ar: "نموذج الإيجار قصير الأجل - مشروع المدينة",
      en: "Al Madinah STR Financial Model",
    },
    contextDescription: {
      ar:
        "يعرض نموذج الإيجار قصير الأجل أداء 6 وحدات استوديو فقط، مع اختبار الإيرادات السنوية وإيراد الوحدة الشهري عند مستويات إشغال 60% و70% و80% و90% اعتمادا على متوسط الإيراد اليومي لكل وحدة.",
      en:
        "The STR model evaluates 6 studio units only, testing annual revenue and monthly revenue per unit at 60%, 70%, 80%, and 90% occupancy using daily revenue per studio unit.",
    },
    opportunitiesChallenges: {
      opportunities: {
        ar: [
          "إمكانات إيراد سنوي أعلى من نموذج الإيجار طويل الأجل",
          "مرونة في التسعير حسب الطلب والمواسم",
          "وضوح في حساسية الإيراد اليومية لكل وحدة",
          "قابلية تحسين الإيراد عند مستويات إشغال قوية",
        ],
        en: [
          "Higher annual revenue potential than the LTR model",
          "Flexible pricing based on demand and seasonality",
          "Clear daily-rate sensitivity by unit",
          "Stronger upside at high occupancy levels",
        ],
      },
      challenges: {
        ar: [
          "تذبذب أعلى في الإشغال مقارنة بالعقود طويلة الأجل",
          "يتطلب إدارة تشغيلية وتسعيرية أكثر نشاطا",
          "الإيراد يعتمد بدرجة أكبر على تحقيق مستويات إشغال مستمرة",
        ],
        en: [
          "Higher occupancy volatility than long-term leases",
          "Requires more active operating and pricing management",
          "Revenue depends more heavily on sustained occupancy performance",
        ],
      },
    },
    pricing: [
      {
        label: {
          ar: "استوديو / يوم",
          en: "Studio / Day",
        },
        units: UNIT_COUNT,
        worst: 195,
        base: 215,
        best: 250,
      },
    ],
    scenarios: buildModelScenarios({
      unitCount: UNIT_COUNT,
      scenarios: {
        worst: {
          revenueAt100: 421200,
          revenueByOccupancy: { 60: 252720, 70: 294840, 80: 336960, 90: 379080 },
          revenuePerUnitByOccupancy: { 60: 3510, 70: 4095, 80: 4680, 90: 5265 },
        },
        base: {
          revenueAt100: 464400,
          revenueByOccupancy: { 60: 278640, 70: 325080, 80: 371520, 90: 417960 },
          revenuePerUnitByOccupancy: { 60: 3870, 70: 4515, 80: 5160, 90: 5805 },
        },
        best: {
          revenueAt100: 540000,
          revenueByOccupancy: { 60: 324000, 70: 378000, 80: 432000, 90: 486000 },
          revenuePerUnitByOccupancy: { 60: 4500, 70: 5250, 80: 6000, 90: 6750 },
        },
      },
    }),
  },
};

export default alMadinahModels;
