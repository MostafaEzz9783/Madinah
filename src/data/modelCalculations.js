import { occupancyOptions } from "@/data/financialAssumptions";

const round = (value) => Math.round(value);

export function buildScenario({
  revenueAt100,
  unitCount,
  revenueByOccupancy,
  revenuePerUnitByOccupancy,
}) {
  const occupancy = occupancyOptions.reduce((rows, occupancyRate) => {
    const revenue = revenueByOccupancy[occupancyRate] ?? round(revenueAt100 * (occupancyRate / 100));
    const monthlyPerUnit =
      revenuePerUnitByOccupancy[occupancyRate] ?? round(revenue / unitCount / 12);

    rows[occupancyRate] = {
      revenue,
      netRevenue: revenue,
      annualPerUnit: round(monthlyPerUnit * 12),
      monthlyPerUnit,
    };

    return rows;
  }, {});

  return {
    revenueAt100,
    occupancy,
  };
}

export function buildModelScenarios({ unitCount, scenarios }) {
  return Object.entries(scenarios).reduce((modelScenarios, [scenarioKey, scenario]) => {
    modelScenarios[scenarioKey] = buildScenario({
      unitCount,
      revenueAt100: scenario.revenueAt100,
      revenueByOccupancy: scenario.revenueByOccupancy,
      revenuePerUnitByOccupancy: scenario.revenuePerUnitByOccupancy,
    });

    return modelScenarios;
  }, {});
}
