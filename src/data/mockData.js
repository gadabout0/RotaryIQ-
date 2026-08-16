// ═══════════════════════════════════════════════════════════════════════════════
// COAL USAGE OPTIMIZATION DATASET
// ═══════════════════════════════════════════════════════════════════════════════

// ─── Coal Predictive & Operational Metric Cards ──────────────────────────────
export const metricsPreAlert = [
  {
    id: 'metallisation',
    label: 'Predicted DRI Metallisation',
    unit: '%',
    value: 75.8,
    target: 76.0,
    status: 'neutral', // text-only in State 1
    type: 'predictive',
    note: 'Below Guardrail 76%',
  },
  {
    id: 'scc',
    label: 'Specific Coal Cons. (SCC)',
    unit: 't/t',
    value: 0.95,
    target: 0.85,
    status: 'warning',
    type: 'operational',
    note: 'Above target',
  },
  {
    id: 'ore_feed',
    label: 'Iron Ore Feed Rate',
    unit: 't/h',
    value: 32.9,
    target: 36.5,
    status: 'warning',
    type: 'operational',
    note: 'Below target 36.5',
  },
  {
    id: 'rpm',
    label: 'Kiln Drive Speed',
    unit: 'RPM',
    value: 0.40,
    target: 0.35,
    status: 'warning',
    type: 'setpoint',
    note: 'Operator Set: High',
  },
];

export const metricsAccepted = [
  {
    id: 'metallisation',
    label: 'Predicted DRI Metallisation',
    unit: '%',
    value: 77.2,
    target: 76.0,
    status: 'success',
    type: 'predictive',
    note: 'Safe (Passes Guardrail)',
    changed: true,
  },
  {
    id: 'scc',
    label: 'Specific Coal Cons. (SCC)',
    unit: 't/t',
    value: 0.88,
    target: 0.85,
    status: 'success',
    type: 'operational',
    note: 'Optimized (-0.07)',
    changed: true,
  },
  {
    id: 'ore_feed',
    label: 'Iron Ore Feed Rate',
    unit: 't/h',
    value: 36.5,
    target: 36.5,
    status: 'success',
    type: 'operational',
    note: 'Target Reached',
    changed: true,
  },
  {
    id: 'rpm',
    label: 'Kiln Drive Speed',
    unit: 'RPM',
    value: 0.35,
    target: 0.35,
    status: 'success',
    type: 'setpoint',
    note: 'Capped at 0.35',
    changed: true,
  },
];

// ─── Coal Inventory & Proximate Analysis ─────────────────────────────────────
export const coalProximateAnalysis = [
  {
    id: 'coal_a',
    name: 'Coal A (Domestic G1)',
    type: 'Domestic Non-Coking',
    stock: 12400,
    blend: 50,
    vm: 24.0,
    ash: 28.0,
    moisture: 8.0,
    fc: 40.0,
    status: 'Optimal',
  },
  {
    id: 'coal_b',
    name: 'Coal B (Imported High-Cal)',
    type: 'Imported Bituminous',
    stock: 6800,
    blend: 30,
    vm: 32.0,
    ash: 12.0,
    moisture: 10.0,
    fc: 46.0,
    status: 'High Caloric',
  },
  {
    id: 'coal_c',
    name: 'Coal C (Domestic G2)',
    type: 'Domestic Low-Grade',
    stock: 4200,
    blend: 20,
    vm: 21.0,
    ash: 34.0,
    moisture: 7.0,
    fc: 38.0,
    status: 'Refill Advised',
  },
];

export const compositeCoalMix = {
  name: 'Composite Mix',
  stock: 23400,
  blend: 100,
  vm: 25.8,
  ash: 24.4,
  moisture: 8.4,
  fc: 41.4,
  targetVm: '24-28%',
  targetAsh: '< 25%',
};

// ─── Coal Feeder SCADA Streams ───────────────────────────────────────────────
export const feederScadaPreAlert = [
  {
    feeder: 'Injection Fines',
    setpoint: 6.85,
    actual: 6.82,
    deviation: '-0.4%',
    isDeviation: false,
    unit: 't/h',
    feedType: 'Pneumatic Injection',
  },
  {
    feeder: 'Coarse Coal',
    setpoint: 7.01,
    actual: 6.98,
    deviation: '-0.4%',
    isDeviation: false,
    unit: 't/h',
    feedType: 'Feed-end Scoop',
  },
  {
    feeder: 'Feed 1',
    setpoint: 4.50,
    actual: 4.48,
    deviation: '-0.4%',
    isDeviation: false,
    unit: 't/h',
    feedType: 'Main Feed Weighfeeder',
  },
  {
    feeder: 'Feed 2',
    setpoint: 2.99,
    actual: 3.42,
    deviation: '+14.4%',
    deviationLabel: '+14% Overfeeding',
    isDeviation: true,
    unit: 't/h',
    feedType: 'Auxiliary Weighfeeder',
  },
];

export const feederScadaAccepted = [
  {
    feeder: 'Injection Fines',
    setpoint: 6.85,
    actual: 6.84,
    deviation: '-0.1%',
    isDeviation: false,
    unit: 't/h',
    feedType: 'Pneumatic Injection',
  },
  {
    feeder: 'Coarse Coal',
    setpoint: 7.01,
    actual: 7.00,
    deviation: '-0.1%',
    isDeviation: false,
    unit: 't/h',
    feedType: 'Feed-end Scoop',
  },
  {
    feeder: 'Feed 1',
    setpoint: 4.50,
    actual: 4.49,
    deviation: '-0.2%',
    isDeviation: false,
    unit: 't/h',
    feedType: 'Main Feed Weighfeeder',
  },
  {
    feeder: 'Feed 2',
    setpoint: 2.99,
    actual: 3.01,
    deviation: '+0.7%',
    deviationLabel: 'Calibrated',
    isDeviation: false,
    unit: 't/h',
    feedType: 'Auxiliary Weighfeeder',
  },
];

// ─── Coal Historical Trend Chart Data (24h + 2h prediction) ─────────────────
const generateChartData = (accepted = false) => {
  const data = [];
  for (let i = -24; i <= 0; i++) {
    const hour = i + 24;
    const timeLabel = `${String(hour).padStart(2, '0')}:00`;
    data.push({
      time: timeLabel,
      feedRate: Number((32 + Math.sin(i * 0.3) * 2.5 + ((i % 3) * 0.4)).toFixed(1)),
      rpm: Number((0.38 + Math.sin(i * 0.2) * 0.02 + 0.01).toFixed(2)),
      feedRatePredLow: null,
      feedRatePredHigh: null,
      rpmPredLow: null,
      rpmPredHigh: null,
      isPrediction: false,
    });
  }

  const baseFeed = accepted ? 36.5 : 32.9;
  const baseRpm = accepted ? 0.35 : 0.40;

  for (let i = 1; i <= 4; i++) {
    const mins = i * 30;
    const timeLabel = `+${mins}m`;
    const feedVar = Number((i * 0.4).toFixed(1));
    const rpmVar = Number((i * 0.005).toFixed(3));
    data.push({
      time: timeLabel,
      feedRate: null,
      rpm: null,
      feedRatePred: baseFeed,
      feedRatePredLow: Number((baseFeed - feedVar).toFixed(1)),
      feedRatePredHigh: Number((baseFeed + feedVar).toFixed(1)),
      rpmPred: baseRpm,
      rpmPredLow: Number((baseRpm - rpmVar).toFixed(3)),
      rpmPredHigh: Number((baseRpm + rpmVar).toFixed(3)),
      isPrediction: true,
    });
  }

  return data;
};

export const chartDataPreAlert = generateChartData(false);
export const chartDataAccepted = generateChartData(true);

export const rootCause =
  'High Kiln Drive Speed (0.40 RPM) & Low Ore Feed Rate (32.9 t/h) are reducing bed retention time and driving specific coal consumption to 0.95 t/t, causing predicted DRI metallisation to slip below the 76.0% guardrail.';

export const recommendations = [
  { step: 1, action: 'Cap Kiln Drive Speed to 0.35 RPM', icon: 'gauge', param: 'Drive Speed', target: '0.35 RPM' },
  { step: 2, action: 'Increase Iron Ore Feed to 36.5 t/h', icon: 'trending-up', param: 'Ore Feed Rate', target: '36.5 t/h' },
];

export const financialSummary = {
  baseCoalPrice: 6000, // ₹/t
  hourlyCoalSavedTon: 1.17, // t/h
  hourlyCostSavingsInr: 7020, // ₹/hr
  sccReduction: '0.07 t/t (0.95 → 0.88)',
  metallisationImprovement: '+1.4% (75.8% → 77.2%)',
};

export const hourlyCostTrajectory = [
  { hour: 'H+1', noActionCost: 128250, optimizedCost: 121230, savings: 7020, coalWasted: 1.17 },
  { hour: 'H+2', noActionCost: 128250, optimizedCost: 121230, savings: 7020, coalWasted: 1.17 },
  { hour: 'H+3', noActionCost: 129100, optimizedCost: 121230, savings: 7870, coalWasted: 1.31 },
  { hour: 'H+4', noActionCost: 129600, optimizedCost: 121230, savings: 8370, coalWasted: 1.39 },
  { hour: 'H+5', noActionCost: 130200, optimizedCost: 121230, savings: 8970, coalWasted: 1.49 },
  { hour: 'H+6', noActionCost: 131400, optimizedCost: 121230, savings: 10170, coalWasted: 1.69 },
  { hour: 'H+7', noActionCost: 132000, optimizedCost: 121230, savings: 10770, coalWasted: 1.79 },
  { hour: 'H+8', noActionCost: 132800, optimizedCost: 121230, savings: 11570, coalWasted: 1.93 },
  { hour: 'H+9', noActionCost: 133500, optimizedCost: 121230, savings: 12270, coalWasted: 2.04 },
  { hour: 'H+10', noActionCost: 134100, optimizedCost: 121230, savings: 12870, coalWasted: 2.14 },
  { hour: 'H+11', noActionCost: 134900, optimizedCost: 121230, savings: 13670, coalWasted: 2.28 },
  { hour: 'H+12', noActionCost: 135600, optimizedCost: 121230, savings: 14370, coalWasted: 2.39 },
];

export const noActionPenalties = [
  {
    title: 'DRI Quality Degradation & SMS Penalties',
    description: 'Metallisation remains suppressed at 75.8% (below 76.0% minimum spec). Downstream Steel Melting Shop (SMS) incurs higher electrical power consumption in induction furnaces and excess slag generation.',
    severity: 'High Risk',
    metric: 'Sub-Spec Sponge Iron (< 76% Fe Met)',
  },
  {
    title: 'Direct Fuel Inefficiency Waste',
    description: 'Over-speeding kiln at 0.40 RPM with auxiliary overfeeding wastes ~1.17 t/h of coal, eroding plant margins by ₹7,020 every hour.',
    severity: 'Direct Loss',
    metric: '₹7,020 / hr wasted fuel cost',
  },
  {
    title: 'Kiln Thermal Imbalance & Accretion Ring Build-up',
    description: 'High specific coal consumption (0.95 t/t) without adequate ore burden creates local hot zones (1050°C+), accelerating low-melting ash fusion and refractory accretion rings.',
    severity: 'Operational Risk',
    metric: 'Increased Ringing & Campaign Stoppage Risk',
  },
];


// ═══════════════════════════════════════════════════════════════════════════════
// IRON ORE USAGE OPTIMIZATION DATASET
// ═══════════════════════════════════════════════════════════════════════════════

export const oreMetricsPreAlert = [
  {
    id: 'soc',
    label: 'Specific Ore Consumption (SOC)',
    unit: 't/t DRI',
    value: 1.41,
    target: 1.35,
    targetLabel: 'P25 Target: 1.35 t/t',
    status: 'warning',
    note: '+0.06 t/t Excess Ore',
  },
  {
    id: 'efficiency_gap',
    label: 'Real-time Ore Efficiency Gap',
    unit: '/ hr',
    value: '₹6,739',
    target: '₹0',
    targetLabel: 'Zero Loss vs Target',
    status: 'alert',
    note: 'Hourly Yield Loss',
  },
  {
    id: 'fe_recovery',
    label: 'Fe Recovery Yield',
    unit: '%',
    value: 88.2,
    target: 91.5,
    targetLabel: 'Target: ≥ 91.5%',
    status: 'warning',
    note: 'Below Target 91.5%',
  },
  {
    id: 'ore_feed_rate',
    label: 'Ore Feed Rate',
    unit: 't/h',
    value: 32.9,
    target: 36.5,
    targetLabel: 'Target: 36.5 t/h',
    status: 'warning',
    note: 'Under-utilized',
  },
  {
    id: 'ore_coal_ratio',
    label: 'Ore-to-Coal Ratio',
    unit: 'ratio',
    value: '1 : 0.69',
    target: '1 : 0.66',
    targetLabel: 'Target: 1 : 0.66',
    status: 'warning',
    note: 'Excess Coal Ratio',
  },
  {
    id: 'discharge_fines',
    label: 'Cooler Discharge Fines (<5mm)',
    unit: '%',
    value: 16.2,
    target: 14.0,
    targetLabel: 'Max Guardrail: ≤ 14.0%',
    status: 'alert',
    note: 'BREACHES GUARDRAIL (16.2%)',
  },
];

export const oreMetricsAccepted = [
  {
    id: 'soc',
    label: 'Specific Ore Consumption (SOC)',
    unit: 't/t DRI',
    value: 1.35,
    target: 1.35,
    targetLabel: 'P25 Target: 1.35 t/t',
    status: 'success',
    note: 'P25 Target Reached',
    changed: true,
  },
  {
    id: 'efficiency_gap',
    label: 'Real-time Ore Efficiency Gap',
    unit: '/ hr',
    value: '₹6,739 Saved',
    target: '₹0',
    targetLabel: 'Zero Loss',
    status: 'success',
    note: 'Recovered Hourly',
    changed: true,
  },
  {
    id: 'fe_recovery',
    label: 'Fe Recovery Yield',
    unit: '%',
    value: 91.8,
    target: 91.5,
    targetLabel: 'Target: ≥ 91.5%',
    status: 'success',
    note: 'Passes Target (+3.6%)',
    changed: true,
  },
  {
    id: 'ore_feed_rate',
    label: 'Ore Feed Rate',
    unit: 't/h',
    value: 36.5,
    target: 36.5,
    targetLabel: 'Target: 36.5 t/h',
    status: 'success',
    note: 'Optimal Throughput',
    changed: true,
  },
  {
    id: 'ore_coal_ratio',
    label: 'Ore-to-Coal Ratio',
    unit: 'ratio',
    value: '1 : 0.65',
    target: '1 : 0.66',
    targetLabel: 'Target: 1 : 0.66',
    status: 'success',
    note: 'Balanced Bed Burden',
    changed: true,
  },
  {
    id: 'discharge_fines',
    label: 'Cooler Discharge Fines (<5mm)',
    unit: '%',
    value: 11.8,
    target: 14.0,
    targetLabel: 'Max Guardrail: ≤ 14.0%',
    status: 'success',
    note: 'PASSES GUARDRAIL (11.8%)',
    changed: true,
  },
];

export const oreInventoryMatrix = [
  {
    id: 'ore_a',
    name: 'Ore A (High-Grade CLO 5-18mm)',
    type: 'Calibrated Lump Ore',
    stock: 18500,
    fe: 64.8,
    sio2: 2.4,
    al2o3: 2.1,
    strengthIndex: 'TI 82%',
    blend: 50,
    optBlend: 40,
    status: 'Optimal Grade',
  },
  {
    id: 'ore_b',
    name: 'Ore B (Medium-Grade Lump)',
    type: 'Domestic Friable Lump',
    stock: 9200,
    fe: 63.2,
    sio2: 3.8,
    al2o3: 2.9,
    strengthIndex: 'TI 76%',
    blend: 20,
    optBlend: 15,
    status: 'Decrepitation Risk',
  },
  {
    id: 'ore_c',
    name: 'Ore C (Iron Ore Pellets)',
    type: 'Fired Fluxed Pellets',
    stock: 14000,
    fe: 65.5,
    sio2: 1.8,
    al2o3: 1.5,
    strengthIndex: 'CCS 240 kg',
    blend: 30,
    optBlend: 45,
    status: 'Premium Reducibility',
  },
];

export const compositeOreFeedAverage = {
  name: 'Composite Feed Average',
  stock: 41700,
  fe: 64.7,
  sio2: 2.50,
  al2o3: 2.08,
  strengthIndex: 'TI 79.8% / CCS 240kg',
  blend: 100,
};

export const oreFeederTelemetryPreAlert = [
  {
    equipment: 'Main Ore Weigh Feeder (WF-01)',
    setpoint: 32.9,
    actual: 32.8,
    deviation: '-0.3%',
    unit: 't/h',
    status: 'NORMAL',
    note: 'Controlled Feed Rate',
    isAlert: false,
  },
  {
    equipment: 'Ore Screen Bypass Fines (<5mm)',
    setpoint: 0.0,
    actual: 8.4,
    deviation: '+3.4% > 5% Threshold',
    unit: '% fraction',
    status: 'ELEVATED',
    note: 'Screen Mesh Wear / Blinding Detected',
    isAlert: true,
  },
  {
    equipment: 'Pellet Proportion Feeder (WF-02)',
    setpoint: 9.87,
    actual: 9.85,
    deviation: '-0.2%',
    unit: 't/h (30% blend)',
    status: 'NORMAL',
    note: 'Blend Target: 30%',
    isAlert: false,
  },
  {
    equipment: 'Lump Ore Feeder (WF-03)',
    setpoint: 23.03,
    actual: 22.95,
    deviation: '-0.3%',
    unit: 't/h (70% blend)',
    status: 'NORMAL',
    note: 'Blend Target: 70%',
    isAlert: false,
  },
];

export const oreFeederTelemetryAccepted = [
  {
    equipment: 'Main Ore Weigh Feeder (WF-01)',
    setpoint: 36.5,
    actual: 36.5,
    deviation: '0.0%',
    unit: 't/h',
    status: 'OPTIMAL',
    note: 'Target 36.5 t/h Ramped',
    isAlert: false,
  },
  {
    equipment: 'Ore Screen Bypass Fines (<5mm)',
    setpoint: 0.0,
    actual: 3.8,
    deviation: 'Normal (<5%)',
    unit: '% fraction',
    status: 'NORMAL',
    note: 'Bypass Under Threshold',
    isAlert: false,
  },
  {
    equipment: 'Pellet Proportion Feeder (WF-02)',
    setpoint: 16.42,
    actual: 16.42,
    deviation: '0.0%',
    unit: 't/h (45% blend)',
    status: 'OPTIMAL',
    note: 'Blend Target: 45% (Ramped)',
    isAlert: false,
  },
  {
    equipment: 'Lump Ore Feeder (WF-03)',
    setpoint: 20.08,
    actual: 20.08,
    deviation: '0.0%',
    unit: 't/h (55% blend)',
    status: 'OPTIMAL',
    note: 'Blend Target: 55% (Optimized)',
    isAlert: false,
  },
];

const generateOreChartData = (accepted = false) => {
  const data = [];
  for (let i = -24; i <= 0; i++) {
    const hour = i + 24;
    const timeLabel = `${String(hour).padStart(2, '0')}:00`;
    data.push({
      time: timeLabel,
      oreFeed: Number((32.5 + Math.sin(i * 0.25) * 1.8 + ((i % 4) * 0.3)).toFixed(1)),
      feRecovery: Number((88.0 + Math.sin(i * 0.3) * 1.2 + 0.2).toFixed(1)),
      fines: Number((16.0 + Math.sin(i * 0.2) * 0.8 + ((i % 3) * 0.2)).toFixed(1)),
      isPrediction: false,
    });
  }

  const targetOre = accepted ? 36.5 : 32.9;
  const targetFe = accepted ? 91.8 : 88.2;
  const targetFines = accepted ? 11.8 : 16.2;

  for (let i = 1; i <= 4; i++) {
    const mins = i * 30;
    const timeLabel = `+${mins}m`;
    data.push({
      time: timeLabel,
      oreFeed: null,
      feRecovery: null,
      fines: null,
      oreFeedPred: targetOre,
      feRecoveryPred: targetFe,
      finesPred: targetFines,
      isPrediction: true,
    });
  }

  return data;
};

export const oreChartDataPreAlert = generateOreChartData(false);
export const oreChartDataAccepted = generateOreChartData(true);

export const oreRootCause = [
  'High percentage of Medium-Grade Domestic Lump (Ore B at 20%) with low Tumbler Index (76%) is undergoing severe thermal decrepitation inside the 800°C–950°C pre-heating zone, generating excessive unreduced fines.',
  'Ore-to-Coal ratio is mismatched at 1 : 0.69 (vs 1 : 0.66 target), causing inadequate bed permeability, higher gas velocity, and excess Fe dust carryover to the Waste Heat Recovery Boiler (WHRPP).',
];

export const oreRecommendations = [
  {
    step: 1,
    action: 'Increase Pellet blend proportion from 30% to 45% (replaces 15% Ore B)',
    icon: 'circle',
    param: 'Pellet Proportion',
    target: '45% (+15%)',
  },
  {
    step: 2,
    action: 'Ramp total iron ore throughput to 36.5 t/h',
    icon: 'trending-up',
    param: 'Ore Feed Rate',
    target: '36.5 t/h (+3.6 t/h)',
  },
  {
    step: 3,
    action: 'Adjust Ore-to-Coal feeder ratio to 1 : 0.65',
    icon: 'scale',
    param: 'Ore-to-Coal Ratio',
    target: '1 : 0.65 (Balanced)',
  },
];

export const oreFinancialSummary = {
  baseOrePrice: 4800, // ₹/t
  hourlyOreSavedTon: 1.40, // t/h
  hourlyCostSavingsInr: 6739, // ₹/hr
  socReduction: '0.06 t/t (1.41 → 1.35 t/t)',
  feRecoveryImprovement: '+3.6% (88.2% → 91.8%)',
  finesReduction: '-4.4% (16.2% → 11.8%)',
};

export const oreHourlyCostTrajectory = [
  { hour: 'H+1', noActionLoss: 6739, optimizedSavings: 6739, cumulativeSavings: 6739 },
  { hour: 'H+2', noActionLoss: 6739, optimizedSavings: 6739, cumulativeSavings: 13478 },
  { hour: 'H+3', noActionLoss: 7120, optimizedSavings: 6739, cumulativeSavings: 20217 },
  { hour: 'H+4', noActionLoss: 7450, optimizedSavings: 6739, cumulativeSavings: 26956 },
  { hour: 'H+5', noActionLoss: 7800, optimizedSavings: 6739, cumulativeSavings: 33695 },
  { hour: 'H+6', noActionLoss: 8200, optimizedSavings: 6739, cumulativeSavings: 40434 },
  { hour: 'H+7', noActionLoss: 8650, optimizedSavings: 6739, cumulativeSavings: 47173 },
  { hour: 'H+8', noActionLoss: 9100, optimizedSavings: 6739, cumulativeSavings: 53912 },
  { hour: 'H+9', noActionLoss: 9550, optimizedSavings: 6739, cumulativeSavings: 60651 },
  { hour: 'H+10', noActionLoss: 10020, optimizedSavings: 6739, cumulativeSavings: 67390 },
  { hour: 'H+11', noActionLoss: 10500, optimizedSavings: 6739, cumulativeSavings: 74129 },
  { hour: 'H+12', noActionLoss: 11000, optimizedSavings: 6739, cumulativeSavings: 80868 },
];

export const oreNoActionPenalties = [
  {
    title: 'Thermal Decrepitation & Severe Dusting',
    description: 'Friable Lump (Ore B with 76% Tumbler Index) fractures under thermal shock at 860°C, producing 16.2% discharge fines. Unrecovered Fe fines are lost to non-magnetic char or carried to bag filters.',
    severity: 'High Yield Loss',
    metric: '16.2% Discharge Fines (Guardrail: ≤14.0%)',
  },
  {
    title: 'Real-time Raw Material Cost Erosion',
    description: 'Operating at 1.41 t/t Specific Ore Consumption (vs 1.35 t/t benchmark) bleeds 1.40 t/h of iron ore, causing ₹6,739 every hour in avoidable raw material expenditure.',
    severity: 'Direct Loss',
    metric: '₹6,739 / hr avoidable ore cost',
  },
  {
    title: 'WHRPP Boiler Choking & Gas Velocity Drag',
    description: 'Over-carbonized 1:0.69 ore-to-coal ratio accelerates gas velocity, carrying abrasive 0.5-2mm ore dust into waste heat recovery boiler tubes, risking tube erosion and forced downtime.',
    severity: 'Operational Hazard',
    metric: 'Increased WHRPP Tube Fouling & Erosion Risk',
  },
];


// ═══════════════════════════════════════════════════════════════════════════════
// DRI QUALITY & THROUGHPUT OPTIMIZATION DATASET (PROMPT 1, 2, 3, 4)
// ═══════════════════════════════════════════════════════════════════════════════

// ─── Top KPI Metric Hero Cards (Prompt 1) ─────────────────────────────────────
export const qualityMetricsPreAlert = [
  {
    id: 'dri_production',
    label: 'Hourly DRI Production',
    unit: 't/h',
    value: 23.4,
    target: 27.0,
    targetLabel: 'Target: ≥ 27.0 t/h (Stretch 28.5)',
    status: 'warning',
    note: 'Throughput Deficit (-3.6 t/h)',
  },
  {
    id: 'metallisation',
    label: 'Product Metallisation (% Fe_met / Fe_total)',
    unit: '%',
    value: 77.9,
    target: 80.0,
    targetLabel: 'SMS Grade A: ≥ 80.0% (Guardrail ≥76%)',
    status: 'warning',
    note: 'Below Grade A (77.9%)',
  },
  {
    id: 'total_fe',
    label: 'Total Iron (Fe_total)',
    unit: '%',
    value: 88.5,
    target: 90.0,
    targetLabel: 'Target: ≥ 90.0%',
    status: 'warning',
    note: 'Below Target 90.0%',
  },
  {
    id: 'metallic_fe',
    label: 'Metallic Iron (Fe_met)',
    unit: '%',
    value: 68.9,
    target: 72.0,
    targetLabel: 'Target: ≥ 72.0%',
    status: 'warning',
    note: 'Low Free Metallic Fe',
  },
  {
    id: 'carbon_content',
    label: 'Carbon Content in DRI',
    unit: '%',
    value: 0.18,
    target: 0.20,
    targetLabel: 'Target: 0.20% - 0.25%',
    status: 'warning',
    note: 'Slightly Under-carburized',
  },
  {
    id: 'daily_gap',
    label: 'Daily Throughput Gap',
    unit: 'TPD',
    value: '-86.4',
    target: '0',
    targetLabel: 'Nameplate: 650 TPD',
    status: 'alert',
    note: '563.6 TPD actual vs 650 TPD',
  },
];

export const qualityMetricsAccepted = [
  {
    id: 'dri_production',
    label: 'Hourly DRI Production',
    unit: 't/h',
    value: 27.2,
    target: 27.0,
    targetLabel: 'Target: ≥ 27.0 t/h',
    status: 'success',
    note: 'Target Reached (+3.8 t/h)',
    changed: true,
  },
  {
    id: 'metallisation',
    label: 'Product Metallisation (% Fe_met / Fe_total)',
    unit: '%',
    value: 80.6,
    target: 80.0,
    targetLabel: 'SMS Grade A: ≥ 80.0%',
    status: 'success',
    note: 'SMS Grade A Achieved',
    changed: true,
  },
  {
    id: 'total_fe',
    label: 'Total Iron (Fe_total)',
    unit: '%',
    value: 90.4,
    target: 90.0,
    targetLabel: 'Target: ≥ 90.0%',
    status: 'success',
    note: 'Passes Target',
    changed: true,
  },
  {
    id: 'metallic_fe',
    label: 'Metallic Iron (Fe_met)',
    unit: '%',
    value: 72.4,
    target: 72.0,
    targetLabel: 'Target: ≥ 72.0%',
    status: 'success',
    note: 'Optimal Metallic Fe',
    changed: true,
  },
  {
    id: 'carbon_content',
    label: 'Carbon Content in DRI',
    unit: '%',
    value: 0.22,
    target: 0.20,
    targetLabel: 'Target: 0.20% - 0.25%',
    status: 'success',
    note: 'Optimal Carburization',
    changed: true,
  },
  {
    id: 'daily_gap',
    label: 'Daily Throughput Gap',
    unit: 'TPD',
    value: '+2.8',
    target: '0',
    targetLabel: 'Nameplate: 650 TPD',
    status: 'success',
    note: '652.8 TPD Surplus Output',
    changed: true,
  },
];

// ─── Kiln Shell & Bed Temperature Profile Matrix (Prompt 2) ───────────────────
export const thermalProfileMatrix = [
  {
    sensor: 'Feed Inlet Zone (TC-01)',
    currentTemp: 650,
    targetRange: '600°C – 700°C',
    status: 'Normal',
    heatTransfer: 'Counter-current Gas Pre-heat',
    isAlert: false,
  },
  {
    sensor: 'Pre-Heating Zone (TC-02 / TC-03)',
    currentTemp: 860,
    targetRange: '850°C – 900°C',
    status: 'Normal',
    heatTransfer: 'Volatile Release & Bed Ignition',
    isAlert: false,
  },
  {
    sensor: 'Peak Reduction Zone (TC-04 / TC-05)',
    currentTemp: 980,
    targetRange: '1020°C – 1060°C',
    status: 'Low Temp Alert',
    heatTransfer: 'Endothermic Solid-State Reduction (40°C Cold)',
    isAlert: true,
  },
  {
    sensor: 'Discharge / Cooling Zone (TC-06)',
    currentTemp: 990,
    targetRange: '980°C – 1020°C',
    status: 'Normal',
    heatTransfer: 'Rotary Cooler Indirect Heat Exchange',
    isAlert: false,
  },
];

// ─── DRI Product Quality Grades & Lab Telemetry (Prompt 2) ───────────────────
export const driQualityGradesPreAlert = [
  {
    grade: 'Grade A DRI (Met ≥ 80.0%)',
    spec: 'Premium SMS Electric Arc & Induction Melting',
    share: 62,
    targetShare: '≥ 85%',
    status: 'Below Target',
    isWarning: true,
  },
  {
    grade: 'Grade B DRI (Met 76.0% – 79.9%)',
    spec: 'Standard Foundry & Dilution Melt Charge',
    share: 34,
    targetShare: '≤ 13%',
    status: 'Excessive Share',
    isWarning: false,
  },
  {
    grade: 'Off-Grade / Reoxidized (Met < 76.0%)',
    spec: 'Sub-spec sponge iron requiring re-processing',
    share: 4,
    targetShare: '< 2%',
    status: 'Warning Flag (>2%)',
    isWarning: true,
  },
];

export const driQualityGradesAccepted = [
  {
    grade: 'Grade A DRI (Met ≥ 80.0%)',
    spec: 'Premium SMS Electric Arc & Induction Melting',
    share: 88,
    targetShare: '≥ 85%',
    status: 'Optimal (88%)',
    isWarning: false,
  },
  {
    grade: 'Grade B DRI (Met 76.0% – 79.9%)',
    spec: 'Standard Foundry & Dilution Melt Charge',
    share: 11,
    targetShare: '≤ 13%',
    status: 'Controlled',
    isWarning: false,
  },
  {
    grade: 'Off-Grade / Reoxidized (Met < 76.0%)',
    spec: 'Sub-spec sponge iron requiring re-processing',
    share: 1,
    targetShare: '< 2%',
    status: 'Within Spec (<2%)',
    isWarning: false,
  },
];

// ─── DRI Quality Historical Trend Chart Data (24h + 2h forecast) ────────────
const generateQualityChartData = (accepted = false) => {
  const data = [];
  for (let i = -24; i <= 0; i++) {
    const hour = i + 24;
    const timeLabel = `${String(hour).padStart(2, '0')}:00`;
    data.push({
      time: timeLabel,
      production: Number((23.2 + Math.sin(i * 0.3) * 0.8 + ((i % 3) * 0.2)).toFixed(1)),
      metallisation: Number((77.8 + Math.sin(i * 0.2) * 0.7 + ((i % 4) * 0.1)).toFixed(1)),
      peakTemp: Number((980 + Math.sin(i * 0.25) * 10).toFixed(0)),
      isPrediction: false,
    });
  }

  const targetProd = accepted ? 27.2 : 23.4;
  const targetMet = accepted ? 80.6 : 77.9;
  const targetTemp = accepted ? 1035 : 980;

  for (let i = 1; i <= 4; i++) {
    const mins = i * 30;
    const timeLabel = `+${mins}m`;
    data.push({
      time: timeLabel,
      production: null,
      metallisation: null,
      peakTemp: null,
      productionPred: targetProd,
      metallisationPred: targetMet,
      peakTempPred: targetTemp,
      isPrediction: true,
    });
  }

  return data;
};

export const qualityChartDataPreAlert = generateQualityChartData(false);
export const qualityChartDataAccepted = generateQualityChartData(true);

// ─── DRI Quality Root Cause & AI Recommendations (Prompt 4) ──────────────────
export const qualityRootCause = [
  'Reduction Zone Peak Temperature is running cold at 980°C (40°C below optimal 1020°C–1060°C envelope), slowing endothermic wüstite (FeO) reduction to metallic iron.',
  'Low air injection pressure at Shell Air Fan 4 (SAF-4 at 62% damper) is causing incomplete CO combustion in the kiln freeboard, leading to lower radiant heat transfer to the ore bed.',
];

export const qualityRecommendations = [
  {
    step: 1,
    action: 'Increase Shell Air Fan 4 (SAF-4) damper by +12% to boost freeboard heat transfer',
    icon: 'wind',
    param: 'SAF-4 Damper',
    target: '74% (+12%)',
  },
  {
    step: 2,
    action: 'Raise Peak Reduction Zone temperature setpoint to 1035°C',
    icon: 'thermometer',
    param: 'Peak Zone Temp',
    target: '1035°C (+55°C)',
  },
  {
    step: 3,
    action: 'Ramp Iron Ore Feeder to 37.0 t/h while holding Kiln RPM at 0.35',
    icon: 'trending-up',
    param: 'Ore Throughput',
    target: '37.0 t/h (Balanced RPM)',
  },
];

// ─── DRI Financial & Revenue Analytics ──────────────────────────────────────
export const qualityFinancialSummary = {
  baseDriPrice: 28500, // ₹/t
  dailyRevenueUpliftInr: 108300, // ₹/day (from 23.4 -> 27.2 t/h + Grade A premium)
  additionalDailyDriTon: 91.2, // TPD surplus vs baseline run-rate
  gradeAPremiumRealization: '₹400 / t DRI (Met ≥ 80%)',
  smsPowerSaving: '25 kWh / t liquid steel melted in SMS',
};

export const qualityHourlyRevenueTrajectory = [
  { hour: 'H+1', baselineRevenue: 666900, optimizedRevenue: 775200, hourlyUplift: 108300, gradeAPercent: 88 },
  { hour: 'H+2', baselineRevenue: 666900, optimizedRevenue: 775200, hourlyUplift: 108300, gradeAPercent: 88 },
  { hour: 'H+3', baselineRevenue: 666900, optimizedRevenue: 775200, hourlyUplift: 108300, gradeAPercent: 88 },
  { hour: 'H+4', baselineRevenue: 666900, optimizedRevenue: 775200, hourlyUplift: 108300, gradeAPercent: 88 },
  { hour: 'H+5', baselineRevenue: 666900, optimizedRevenue: 775200, hourlyUplift: 108300, gradeAPercent: 88 },
  { hour: 'H+6', baselineRevenue: 666900, optimizedRevenue: 775200, hourlyUplift: 108300, gradeAPercent: 88 },
  { hour: 'H+7', baselineRevenue: 666900, optimizedRevenue: 775200, hourlyUplift: 108300, gradeAPercent: 88 },
  { hour: 'H+8', baselineRevenue: 666900, optimizedRevenue: 775200, hourlyUplift: 108300, gradeAPercent: 88 },
  { hour: 'H+9', baselineRevenue: 666900, optimizedRevenue: 775200, hourlyUplift: 108300, gradeAPercent: 88 },
  { hour: 'H+10', baselineRevenue: 666900, optimizedRevenue: 775200, hourlyUplift: 108300, gradeAPercent: 88 },
  { hour: 'H+11', baselineRevenue: 666900, optimizedRevenue: 775200, hourlyUplift: 108300, gradeAPercent: 88 },
  { hour: 'H+12', baselineRevenue: 666900, optimizedRevenue: 775200, hourlyUplift: 108300, gradeAPercent: 88 },
];

export const qualityNoActionPenalties = [
  {
    title: 'Cold Reduction Zone Solid-State Sluggishness',
    description: 'Operating at 980°C peak temperature starves the endothermic Boudouard reaction (C + CO2 ⇌ 2CO), keeping free CO partial pressure sub-optimal and capping metallisation at 77.9%.',
    severity: 'Quality Cap',
    metric: 'Sub-80% Metallisation (Grade B Discount)',
  },
  {
    title: 'Capacity Underutilization vs 650 TPD Nameplate',
    description: 'Throughput stagnation at 23.4 t/h leaves 86.4 Tonnes/day of unproduced sponge iron on the table, leaking ₹1,08,300/day in gross margin uplift.',
    severity: 'Volume Loss',
    metric: '-86.4 TPD Output Deficit',
  },
  {
    title: 'Downstream SMS Induction Furnace Energy Penalty',
    description: 'Charging 77.9% Met DRI into SMS-1 induction furnaces requires +25 kWh/t extra electrical energy to reduce residual FeO slag in the liquid bath, inflating SMS melting bills.',
    severity: 'Downstream Penalty',
    metric: '+25 kWh/t Excess SMS Power Draw',
  },
];


// ═══════════════════════════════════════════════════════════════════════════════
// ACCRETION PREDICTION & DESCALING DATASET (PROMPT 1, 2, 3, 4)
// ═══════════════════════════════════════════════════════════════════════════════

// ─── Top KPI Metric Hero Cards (Prompt 1) ─────────────────────────────────────
export const accretionMetricsPreAlert = [
  {
    id: 'asi',
    label: 'Accretion Severity Index (ASI)',
    unit: '%',
    value: 68,
    target: 65,
    targetLabel: 'Alert: ≥ 65% | Critical: ≥ 85%',
    status: 'alert',
    note: 'HIGH RING ALERT (68%)',
  },
  {
    id: 'ring_location',
    label: 'Estimated Ring Location',
    unit: 'zone',
    value: 'Zone 4',
    target: 'Clean',
    targetLabel: 'Discharge End (42m–48m)',
    status: 'warning',
    note: 'Thick Annular Dam',
  },
  {
    id: 'delta_p',
    label: 'Kiln Differential Pressure (ΔP)',
    unit: 'mbar',
    value: 4.8,
    target: 2.1,
    targetLabel: 'Baseline Clean: 2.1 mbar (Max 4.5)',
    status: 'alert',
    note: 'Gas Choking (+2.7 mbar)',
  },
  {
    id: 'motor_current',
    label: 'Main Drive Motor Current',
    unit: 'A',
    value: 410,
    target: 345,
    targetLabel: 'Clean: 345 A | Overload: > 430 A',
    status: 'warning',
    note: 'Eccentric Weight Load',
  },
  {
    id: 'campaign_rul',
    label: 'Kiln Campaign Health / RUL',
    unit: 'days',
    value: 'Day 42 / 120',
    target: '120 Days',
    targetLabel: '14 Days RUL before descaling',
    status: 'warning',
    note: '14 Days Until Choke',
  },
  {
    id: 'scc_degradation',
    label: 'Accretion SCC Degradation',
    unit: 't/t',
    value: '+0.02',
    target: '0.00',
    targetLabel: 'Thermal Loss Penalty',
    status: 'warning',
    note: '+0.02 t coal/t DRI loss',
  },
];

export const accretionMetricsAccepted = [
  {
    id: 'asi',
    label: 'Accretion Severity Index (ASI)',
    unit: '%',
    value: 38,
    target: 65,
    targetLabel: 'Alert: ≥ 65% | Critical: ≥ 85%',
    status: 'success',
    note: 'CONTROLLED / DESCALED (38%)',
    changed: true,
  },
  {
    id: 'ring_location',
    label: 'Estimated Ring Location',
    unit: 'zone',
    value: 'Shedding',
    target: 'Clean',
    targetLabel: 'Crust Fractured & Discharged',
    status: 'success',
    note: 'Thermal Shock Fractured',
    changed: true,
  },
  {
    id: 'delta_p',
    label: 'Kiln Differential Pressure (ΔP)',
    unit: 'mbar',
    value: 2.8,
    target: 2.1,
    targetLabel: 'Baseline Clean: 2.1 mbar',
    status: 'success',
    note: 'Normalized Draft (-2.0 mbar)',
    changed: true,
  },
  {
    id: 'motor_current',
    label: 'Main Drive Motor Current',
    unit: 'A',
    value: 360,
    target: 345,
    targetLabel: 'Clean: 345 A | Overload: > 430 A',
    status: 'success',
    note: 'Drive Load Normalized',
    changed: true,
  },
  {
    id: 'campaign_rul',
    label: 'Kiln Campaign Health / RUL',
    unit: 'days',
    value: 'Day 42 / 120',
    target: '120 Days',
    targetLabel: '+28 Days Extended Campaign',
    status: 'success',
    note: '+28 Days RUL Extended',
    changed: true,
  },
  {
    id: 'scc_degradation',
    label: 'Accretion SCC Degradation',
    unit: 't/t',
    value: '0.00',
    target: '0.00',
    targetLabel: 'Zero Thermal Loss Penalty',
    status: 'success',
    note: 'Thermal Loss Recovered',
    changed: true,
  },
];

// ─── Infrared Kiln Shell Scanner & Pyrometer Thermal Profile (Prompt 2) ────────
export const shellScannerMatrix = [
  {
    zone: 'Zone 1 (0–15m, Feed & Inlet)',
    shellTemp: 210,
    refractoryBaseline: '200°C – 230°C',
    status: 'Clean',
    diagnosis: 'Normal feed material sliding, clean refractory lining',
    isAlert: false,
  },
  {
    zone: 'Zone 2 (15–30m, Pre-heating)',
    shellTemp: 245,
    refractoryBaseline: '230°C – 260°C',
    status: 'Clean',
    diagnosis: 'Stable pre-heating bed, no volatile carbon condensation',
    isAlert: false,
  },
  {
    zone: 'Zone 3 (30–45m, Transition)',
    shellTemp: 280,
    refractoryBaseline: '260°C – 290°C',
    status: 'Mild Deposit',
    diagnosis: 'Minor refractory glazing, acceptable boundary layer',
    isAlert: false,
  },
  {
    zone: 'Zone 4 (45–58m, Peak Reduction)',
    shellTemp: 165,
    refractoryBaseline: '260°C – 290°C (Normal: 275°C)',
    status: 'Thermal Cold Spot Alert',
    diagnosis: 'Thick ring deposit (165°C cold spot) insulating shell, restricting bed flow',
    isAlert: true,
  },
  {
    zone: 'Zone 5 (58–72m, Discharge Cone)',
    shellTemp: 290,
    refractoryBaseline: '270°C – 310°C',
    status: 'Normal',
    diagnosis: 'Discharge cone clear, free sponge iron outflow to cooler',
    isAlert: false,
  },
];

// ─── Kiln Aerodynamics & Drive Telemetry (Prompt 2) ───────────────────────────
export const aerodynamicsTelemetryPreAlert = [
  {
    parameter: 'Kiln Draft Fan (ID Fan) Speed',
    value: '88%',
    baseline: '73%',
    deviation: '+15% Ramped',
    status: 'HIGH LOAD',
    note: 'Forced speed increase to overcome bed restriction',
    isWarning: true,
  },
  {
    parameter: 'Flue Gas Exit Dust Carryover',
    value: '78 g/Nm³',
    baseline: '≤ 50 g/Nm³',
    deviation: '+28 g/Nm³ Elevated',
    status: 'ELEVATED',
    note: 'High freeboard gas velocity from cross-section constriction',
    isWarning: true,
  },
  {
    parameter: 'Kiln Drive Power Consumption',
    value: '328 kW',
    baseline: '275 kW',
    deviation: '+53 kW Overload',
    status: 'ELEVATED',
    note: 'Excess torque required due to eccentric ring deposit mass',
    isWarning: true,
  },
];

export const aerodynamicsTelemetryAccepted = [
  {
    parameter: 'Kiln Draft Fan (ID Fan) Speed',
    value: '74%',
    baseline: '73%',
    deviation: '+1% Optimal',
    status: 'NORMAL',
    note: 'Draft normalized after ring descaling',
    isWarning: false,
  },
  {
    parameter: 'Flue Gas Exit Dust Carryover',
    value: '42 g/Nm³',
    baseline: '≤ 50 g/Nm³',
    deviation: 'Within Spec (< 50)',
    status: 'NORMAL',
    note: 'Freeboard gas velocity returned to laminar flow',
    isWarning: false,
  },
  {
    parameter: 'Kiln Drive Power Consumption',
    value: '280 kW',
    baseline: '275 kW',
    deviation: '+5 kW Optimal',
    status: 'NORMAL',
    note: 'Symmetrical rotational torque restored',
    isWarning: false,
  },
];

// ─── Historical Trend Chart Data (24h + 2h prediction) ───────────────────────
const generateAccretionChartData = (accepted = false) => {
  const data = [];
  for (let i = -24; i <= 0; i++) {
    const hour = i + 24;
    const timeLabel = `${String(hour).padStart(2, '0')}:00`;
    data.push({
      time: timeLabel,
      asi: Number((62 + (i + 24) * 0.25 + Math.sin(i * 0.4) * 1.2).toFixed(1)),
      deltaP: Number((3.8 + (i + 24) * 0.04 + Math.sin(i * 0.3) * 0.2).toFixed(1)),
      coldSpot: Number((180 - (i + 24) * 0.6 + Math.sin(i * 0.2) * 2).toFixed(0)),
      isPrediction: false,
    });
  }

  const targetAsi = accepted ? 38 : 72;
  const targetDeltaP = accepted ? 2.8 : 5.2;
  const targetColdSpot = accepted ? 270 : 155;

  for (let i = 1; i <= 4; i++) {
    const mins = i * 30;
    const timeLabel = `+${mins}m`;
    data.push({
      time: timeLabel,
      asi: null,
      deltaP: null,
      coldSpot: null,
      asiPred: targetAsi,
      deltaPPred: targetDeltaP,
      coldSpotPred: targetColdSpot,
      isPrediction: true,
    });
  }

  return data;
};

export const accretionChartDataPreAlert = generateAccretionChartData(false);
export const accretionChartDataAccepted = generateAccretionChartData(true);

// ─── Accretion Root Cause & AI Recommendations (Prompt 4) ────────────────────
export const accretionRootCause = [
  'Low Ash Softening Temperature (1180°C) in high-ash Domestic Coal C combined with localized flame impingement from Shell Air Fan 4 (SAF-4) is creating low-melting eutectic slag (fayalite Fe2SiO4 build-up).',
  'High ore fines (<3mm at 8.4%) adhere to sticky semi-molten coal ash, accelerating cross-sectional annular ring growth at 42m–48m from the feed end.',
];

export const accretionRecommendations = [
  {
    step: 1,
    action: 'Initiate Controlled Thermal Shock Cycle (temporarily throttle SAF-4 air by 25% for 4 hours to induce thermal contraction of the ring)',
    icon: 'flame',
    param: 'SAF-4 Thermal Shock',
    target: 'Throttle -25% for 4h',
  },
  {
    step: 2,
    action: 'Shift Coal blend to reduce High-Ash Domestic Coal C by 10% (replaces with High-AST Coal B)',
    icon: 'layers',
    param: 'Coal C Ratio',
    target: '10% (from 20%)',
  },
  {
    step: 3,
    action: 'Adjust Kiln Drive speed to 0.36 RPM to promote mechanical shearing of loosened deposits',
    icon: 'gauge',
    param: 'Kiln Drive Speed',
    target: '0.36 RPM (Shear)',
  },
];

// ─── Accretion Financial & Shutdown Avoidance Analytics ──────────────────────
export const accretionFinancialSummary = {
  avoidedShutdownCostInr: 4200000, // ₹42,00,000 (Prevents 4-day shutdown, refractory relining, lost production)
  dailyThermalCoalSavedInr: 72000, // ₹72,000 / day in wasted coal thermal penalty
  campaignLifeExtensionDays: 28, // +28 Days of uninterrupted campaign
  avoidedReliningCost: '₹18,50,000 (Zone 4 castable repair)',
  avoidedLostTonnage: '2,600 Tonnes DRI output saved',
};

export const accretionHourlyRiskTrajectory = [
  { hour: 'H+1', noActionRisk: 68, descalingRisk: 38, avoidedLoss: 72000 },
  { hour: 'H+2', noActionRisk: 70, descalingRisk: 38, avoidedLoss: 72000 },
  { hour: 'H+3', noActionRisk: 72, descalingRisk: 37, avoidedLoss: 75000 },
  { hour: 'H+4', noActionRisk: 74, descalingRisk: 36, avoidedLoss: 78000 },
  { hour: 'H+5', noActionRisk: 77, descalingRisk: 35, avoidedLoss: 82000 },
  { hour: 'H+6', noActionRisk: 80, descalingRisk: 35, avoidedLoss: 88000 },
  { hour: 'H+7', noActionRisk: 82, descalingRisk: 34, avoidedLoss: 94000 },
  { hour: 'H+8', noActionRisk: 85, descalingRisk: 34, avoidedLoss: 102000 },
  { hour: 'H+9', noActionRisk: 88, descalingRisk: 33, avoidedLoss: 110000 },
  { hour: 'H+10', noActionRisk: 91, descalingRisk: 33, avoidedLoss: 120000 },
  { hour: 'H+11', noActionRisk: 94, descalingRisk: 32, avoidedLoss: 132000 },
  { hour: 'H+12', noActionRisk: 97, descalingRisk: 32, avoidedLoss: 145000 },
];

export const accretionNoActionPenalties = [
  {
    title: 'Catastrophic Annular Ring Choking & Forced Outage',
    description: 'Accretion Severity Index reaching 85%+ constricts kiln cross-section by > 60%, choking counter-current gas flow, stalling material travel, and forcing emergency 4-day shutdown.',
    severity: 'Critical Hazard',
    metric: 'Emergency 4-Day Kiln Shutdown (₹42 Lakh Loss)',
  },
  {
    title: 'Thermal Penalty & Fuel Inefficiency Bleed',
    description: 'Annular dam restricts bed sliding and creates thermal cold spots, requiring +0.02 t coal/t DRI in extra fuel burn (wasting ₹72,000 every single day in unrecovered heat).',
    severity: 'Direct Loss',
    metric: '₹72,000 / day Wasted Coal Thermal Drag',
  },
  {
    title: 'Refractory Mechanical Stress & ID Fan Overload',
    description: 'Eccentric ring weight overloads drive motor to 410A while ID fan is forced to 88% speed to pull gas through constricted aperture, risking drive gearbox damage and fan tripping.',
    severity: 'Equipment Risk',
    metric: 'Drive Motor & ID Fan Overload Failure Risk',
  },
];

