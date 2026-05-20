import { forwardRef, useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { ChevronDown, Expand, ExternalLink, FileDown, Minimize } from "lucide-react";
import { occupancyOptions, scenarioColors, scenarioOrder, scenarioToneClasses } from "@/data/financialAssumptions";
import { alMadinahModels } from "@/data/alMadinahModels";
import { MARKET_VALIDATION_URL } from "@/data/projectData";
import FinancialDistribution from "@/components/FinancialDistribution";
import KPICards from "@/components/KPICards";
import OpportunitiesChallenges from "@/components/OpportunitiesChallenges";
import ScenarioContext from "@/components/ScenarioContext";

let hasAnimatedFinancialStudyOnce = false;

const MODEL_DATA = {
  ltr: alMadinahModels.ltr,
  str: alMadinahModels.str,
};

const MODEL_OPTIONS = Object.entries(MODEL_DATA)
  .filter(([, value]) => value)
  .map(([key, value]) => ({
    key,
    labelKey: value.labelKey,
  }));

const actionButtonMotion = {
  whileHover: { scale: 1.02, backgroundColor: "#252538", color: "#ffffff" },
  transition: { duration: 0.2, ease: "easeOut" },
};

const SCENARIO_OPTIONS = [
  { key: "worst", color: scenarioColors.worst },
  { key: "base", color: scenarioColors.base },
  { key: "best", color: scenarioColors.best },
];

const RECOMMENDED_SCENARIO_KEY = "base";
const EXPECTED_OCCUPANCY = 80;

function formatNumber(value) {
  return new Intl.NumberFormat("en-US", {
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(Math.round(value));
}

function formatSAR(value) {
  return formatNumber(value);
}

function formatPercent(value) {
  return formatNumber(value);
}

const FinancialStudy = forwardRef(function FinancialStudy({ t }, forwardedRef) {
  const initialModelKey = MODEL_OPTIONS[0]?.key ?? "ltr";
  const [model, setModel] = useState(initialModelKey);
  const [scenario, setScenario] = useState("base");
  const [occupancy, setOccupancy] = useState(EXPECTED_OCCUPANCY);
  const [animateCountersFromZero, setAnimateCountersFromZero] = useState(!hasAnimatedFinancialStudyOnce);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [isExportingPdf, setIsExportingPdf] = useState(false);
  const [showFullscreenScrollHint, setShowFullscreenScrollHint] = useState(false);
  const initialValuesRef = useRef({
    model: initialModelKey,
    scenario: "base",
    occupancy: EXPECTED_OCCUPANCY,
  });
  const sectionRef = useRef(null);
  const exportContentRef = useRef(null);

  const setCombinedRef = (node) => {
    sectionRef.current = node;

    if (typeof forwardedRef === "function") {
      forwardedRef(node);
      return;
    }

    if (forwardedRef) {
      forwardedRef.current = node;
    }
  };

  useEffect(() => {
    if (!animateCountersFromZero) {
      return undefined;
    }

    const timeoutId = window.setTimeout(() => {
      hasAnimatedFinancialStudyOnce = true;
      setAnimateCountersFromZero(false);
    }, 1050);

    return () => {
      window.clearTimeout(timeoutId);
    };
  }, [animateCountersFromZero]);

  useEffect(() => {
    const initialValues = initialValuesRef.current;
    const hasChangedFromInitial =
      model !== initialValues.model ||
      scenario !== initialValues.scenario ||
      occupancy !== initialValues.occupancy;

    if (hasChangedFromInitial && animateCountersFromZero) {
      hasAnimatedFinancialStudyOnce = true;
      setAnimateCountersFromZero(false);
    }
  }, [model, scenario, occupancy, animateCountersFromZero]);

  useEffect(() => {
    const handleFullscreenChange = () => {
      setIsFullscreen(document.fullscreenElement === sectionRef.current);
    };

    document.addEventListener("fullscreenchange", handleFullscreenChange);

    return () => {
      document.removeEventListener("fullscreenchange", handleFullscreenChange);
    };
  }, []);

  useEffect(() => {
    const fullscreenContainer = sectionRef.current;

    if (!isFullscreen || !fullscreenContainer) {
      setShowFullscreenScrollHint(false);
      return undefined;
    }

    const updateScrollHint = () => {
      setShowFullscreenScrollHint(fullscreenContainer.scrollTop <= 80);
    };

    const scrollByViewport = (direction) => {
      fullscreenContainer.scrollBy({
        top: direction * Math.max(fullscreenContainer.clientHeight * 0.85, 240),
        behavior: "smooth",
      });
    };

    const isInteractiveTarget = () => {
      const activeElement = document.activeElement;

      if (!activeElement) {
        return false;
      }

      const tagName = activeElement.tagName;

      return (
        activeElement.isContentEditable ||
        tagName === "INPUT" ||
        tagName === "TEXTAREA" ||
        tagName === "SELECT"
      );
    };

    const handleKeyDown = (event) => {
      if (document.fullscreenElement !== fullscreenContainer || isInteractiveTarget()) {
        return;
      }

      if (event.key === "Escape") {
        event.preventDefault();
        document.exitFullscreen().catch((error) => {
          console.error("Failed to exit fullscreen", error);
        });
        return;
      }

      if (event.key === "ArrowDown" || event.key === "PageDown") {
        event.preventDefault();
        scrollByViewport(1);
        return;
      }

      if (event.key === "ArrowUp" || event.key === "PageUp") {
        event.preventDefault();
        scrollByViewport(-1);
      }
    };

    updateScrollHint();
    fullscreenContainer.addEventListener("scroll", updateScrollHint, { passive: true });
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      fullscreenContainer.removeEventListener("scroll", updateScrollHint);
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isFullscreen]);

  const toggleFullscreen = async () => {
    if (!sectionRef.current) {
      return;
    }

    try {
      if (document.fullscreenElement === sectionRef.current) {
        await document.exitFullscreen();
        return;
      }

      await sectionRef.current.requestFullscreen();
    } catch (error) {
      console.error("Failed to toggle fullscreen", error);
    }
  };

  const exportToPdf = async () => {
    if (!exportContentRef.current) {
      return;
    }

    setIsExportingPdf(true);

    try {
      const [{ default: html2canvas }, { default: jsPDF }] = await Promise.all([
        import("html2canvas"),
        import("jspdf"),
      ]);

      const canvas = await html2canvas(exportContentRef.current, {
        scale: 2,
        useCORS: true,
        backgroundColor: "#0f0f1a",
      });

      const imageData = canvas.toDataURL("image/jpeg", 0.95);
      const pdf = new jsPDF({
        orientation: "landscape",
        unit: "mm",
        format: "a4",
      });

      const pageWidth = pdf.internal.pageSize.getWidth();
      const pageHeight = pdf.internal.pageSize.getHeight();
      const imageWidth = pageWidth;
      const imageHeight = (canvas.height * imageWidth) / canvas.width;
      const fittedHeight = Math.min(imageHeight, pageHeight);
      const fittedWidth = imageHeight > pageHeight ? (canvas.width * pageHeight) / canvas.height : imageWidth;
      const x = (pageWidth - fittedWidth) / 2;
      const y = (pageHeight - fittedHeight) / 2;

      pdf.addImage(imageData, "JPEG", x, y, fittedWidth, fittedHeight);
      pdf.setProperties({
        title: "Al Madinah Project - Financial Feasibility",
        subject: "Executive Financial Feasibility",
        author: "Al Madinah Project",
        creator: "Al Madinah Project Dashboard",
      });
      pdf.save("Al-Madinah-Project-Financial-Feasibility.pdf");
    } catch (error) {
      console.error("Failed to export PDF", error);
    } finally {
      setIsExportingPdf(false);
    }
  };

  const selectedModel = MODEL_DATA[model];
  const selectedVariant = selectedModel;
  const selectedScenario = selectedVariant.scenarios[scenario];
  const selectedModelData = selectedScenario.occupancy[occupancy];
  const expectedOccupancy = selectedVariant.expectedOccupancy ?? EXPECTED_OCCUPANCY;

  const kpis = {
    revenueAt100: selectedScenario.revenueAt100,
    revenue: selectedModelData.revenue,
    netRevenue: selectedModelData.netRevenue,
    annualPerUnit: selectedModelData.annualPerUnit,
    monthlyPerUnit: selectedModelData.monthlyPerUnit,
  };

  const occupancyProgress = ((occupancy - 60) / 30) * 100;
  const selectedScenarioLabel = t.financial.scenarios[scenario];
  const modelLabel = t.financial[selectedModel.labelKey];

  return (
    <section
      ref={setCombinedRef}
      className={`rounded-t-3xl -mx-6 px-6 pt-8 pb-12 mt-2 relative ${isFullscreen ? "presentation-mode" : ""}`}
      style={{ backgroundColor: "#0f0f1a" }}
    >
      <div className="financial-actions flex flex-wrap items-center justify-center sm:justify-between gap-3 mb-6">
        <div className="flex flex-wrap gap-3">
          <motion.a
            href={MARKET_VALIDATION_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-xl px-4 py-2 text-sm font-semibold border"
            style={{ backgroundColor: "#1e1e2e", borderColor: "#2e2e3e", color: "#f0f0fa" }}
            whileHover={actionButtonMotion.whileHover}
            transition={actionButtonMotion.transition}
          >
            <span>{t.financial.marketValidation}</span>
            <motion.span whileHover={{ x: -2 }} transition={{ duration: 0.2, ease: "easeOut" }}>
              <ExternalLink size={15} />
            </motion.span>
          </motion.a>

          <motion.button
            type="button"
            onClick={exportToPdf}
            disabled={isExportingPdf}
            className="inline-flex items-center gap-2 rounded-xl px-4 py-2 text-sm font-semibold border disabled:opacity-70"
            style={{ backgroundColor: "#1e1e2e", borderColor: "#2e2e3e", color: "#f0f0fa" }}
            whileHover={actionButtonMotion.whileHover}
            transition={actionButtonMotion.transition}
          >
            <FileDown size={15} />
            <span>{isExportingPdf ? t.financial.exportingPdf : t.financial.exportPdf}</span>
          </motion.button>

          <motion.button
            type="button"
            onClick={toggleFullscreen}
            className="inline-flex items-center gap-2 rounded-xl px-4 py-2 text-sm font-semibold border"
            style={{ backgroundColor: "#1e1e2e", borderColor: "#2e2e3e", color: "#f0f0fa" }}
            whileHover={actionButtonMotion.whileHover}
            transition={actionButtonMotion.transition}
          >
            {isFullscreen ? <Minimize size={15} /> : <Expand size={15} />}
            <span>{isFullscreen ? t.financial.exitFullscreen : t.financial.fullscreen}</span>
          </motion.button>
        </div>
      </div>

      <div ref={exportContentRef}>
        <div className="rounded-2xl p-6 border mb-8" style={{ backgroundColor: "#171728", borderColor: "#2e2e3e" }}>
          <p className="text-xs font-bold mb-2 uppercase tracking-[0.18em]" style={{ color: "#60a5fa" }}>
            {t.financial.executiveSummaryTitle}
          </p>
          <h2 className="font-black text-2xl sm:text-3xl mb-3" style={{ color: "#f0f0fa" }}>
            {t.financial.financialStudyTitle}
          </h2>
          <p className="text-sm leading-relaxed max-w-5xl" style={{ color: "#c0c0d8" }}>
            {t.financial.executiveSummary}
          </p>
        </div>

        <div className="flex flex-col sm:flex-row flex-wrap gap-6 items-start sm:items-center justify-center mb-8">
          <div className="flex flex-col items-center gap-2">
            <p className="text-xs font-semibold" style={{ color: "#8b8ba7" }}>
              {t.financial.operatingModel}
            </p>
            <div className="flex gap-1 rounded-xl p-1" style={{ backgroundColor: "#1e1e2e" }}>
              {MODEL_OPTIONS.map((option) => (
                <button
                  key={option.key}
                  type="button"
                  onClick={() => setModel(option.key)}
                  className="min-w-0 max-w-[180px] px-3 py-2 sm:px-5 rounded-lg text-[11px] sm:text-sm font-bold leading-tight text-center transition-all duration-200"
                  style={{
                    backgroundColor: model === option.key ? "#60a5fa" : "transparent",
                    color: model === option.key ? "#0f0f1a" : "#8b8ba7",
                  }}
                >
                  {t.financial[option.labelKey]}
                </button>
              ))}
            </div>
          </div>

          <div className="flex flex-col items-center gap-2">
            <p className="text-xs font-semibold" style={{ color: "#8b8ba7" }}>
              {t.financial.scenarioPrice}
            </p>
            <div className="flex gap-1 rounded-xl p-1" style={{ backgroundColor: "#1e1e2e" }}>
              {SCENARIO_OPTIONS.map((option) => (
                <div key={option.key} className="relative">
                  <button
                    type="button"
                    onClick={() => setScenario(option.key)}
                    className="px-5 py-2 rounded-lg text-sm font-bold transition-all duration-200"
                    style={{
                      backgroundColor:
                        scenario === option.key
                          ? option.color
                          : "transparent",
                      color:
                        scenario === option.key
                          ? "#0f0f1a"
                          : option.key === RECOMMENDED_SCENARIO_KEY
                            ? "#fde68a"
                            : "#8b8ba7",
                      border:
                        scenario === option.key ? "1px solid rgba(255, 255, 255, 0.2)" : "1px solid transparent",
                      boxShadow:
                        scenario === option.key ? "0 10px 24px rgba(15, 23, 42, 0.18)" : "none",
                    }}
                  >
                    <span className="block">{t.financial.scenarios[option.key]}</span>
                    {option.key === RECOMMENDED_SCENARIO_KEY && (
                      <span
                        className="mt-1 inline-flex rounded-full px-2 py-0.5 text-[10px] font-semibold"
                        style={{
                          backgroundColor: scenario === option.key ? "rgba(15, 23, 42, 0.16)" : "rgba(251, 191, 36, 0.16)",
                          color: scenario === option.key ? "#0f172a" : "#fde68a",
                        }}
                      >
                        {t.financial.expectedScenario}
                      </span>
                    )}
                  </button>
                </div>
              ))}
            </div>
          </div>

          <div className="flex flex-col items-center gap-2 min-w-[240px]">
            <p className="text-xs font-semibold" style={{ color: "#8b8ba7" }}>
              {t.financial.occupancy}
            </p>
            <div className="w-full rounded-xl px-4 py-3 border" style={{ backgroundColor: "#1e1e2e", borderColor: "#2e2e3e" }}>
              <div className="text-center text-sm font-bold mb-3" style={{ color: "#60a5fa" }}>
                {formatPercent(occupancy)}%
              </div>
              <input
                type="range"
                min="60"
                max="90"
                step="10"
                value={occupancy}
                onChange={(event) => setOccupancy(Number(event.target.value))}
                className="occupancy-slider w-full h-2 rounded-full appearance-none cursor-pointer"
                style={{
                  background: `linear-gradient(to left, #60a5fa 0%, #60a5fa ${occupancyProgress}%, #2e2e3e ${occupancyProgress}%, #2e2e3e 100%)`,
                  accentColor: "#60a5fa",
                }}
              />
              <div className="flex flex-row-reverse justify-between mt-2 text-xs" style={{ color: "#8b8ba7" }}>
                {[...occupancyOptions].reverse().map((option) => (
                  <div key={option} className="flex min-w-[42px] flex-col items-center gap-1">
                    <span
                      className="rounded-full px-2 py-0.5 transition-all duration-200"
                      style={{
                        color:
                          option === expectedOccupancy
                            ? occupancy === option
                              ? "#dcfce7"
                              : "#86efac"
                            : "#8b8ba7",
                        backgroundColor:
                          option === expectedOccupancy
                            ? occupancy === option
                              ? "rgba(34, 197, 94, 0.2)"
                              : "rgba(34, 197, 94, 0.1)"
                            : "transparent",
                        border:
                          option === expectedOccupancy
                            ? `1px solid ${occupancy === option ? "rgba(134, 239, 172, 0.7)" : "rgba(74, 222, 128, 0.3)"}`
                            : "1px solid transparent",
                        boxShadow:
                          option === expectedOccupancy && occupancy === option
                            ? "0 6px 18px rgba(34, 197, 94, 0.12)"
                            : "none",
                      }}
                    >
                      {formatPercent(option)}%
                    </span>
                    {option === expectedOccupancy && (
                      <span
                        className="inline-flex rounded-full px-1.5 py-0.5 text-[9px] font-semibold leading-none"
                        style={{
                          backgroundColor: occupancy === option ? "rgba(34, 197, 94, 0.18)" : "rgba(34, 197, 94, 0.12)",
                          color: occupancy === option ? "#dcfce7" : "#86efac",
                        }}
                      >
                        {t.financial.expectedShort}
                      </span>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        <OpportunitiesChallenges
          selectedModel={selectedVariant}
          modelLabel={modelLabel}
          t={t}
        />

        <ScenarioSensitivity
          selectedModel={selectedVariant}
          activeScenario={scenario}
          activeOccupancy={occupancy}
          formatSAR={formatSAR}
          t={t}
        />

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-6 mb-6">
          <div className="lg:col-span-3 space-y-4">
            <KPICards
              kpis={kpis}
              formatSAR={formatSAR}
              formatPercent={formatPercent}
              occupancy={occupancy}
              animateCountersFromZero={animateCountersFromZero}
              modelLabel={modelLabel}
              t={t}
            />
          </div>
          <div className="lg:col-span-2 space-y-4">
            <FinancialDistribution
              kpis={kpis}
              formatSAR={formatSAR}
              occupancy={formatPercent(occupancy)}
              t={t}
            />
            <ScenarioContext
              selectedModel={selectedVariant}
              scenario={scenario}
              scenarioLabel={selectedScenarioLabel}
              occupancy={formatPercent(occupancy)}
              t={t}
            />
          </div>
        </div>
      </div>

      {isFullscreen && (
        <>
          <div className="fullscreen-fade-overlay" aria-hidden="true" />
          <motion.div
            className="fullscreen-scroll-indicator"
            aria-hidden="true"
            animate={{
              opacity: showFullscreenScrollHint ? 1 : 0,
              y: showFullscreenScrollHint ? 0 : 12,
            }}
            transition={{ duration: 0.22, ease: "easeOut" }}
          >
            <span>{t.financial.fullscreenScrollHint}</span>
            <motion.span
              animate={{ y: [0, 5, 0] }}
              transition={{ duration: 1.4, repeat: Number.POSITIVE_INFINITY, ease: "easeInOut" }}
            >
              <ChevronDown size={16} />
            </motion.span>
          </motion.div>
        </>
      )}
    </section>
  );
});

export default FinancialStudy;

function ScenarioSensitivity({ selectedModel, activeScenario, activeOccupancy, formatSAR, t }) {
  const maxRevenue = Math.max(
    ...scenarioOrder.flatMap((scenarioKey) =>
      occupancyOptions.map((occupancyRate) => selectedModel.scenarios[scenarioKey].occupancy[occupancyRate].revenue),
    ),
  );

  return (
    <div className="rounded-2xl border p-4 sm:p-6 mb-6" style={{ backgroundColor: "#17172a", borderColor: "#2e2e3e" }}>
      <div className="mb-5">
        <p className="text-xs font-semibold mb-2" style={{ color: "#8b8ba7" }}>
          {t.financial.occupancySensitivity}
        </p>
        <h3 className="text-lg font-black" style={{ color: "#f0f0fa" }}>
          {t.financial.sensitivityTitle}
        </h3>
        <p className="text-sm mt-2 max-w-3xl" style={{ color: "#a6a6c2" }}>
          {t.financial.sensitivitySubtitle}
        </p>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-4">
        {scenarioOrder.map((scenarioKey) => {
          const scenario = selectedModel.scenarios[scenarioKey];
          const tone = scenarioToneClasses[scenarioKey];
          const color = scenarioColors[scenarioKey];

          return (
            <div
              key={scenarioKey}
              className="rounded-2xl border p-4"
              style={{
                backgroundColor: tone.background,
                borderColor: activeScenario === scenarioKey ? color : tone.border,
                boxShadow: activeScenario === scenarioKey ? `0 18px 44px ${color}20` : "none",
              }}
            >
              <div className="flex items-center justify-between gap-3 mb-4">
                <h4 className="text-sm font-black" style={{ color }}>
                  {t.financial.scenarios[scenarioKey]}
                </h4>
                <span className="rounded-full px-2.5 py-1 text-[11px] font-bold" style={{ backgroundColor: "#111827", color }}>
                  SAR {formatSAR(scenario.revenueAt100)}
                </span>
              </div>

              <div className="space-y-3">
                {occupancyOptions.map((occupancyRate) => {
                  const row = scenario.occupancy[occupancyRate];
                  const width = `${Math.max((row.revenue / maxRevenue) * 100, 8)}%`;
                  const isActive = activeScenario === scenarioKey && activeOccupancy === occupancyRate;

                  return (
                    <div key={occupancyRate} className="rounded-xl p-3" style={{ backgroundColor: isActive ? "rgba(255,255,255,0.08)" : "rgba(15,15,26,0.38)" }}>
                      <div className="flex items-center justify-between gap-3 mb-2">
                        <span className="text-xs font-bold" style={{ color: "#f8fafc" }}>
                          {occupancyRate}%
                        </span>
                        <span className="text-xs font-black" style={{ color }}>
                          SAR {formatSAR(row.revenue)}
                        </span>
                      </div>
                      <div className="h-2 rounded-full overflow-hidden mb-2" style={{ backgroundColor: "rgba(148, 163, 184, 0.16)" }}>
                        <div className="h-full rounded-full" style={{ width, backgroundColor: color }} />
                      </div>
                      <div className="flex items-center justify-between gap-3">
                        <span className="text-[11px]" style={{ color: "#a6a6c2" }}>
                          {t.financial.revenuePerUnitAnalysis}
                        </span>
                        <span className="text-[11px] font-bold" style={{ color: "#e5e7eb" }}>
                          SAR {formatSAR(row.monthlyPerUnit)}
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
