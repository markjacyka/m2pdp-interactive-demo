/**
 * Verbatim 4D Material Experience (Ma2E4) Schema, Static Restored Draft,
 * Agent 1 Requirements, 10D Prompt Package + Agent 6/3/5 Data & banana3 Cases.
 *
 * Verified directly against:
 * - m2pdp-complete-package/project/src/app/lib/experienceScale/{types,i18n}.ts
 * - m2pdp-complete-package/project/src/app/components/ExperienceScale/*.tsx
 * - m2pdp-complete-package/project/src/app/api/agent/generate-prompts/route.ts
 * - SPEC.md §§1.2, 1.3, 4.1 Invariant 7, 4.2, 7.2, 7.3
 */

// ==================== 4D Experience / Ma2E4 Verbatim Types ====================

export type ScaleValue = 1 | 2 | 3 | 4 | 5 | 6 | 7;
export type ValenceValue = -3 | -2 | -1 | 0 | 1 | 2 | 3;

export type SensorialSliderKey =
  | "visualSmoothRough"
  | "visualGlossyMatte"
  | "visualLightHeavy"
  | "tactileSoftHard"
  | "tactileWarmCold"
  | "tactileFlexibleRigid"
  | "auditorySilentResonant"
  | "olfactoryScentlessScented";

export type InterpretiveSliderKey =
  | "culturalTraditionalModern"
  | "culturalEasternWestern"
  | "culturalNaturalArtificial"
  | "emotionalColdWarm"
  | "emotionalSeriousPlayful"
  | "emotionalSimpleComplex"
  | "symbolicLuxuriousPlain"
  | "symbolicUniqueOrdinary"
  | "symbolicDurableFleeting";

export type EmotionTag =
  | "pleasure"
  | "curiosity"
  | "surprise"
  | "calm"
  | "nostalgia"
  | "trust"
  | "disgust"
  | "anxiety"
  | "confusion"
  | "disappointment";

export type ActionTag =
  | "touch"
  | "tap"
  | "weigh"
  | "bend"
  | "smell"
  | "observe"
  | "compare"
  | "inquire";

export interface BipolarSliderDef<K extends string = string> {
  key: K;
  group: string;
  labelLeft: string;
  labelRight: string;
  min: 1;
  max: 7;
  ticks: readonly [1, 2, 3, 4, 5, 6, 7];
  /** Optional interaction ID if actively dragged by cursor in Act 2 */
  interactionId?: string;
}

export interface EmotionTagItem {
  id: EmotionTag;
  label: string;
  iconName:
    | "Smile"
    | "Search"
    | "Sparkles"
    | "Cloud"
    | "Clock"
    | "ShieldCheck"
    | "Frown"
    | "AlertTriangle"
    | "HelpCircle"
    | "HeartCrack";
  interactionId?: string;
}

export interface ActionTagItem {
  id: ActionTag;
  label: string;
  iconName:
    | "Hand"
    | "Pointer"
    | "Scale3D"
    | "GitBranch"
    | "Wind"
    | "Eye"
    | "GitCompare"
    | "MessageCircle";
  interactionId?: string;
}

export interface EmotionDetail {
  intensity: number; // 1..7
  valence: number; // -3..+3
  reason: string;
}

export interface ActionDetail {
  intendedAction: string;
  actualAction: string;
  observation: string;
}

// ==================== Verbatim Chinese Labels (experienceScale/i18n.ts) ====================

export const EXPERIENCE_SCALE_LABELS = {
  modalTitle: "材料体验评估量表",
  draftRestoredBadge: "已恢复草稿",
  languageSwitch: "EN",
  saveDraft: "保存草稿",
  resetForm: "重置表单",
  exportLabel: "导出 ▾",
  exportJson: "导出 JSON",
  exportCsv: "导出 CSV",
  submitEvaluation: "提交评估",
  submitting: "生成中...",

  basicInfoTitle: "基础材料信息",
  materialName: "材料名称",
  materialNamePlaceholder: "请输入材料名称",
  evaluatorName: "评估者姓名",
  evaluatorNamePlaceholder: "请输入评估者姓名",

  sensorialTitle: "感官体验",
  sensorialInstruction: "请通过滑块评估材料的感官特性。",

  interpretiveTitle: "意义联想",
  interpretiveInstruction: "请评估材料给您带来的文化和情感联想。",

  affectiveTitle: "情绪反应",
  affectiveInstruction: "请选择您感受到的情绪，并填写强度、愉悦度和原因。",
  intensity: "强度",
  valence: "愉悦度",
  reason: "原因",
  reasonPlaceholder: "请描述触发该情绪的原因",
  negativeValence: "消极",
  neutralValence: "中性",
  positiveValence: "积极",

  performativeTitle: "行为表现",
  performativeInstruction: "请选择您想要对材料进行的动作，并记录相关观察。",
  intendedAction: "想做的动作",
  intendedActionPlaceholder: "描述您想对材料进行的动作",
  actualAction: "实际动作",
  actualActionPlaceholder: "描述您实际对材料进行的动作",
  observation: "研究者观察",
  observationPlaceholder: "研究者记录观察到的行为",

  physicalPropertiesTitle: "物理特性",
  physicalPropertiesPlaceholder: "请描述材料的物理特性，如密度、硬度、弹性等...",
} as const;

export const SCALE_TICKS_1_7 = [1, 2, 3, 4, 5, 6, 7] as const;
export const VALENCE_TICKS = [-3, -2, -1, 0, 1, 2, 3] as const;

/**
 * Exact 8 Sensorial bipolar semantic differential sliders (SensorialSection.tsx)
 * Left = 1 .. Right = 7
 */
export const SENSORIAL_SLIDERS: readonly BipolarSliderDef<SensorialSliderKey>[] = [
  // 视觉 (3)
  {
    key: "visualSmoothRough",
    group: "视觉",
    labelLeft: "光滑",
    labelRight: "粗糙",
    min: 1,
    max: 7,
    ticks: SCALE_TICKS_1_7,
    interactionId: "E06_SLIDER_SMOOTH_ROUGH",
  },
  {
    key: "visualGlossyMatte",
    group: "视觉",
    labelLeft: "光泽",
    labelRight: "哑光",
    min: 1,
    max: 7,
    ticks: SCALE_TICKS_1_7,
  },
  {
    key: "visualLightHeavy",
    group: "视觉",
    labelLeft: "轻盈",
    labelRight: "厚重",
    min: 1,
    max: 7,
    ticks: SCALE_TICKS_1_7,
  },
  // 触觉 (3)
  {
    key: "tactileSoftHard",
    group: "触觉",
    labelLeft: "柔软",
    labelRight: "坚硬",
    min: 1,
    max: 7,
    ticks: SCALE_TICKS_1_7,
    interactionId: "E07_SLIDER_SOFT_HARD",
  },
  {
    key: "tactileWarmCold",
    group: "触觉",
    labelLeft: "温暖",
    labelRight: "冰冷",
    min: 1,
    max: 7,
    ticks: SCALE_TICKS_1_7,
  },
  {
    key: "tactileFlexibleRigid",
    group: "触觉",
    labelLeft: "柔韧",
    labelRight: "刚硬",
    min: 1,
    max: 7,
    ticks: SCALE_TICKS_1_7,
  },
  // 听觉 (1)
  {
    key: "auditorySilentResonant",
    group: "听觉",
    labelLeft: "静默",
    labelRight: "共鸣",
    min: 1,
    max: 7,
    ticks: SCALE_TICKS_1_7,
  },
  // 嗅觉 (1)
  {
    key: "olfactoryScentlessScented",
    group: "嗅觉",
    labelLeft: "无味",
    labelRight: "有味",
    min: 1,
    max: 7,
    ticks: SCALE_TICKS_1_7,
  },
];

/**
 * Exact 9 Interpretive bipolar semantic differential sliders (InterpretiveSection.tsx)
 * Left = 1 .. Right = 7
 */
export const INTERPRETIVE_SLIDERS: readonly BipolarSliderDef<InterpretiveSliderKey>[] = [
  // 文化 (3)
  {
    key: "culturalTraditionalModern",
    group: "文化",
    labelLeft: "传统",
    labelRight: "现代",
    min: 1,
    max: 7,
    ticks: SCALE_TICKS_1_7,
    interactionId: "E08_SLIDER_TRAD_MOD",
  },
  {
    key: "culturalEasternWestern",
    group: "文化",
    labelLeft: "东方",
    labelRight: "西方",
    min: 1,
    max: 7,
    ticks: SCALE_TICKS_1_7,
  },
  {
    key: "culturalNaturalArtificial",
    group: "文化",
    labelLeft: "自然",
    labelRight: "人工",
    min: 1,
    max: 7,
    ticks: SCALE_TICKS_1_7,
  },
  // 情感 (3)
  {
    key: "emotionalColdWarm",
    group: "情感",
    labelLeft: "冷漠",
    labelRight: "温暖",
    min: 1,
    max: 7,
    ticks: SCALE_TICKS_1_7,
  },
  {
    key: "emotionalSeriousPlayful",
    group: "情感",
    labelLeft: "严肃",
    labelRight: "趣味",
    min: 1,
    max: 7,
    ticks: SCALE_TICKS_1_7,
  },
  {
    key: "emotionalSimpleComplex",
    group: "情感",
    labelLeft: "简约",
    labelRight: "繁复",
    min: 1,
    max: 7,
    ticks: SCALE_TICKS_1_7,
  },
  // 象征 (3)
  {
    key: "symbolicLuxuriousPlain",
    group: "象征",
    labelLeft: "奢华",
    labelRight: "朴素",
    min: 1,
    max: 7,
    ticks: SCALE_TICKS_1_7,
  },
  {
    key: "symbolicUniqueOrdinary",
    group: "象征",
    labelLeft: "独特",
    labelRight: "普通",
    min: 1,
    max: 7,
    ticks: SCALE_TICKS_1_7,
  },
  {
    key: "symbolicDurableFleeting",
    group: "象征",
    labelLeft: "恒久",
    labelRight: "短暂",
    min: 1,
    max: 7,
    ticks: SCALE_TICKS_1_7,
  },
];

/** Exact 10 Affective emotion pills (AffectiveSection.tsx) */
export const EMOTION_TAG_ITEMS: readonly EmotionTagItem[] = [
  { id: "pleasure", label: "愉悦", iconName: "Smile" },
  {
    id: "curiosity",
    label: "好奇",
    iconName: "Search",
    interactionId: "E09_EMOTION_CURIOSITY",
  },
  { id: "surprise", label: "惊喜", iconName: "Sparkles" },
  { id: "calm", label: "平静", iconName: "Cloud" },
  { id: "nostalgia", label: "怀旧", iconName: "Clock" },
  { id: "trust", label: "信任", iconName: "ShieldCheck" },
  { id: "disgust", label: "厌恶", iconName: "Frown" },
  { id: "anxiety", label: "焦虑", iconName: "AlertTriangle" },
  { id: "confusion", label: "困惑", iconName: "HelpCircle" },
  { id: "disappointment", label: "失望", iconName: "HeartCrack" },
];

/** Exact 8 Performative action pills (PerformativeSection.tsx) */
export const ACTION_TAG_ITEMS: readonly ActionTagItem[] = [
  {
    id: "touch",
    label: "触摸",
    iconName: "Hand",
    interactionId: "E11_ACTION_TOUCH",
  },
  { id: "tap", label: "敲击", iconName: "Pointer" },
  { id: "weigh", label: "掂量", iconName: "Scale3D" },
  { id: "bend", label: "弯曲", iconName: "GitBranch" },
  { id: "smell", label: "闻嗅", iconName: "Wind" },
  { id: "observe", label: "观察", iconName: "Eye" },
  { id: "compare", label: "对比", iconName: "GitCompare" },
  { id: "inquire", label: "询问", iconName: "MessageCircle" },
];

/**
 * Static Restored-Draft State via loadDraft() (SPEC.md §4.1 Invariant 7 & §7.3).
 *
 * CRITICAL INVARIANT:
 * - ONLY E06 (visualSmoothRough), E07 (tactileSoftHard), E08 (culturalTraditionalModern)
 *   start at default 4 and animate under cursor drag (4 -> 6).
 * - All other draft sliders, BasicInfo, pre-filled `trust` EmotionDetailCard,
 *   pre-filled `observe` ActionDetailCard, and `physicalProperties` remain 100% STATIC
 *   from modal open — ZERO phantom or un-clicked field changes!
 */
export const INITIAL_SCALE_DRAFT = {
  basicInfo: {
    materialName: "Nabasco 8040 – Biobased Facade",
    evaluatorName: "林知行",
  },
  sensorial: {
    visualSmoothRough: 4 as ScaleValue, // Dragged by E06: 4 -> 6
    visualGlossyMatte: 5 as ScaleValue,
    visualLightHeavy: 4 as ScaleValue,
    tactileSoftHard: 4 as ScaleValue, // Dragged by E07: 4 -> 6
    tactileWarmCold: 4 as ScaleValue,
    tactileFlexibleRigid: 6 as ScaleValue,
    auditorySilentResonant: 2 as ScaleValue,
    olfactoryScentlessScented: 1 as ScaleValue,
  } as Record<SensorialSliderKey, ScaleValue>,
  interpretive: {
    culturalTraditionalModern: 4 as ScaleValue, // Dragged by E08: 4 -> 6
    culturalEasternWestern: 4 as ScaleValue,
    culturalNaturalArtificial: 2 as ScaleValue,
    emotionalColdWarm: 5 as ScaleValue,
    emotionalSeriousPlayful: 3 as ScaleValue,
    emotionalSimpleComplex: 3 as ScaleValue,
    symbolicLuxuriousPlain: 3 as ScaleValue,
    symbolicUniqueOrdinary: 2 as ScaleValue,
    symbolicDurableFleeting: 2 as ScaleValue,
  } as Record<InterpretiveSliderKey, ScaleValue>,
  affective: {
    selectedEmotions: ["trust"] as EmotionTag[],
    draftTrustDetail: {
      intensity: 6,
      valence: 3,
      reason: "芦苇生物基复合基体致密稳固，零气味且兼具建筑级耐候信任感。",
    } as EmotionDetail,
    /** Source createDefaultEmotionDetail() used when E09 clicks curiosity */
    defaultCuriosityDetail: {
      intensity: 4,
      valence: 0, // Dragged by E10 strictly 0 -> +2; reason remains empty!
      reason: "",
    } as EmotionDetail,
  },
  performative: {
    selectedActions: ["observe"] as ActionTag[],
    draftObserveDetail: {
      intendedAction: "在侧光下观察表面有机胞腔浮雕的几何深度与微颗粒质感",
      actualAction: "45° 倾斜样板并近距检视哑光深炭棕表面的光线过渡",
      observation: "受试者对立体胞腔起伏停留约 18 秒，表现出强烈的进一步触摸倾向",
    } as ActionDetail,
    /** Source createDefaultActionDetail() used when E11 clicks touch (empty placeholders) */
    defaultTouchDetail: {
      intendedAction: "",
      actualAction: "",
      observation: "",
    } as ActionDetail,
  },
  physicalProperties:
    "100% 区域芦苇生物质与再生矿物复合，闭合致密结构、不透明 (0%)、刚性高硬度、耐候抗紫外线与阻燃优良，自然深炭棕色随时间老化呈温润哑光棕。",
} as const;

// ==================== Agent 1: Design Requirement Proposals ====================

export interface RequirementProposal {
  id: string;
  title: string;
  content: string;
  subjectiveTraits: readonly string[];
  objectiveTraits: readonly string[];
  interactionId?: string;
}

export const AGENT1_REQUIREMENTS: readonly RequirementProposal[] = [
  {
    id: "req-1",
    title: "Nabasco 仿生声学桌面氛围灯音箱",
    content:
      "以 Nabasco 8040 芦苇矿物生物基复合材料的立体胞腔浮雕与刚性哑光炭棕表面为核心，打造集桌面声学音箱与 2700K 内凹环形氛围光于一体的极简雕塑产品，激发用户近距观察与触摸探索欲。",
    subjectiveTraits: ["有机胞腔探索欲", "温润哑光信任感", "现代建筑雕塑感"],
    objectiveTraits: ["100% 生物基复合", "高硬度耐刮壳体", "中等声学阻尼"],
    interactionId: "E13_REQ_CARD_1",
  },
  {
    id: "req-2",
    title: "Nabasco 模块化建筑桌面声学吸音屏风",
    content:
      "延续材料在建筑立面中的结构刚性与耐候特性，通过可拼接的蜂窝胞腔单元吸收近场办公反射声波，营造专注沉稳的低碳工作微环境。",
    subjectiveTraits: ["沉稳低噪专注", "自然肌理亲和"],
    objectiveTraits: ["闭合致密结构", "优良阻燃耐候", "可再生芦苇基"],
  },
  {
    id: "req-3",
    title: "Nabasco 雕塑感床头感应夜灯与收纳底座",
    content:
      "利用材料零气味环保属性与自然深炭棕色微颗粒光影过渡，以温和漫反射光缝勾勒床头微建筑轮廓，呈现耐久隽永的居家美学。",
    subjectiveTraits: ["光影浮雕层次", "安静温润触觉"],
    objectiveTraits: ["零气味环保基体", "中等重量防倾倒", "哑光老化耐污"],
  },
];

// ==================== Agent 2, 3, 6: Exact 10D Prompt Matrix ====================

export interface PromptDimension {
  id: string;
  name: string;
  prompts: readonly string[];
  isCustom?: boolean;
  /** Interaction ID for clickable demo pill (E14) */
  featuredPrompt?: string;
  featuredInteractionId?: string;
}

/**
 * ALL 10 exact source dimensions verified verbatim against
 * m2pdp-complete-package/project/src/app/api/agent/generate-prompts/route.ts
 */
export const BASE_PROMPT_DIMENSIONS: readonly PromptDimension[] = [
  {
    id: "basic-product-description",
    name: "基础产品描述",
    prompts: ["桌面氛围灯音箱", "单体圆柱雕塑", "精密铣削底座", "顶盖触控交互"],
  },
  {
    id: "material-identity",
    name: "材料身份",
    prompts: ["Nabasco 8040", "芦苇生物基复合", "再生矿物填料", "100% 可再生"],
  },
  {
    id: "material-texture",
    name: "材质纹理",
    prompts: ["有机胞腔浮雕", "沃罗诺伊微孔", "粗糙颗粒肌理", "模压立体纹理"],
    featuredPrompt: "有机胞腔浮雕",
    featuredInteractionId: "E14_TAG_CELLULAR",
  },
  {
    id: "color",
    name: "色彩",
    prompts: ["深炭褐本色", "石墨暖棕过渡", "2700K 琥珀暖光", "低饱和高级灰"],
  },
  {
    id: "optical-properties",
    name: "材料光学表现",
    prompts: ["缎面哑光涂饰", "棱脊柔和微光", "漫反射光影", "零透光致密体"],
  },
  {
    id: "material-experience",
    name: "材料体验/情感语义",
    prompts: ["现代自然主义", "可触雕塑好奇感", "建筑级信任感", "生态可持续叙事"],
  },
  {
    id: "morphology-geometry",
    name: "形态结构/几何特征",
    prompts: ["一体成型筒体", "内凹环形灯缝", "微倒角顶缘", "稳定重心比例"],
  },
  {
    id: "usage-context",
    name: "使用场景/应用语境",
    prompts: ["建筑师工作室", "暖石展台陈列", "现代橡木桌面", "静谧居家书房"],
  },
  {
    id: "lighting-composition",
    name: "光照/镜头/构图",
    prompts: ["45度主视英雄角", "建筑柔和侧光", "商业影棚布光", "8K 超清锐利"],
  },
  {
    id: "style-design-language",
    name: "风格/设计语言",
    prompts: ["博朗极简美学", "B&O 声学质感", "当代工业设计", "无文字无标识"],
  },
];

/** Agent 6 Custom Dimension added at E15 into slot 11 of the 3×4 grid */
export const CUSTOM_PROMPT_DIMENSION: PromptDimension = {
  id: "custom-acoustic-interaction",
  name: "声学交互结构",
  prompts: ["隐藏声学格栅", "漫反射暖光缝", "阻尼触控顶盖"],
  isCustom: true,
};

export const INITIAL_MAIN_PROMPT =
  "桌面氛围灯音箱 Nabasco 8040 芦苇生物基复合 深炭褐本色 缎面哑光涂饰 内凹环形灯缝 博朗极简美学 45度主视英雄角";

export const E14_APPENDED_KEYWORD = "有机胞腔浮雕";

export const AFTER_E14_MAIN_PROMPT = `${INITIAL_MAIN_PROMPT} ${E14_APPENDED_KEYWORD}`;

/**
 * Exact Agent 3 optimized English prompt (SPEC.md §7.2) displayed after E16.
 * Matches the prompt used to generate banana3 cases in public/assets/cases/.
 */
export const CANONICAL_OPTIMIZED_PROMPT =
  "sculptural desktop acoustic speaker and ambient table lamp, outer monolithic cylindrical shell crafted directly from Nabasco 8040 dark charcoal-brown biobased reed-mineral composite with organic Voronoi cellular 3D relief texture, satin-matte finish with soft specular ridge highlights, recessed warm 2700K amber architectural light grazing from an inner ring seam, subtle precision-milled dark base, minimalist contemporary industrial design inspired by Braun and Bang & Olufsen, tactile ergonomic rounded top control cap, studio product photography on warm stone gallery plinth, soft architectural side-lighting, 45-degree hero angle, ultra sharp 8K, zero text or logos";

// ==================== Agent 4 & 5: banana3 Cases & Vision Optimization ====================

export interface Banana3CaseItem {
  id: string;
  title: string;
  subtitle: string;
  /** Relative path under public/ for Remotion staticFile() */
  localImagePath: string;
  aspectRatio: "16:9";
  prompt: string;
  timestampDisplay: string;
  interactionId?: string;
}

export const BANANA3_CASES: readonly Banana3CaseItem[] = [
  {
    id: "case_01_hero",
    title: "方案 A · 主视角仿生声学氛围灯音箱",
    subtitle: "45° 商业影棚主视角 · Nabasco 8040 胞腔浮雕",
    localImagePath: "assets/cases/case_01_hero.png",
    aspectRatio: "16:9",
    prompt: CANONICAL_OPTIMIZED_PROMPT,
    timestampDisplay: "12/26 14:28",
    interactionId: "E18_GALLERY_CASE_1",
  },
  {
    id: "case_02_detail",
    title: "方案 B · 胞腔浮雕与暖光缝微距细节",
    subtitle: "表面触感微距 · 2700K 掠射光影层次",
    localImagePath: "assets/cases/case_02_detail.png",
    aspectRatio: "16:9",
    prompt: CANONICAL_OPTIMIZED_PROMPT,
    timestampDisplay: "12/26 14:28",
  },
  {
    id: "case_03_context",
    title: "方案 C · 建筑师橡木书桌场景应用",
    subtitle: "午后柔光语境 · 空间尺度与环境融合",
    localImagePath: "assets/cases/case_03_context.png",
    aspectRatio: "16:9",
    prompt: CANONICAL_OPTIMIZED_PROMPT,
    timestampDisplay: "12/26 14:28",
  },
  {
    id: "case_04_variant",
    title: "方案 D · 水平桌面声学条形变体",
    subtitle: "同系列形态延展 · 底部暖光悬浮底座",
    localImagePath: "assets/cases/case_04_variant.png",
    aspectRatio: "16:9",
    prompt: CANONICAL_OPTIMIZED_PROMPT,
    timestampDisplay: "12/26 14:28",
  },
];

/** Exact Aspect Ratio options from src/app/components/ImageGenerationPanel.tsx */
export const ASPECT_RATIO_OPTIONS = [
  { id: "1:1", label: "1:1 正方形", boxW: 16, boxH: 16 },
  { id: "16:9", label: "16:9 宽屏", boxW: 20, boxH: 12 },
  { id: "4:3", label: "4:3 标准屏", boxW: 18, boxH: 14 },
  { id: "9:16", label: "9:16 竖屏", boxW: 11, boxH: 18 },
  { id: "3:4", label: "3:4 竖方", boxW: 13, boxH: 17 },
] as const;

/** Agent 5 Vision Analysis Chinese text displayed after E20 (page.tsx:419 leaves currentPrompt unchanged!) */
export const AGENT5_VISION_ANALYSIS =
  "识别确认主图忠实还原了 Nabasco 8040 深炭棕沃罗诺伊胞腔浮雕与缎面哑光微高光，内凹 2700K 暖光缝与倒角顶盖结构清晰。已向「材质纹理」与「光照/镜头/构图」维度追加 2 组微距触感与掠射光影关键词，当前提示词输入框保持原样以便手动挑选叠加。";

export interface Agent5PromptAddition {
  categoryId: string;
  categoryName: string;
  basePrompts: readonly string[];
  addedPrompts: readonly string[];
  badgeText: string; // e.g. "· 2 个识图优化"
}

export const AGENT5_PROMPT_ADDITIONS: readonly Agent5PromptAddition[] = [
  {
    categoryId: "material-texture",
    categoryName: "材质纹理",
    basePrompts: ["有机胞腔浮雕", "沃罗诺伊微孔", "粗糙颗粒肌理", "模压立体纹理"],
    addedPrompts: ["微距纤维颗粒", "深浅起伏浮雕"],
    badgeText: "· 2 个识图优化",
  },
  {
    categoryId: "lighting-composition",
    categoryName: "光照/镜头/构图",
    basePrompts: ["45度主视英雄角", "建筑柔和侧光", "商业影棚布光", "8K 超清锐利"],
    addedPrompts: ["轮廓掠射高光", "浅景深焦平面"],
    badgeText: "· 2 个识图优化",
  },
];

/** Complete Session confirmation toast displayed cleanly across f1730..f1769 after E22 */
export const COMPLETE_SESSION_TOAST =
  "✓ 会话摘要已保存 · 体验量表 + 提示词 + 4 张设计图";
