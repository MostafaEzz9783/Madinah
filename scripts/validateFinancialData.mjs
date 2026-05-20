const occupancyLevels = [60, 70, 80, 90];

const models = {
  ltr: {
    units: 6,
    rev100: { worst: 151200, base: 172800, best: 198000 },
    revenue: {
      worst: { 60: 90720, 70: 105840, 80: 120960, 90: 136080 },
      base: { 60: 103680, 70: 120960, 80: 138240, 90: 155520 },
      best: { 60: 118800, 70: 138600, 80: 158400, 90: 178200 },
    },
    monthlyPerUnit: {
      worst: { 60: 1260, 70: 1470, 80: 1680, 90: 1890 },
      base: { 60: 1440, 70: 1680, 80: 1920, 90: 2160 },
      best: { 60: 1650, 70: 1925, 80: 2200, 90: 2475 },
    },
  },
  str: {
    units: 6,
    rev100: { worst: 421200, base: 464400, best: 540000 },
    revenue: {
      worst: { 60: 252720, 70: 294840, 80: 336960, 90: 379080 },
      base: { 60: 278640, 70: 325080, 80: 371520, 90: 417960 },
      best: { 60: 324000, 70: 378000, 80: 432000, 90: 486000 },
    },
    monthlyPerUnit: {
      worst: { 60: 3510, 70: 4095, 80: 4680, 90: 5265 },
      base: { 60: 3870, 70: 4515, 80: 5160, 90: 5805 },
      best: { 60: 4500, 70: 5250, 80: 6000, 90: 6750 },
    },
  },
};

const mismatches = [];

for (const [modelKey, model] of Object.entries(models)) {
  for (const [scenarioKey, revenueAt100] of Object.entries(model.rev100)) {
    for (const occupancy of occupancyLevels) {
      const expectedRevenue = Math.round(revenueAt100 * (occupancy / 100));
      const actualRevenue = model.revenue[scenarioKey][occupancy];
      const expectedMonthlyPerUnit = Math.round(actualRevenue / model.units / 12);
      const actualMonthlyPerUnit = model.monthlyPerUnit[scenarioKey][occupancy];

      if (actualRevenue !== expectedRevenue) {
        mismatches.push(`${modelKey}.${scenarioKey}.${occupancy}.revenue expected ${expectedRevenue}, received ${actualRevenue}`);
      }

      if (actualMonthlyPerUnit !== expectedMonthlyPerUnit) {
        mismatches.push(`${modelKey}.${scenarioKey}.${occupancy}.monthlyPerUnit expected ${expectedMonthlyPerUnit}, received ${actualMonthlyPerUnit}`);
      }
    }
  }
}

if (mismatches.length > 0) {
  console.error(mismatches.join("\n"));
  process.exit(1);
}

console.log("Al Madinah financial data validated.");
