import { UNIT_COUNT } from "@/data/alMadinahModels";

export const MARKET_VALIDATION_URL = "#";

export const projectData = {
  mapUrl: "https://www.google.com/maps/search/Al+Madinah+Saudi+Arabia",
  totalUnits: UNIT_COUNT,
  unitType: {
    ar: "استوديو فقط",
    en: "Studio only",
  },
  location: {
    ar: "المدينة المنورة",
    en: "Al Madinah",
  },
  locationSubtext: {
    ar: "المملكة العربية السعودية",
    en: "Saudi Arabia",
  },
  modelValue: {
    ar: "نموذج الإيجار طويل الأجل / نموذج الإيجار قصير الأجل",
    en: "LTR Model / STR Model",
  },
  modelSubtext: {
    ar: "دراسة جدوى مالية لمحفظة من 6 وحدات استوديو",
    en: "Financial feasibility study for a 6-studio inventory",
  },
  overviewDescription: {
    ar:
      "مشروع المدينة هو دراسة جدوى مالية مخصصة لمحفظة مكونة من 6 وحدات استوديو فقط. تقارن الدراسة بين نموذج الإيجار طويل الأجل ونموذج الإيجار قصير الأجل عبر سيناريوهات متشائم وأساسي وأفضل، مع تحليل حساسية الإشغال من 60% إلى 90%.",
    en:
      "Al Madinah Project is a dedicated feasibility study for a focused inventory of 6 studio units. The dashboard compares the Long Term Rental model and the Short Term Rental model across Worst Case, Base Case, and Best Case scenarios with occupancy sensitivity from 60% to 90%.",
  },
  inventoryHighlights: [
    {
      count: UNIT_COUNT,
      label: {
        ar: "إجمالي الوحدات",
        en: "Total Inventory",
      },
      note: {
        ar: "6 وحدات استوديو",
        en: "6 Studio Units",
      },
    },
    {
      count: 2,
      label: {
        ar: "النماذج التشغيلية",
        en: "Operating Models",
      },
      note: {
        ar: "إيجار طويل الأجل وإيجار قصير الأجل",
        en: "LTR and STR",
      },
    },
    {
      count: 3,
      label: {
        ar: "سيناريوهات مالية",
        en: "Financial Scenarios",
      },
      note: {
        ar: "متشائم، أساسي، وأفضل",
        en: "Worst Case, Base Case, and Best Case",
      },
    },
    {
      count: 4,
      label: {
        ar: "مستويات الإشغال",
        en: "Occupancy Levels",
      },
      note: {
        ar: "60%، 70%، 80%، 90%",
        en: "60%, 70%, 80%, 90%",
      },
    },
  ],
  inventoryTable: [
    {
      type: {
        ar: "استوديو - نموذج LTR",
        en: "Studio - LTR Model",
      },
      count: UNIT_COUNT,
      use: {
        ar: "إيراد شهري لكل وحدة مع عقود طويلة الأجل",
        en: "Monthly revenue per unit under long-term rental contracts",
      },
    },
    {
      type: {
        ar: "استوديو - نموذج STR",
        en: "Studio - STR Model",
      },
      count: UNIT_COUNT,
      use: {
        ar: "إيراد يومي لكل وحدة مع تشغيل قصير الأجل",
        en: "Daily revenue per unit under short-term rental operations",
      },
    },
  ],
};

export default projectData;
