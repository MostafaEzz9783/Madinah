const CONTEXT_COLORS = {
  worst: "#f87171",
  base: "#fbbf24",
  best: "#34d399",
};

function formatNumber(value) {
  return new Intl.NumberFormat("en-US", {
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(Math.round(value));
}

function PricingBlock({ color, title, price, periodLabel }) {

  return (
    <div>
      <p className="text-xs font-bold" style={{ color: "#f0f0fa" }}>
        {title}
      </p>
      <p className="text-xs font-black" style={{ color }}>
        SAR {formatNumber(price)} {periodLabel}
      </p>
    </div>
  );
}

export default function ScenarioContext({ selectedModel, scenario, scenarioLabel, occupancy, t }) {
  const color = CONTEXT_COLORS[scenario];
  const modelUnitCount = selectedModel.unitCount;
  const pricing = selectedModel.pricing ?? [];
  const periodLabel = selectedModel.pricingPeriod === "day" ? t.financial.daySuffix : t.financial.monthSuffix;
  const language = t.meta.language;
  const contextDescription = selectedModel.contextDescription?.[language] ?? "";

  return (
    <div className="rounded-2xl p-6 border" style={{ backgroundColor: "#1a1a2e", borderColor: "#2e2e3e" }}>
      <h3 className="font-bold text-sm mb-3" style={{ color }}>
        {t.financial.studyContext}
      </h3>
      <p className="text-xs leading-relaxed mb-4" style={{ color: "#c0c0d8" }}>
        {contextDescription}
      </p>

      <div className="space-y-3">
        <div className="flex items-start gap-2">
          <span className="text-xs font-bold mt-0.5" style={{ color }}>
            *
          </span>
          <div>
            <p className="text-xs font-bold" style={{ color: "#f0f0fa" }}>
              {modelUnitCount} {t.financial.unitsWithinScenario} {scenarioLabel}
            </p>
            <p className="text-xs" style={{ color: "#8b8ba7" }}>
              {t.financial.annualOccupancyText} {occupancy}%.
            </p>
          </div>
        </div>

        <div className="space-y-3">
          <p className="text-xs font-bold" style={{ color: "#f0f0fa" }}>
            {t.financial.scenarioPricing}
          </p>
          {pricing.map((item) => (
            <div
              key={`${item.label[language]}-${item.units}`}
              className="flex items-start gap-2 rounded-xl px-3 py-2 transition-colors duration-200 hover:bg-white/5"
            >
              <span className="text-xs font-bold mt-0.5" style={{ color }}>
                *
              </span>
                <PricingBlock
                  color={color}
                  title={`${item.label[language]} (${item.units} ${t.financial.unitsWord})`}
                  price={item[scenario]}
                  periodLabel={periodLabel}
                />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
