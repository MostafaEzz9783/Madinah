import { motion } from "framer-motion";

export default function FinancialDistribution({ kpis, formatSAR, occupancy, t }) {
  const rows = [
    { label: t.financial.revenueAt100, value: formatSAR(kpis.revenueAt100), color: "#8b8ba7" },
    { label: `${t.financial.totalAnnualRevenue} (${occupancy}%)`, value: formatSAR(kpis.revenue), color: "#60a5fa" },
    { label: t.financial.annualRevenuePerUnit, value: formatSAR(kpis.annualPerUnit), color: "#a78bfa" },
    { label: t.financial.monthlyRevenuePerUnit, value: formatSAR(kpis.monthlyPerUnit), color: "#fbbf24" },
  ];

  return (
    <motion.div
      whileHover={{ scale: 1.02 }}
      transition={{ duration: 0.2, ease: "easeOut" }}
      className="rounded-2xl p-6 border"
      style={{ backgroundColor: "#1e1e2e", borderColor: "#2e2e3e", willChange: "transform" }}
    >
      <h3 className="font-bold text-sm mb-4" style={{ color: "#f0f0fa" }}>
        {t.financial.financialDistribution}
      </h3>

      <div className="space-y-3 mb-5">
        {rows.map((row) => (
          <div
            key={row.label}
            className="flex items-center justify-between gap-4 rounded-lg px-2 py-1.5 transition-colors duration-200 hover:bg-white/5"
          >
            <span className="text-xs" style={{ color: "#8b8ba7" }}>
              {row.label}
            </span>
            <span className="text-xs font-bold whitespace-nowrap" style={{ color: row.color }}>
              SAR {row.value}
            </span>
          </div>
        ))}
      </div>

      <div className="space-y-2">
        {rows.slice(1).map((row) => {
          const width = `${Math.max((Number(row.value.replace(/,/g, "")) / kpis.revenueAt100) * 100, 8)}%`;

          return (
            <div key={`${row.label}-bar`} className="h-2 rounded-full overflow-hidden" style={{ backgroundColor: "#252538" }}>
              <div className="h-full rounded-full" style={{ backgroundColor: row.color, width }} />
            </div>
          );
        })}
      </div>
    </motion.div>
  );
}
