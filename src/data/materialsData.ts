/**
 * Verbatim MaterialDistrict Ground-Truth Records & Database Facets
 *
 * Extracted directly from m2pdp-complete-package/database/materials.json (939 rows).
 * Local image paths resolve via Remotion staticFile() to verified real MaterialDistrict
 * photography in public/assets/materials/ (ZERO AI images, ZERO legacy V1 assets).
 */

export interface MaterialRecord {
  id: string;
  name: string;
  code: string;
  category: string;
  country: string;
  brand: string;
  /** Compact brand display for table cells (e.g. "TU Berlin" for ONA1213) */
  displayBrand: string;
  /** Scraper-prefix-cleaned verbatim MaterialDistrict description */
  description: string;
  typical_uses: string | null;
  color: string | null;
  texture: string | null;
  structure: string | null;
  gloss: string | null;
  transparency: string | null;
  hardness: string | null;
  temperature_feel: string | null;
  weight: string | null;
  chemical_props: string | null;
  weather_resistance: string | null;
  uv_resistance: string | null;
  scratch_resistance: string | null;
  flame_retardant: string | null;
  acoustic: string | null;
  odor: string | null;
  renewable: string | null;
  eco_theme: string | null;
  source_url: string;
  /** Original live MaterialDistrict URL recorded in database/materials.json */
  image_url: string;
  /** Relative path under public/ for Remotion staticFile() */
  localImagePath: string;
  imageWidth: number;
  imageHeight: number;
  tags: string[];
  carbon_material_key: string | null;
  created_at: string;
  updated_at: string;
  /** Pre-formatted zh-CN date matching /materials table column */
  updatedDisplay: string;
}

export interface FacetOption {
  value: string;
  count: number;
}

export interface MaterialProfileFact {
  label: string;
  value: string;
}

export interface MaterialAttributeItem {
  key: string;
  label: string;
  value: string;
}

/**
 * Exact real aggregate counts computed from database/materials.json (939 records).
 */
export const MATERIAL_DB_STATS = {
  totalCount: 939,
  biobasedCount: 230,
  ecoThemeFacets: [
    { value: "Biobased", count: 230 },
    { value: "Sense & Sensibility", count: 133 },
    { value: "Sustainable", count: 70 },
    { value: "Recycled", count: 50 },
    { value: "Recycling", count: 49 },
  ] as readonly FacetOption[],
  categoryFacets: [
    { value: "Other naturals", count: 284 },
    { value: "Wood", count: 230 },
    { value: "Ceramics", count: 171 },
    { value: "Natural stones", count: 81 },
    { value: "Biobased", count: 39 },
  ] as readonly FacetOption[],
  countryFacets: [
    { value: "Netherlands", count: 291 },
    { value: "Germany", count: 103 },
    { value: "Italy", count: 74 },
    { value: "United Kingdom", count: 43 },
    { value: "France", count: 31 },
  ] as readonly FacetOption[],
  renewableFacets: [
    { value: "Yes", count: 639 },
    { value: "No", count: 260 },
    { value: "Partially", count: 29 },
  ] as readonly FacetOption[],
} as const;

/**
 * Curated 8 verified real MaterialDistrict records from database/materials.json.
 * Order matches SPEC.md §6.1 with ONA1207 (Nabasco 8040) as Hero Primary Material.
 */
export const CURATED_MATERIALS: readonly MaterialRecord[] = [
  {
    id: "d6b24c5b-147d-4c16-91b5-fd4739784eec",
    name: "Nabasco 8040 – Biobased Facade",
    code: "ONA1207",
    category: "Other naturals",
    country: "Netherlands",
    brand: "Nabasco Products B.V.",
    displayBrand: "Nabasco Products B.V.",
    description:
      "Nabasco develops structural biobased composite from regional residual biomass such as reed harvesting waste, combined with recycled mineral components. The result is a rigid, durable material engineered for exterior and technical applications. The panels are applied in 3D façades, housings for electrical systems, traffic signage and outdoor furniture. Contexts where structural integrity, weather resistance and regulatory compliance are essential. Nabasco 8040 panels are up to a 100% biobased and have a natural dark brown colour, that will age matte and to a warm brown colour.",
    typical_uses: "Architecture",
    color: null,
    texture: "Variable",
    structure: "Closed",
    gloss: "Variable",
    transparency: "0%",
    hardness: "Hard",
    temperature_feel: "Medium",
    weight: "Medium",
    chemical_props: "Good",
    weather_resistance: "Good",
    uv_resistance: "Good",
    scratch_resistance: "Good",
    flame_retardant: "Good",
    acoustic: "Moderate",
    odor: "None",
    renewable: "Yes",
    eco_theme: "Biobased",
    source_url: "https://materialdistrict.com/material/nabasco-8040-biobased-facade/",
    image_url: "https://materialdistrict.com/wp-content/uploads/2026/03/20250206_154257-scaled.jpg",
    localImagePath: "assets/materials/ONA1207_nabasco.jpg",
    imageWidth: 2560,
    imageHeight: 1920,
    tags: [],
    carbon_material_key: null,
    created_at: "2026-12-23T06:40:41.541Z",
    updated_at: "2026-12-23T06:40:41.541Z",
    updatedDisplay: "2026/12/23",
  },
  {
    id: "169abb90-9d0d-4785-860f-679beee3a23b",
    name: "SilicaStone",
    code: "CER232",
    category: "Ceramics",
    country: "United Kingdom",
    brand: "Alusid",
    displayBrand: "Alusid",
    description:
      "SilicaStone is a material created from recycled waste glass and ceramics. This patented process allows the creation of a range of surfaces that offer new and exciting design possibilities for both interior and exterior projects. Fabricated in Lancashire, SilicaStone feels like stone and, because it is not bonded by resin, it is UV stable and will not fade or change colour over time. It is also heat and fire resistant.",
    typical_uses: "Interior",
    color: null,
    texture: "Variable",
    structure: "Closed",
    gloss: "Variable",
    transparency: "0%",
    hardness: "Hard",
    temperature_feel: "Cool",
    weight: "Heavy",
    chemical_props: "Good",
    weather_resistance: "Good",
    uv_resistance: "Good",
    scratch_resistance: "Good",
    flame_retardant: "Good",
    acoustic: "Poor",
    odor: "None",
    renewable: "No",
    eco_theme: "Sustainable",
    source_url: "https://materialdistrict.com/material/silicastone/",
    image_url: "https://materialdistrict.com/wp-content/uploads/2018/10/alusid-silicastone-cer232-7.jpg",
    localImagePath: "assets/materials/CER232_silicastone.jpg",
    imageWidth: 2986,
    imageHeight: 1991,
    tags: [],
    carbon_material_key: null,
    created_at: "2026-12-23T06:40:42.000Z",
    updated_at: "2026-12-23T06:40:42.000Z",
    updatedDisplay: "2026/12/23",
  },
  {
    id: "33fd5786-ecd2-4a6c-86c2-e4a513115dad",
    name: "Hempcrete façade element",
    code: "ONA1183",
    category: "Other naturals",
    country: "Netherlands",
    brand: "Studio Dørff",
    displayBrand: "Studio Dørff",
    description:
      "These façade elements are manufactured from hempcrete, a biobased composite material composed of hemp shiv and a lime-based binder. The system is designed to combine building performance with ecological considerations, integrating thermal efficiency and moisture regulation with features that support urban biodiversity. Hempcrete is characterised by its thermal insulation capacity, vapour permeability and relatively low environmental impact compared to conventional façade materials.",
    typical_uses: "Architecture",
    color: null,
    texture: "Variable",
    structure: "Closed",
    gloss: "Matte",
    transparency: "0%",
    hardness: "Hard",
    temperature_feel: "Medium",
    weight: "Medium",
    chemical_props: "Good",
    weather_resistance: "Good",
    uv_resistance: "Good",
    scratch_resistance: "Good",
    flame_retardant: "Good",
    acoustic: "Good",
    odor: "None",
    renewable: "Yes",
    eco_theme: "Biobased",
    source_url: "https://materialdistrict.com/material/hempcrete-facade-element/",
    image_url: "https://materialdistrict.com/wp-content/uploads/2026/02/Ontwerp-1-scaled.jpg",
    localImagePath: "assets/materials/ONA1183_hempcrete.jpg",
    imageWidth: 2560,
    imageHeight: 2433,
    tags: [],
    carbon_material_key: null,
    created_at: "2026-12-23T06:40:41.698Z",
    updated_at: "2026-12-23T06:40:41.698Z",
    updatedDisplay: "2026/12/23",
  },
  {
    id: "81c8c5dc-3d37-4f0f-a2f2-c34dd3bd0798",
    name: "Funchal Cork Tile",
    code: "ONA1211",
    category: "Other naturals",
    country: "Netherlands",
    brand: "Kurk & Co",
    displayBrand: "Kurk & Co",
    description:
      "The Funchal tile is a cork floor tile that highlights the natural texture and appearance of cork within its design. Manufactured in Portugal, the tile measures 300 × 600 mm with a thickness of approximately 3.5 mm. Designed for flooring applications, the tile combines durability with the inherent resilience of cork. Its elastic structure provides walking comfort and contributes to impact sound insulation.",
    typical_uses: "Interior",
    color: null,
    texture: "Smooth",
    structure: "Closed",
    gloss: "Matte",
    transparency: "0%",
    hardness: "Hard",
    temperature_feel: "Warm",
    weight: "Medium",
    chemical_props: "Moderate",
    weather_resistance: "Moderate",
    uv_resistance: "Good",
    scratch_resistance: "Good",
    flame_retardant: "Unknown",
    acoustic: "Good",
    odor: "None",
    renewable: "Yes",
    eco_theme: "Biobased",
    source_url: "https://materialdistrict.com/material/funchal-cork-tile/",
    image_url:
      "https://materialdistrict.com/wp-content/uploads/2026/02/Photoroom_20260212_133612-1200x1200-1.jpg",
    localImagePath: "assets/materials/ONA1211_funchal_cork.jpg",
    imageWidth: 1200,
    imageHeight: 1200,
    tags: [],
    carbon_material_key: null,
    created_at: "2026-12-23T06:40:41.541Z",
    updated_at: "2026-12-23T06:40:41.541Z",
    updatedDisplay: "2026/12/23",
  },
  {
    id: "9ae3f68b-ee40-4585-9cb7-8551ba3fe15a",
    name: "Kebony Character",
    code: "WOO508",
    category: "Wood",
    country: "Norway",
    brand: "Kebony",
    displayBrand: "Kebony",
    description:
      "Kebony Character delivers wooden boards with a rustic flair. Character is made from FSC® certified Pinus sylvestris. Kebony is leading the way in sustainable and long-lasting real wood cladding, combining beauty, durability, and sustainability for contemporary architecture.",
    typical_uses: "Architecture",
    color: null,
    texture: "Medium",
    structure: "Open",
    gloss: "Matte",
    transparency: "0%",
    hardness: "Hard",
    temperature_feel: "Medium",
    weight: "Light",
    chemical_props: "Moderate",
    weather_resistance: "Good",
    uv_resistance: "Good",
    scratch_resistance: "Good",
    flame_retardant: "Moderate",
    acoustic: "Poor",
    odor: "Moderate",
    renewable: "Yes",
    eco_theme: "Biobased",
    source_url: "https://materialdistrict.com/material/kebony-character/",
    image_url:
      "https://materialdistrict.com/wp-content/uploads/2023/11/Medium-2335_Kebony-Character-cladding_21-x-73_ds_300.jpg",
    localImagePath: "assets/materials/WOO508_kebony.jpg",
    imageWidth: 1024,
    imageHeight: 768,
    tags: [],
    carbon_material_key: null,
    created_at: "2026-12-23T06:40:41.698Z",
    updated_at: "2026-12-23T06:40:41.698Z",
    updatedDisplay: "2026/12/23",
  },
  {
    id: "675339ab-42fa-4cda-8d9e-6877ab0f5565",
    name: "Marwoolus",
    code: "NST108",
    category: "Natural stones",
    country: "Italy",
    brand: "Marco Guazzini Design",
    displayBrand: "Marco Guazzini Design",
    description:
      "Marwoolus is a patented composite material made from marble powder, wool and a bi-component binder. The material is water-resistant and slightly translucent.",
    typical_uses: "Product",
    color: null,
    texture: "Smooth",
    structure: "Closed",
    gloss: "Glossy",
    transparency: "0-50%",
    hardness: "Hard",
    temperature_feel: "Cool",
    weight: "Heavy",
    chemical_props: "Moderate",
    weather_resistance: "Poor",
    uv_resistance: "Good",
    scratch_resistance: "Good",
    flame_retardant: "Moderate",
    acoustic: "Poor",
    odor: "None",
    renewable: "No",
    eco_theme: "Sense & Sensibility",
    source_url: "https://materialdistrict.com/material/marwoolus/",
    image_url:
      "https://materialdistrict.com/wp-content/uploads/2018/07/marco-guazzini-design-marwoolus-nst108-5.jpg",
    localImagePath: "assets/materials/NST108_marwoolus.jpg",
    imageWidth: 4297,
    imageHeight: 2865,
    tags: [],
    carbon_material_key: null,
    created_at: "2026-12-23T06:40:41.541Z",
    updated_at: "2026-12-23T06:40:41.541Z",
    updatedDisplay: "2026/12/23",
  },
  {
    id: "4e373925-3336-4530-b085-cfe6de0047e2",
    name: "Fungal Mycelium Foams & Films",
    code: "ONA1213",
    category: "Other naturals",
    country: "Germany",
    brand:
      "Technische Universität Berlin; Chair of Advanced Ceramic Materials / Chair of Applied and Molecular Microbiology",
    displayBrand: "TU Berlin",
    description:
      "Fungal mycelium is a root-like network of microscopic threads that forms the main body of a fungus. By shaping fungal mycelium under controlled conditions, lightweight foams and flexible films are produced, composed of 100% inactivated fungal mycelium, without synthetic binders or petroleum additives. Fungal mycelium foams are a lightweight and flexible material with good acoustic insulation properties.",
    typical_uses: "Product",
    color: null,
    texture: "Variable",
    structure: "Open",
    gloss: "Matte",
    transparency: "0%",
    hardness: "Soft",
    temperature_feel: "Cool",
    weight: "Light",
    chemical_props: "Moderate",
    weather_resistance: "Poor",
    uv_resistance: "Unknown",
    scratch_resistance: "Poor",
    flame_retardant: "Unknown",
    acoustic: "Good",
    odor: "Moderate",
    renewable: "Yes",
    eco_theme: "Biobased",
    source_url: "https://materialdistrict.com/material/fungal-mycelium-foams-films/",
    image_url:
      "https://materialdistrict.com/wp-content/uploads/2026/02/Image_1_MaterialDistrict2026-scaled.jpeg",
    localImagePath: "assets/materials/ONA1213_mycelium.jpg",
    imageWidth: 2560,
    imageHeight: 1920,
    tags: [],
    carbon_material_key: null,
    created_at: "2026-12-23T06:40:41.541Z",
    updated_at: "2026-12-23T06:40:41.541Z",
    updatedDisplay: "2026/12/23",
  },
  {
    id: "e29d22da-82be-44a9-847b-c96597dca253",
    name: "Rockpanel Stones",
    code: "NST122",
    category: "Natural stones",
    country: "United Kingdom",
    brand: "Rockpanel",
    displayBrand: "Rockpanel",
    description:
      "The starting point of Rockpanel's facade panelling is the natural raw material from which it is made: basalt. This volcanic rock forms the basis of our stone wool facade panels. Naturally fire safe, the panels meet the strictest requirements for structural fire safety and offer optimum protection for people and the environment. The panels look like stone and have the same fire-resilient qualities, but they can also be bent and curved.",
    typical_uses: "Architecture",
    color: null,
    texture: "Medium",
    structure: "Closed",
    gloss: "Variable",
    transparency: "0%",
    hardness: "Hard",
    temperature_feel: "Cool",
    weight: "Light",
    chemical_props: "Moderate",
    weather_resistance: "Good",
    uv_resistance: "Good",
    scratch_resistance: "Good",
    flame_retardant: "Good",
    acoustic: "Moderate",
    odor: "None",
    renewable: "No",
    eco_theme: "Sense & Sensibility",
    source_url: "https://materialdistrict.com/material/rockpanel-stones/",
    image_url:
      "https://materialdistrict.com/wp-content/uploads/2024/11/rockpanel-stones-nst122-2.png",
    localImagePath: "assets/materials/NST122_rockpanel.png",
    imageWidth: 1384,
    imageHeight: 1290,
    tags: [],
    carbon_material_key: null,
    created_at: "2026-12-23T06:40:41.541Z",
    updated_at: "2026-12-23T06:40:41.541Z",
    updatedDisplay: "2026/12/23",
  },
];

/** Hero primary material showcased throughout Acts 1–5 */
export const HERO_MATERIAL: MaterialRecord = CURATED_MATERIALS[0];

/** Filtered 5 real Biobased rows shown after E02 clicks "Biobased (230)" */
export const BIOBASED_MATERIALS: readonly MaterialRecord[] = CURATED_MATERIALS.filter(
  (m) => m.eco_theme === "Biobased"
);

/**
 * Exact 6-fact MATERIAL PROFILE card list from src/app/material-detail/page.tsx:91-98
 */
export function getMaterialProfileFacts(material: MaterialRecord): MaterialProfileFact[] {
  return [
    { label: "应用", value: material.typical_uses || "未记录" },
    { label: "纹理", value: material.texture || "未记录" },
    { label: "结构", value: material.structure || "未记录" },
    { label: "光泽", value: material.gloss || "未记录" },
    { label: "透明度", value: material.transparency || "未记录" },
    { label: "触感温度", value: material.temperature_feel || "未记录" },
  ];
}

/**
 * Exact 10 visual, tactile & durability attributes from src/app/material-detail/page.tsx:148-157
 */
export function getMaterialDurabilityAttributes(
  material: MaterialRecord
): MaterialAttributeItem[] {
  return [
    { key: "color", label: "颜色", value: material.color || "未记录" },
    { key: "weight", label: "重量感", value: material.weight || "未记录" },
    { key: "hardness", label: "硬度", value: material.hardness || "未记录" },
    { key: "chemical_props", label: "耐化学性", value: material.chemical_props || "未记录" },
    { key: "weather_resistance", label: "耐候性", value: material.weather_resistance || "未记录" },
    { key: "uv_resistance", label: "抗紫外线", value: material.uv_resistance || "未记录" },
    { key: "scratch_resistance", label: "耐刮性", value: material.scratch_resistance || "未记录" },
    { key: "flame_retardant", label: "阻燃性", value: material.flame_retardant || "未记录" },
    { key: "acoustic", label: "声学特性", value: material.acoustic || "未记录" },
    { key: "odor", label: "气味", value: material.odor || "未记录" },
  ];
}

/** Pre-computed profile facts & 10 durability attributes for ONA1207 */
export const HERO_MATERIAL_PROFILE_FACTS: readonly MaterialProfileFact[] =
  getMaterialProfileFacts(HERO_MATERIAL);

export const HERO_MATERIAL_DURABILITY_ATTRIBUTES: readonly MaterialAttributeItem[] =
  getMaterialDurabilityAttributes(HERO_MATERIAL);

/** Exact renewable badge label helper from src/app/materials/page.tsx:33-38 */
export function formatRenewableLabel(value: string | null): string {
  if (!value) return "未记录";
  if (/^yes$/i.test(value)) return "是";
  if (/^no$/i.test(value)) return "否";
  return value;
}

/** Exact MaterialContextBar footer note from src/app/components/MaterialContextBar.tsx:59 */
export const MATERIAL_CONTEXT_FOOTER_NOTE =
  "材料身份、纹理与性能描述将同步到需求、提示词、生图和识图；碳估算仅在显式映射后使用通用模型。";
