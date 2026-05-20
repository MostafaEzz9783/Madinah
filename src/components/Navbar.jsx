import { Globe, TrendingUp } from "lucide-react";
import { MARKET_VALIDATION_URL } from "@/data/projectData";

export default function Navbar({ t, onToggleLanguage }) {
  return (
    <header className="border-b sticky top-0 z-50 bg-white" style={{ borderColor: "#e5e7eb" }}>
      <div className="max-w-7xl mx-auto px-6 py-3 flex items-center justify-between gap-4">
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onToggleLanguage}
            className="flex items-center gap-1.5 text-sm px-3 py-1.5 rounded-lg border transition-colors hover:bg-gray-50"
            style={{ borderColor: "#e5e7eb", color: "#6b7280" }}
          >
            <Globe size={14} />
            <span>{t.nav.languageToggle}</span>
          </button>
          <a
            href={MARKET_VALIDATION_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 text-sm font-semibold px-3 py-1.5 rounded-lg border transition-colors hover:bg-gray-50"
            style={{ borderColor: "#e5e7eb", color: "#374151" }}
          >
            <TrendingUp size={14} />
            {t.nav.marketData}
          </a>
        </div>

        <div className="text-right">
          <p className="text-sm font-black leading-none" style={{ color: "#0f172a" }}>
            {t.nav.brandName}
          </p>
          <p className="text-[11px] font-semibold mt-1" style={{ color: "#60a5fa" }}>
            Executive Financial Feasibility
          </p>
        </div>
      </div>
    </header>
  );
}
