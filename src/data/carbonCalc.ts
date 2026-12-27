/**
 * Verbatim Port of M2PDP LCA Carbon Calculator
 *
 * Ported directly from m2pdp-complete-package/project/src/app/lib/carbonCalculator.ts
 * and src/app/components/CarbonCalculator.tsx.
 *
 * Key source constants:
 * - processId = "weaving" (energy: { manufacturing: 0.8, transport: 0.2 })
 * - ENERGY_CARBON_FACTOR = 0.6 kg CO2/kWh
 * - TRANSPORT_CARBON_FACTOR = 0.1 kg CO2 per tonne-km
 *
 * Verification targets (SPEC.md §4.2 E21):
 * - calculateCarbon("naturalFiber", 0.5, 500) -> 0.90 kg CO2e / A级 卓越 / 69%
 * - calculateCarbon("naturalFiber", 1.4, 500) -> 1.44 kg CO2e / A级 卓越 / 79%
 */

export type CarbonMaterialCategory = "eco" | "traditional";

export interface CarbonMaterialModel {
  id: string;
  name: string;
  category: CarbonMaterialCategory;
  carbonFactor: {
    rawMaterial: number;
    manufacturing: number;
    endOfLife: number;
  };
  waterFactor: number;
  recyclability: number;
  icon: string;
}

export interface CarbonProcessModel {
  id: string;
  name: string;
  energy: {
    manufacturing: number;
    transport: number;
  };
  icon: string;
}

export interface LCAResult {
  rawMaterialCarbon: number;
  manufacturingCarbon: number;
  transportCarbon: number;
  endOfLifeCarbon: number;
  totalCarbon: number;
  recyclability: number;
  ecoScore: number;
}

export interface LCAComparison {
  ecoResult: LCAResult;
  traditionalResult: LCAResult;
  savedCarbon: number;
  savedPercentage: number;
  treeEquivalent: number;
  carEquivalent: number;
}

export interface EcoLevelInfo {
  level: "A" | "B" | "C" | "D" | "E";
  color: string;
  description: string;
}

export interface CarbonCalculationSummary {
  materialId: string;
  materialName: string;
  weight: number;
  transportDistance: number;
  processId: string;
  comparison: LCAComparison;
  ecoLevel: EcoLevelInfo;
  maxCarbon: number;
  /** Exact CarbonResult fields formatted for direct UI binding */
  totalCarbonFormatted: string;
  savedPercentage: number;
}

// ==================== Source Constants ====================

export const ENERGY_CARBON_FACTOR = 0.6; // kg CO2/kWh
export const TRANSPORT_CARBON_FACTOR = 0.1; // kg CO2 per tonne-km
export const DEFAULT_PROCESS_ID = "weaving";
export const DEFAULT_TRANSPORT_DISTANCE_KM = 500;

// ==================== 12 Generic LCA Models (6 eco + 6 traditional) ====================

export const CARBON_MATERIALS: readonly CarbonMaterialModel[] = [
  // 生态材料 (6)
  {
    id: "bamboo",
    name: "竹纤维",
    category: "eco",
    carbonFactor: { rawMaterial: 0.3, manufacturing: 0.15, endOfLife: -0.05 },
    waterFactor: 0.8,
    recyclability: 85,
    icon: "🎋",
  },
  {
    id: "wood",
    name: "木材",
    category: "eco",
    carbonFactor: { rawMaterial: 0.8, manufacturing: 0.2, endOfLife: -0.1 },
    waterFactor: 1.5,
    recyclability: 75,
    icon: "🪵",
  },
  {
    id: "recycledPlastic",
    name: "再生塑料",
    category: "eco",
    carbonFactor: { rawMaterial: 0.5, manufacturing: 0.8, endOfLife: 0.1 },
    waterFactor: 2.0,
    recyclability: 90,
    icon: "♻️",
  },
  {
    id: "naturalFiber",
    name: "天然纤维",
    category: "eco",
    carbonFactor: { rawMaterial: 0.4, manufacturing: 0.2, endOfLife: -0.05 },
    waterFactor: 1.2,
    recyclability: 70,
    icon: "🌿",
  },
  {
    id: "recycledPaper",
    name: "再生纸",
    category: "eco",
    carbonFactor: { rawMaterial: 0.3, manufacturing: 0.5, endOfLife: 0.05 },
    waterFactor: 3.0,
    recyclability: 80,
    icon: "📄",
  },
  {
    id: "recycledMetal",
    name: "再生金属",
    category: "eco",
    carbonFactor: { rawMaterial: 1.0, manufacturing: 0.8, endOfLife: 0.1 },
    waterFactor: 2.5,
    recyclability: 95,
    icon: "🔩",
  },
  // 传统材料 (6)
  {
    id: "plastic",
    name: "普通塑料",
    category: "traditional",
    carbonFactor: { rawMaterial: 2.0, manufacturing: 0.8, endOfLife: 0.4 },
    waterFactor: 4.0,
    recyclability: 25,
    icon: "🧴",
  },
  {
    id: "steel",
    name: "钢材",
    category: "traditional",
    carbonFactor: { rawMaterial: 2.5, manufacturing: 1.2, endOfLife: 0.3 },
    waterFactor: 6.0,
    recyclability: 60,
    icon: "⚙️",
  },
  {
    id: "aluminum",
    name: "铝合金",
    category: "traditional",
    carbonFactor: { rawMaterial: 4.0, manufacturing: 0.6, endOfLife: 0.2 },
    waterFactor: 5.0,
    recyclability: 55,
    icon: "🔩",
  },
  {
    id: "copper",
    name: "铜材",
    category: "traditional",
    carbonFactor: { rawMaterial: 5.0, manufacturing: 0.8, endOfLife: 0.3 },
    waterFactor: 8.0,
    recyclability: 50,
    icon: "🟡",
  },
  {
    id: "virginPlastic",
    name: "原生塑料",
    category: "traditional",
    carbonFactor: { rawMaterial: 3.0, manufacturing: 0.8, endOfLife: 0.5 },
    waterFactor: 5.0,
    recyclability: 20,
    icon: "🧪",
  },
  {
    id: "syntheticFiber",
    name: "合成纤维",
    category: "traditional",
    carbonFactor: { rawMaterial: 3.5, manufacturing: 0.6, endOfLife: 0.4 },
    waterFactor: 6.0,
    recyclability: 15,
    icon: "🧵",
  },
];

/** Source alias for verbatim imports */
export const MATERIALS = CARBON_MATERIALS;

export const CARBON_PROCESSES: readonly CarbonProcessModel[] = [
  { id: "injection", name: "注塑", energy: { manufacturing: 1.5, transport: 0.3 }, icon: "🏭" },
  { id: "casting", name: "铸造", energy: { manufacturing: 2.5, transport: 0.4 }, icon: "🗜️" },
  { id: "3dprint", name: "3D打印", energy: { manufacturing: 1.0, transport: 0.2 }, icon: "🖨️" },
  { id: "weaving", name: "编织", energy: { manufacturing: 0.8, transport: 0.2 }, icon: "🧶" },
  { id: "machining", name: "机加工", energy: { manufacturing: 2.0, transport: 0.3 }, icon: "🔧" },
  { id: "coating", name: "表面处理", energy: { manufacturing: 1.2, transport: 0.2 }, icon: "🎨" },
];

export const PROCESSES = CARBON_PROCESSES;

export const ECO_TO_TRADITIONAL_MAP: Record<string, string> = {
  bamboo: "plastic",
  wood: "steel",
  recycledPlastic: "virginPlastic",
  naturalFiber: "syntheticFiber",
  recycledPaper: "plastic",
  recycledMetal: "aluminum",
};

function round(num: number): number {
  return Math.round(num * 100) / 100;
}

// ==================== Verbatim LCA Formulas ====================

export function calculateCarbonLCA(
  materialId: string,
  weight: number,
  processId: string = DEFAULT_PROCESS_ID,
  transportDistance: number = DEFAULT_TRANSPORT_DISTANCE_KM
): LCAResult {
  const material = CARBON_MATERIALS.find((m) => m.id === materialId);
  const process = CARBON_PROCESSES.find((p) => p.id === processId);

  if (!material || !process) {
    return {
      rawMaterialCarbon: 0,
      manufacturingCarbon: 0,
      transportCarbon: 0,
      endOfLifeCarbon: 0,
      totalCarbon: 0,
      recyclability: 0,
      ecoScore: 1,
    };
  }

  // Stage 1: Raw material acquisition (Upstream)
  const rawMaterialCarbon = weight * material.carbonFactor.rawMaterial;

  // Stage 2: Manufacturing
  const manufacturingCarbon =
    weight * material.carbonFactor.manufacturing +
    process.energy.manufacturing * ENERGY_CARBON_FACTOR;

  // Stage 3: Distribution / Transport
  const transportCarbon =
    (weight / 1000) * transportDistance * TRANSPORT_CARBON_FACTOR +
    process.energy.transport * ENERGY_CARBON_FACTOR;

  // Stage 4: End-of-life (negative = biogenic carbon sequestration credit)
  const endOfLifeCarbon = weight * material.carbonFactor.endOfLife;

  const totalCarbon =
    rawMaterialCarbon +
    manufacturingCarbon +
    transportCarbon +
    endOfLifeCarbon;

  const avgFactor =
    (material.carbonFactor.rawMaterial +
      material.carbonFactor.manufacturing +
      Math.abs(material.carbonFactor.endOfLife)) /
    3;

  let ecoScore = 1;
  if (avgFactor < 0.5) ecoScore = 5;
  else if (avgFactor < 1.0) ecoScore = 4;
  else if (avgFactor < 2.0) ecoScore = 3;
  else if (avgFactor < 3.0) ecoScore = 2;

  return {
    rawMaterialCarbon: round(rawMaterialCarbon),
    manufacturingCarbon: round(manufacturingCarbon),
    transportCarbon: round(transportCarbon),
    endOfLifeCarbon: round(endOfLifeCarbon),
    totalCarbon: round(totalCarbon),
    recyclability: material.recyclability,
    ecoScore,
  };
}

export function calculateLCASaving(
  ecoMaterialId: string,
  weight: number,
  processId: string = DEFAULT_PROCESS_ID,
  transportDistance: number = DEFAULT_TRANSPORT_DISTANCE_KM
): LCAComparison {
  const traditionalMaterialId =
    ECO_TO_TRADITIONAL_MAP[ecoMaterialId] || "plastic";

  const ecoResult = calculateCarbonLCA(
    ecoMaterialId,
    weight,
    processId,
    transportDistance
  );
  const traditionalResult = calculateCarbonLCA(
    traditionalMaterialId,
    weight,
    processId,
    transportDistance
  );

  const savedCarbon = traditionalResult.totalCarbon - ecoResult.totalCarbon;
  const savedPercentage =
    traditionalResult.totalCarbon > 0
      ? Math.round((savedCarbon / traditionalResult.totalCarbon) * 100)
      : 0;

  const treeEquivalent = round(savedCarbon / 22);
  const carEquivalent = round(savedCarbon / 0.2);

  return {
    ecoResult,
    traditionalResult,
    savedCarbon: round(savedCarbon),
    savedPercentage,
    treeEquivalent,
    carEquivalent,
  };
}

export function getEcoLevel(score: number): EcoLevelInfo {
  if (score >= 5) return { level: "A", color: "#2E6A4E", description: "卓越" };
  if (score >= 4) return { level: "B", color: "#4D7C0F", description: "优秀" };
  if (score >= 3) return { level: "C", color: "#B45309", description: "良好" };
  if (score >= 2) return { level: "D", color: "#C2410C", description: "一般" };
  return { level: "E", color: "#DC2626", description: "较差" };
}

/**
 * Convenience entry point matching SPEC.md & CarbonCalculator.tsx defaults
 * (processId = "weaving", transportDistance = 500 km).
 */
export function calculateCarbon(
  materialId: string,
  weight: number,
  transportDistance: number = DEFAULT_TRANSPORT_DISTANCE_KM,
  processId: string = DEFAULT_PROCESS_ID
): CarbonCalculationSummary {
  const material = CARBON_MATERIALS.find((m) => m.id === materialId);
  const comparison = calculateLCASaving(
    materialId,
    weight,
    processId,
    transportDistance
  );
  const ecoLevel = getEcoLevel(comparison.ecoResult.ecoScore);
  const maxCarbon = Math.max(
    comparison.ecoResult.totalCarbon,
    comparison.traditionalResult.totalCarbon
  );

  return {
    materialId,
    materialName: material?.name ?? materialId,
    weight,
    transportDistance,
    processId,
    comparison,
    ecoLevel,
    maxCarbon,
    totalCarbonFormatted: `${comparison.ecoResult.totalCarbon.toFixed(2)} kg CO₂e`,
    savedPercentage: comparison.savedPercentage,
  };
}

/**
 * Exact EPD boundary disclaimer helper matching src/app/components/CarbonCalculator.tsx:124-127.
 */
export function getEpdDisclaimer(
  materialName?: string | null,
  carbonMaterialKey?: string | null
): string {
  const displayName = materialName?.trim() || "当前材料";
  if (carbonMaterialKey) {
    return `已应用「${displayName}」的显式模型映射。`;
  }
  return `「${displayName}」尚未映射，以下为所选通用模型的估算，不是该材料的实测 EPD。`;
}
