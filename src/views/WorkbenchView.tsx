import React, { useRef, useState } from "react";
import {
  Check,
  CheckCircle2,
  Edit3,
  Eye,
  FileText,
  Image as ImageIcon,
  Layers,
  Loader2,
  Maximize2,
  Plus,
  RefreshCw,
  RotateCcw,
  Save,
  SlidersHorizontal,
  Sparkles,
  Star,
  Upload,
  Wand2,
  Zap,
} from "lucide-react";
import { CarbonCalculatorPanel } from "../components/CarbonCalculatorPanel";
import type { ExperienceScaleFormState } from "../components/ExperienceScaleModal";
import type { MaterialRecord } from "../data/materialsData";
import {
  AGENT1_REQUIREMENTS,
  AGENT5_PROMPT_ADDITIONS,
  AGENT5_VISION_ANALYSIS,
  ASPECT_RATIO_OPTIONS,
  BANANA3_CASES,
  BASE_PROMPT_DIMENSIONS,
  CANONICAL_OPTIMIZED_PROMPT,
  CUSTOM_PROMPT_DIMENSION,
  INITIAL_MAIN_PROMPT,
  type Banana3CaseItem,
  type PromptDimension,
  type RequirementProposal,
} from "../data/scaleAndPromptData";
import { ACCENT_COLORS, GALLERY_COLORS, MONO_FAMILY, SHADOWS } from "../theme";
import { assetUrl } from "../utils/assetUrl";

const ALT_REQUIREMENTS: readonly RequirementProposal[] = [
  {
    id: "req-alt-1",
    title: "Nabasco 建筑感模块化桌面理线器与无线充底座",
    content:
      "充分发挥材料高硬度、耐刮擦与深炭棕微颗粒哑光肌理，结合磁吸模块化槽位实现办公桌面理线与 15W 无线充电一体化，展现建筑构件般的冷静秩序感。",
    subjectiveTraits: ["建筑秩序感", "低调沉稳触感", "精工耐久信任"],
    objectiveTraits: ["高硬度耐磨表面", "100% 生物基壳体", "防滑中等自重"],
  },
  {
    id: "req-alt-2",
    title: "Nabasco 低碳户外庭院太阳能路径导视灯",
    content:
      "直接延续 Nabasco 8040 的建筑外立面级耐候、抗紫外线与阻燃特性，以有机胞腔浮雕折射 2700K 柔和下射地光，与自然植物景观无痕融合。",
    subjectiveTraits: ["自然生态共生", "温润老化美感"],
    objectiveTraits: ["户外耐候抗 UV", "优良阻燃安全", "零维护哑光老化"],
  },
  {
    id: "req-alt-3",
    title: "Nabasco 声学阻尼黑胶唱片桌面防震支座",
    content:
      "利用芦苇矿物复合材料的中等声学阻尼与闭合致密结构，吸收桌面低频共振，打造兼具展陈雕塑感与声学隔离性能的 Hi-Fi 桌面配件。",
    subjectiveTraits: ["声学发烧质感", "现代雕塑语言"],
    objectiveTraits: ["闭合致密结构", "中等声学阻尼", "零气味室内安全"],
  },
];

export interface WorkbenchViewProps {
  primaryMaterial: MaterialRecord | null;
  mappedCarbonModelId: string | null;
  scaleSubmitted: boolean;
  scaleData: ExperienceScaleFormState;
  onOpenScaleModal: () => void;
  requirements: RequirementProposal[];
  onSetRequirements: (reqs: RequirementProposal[]) => void;
  selectedReqId: string | null;
  onSelectRequirement: (req: RequirementProposal) => void;
  currentPrompt: string;
  onChangePrompt: (prompt: string) => void;
  promptOptimized: boolean;
  onSetPromptOptimized: (v: boolean) => void;
  customDimensions: PromptDimension[];
  onAddCustomDimension: (dim: PromptDimension) => void;
  generatedCases: Banana3CaseItem[];
  onSetGeneratedCases: (cases: Banana3CaseItem[]) => void;
  favoritedCaseIds: string[];
  onOpenImageViewer: (index: number) => void;
  visionAnalyzed: boolean;
  carbonModelId: string;
  onChangeCarbonModel: (id: string) => void;
  processId: string;
  onChangeProcess: (id: string) => void;
  weight: number;
  onChangeWeight: (w: number) => void;
  transportDistance: number;
  onChangeTransportDistance: (d: number) => void;
  onLoadFullDemo: () => void;
  onResetWorkbench: () => void;
  onToast: (msg: string) => void;
}

export const WorkbenchView: React.FC<WorkbenchViewProps> = ({
  primaryMaterial,
  mappedCarbonModelId,
  scaleSubmitted,
  scaleData,
  onOpenScaleModal,
  requirements,
  onSetRequirements,
  selectedReqId,
  onSelectRequirement,
  currentPrompt,
  onChangePrompt,
  promptOptimized,
  onSetPromptOptimized,
  customDimensions,
  onAddCustomDimension,
  generatedCases,
  onSetGeneratedCases,
  favoritedCaseIds,
  onOpenImageViewer,
  visionAnalyzed,
  carbonModelId,
  onChangeCarbonModel,
  processId,
  onChangeProcess,
  weight,
  onChangeWeight,
  transportDistance,
  onChangeTransportDistance,
  onLoadFullDemo,
  onResetWorkbench,
  onToast,
}) => {
  const [inputMode, setInputMode] = useState<"upload" | "text" | "scale">("scale");
  const [textBrief, setTextBrief] = useState(
    "基于 Nabasco 8040 芦苇生物基复合材料的立体胞腔纹理与哑光深炭棕视觉质感，设计一款面向现代书房与建筑师工作台的声学或氛围照明桌面产品。"
  );
  const [uploadedFileName, setUploadedFileName] = useState<string | null>(null);
  const [generatingReqs, setGeneratingReqs] = useState(false);
  const [usingAltReqs, setUsingAltReqs] = useState(false);
  const [editingReqId, setEditingReqId] = useState<string | null>(null);
  const [optimizingPrompt, setOptimizingPrompt] = useState(false);
  const [showShimmer, setShowShimmer] = useState(false);

  // Agent 6 Custom Dimension inline creator
  const [addingCustomDim, setAddingCustomDim] = useState(false);
  const [customDimName, setCustomDimName] = useState("声学交互结构");

  // Agent 4 Image generation controls
  const [imageCount, setImageCount] = useState<number>(4);
  const [aspectRatio, setAspectRatio] = useState<string>("16:9");
  const [generatingImages, setGeneratingImages] = useState(false);

  const fileInputRef = useRef<HTMLInputElement>(null);

  const matName = primaryMaterial?.name ?? "当前材料";

  const triggerGenerateReqsFromText = () => {
    if (!textBrief.trim()) {
      onToast("请先输入材料需求描述");
      return;
    }
    setGeneratingReqs(true);
    setTimeout(() => {
      const nextReqs: RequirementProposal[] = AGENT1_REQUIREMENTS.map((r) => ({
        ...r,
        title: primaryMaterial
          ? r.title.replace("Nabasco", primaryMaterial.name.split(" ")[0])
          : r.title,
      }));
      onSetRequirements(nextReqs);
      setGeneratingReqs(false);
      onToast("智能体 1 已结合材料库上下文生成 3 个产品设计需求方向");
    }, 450);
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploadedFileName(file.name);
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === "string" && reader.result.trim()) {
        setTextBrief(reader.result.slice(0, 600));
      }
      triggerGenerateReqsFromText();
    };
    reader.readAsText(file);
  };

  const handleShuffleRequirements = () => {
    const nextAlt = !usingAltReqs;
    setUsingAltReqs(nextAlt);
    const source = nextAlt ? ALT_REQUIREMENTS : AGENT1_REQUIREMENTS;
    onSetRequirements(source.map((r) => ({ ...r })));
    onToast("智能体 1 已为您刷新一组新的设计需求方向");
  };

  const handleTogglePromptTag = (tag: string) => {
    const trimmed = currentPrompt.trim();
    if (trimmed.includes(tag)) {
      const next = trimmed
        .split(/\s+/)
        .filter((part) => part !== tag)
        .join(" ");
      onChangePrompt(next);
    } else {
      onChangePrompt(trimmed ? `${trimmed} ${tag}` : tag);
    }
  };

  const handleAddCustomDimension = () => {
    const name = customDimName.trim();
    if (!name) return;
    if (
      name === CUSTOM_PROMPT_DIMENSION.name &&
      !customDimensions.some((d) => d.id === CUSTOM_PROMPT_DIMENSION.id)
    ) {
      onAddCustomDimension(CUSTOM_PROMPT_DIMENSION);
    } else {
      const newDim: PromptDimension = {
        id: `custom-${Date.now()}`,
        name,
        prompts: [
          `${name.slice(0, 2)}精密结构`,
          `一体成型${name.slice(-2)}`,
          "人机触感过渡",
          "低耗材装配",
        ],
        isCustom: true,
      };
      onAddCustomDimension(newDim);
    }
    setAddingCustomDim(false);
    setCustomDimName("");
    onToast(`智能体 6 已生成自定义维度「${name}」`);
  };

  const handleOptimizePrompt = () => {
    setOptimizingPrompt(true);
    setTimeout(() => {
      setOptimizingPrompt(false);
      onChangePrompt(CANONICAL_OPTIMIZED_PROMPT);
      onSetPromptOptimized(true);
      setShowShimmer(true);
      setTimeout(() => setShowShimmer(false), 900);
      onToast("智能体 3 已结合主材料视觉约束优化为英文工业设计提示词");
    }, 450);
  };

  const handleSavePrompt = () => {
    if (navigator.clipboard?.writeText) {
      navigator.clipboard.writeText(currentPrompt).catch(() => {});
    }
    onToast("已保存当前提示词并复制到剪贴板");
  };

  const handleGenerateImages = () => {
    setGeneratingImages(true);
    setTimeout(() => {
      const slice = BANANA3_CASES.slice(0, imageCount).map((c) => ({
        ...c,
        prompt: currentPrompt || c.prompt,
      }));
      onSetGeneratedCases(slice);
      setGeneratingImages(false);
      onToast(`智能体 4 已并行输出 ${slice.length} 张 ${aspectRatio} 材质约束设计方案`);
    }, 650);
  };

  const allDimensions = [...BASE_PROMPT_DIMENSIONS, ...customDimensions];
  const promptSectionReady = Boolean(selectedReqId) || Boolean(currentPrompt.trim());

  const stepStates = [
    { num: "01", label: "主材锁定", done: Boolean(primaryMaterial) },
    { num: "02", label: "Ma2E4 量表", done: scaleSubmitted },
    { num: "03", label: "需求方案", done: Boolean(selectedReqId) },
    { num: "04", label: "10维提示词", done: promptOptimized || customDimensions.length > 0 },
    { num: "05", label: "生图与识图", done: visionAnalyzed },
  ];

  return (
    <div style={{ padding: "18px 24px 44px 24px", display: "flex", flexDirection: "column", gap: 16 }}>
      {/* Interactive Guided Workflow Strip */}
      <div
        style={{
          borderRadius: 12,
          backgroundColor: GALLERY_COLORS.card,
          border: `1px solid ${GALLERY_COLORS.border}`,
          padding: "10px 16px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          flexWrap: "wrap",
          gap: 12,
          boxShadow: SHADOWS.card,
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 8, flexWrap: "wrap" }}>
          <span
            style={{
              fontFamily: MONO_FAMILY,
              fontSize: 10.5,
              fontWeight: 700,
              letterSpacing: "0.14em",
              color: GALLERY_COLORS.inkMuted,
              marginRight: 4,
            }}
          >
            WORKFLOW
          </span>
          {stepStates.map((st, idx) => (
            <React.Fragment key={st.num}>
              <div
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 5,
                  padding: "3px 10px",
                  borderRadius: 9999,
                  backgroundColor: st.done ? ACCENT_COLORS.ecoTint : GALLERY_COLORS.container,
                  border: `1px solid ${st.done ? ACCENT_COLORS.ecoBorder : GALLERY_COLORS.border}`,
                  color: st.done ? ACCENT_COLORS.eco : GALLERY_COLORS.inkSecondary,
                  fontSize: 11.5,
                  fontWeight: st.done ? 700 : 500,
                }}
              >
                {st.done ? (
                  <Check size={12} strokeWidth={2.5} />
                ) : (
                  <span style={{ fontFamily: MONO_FAMILY, fontSize: 10.5 }}>{st.num}</span>
                )}
                <span>{st.label}</span>
              </div>
              {idx < stepStates.length - 1 && (
                <span style={{ color: GALLERY_COLORS.borderStrong, fontSize: 12 }}>→</span>
              )}
            </React.Fragment>
          ))}
        </div>

        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <button
            type="button"
            onClick={onLoadFullDemo}
            style={{
              height: 30,
              padding: "0 12px",
              borderRadius: 7,
              border: `1px solid ${ACCENT_COLORS.violetBorder}`,
              backgroundColor: ACCENT_COLORS.violetTint,
              color: ACCENT_COLORS.violet,
              display: "inline-flex",
              alignItems: "center",
              gap: 5,
              fontSize: 12,
              fontWeight: 600,
            }}
          >
            <Wand2 size={13} />
            <span>一键展开完整视频演示态</span>
          </button>
          <button
            type="button"
            onClick={onResetWorkbench}
            title="重置工作台从头体验"
            style={{
              height: 30,
              padding: "0 10px",
              borderRadius: 7,
              border: `1px solid ${GALLERY_COLORS.borderStrong}`,
              backgroundColor: GALLERY_COLORS.cardWarm,
              color: GALLERY_COLORS.inkSecondary,
              display: "inline-flex",
              alignItems: "center",
              gap: 5,
              fontSize: 12,
              fontWeight: 500,
            }}
          >
            <RotateCcw size={12.5} />
            <span>重置</span>
          </button>
        </div>
      </div>

      {/* Main 2-Column Workbench Layout: Left Multi-Agent Canvas | Right Live LCA Carbon Rail */}
      <div className="m2pdp-workbench-layout">
        {/* ==================== LEFT MAIN COLUMN ==================== */}
        <div style={{ display: "flex", flexDirection: "column", gap: 18, minWidth: 0 }}>
          {/* ---------- SECTION 1: 材料文档 / 需求输入 (DocumentUpload) ---------- */}
          <section
            style={{
              borderRadius: 14,
              backgroundColor: GALLERY_COLORS.card,
              border: `1px solid ${GALLERY_COLORS.border}`,
              boxShadow: SHADOWS.card,
              padding: "18px 20px",
            }}
          >
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                flexWrap: "wrap",
                gap: 12,
                marginBottom: 14,
              }}
            >
              <div>
                <h2 style={{ margin: 0, fontSize: 16, fontWeight: 700, color: GALLERY_COLORS.inkPrimary }}>
                  材料文档 / 需求输入
                </h2>
                <div style={{ marginTop: 3, fontSize: 12, color: GALLERY_COLORS.inkSecondary }}>
                  {scaleSubmitted
                    ? `已提交 Ma2E4 四维体验量表（${scaleData.materialName} · 评估者 ${scaleData.evaluatorName || "林知行"}）`
                    : `已自动注入主材料「${matName}」的身份、纹理与耐候约束，请选择需求采集方式`}
                </div>
              </div>

              {/* Exact 3 Source Mode Toggles */}
              <div style={{ display: "flex", alignItems: "center", gap: 8, flexWrap: "wrap" }}>
                <button
                  type="button"
                  onClick={() => setInputMode("upload")}
                  style={{
                    height: 35,
                    padding: "0 13px",
                    borderRadius: 8,
                    border: `1px solid ${inputMode === "upload" ? GALLERY_COLORS.inkPrimary : GALLERY_COLORS.borderStrong}`,
                    backgroundColor: inputMode === "upload" ? GALLERY_COLORS.inkPrimary : GALLERY_COLORS.card,
                    color: inputMode === "upload" ? "#FFFFFF" : GALLERY_COLORS.inkSecondary,
                    display: "inline-flex",
                    alignItems: "center",
                    gap: 6,
                    fontSize: 12.5,
                    fontWeight: 600,
                  }}
                >
                  <Upload size={13.5} />
                  <span>上传文档</span>
                </button>
                <button
                  type="button"
                  onClick={() => setInputMode("text")}
                  style={{
                    height: 35,
                    padding: "0 13px",
                    borderRadius: 8,
                    border: `1px solid ${inputMode === "text" ? GALLERY_COLORS.inkPrimary : GALLERY_COLORS.borderStrong}`,
                    backgroundColor: inputMode === "text" ? GALLERY_COLORS.inkPrimary : GALLERY_COLORS.card,
                    color: inputMode === "text" ? "#FFFFFF" : GALLERY_COLORS.inkSecondary,
                    display: "inline-flex",
                    alignItems: "center",
                    gap: 6,
                    fontSize: 12.5,
                    fontWeight: 600,
                  }}
                >
                  <FileText size={13.5} />
                  <span>文本输入</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setInputMode("scale");
                    onOpenScaleModal();
                  }}
                  style={{
                    height: 35,
                    padding: "0 15px",
                    borderRadius: 8,
                    border: `1.5px solid ${ACCENT_COLORS.violet}`,
                    backgroundColor: ACCENT_COLORS.violet,
                    color: "#FFFFFF",
                    display: "inline-flex",
                    alignItems: "center",
                    gap: 6,
                    fontSize: 12.5,
                    fontWeight: 700,
                    boxShadow: "0 3px 10px rgba(109, 40, 217, 0.24)",
                  }}
                >
                  <SlidersHorizontal size={13.5} />
                  <span>{scaleSubmitted ? "编辑体验量表" : "打开体验量表 (Ma2E4)"}</span>
                </button>
              </div>
            </div>

            {inputMode === "upload" && (
              <div
                onClick={() => fileInputRef.current?.click()}
                style={{
                  borderRadius: 10,
                  border: `1.5px dashed ${GALLERY_COLORS.borderStrong}`,
                  backgroundColor: GALLERY_COLORS.cardWarm,
                  padding: "24px 18px",
                  textAlign: "center",
                  cursor: "pointer",
                }}
              >
                <input
                  ref={fileInputRef}
                  type="file"
                  accept=".txt,.md,.csv,.json"
                  onChange={handleFileUpload}
                  style={{ display: "none" }}
                />
                <Upload size={22} color={GALLERY_COLORS.inkMuted} style={{ marginBottom: 6 }} />
                <div style={{ fontSize: 13.5, fontWeight: 600, color: GALLERY_COLORS.inkPrimary }}>
                  {uploadedFileName
                    ? `已载入文档：${uploadedFileName}（点击重新上传）`
                    : "点击上传材料说明文档（TXT / Markdown / CSV / JSON）"}
                </div>
                <div style={{ fontSize: 12, color: GALLERY_COLORS.inkMuted, marginTop: 4 }}>
                  上传后将结合当前材料上下文，自动调用智能体 1 拆解 3–5 项设计需求
                </div>
              </div>
            )}

            {inputMode === "text" && (
              <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                <textarea
                  rows={3}
                  value={textBrief}
                  onChange={(e) => setTextBrief(e.target.value)}
                  placeholder="请输入材料特性、使用场景或预期设计方向..."
                  style={{
                    width: "100%",
                    borderRadius: 9,
                    border: `1px solid ${GALLERY_COLORS.borderStrong}`,
                    backgroundColor: GALLERY_COLORS.cardWarm,
                    padding: "10px 12px",
                    fontSize: 13,
                    lineHeight: 1.55,
                    color: GALLERY_COLORS.inkPrimary,
                    resize: "vertical",
                    outline: "none",
                  }}
                />
                <div style={{ display: "flex", justifyContent: "flex-end" }}>
                  <button
                    type="button"
                    disabled={generatingReqs}
                    onClick={triggerGenerateReqsFromText}
                    style={{
                      height: 36,
                      padding: "0 16px",
                      borderRadius: 8,
                      border: "none",
                      backgroundColor: GALLERY_COLORS.primaryButtonBg,
                      color: "#FFFFFF",
                      display: "inline-flex",
                      alignItems: "center",
                      gap: 7,
                      fontSize: 13,
                      fontWeight: 600,
                    }}
                  >
                    {generatingReqs ? <Loader2 size={14} /> : <Sparkles size={14} />}
                    <span>{generatingReqs ? "智能体 1 推演中..." : "生成产品设计需求"}</span>
                  </button>
                </div>
              </div>
            )}

            {inputMode === "scale" && (
              <div
                style={{
                  borderRadius: 10,
                  backgroundColor: GALLERY_COLORS.cardWarm,
                  border: `1px solid ${GALLERY_COLORS.border}`,
                  padding: "12px 16px",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  flexWrap: "wrap",
                  gap: 12,
                }}
              >
                <div style={{ fontSize: 12.5, color: GALLERY_COLORS.inkSecondary, lineHeight: 1.5 }}>
                  <strong style={{ color: GALLERY_COLORS.inkPrimary }}>
                    Ma2E4 四维体验评估（感官 · 意义 · 情绪 · 行为）：
                  </strong>
                  已记录 8 项感官滑块、9 项意义联想、{scaleData.selectedEmotions.length} 项情绪反应与{" "}
                  {scaleData.selectedActions.length} 项行为表现。
                </div>
                <button
                  type="button"
                  onClick={onOpenScaleModal}
                  style={{
                    height: 32,
                    padding: "0 14px",
                    borderRadius: 7,
                    border: `1px solid ${ACCENT_COLORS.violetBorder}`,
                    backgroundColor: ACCENT_COLORS.violetTint,
                    color: ACCENT_COLORS.violet,
                    fontSize: 12,
                    fontWeight: 700,
                  }}
                >
                  调整量表参数 →
                </button>
              </div>
            )}
          </section>

          {/* ---------- SECTION 2: 智能体 1 · 设计需求文档 ---------- */}
          {requirements.length > 0 && (
            <section
              className="fade-slide-in"
              style={{
                borderRadius: 14,
                backgroundColor: GALLERY_COLORS.card,
                border: `1px solid ${GALLERY_COLORS.border}`,
                boxShadow: SHADOWS.card,
                padding: "18px 20px",
                display: "flex",
                flexDirection: "column",
                gap: 12,
              }}
            >
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: 10 }}>
                <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                  <Sparkles size={17} color={ACCENT_COLORS.teal} />
                  <span style={{ fontSize: 16, fontWeight: 700 }}>设计需求文档</span>
                  <span
                    style={{
                      fontSize: 11.5,
                      fontWeight: 600,
                      padding: "2px 9px",
                      borderRadius: 9999,
                      backgroundColor: ACCENT_COLORS.tealTint,
                      color: ACCENT_COLORS.teal,
                    }}
                  >
                    智能体 1 · 点击选定方案生成 10 维提示词
                  </span>
                </div>
                <button
                  type="button"
                  onClick={handleShuffleRequirements}
                  style={{
                    height: 32,
                    padding: "0 13px",
                    borderRadius: 8,
                    border: `1px solid ${GALLERY_COLORS.borderStrong}`,
                    backgroundColor: GALLERY_COLORS.cardWarm,
                    display: "inline-flex",
                    alignItems: "center",
                    gap: 6,
                    fontSize: 12,
                    fontWeight: 600,
                    color: GALLERY_COLORS.inkPrimary,
                  }}
                >
                  <RefreshCw size={13} />
                  <span>换一批</span>
                </button>
              </div>

              <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                {requirements.map((req, idx) => {
                  const isSelected = selectedReqId === req.id;
                  const isEditing = editingReqId === req.id;
                  return (
                    <div
                      key={req.id}
                      onClick={() => {
                        if (!isEditing) onSelectRequirement(req);
                      }}
                      style={{
                        borderRadius: 11,
                        padding: "14px 16px",
                        backgroundColor: isSelected ? "#FBF9F4" : GALLERY_COLORS.cardWarm,
                        border: isSelected
                          ? `2px solid ${GALLERY_COLORS.inkPrimary}`
                          : `1px solid ${GALLERY_COLORS.border}`,
                        boxShadow: isSelected ? SHADOWS.cardElevated : "none",
                        cursor: isEditing ? "default" : "pointer",
                        transition: "border-color 0.15s ease, box-shadow 0.15s ease",
                      }}
                    >
                      <div
                        style={{
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "space-between",
                          gap: 10,
                          marginBottom: 6,
                        }}
                      >
                        <div style={{ display: "flex", alignItems: "center", gap: 9, flexWrap: "wrap", flex: 1 }}>
                          <span
                            style={{
                              fontFamily: MONO_FAMILY,
                              fontSize: 11,
                              fontWeight: 700,
                              color: isSelected ? "#FFFFFF" : GALLERY_COLORS.inkSecondary,
                              backgroundColor: isSelected
                                ? GALLERY_COLORS.inkPrimary
                                : GALLERY_COLORS.containerHigh,
                              padding: "2px 8px",
                              borderRadius: 5,
                            }}
                          >
                            方案 0{idx + 1}
                          </span>
                          {isEditing ? (
                            <input
                              value={req.title}
                              onClick={(e) => e.stopPropagation()}
                              onChange={(e) =>
                                onSetRequirements(
                                  requirements.map((r) =>
                                    r.id === req.id ? { ...r, title: e.target.value } : r
                                  )
                                )
                              }
                              style={{
                                flex: 1,
                                height: 30,
                                borderRadius: 6,
                                border: `1px solid ${GALLERY_COLORS.borderStrong}`,
                                padding: "0 8px",
                                fontSize: 14,
                                fontWeight: 700,
                              }}
                            />
                          ) : (
                            <span style={{ fontSize: 15, fontWeight: 700, color: GALLERY_COLORS.inkPrimary }}>
                              {req.title}
                            </span>
                          )}
                          {isSelected && (
                            <span
                              style={{
                                fontSize: 11,
                                fontWeight: 600,
                                color: ACCENT_COLORS.eco,
                                backgroundColor: ACCENT_COLORS.ecoTint,
                                padding: "2px 9px",
                                borderRadius: 9999,
                              }}
                            >
                              已选定 · 智能体 2 已同步 10 维提示词包
                            </span>
                          )}
                        </div>

                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            setEditingReqId(isEditing ? null : req.id);
                          }}
                          style={{
                            display: "inline-flex",
                            alignItems: "center",
                            gap: 4,
                            padding: "4px 9px",
                            borderRadius: 6,
                            border: `1px solid ${GALLERY_COLORS.border}`,
                            backgroundColor: GALLERY_COLORS.card,
                            fontSize: 11.5,
                            color: GALLERY_COLORS.inkSecondary,
                          }}
                        >
                          <Edit3 size={12} />
                          <span>{isEditing ? "完成" : "编辑"}</span>
                        </button>
                      </div>

                      {isEditing ? (
                        <textarea
                          rows={2}
                          value={req.content}
                          onClick={(e) => e.stopPropagation()}
                          onChange={(e) =>
                            onSetRequirements(
                              requirements.map((r) =>
                                r.id === req.id ? { ...r, content: e.target.value } : r
                              )
                            )
                          }
                          style={{
                            width: "100%",
                            borderRadius: 7,
                            border: `1px solid ${GALLERY_COLORS.borderStrong}`,
                            padding: "6px 8px",
                            fontSize: 12.5,
                            lineHeight: 1.5,
                          }}
                        />
                      ) : (
                        <p style={{ margin: 0, fontSize: 12.5, lineHeight: 1.55, color: GALLERY_COLORS.inkSecondary }}>
                          {req.content}
                        </p>
                      )}

                      <div style={{ display: "flex", alignItems: "center", gap: 14, marginTop: 10, flexWrap: "wrap" }}>
                        <div style={{ display: "flex", alignItems: "center", gap: 6, flexWrap: "wrap" }}>
                          <span style={{ fontSize: 11, fontWeight: 700, color: ACCENT_COLORS.rose }}>
                            主观特征
                          </span>
                          {req.subjectiveTraits.map((trait) => (
                            <span
                              key={trait}
                              style={{
                                padding: "2px 9px",
                                borderRadius: 9999,
                                backgroundColor: ACCENT_COLORS.roseTint,
                                border: `1px solid ${ACCENT_COLORS.roseBorder}`,
                                color: ACCENT_COLORS.rose,
                                fontSize: 11,
                                fontWeight: 600,
                              }}
                            >
                              {trait}
                            </span>
                          ))}
                        </div>
                        <div style={{ display: "flex", alignItems: "center", gap: 6, flexWrap: "wrap" }}>
                          <span style={{ fontSize: 11, fontWeight: 700, color: ACCENT_COLORS.teal }}>
                            客观特征
                          </span>
                          {req.objectiveTraits.map((trait) => (
                            <span
                              key={trait}
                              style={{
                                padding: "2px 9px",
                                borderRadius: 9999,
                                backgroundColor: ACCENT_COLORS.tealTint,
                                border: `1px solid ${ACCENT_COLORS.tealBorder}`,
                                color: ACCENT_COLORS.teal,
                                fontSize: 11,
                                fontWeight: 600,
                              }}
                            >
                              {trait}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </section>
          )}

          {/* ---------- SECTION 3: 当前提示词 + 智能体 2/3/6 十维提示词包 ---------- */}
          {promptSectionReady && (
            <div className="fade-slide-in" style={{ display: "flex", flexDirection: "column", gap: 16 }}>
              {/* 当前提示词 Card */}
              <section
                style={{
                  borderRadius: 14,
                  backgroundColor: GALLERY_COLORS.card,
                  border: promptOptimized
                    ? `1.5px solid ${ACCENT_COLORS.eco}`
                    : `1px solid ${GALLERY_COLORS.border}`,
                  boxShadow: SHADOWS.card,
                  padding: "16px 20px",
                  display: "flex",
                  flexDirection: "column",
                  gap: 10,
                }}
              >
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: 10 }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 8, flexWrap: "wrap" }}>
                    <Edit3 size={15} color={ACCENT_COLORS.eco} />
                    <span style={{ fontSize: 15.5, fontWeight: 700 }}>当前提示词</span>
                    {promptOptimized && (
                      <span
                        style={{
                          fontSize: 11,
                          fontWeight: 700,
                          color: ACCENT_COLORS.eco,
                          backgroundColor: ACCENT_COLORS.ecoTint,
                          padding: "2px 9px",
                          borderRadius: 9999,
                        }}
                      >
                        智能体 3 已优化为专业工业设计英文提示词
                      </span>
                    )}
                    {visionAnalyzed && (
                      <span
                        style={{
                          fontSize: 11,
                          fontWeight: 600,
                          color: ACCENT_COLORS.amber,
                          backgroundColor: ACCENT_COLORS.amberTint,
                          padding: "2px 9px",
                          borderRadius: 9999,
                        }}
                      >
                        识图仅追加至提示词包 · 原提示词保持不变
                      </span>
                    )}
                  </div>

                  <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                    <button
                      type="button"
                      disabled={optimizingPrompt}
                      onClick={handleOptimizePrompt}
                      style={{
                        height: 33,
                        padding: "0 14px",
                        borderRadius: 8,
                        border: "none",
                        backgroundColor: promptOptimized
                          ? ACCENT_COLORS.eco
                          : GALLERY_COLORS.primaryButtonBg,
                        color: "#FFFFFF",
                        display: "inline-flex",
                        alignItems: "center",
                        gap: 6,
                        fontSize: 12.5,
                        fontWeight: 600,
                      }}
                    >
                      {optimizingPrompt ? <Loader2 size={13.5} /> : <Zap size={13.5} />}
                      <span>{optimizingPrompt ? "优化中..." : "智能优化"}</span>
                    </button>
                    <button
                      type="button"
                      onClick={handleSavePrompt}
                      style={{
                        height: 33,
                        padding: "0 13px",
                        borderRadius: 8,
                        border: `1px solid ${GALLERY_COLORS.borderStrong}`,
                        backgroundColor: GALLERY_COLORS.containerHigh,
                        color: GALLERY_COLORS.inkPrimary,
                        display: "inline-flex",
                        alignItems: "center",
                        gap: 6,
                        fontSize: 12.5,
                        fontWeight: 600,
                      }}
                    >
                      <Save size={13.5} />
                      <span>保存提示词</span>
                    </button>
                  </div>
                </div>

                <div style={{ position: "relative", overflow: "hidden", borderRadius: 9 }}>
                  <textarea
                    rows={3}
                    value={currentPrompt}
                    onChange={(e) => onChangePrompt(e.target.value)}
                    placeholder="点击下方十维提示词词条自动叠加，或直接编辑..."
                    style={{
                      width: "100%",
                      borderRadius: 9,
                      backgroundColor: promptOptimized ? "#F6FBF8" : GALLERY_COLORS.cardWarm,
                      border: `1px solid ${
                        promptOptimized ? ACCENT_COLORS.ecoBorder : GALLERY_COLORS.borderStrong
                      }`,
                      padding: "10px 12px",
                      fontSize: promptOptimized ? 12 : 13,
                      lineHeight: 1.55,
                      color: GALLERY_COLORS.inkPrimary,
                      resize: "vertical",
                      outline: "none",
                      display: "block",
                    }}
                  />
                  {showShimmer && (
                    <div
                      className="shimmer-sweep"
                      style={{
                        position: "absolute",
                        top: 0,
                        bottom: 0,
                        width: "28%",
                        background:
                          "linear-gradient(90deg, rgba(46,106,78,0), rgba(52,211,153,0.32), rgba(46,106,78,0))",
                        pointerEvents: "none",
                      }}
                    />
                  )}
                </div>

                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    fontSize: 11.5,
                    color: GALLERY_COLORS.inkMuted,
                  }}
                >
                  <span style={{ fontFamily: MONO_FAMILY }}>字符数: {currentPrompt.length}</span>
                  <span>智能体 3: 提示词优化（融合材料视觉约束）</span>
                </div>
              </section>

              {/* 10D Prompt Package Grid */}
              <section
                style={{
                  borderRadius: 14,
                  backgroundColor: GALLERY_COLORS.card,
                  border: `1px solid ${GALLERY_COLORS.border}`,
                  boxShadow: SHADOWS.card,
                  padding: "16px 20px",
                  display: "flex",
                  flexDirection: "column",
                  gap: 12,
                }}
              >
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: 10 }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 9, flexWrap: "wrap" }}>
                    <Layers size={16} color={ACCENT_COLORS.promptBlue} />
                    <span style={{ fontSize: 15.5, fontWeight: 700 }}>提示词包</span>
                    <span
                      style={{
                        fontSize: 11.5,
                        color: GALLERY_COLORS.inkSecondary,
                        padding: "2px 9px",
                        borderRadius: 9999,
                        backgroundColor: GALLERY_COLORS.container,
                      }}
                    >
                      10 个标准材料设计维度{customDimensions.length > 0 ? ` + ${customDimensions.length} 个自定义维度` : ""}
                    </span>
                  </div>

                  <button
                    type="button"
                    onClick={() => setAddingCustomDim((prev) => !prev)}
                    style={{
                      height: 32,
                      padding: "0 13px",
                      borderRadius: 8,
                      border: "none",
                      backgroundColor: addingCustomDim
                        ? ACCENT_COLORS.violet
                        : GALLERY_COLORS.primaryButtonBg,
                      color: "#FFFFFF",
                      display: "inline-flex",
                      alignItems: "center",
                      gap: 5,
                      fontSize: 12.5,
                      fontWeight: 600,
                    }}
                  >
                    <Plus size={14} />
                    <span>自定义维度</span>
                  </button>
                </div>

                {addingCustomDim && (
                  <div
                    className="fade-slide-in"
                    style={{
                      borderRadius: 10,
                      border: `1.5px solid ${ACCENT_COLORS.violetBorder}`,
                      backgroundColor: ACCENT_COLORS.violetTint,
                      padding: "10px 14px",
                      display: "flex",
                      alignItems: "center",
                      flexWrap: "wrap",
                      gap: 10,
                    }}
                  >
                    <span style={{ fontSize: 12.5, fontWeight: 700, color: ACCENT_COLORS.violet }}>
                      智能体 6 · 新增维度名：
                    </span>
                    <input
                      type="text"
                      value={customDimName}
                      onChange={(e) => setCustomDimName(e.target.value)}
                      onKeyDown={(e) => {
                        if (e.key === "Enter") {
                          e.preventDefault();
                          handleAddCustomDimension();
                        }
                      }}
                      placeholder="例如：声学交互结构 / 包装结构 / 表面工艺"
                      style={{
                        flex: 1,
                        minWidth: 200,
                        height: 34,
                        borderRadius: 7,
                        border: `1px solid ${ACCENT_COLORS.violetBorder}`,
                        backgroundColor: "#FFFFFF",
                        padding: "0 10px",
                        fontSize: 12.5,
                        outline: "none",
                      }}
                    />
                    <button
                      type="button"
                      onClick={handleAddCustomDimension}
                      style={{
                        height: 34,
                        padding: "0 14px",
                        borderRadius: 7,
                        border: "none",
                        backgroundColor: ACCENT_COLORS.violet,
                        color: "#FFFFFF",
                        fontSize: 12.5,
                        fontWeight: 600,
                      }}
                    >
                      生成维度关键词
                    </button>
                  </div>
                )}

                <div className="m2pdp-prompt-grid">
                  {allDimensions.map((dim) => {
                    const visionExtra = visionAnalyzed
                      ? AGENT5_PROMPT_ADDITIONS.find((a) => a.categoryId === dim.id)
                      : undefined;
                    const isCustom = Boolean(dim.isCustom);
                    return (
                      <div
                        key={dim.id}
                        style={{
                          borderRadius: 10,
                          border: isCustom
                            ? `1.5px solid ${ACCENT_COLORS.violetBorder}`
                            : visionExtra
                              ? "1.5px solid #FCD34D"
                              : `1px solid ${GALLERY_COLORS.border}`,
                          backgroundColor: isCustom
                            ? ACCENT_COLORS.violetTint
                            : visionExtra
                              ? "#FFFDF5"
                              : GALLERY_COLORS.cardWarm,
                          padding: "10px 12px",
                          display: "flex",
                          flexDirection: "column",
                          gap: 8,
                        }}
                      >
                        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 6, flexWrap: "wrap" }}>
                          <span
                            style={{
                              display: "inline-flex",
                              alignItems: "center",
                              gap: 4,
                              padding: "2px 8px",
                              borderRadius: 9999,
                              backgroundColor: isCustom ? "#EDE9FE" : ACCENT_COLORS.promptBlueTint,
                              color: isCustom ? ACCENT_COLORS.violet : ACCENT_COLORS.promptBlue,
                              fontSize: 11,
                              fontWeight: 700,
                            }}
                          >
                            {isCustom && <Star size={11} />}
                            <span>{dim.name}</span>
                          </span>
                          <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
                            <span style={{ fontSize: 10.5, color: isCustom ? ACCENT_COLORS.violet : GALLERY_COLORS.inkMuted }}>
                              ({dim.prompts.length + (visionExtra?.addedPrompts.length ?? 0)})
                            </span>
                            {visionExtra && (
                              <span style={{ fontSize: 10.5, fontWeight: 700, color: ACCENT_COLORS.amber }}>
                                {visionExtra.badgeText}
                              </span>
                            )}
                          </div>
                        </div>

                        <div style={{ display: "flex", flexWrap: "wrap", gap: 5 }}>
                          {dim.prompts.map((tag) => {
                            const active = currentPrompt.includes(tag);
                            return (
                              <button
                                key={tag}
                                type="button"
                                onClick={() => handleTogglePromptTag(tag)}
                                style={{
                                  height: 26,
                                  padding: "0 9px",
                                  borderRadius: 9999,
                                  border: active
                                    ? `1.5px solid ${isCustom ? ACCENT_COLORS.violet : ACCENT_COLORS.promptBlue}`
                                    : `1px solid ${isCustom ? ACCENT_COLORS.violetBorder : ACCENT_COLORS.promptBlueBorder}`,
                                  backgroundColor: active
                                    ? isCustom
                                      ? ACCENT_COLORS.violet
                                      : ACCENT_COLORS.promptBlue
                                    : isCustom
                                      ? "#FFFFFF"
                                      : ACCENT_COLORS.promptBlueTint,
                                  color: active
                                    ? "#FFFFFF"
                                    : isCustom
                                      ? ACCENT_COLORS.violet
                                      : ACCENT_COLORS.promptBlue,
                                  fontSize: 11.5,
                                  fontWeight: active ? 700 : 500,
                                }}
                              >
                                {tag}
                              </button>
                            );
                          })}
                          {visionExtra?.addedPrompts.map((tag) => {
                            const active = currentPrompt.includes(tag);
                            return (
                              <button
                                key={tag}
                                type="button"
                                onClick={() => handleTogglePromptTag(tag)}
                                style={{
                                  height: 26,
                                  padding: "0 9px",
                                  borderRadius: 9999,
                                  border: `1px solid ${ACCENT_COLORS.amberBorder}`,
                                  backgroundColor: active
                                    ? ACCENT_COLORS.amber
                                    : ACCENT_COLORS.amberTint,
                                  color: active ? "#FFFFFF" : ACCENT_COLORS.amber,
                                  fontSize: 11.5,
                                  fontWeight: 700,
                                }}
                              >
                                + {tag}
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </section>

              {/* ---------- SECTION 4: 智能体 4 生图控制 + 生成图库 + 智能体 5 识图优化 ---------- */}
              <div className="m2pdp-studio-lower">
                {/* Agent 4 Image Gen Controls */}
                <section
                  style={{
                    borderRadius: 14,
                    backgroundColor: GALLERY_COLORS.card,
                    border: `1px solid ${GALLERY_COLORS.border}`,
                    boxShadow: SHADOWS.card,
                    padding: "16px 18px",
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "space-between",
                    gap: 14,
                  }}
                >
                  <div>
                    <div
                      style={{
                        display: "flex",
                        alignItems: "center",
                        gap: 8,
                        fontSize: 15.5,
                        fontWeight: 700,
                        marginBottom: 14,
                      }}
                    >
                      <ImageIcon size={17} color="#EC4899" />
                      <span>智能体 4: 材料约束生图</span>
                    </div>

                    {/* Count 1..4 */}
                    <div style={{ marginBottom: 14 }}>
                      <div style={{ fontSize: 12.5, fontWeight: 600, marginBottom: 7 }}>
                        生成数量: {imageCount}
                      </div>
                      <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 8 }}>
                        {[1, 2, 3, 4].map((cnt) => {
                          const active = imageCount === cnt;
                          return (
                            <button
                              key={cnt}
                              type="button"
                              onClick={() => setImageCount(cnt)}
                              style={{
                                height: 34,
                                borderRadius: 8,
                                border: "none",
                                backgroundColor: active ? "#2563EB" : GALLERY_COLORS.container,
                                color: active ? "#FFFFFF" : GALLERY_COLORS.inkSecondary,
                                fontFamily: MONO_FAMILY,
                                fontSize: 13.5,
                                fontWeight: 700,
                              }}
                            >
                              {cnt}
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    {/* Aspect Ratios */}
                    <div>
                      <div style={{ fontSize: 12.5, fontWeight: 600, marginBottom: 7 }}>
                        长宽比例
                      </div>
                      <div style={{ display: "grid", gridTemplateColumns: "repeat(5, 1fr)", gap: 7 }}>
                        {ASPECT_RATIO_OPTIONS.map((ratio) => {
                          const active = aspectRatio === ratio.id;
                          return (
                            <button
                              key={ratio.id}
                              type="button"
                              onClick={() => setAspectRatio(ratio.id)}
                              style={{
                                height: 50,
                                borderRadius: 8,
                                border: active
                                  ? "2px solid #2563EB"
                                  : `1px solid ${GALLERY_COLORS.borderStrong}`,
                                backgroundColor: active ? "#EFF6FF" : GALLERY_COLORS.cardWarm,
                                color: active ? "#1D4ED8" : GALLERY_COLORS.inkSecondary,
                                display: "flex",
                                flexDirection: "column",
                                alignItems: "center",
                                justifyContent: "center",
                                gap: 4,
                              }}
                            >
                              <div
                                style={{
                                  width: ratio.boxW,
                                  height: ratio.boxH,
                                  borderRadius: 2,
                                  border: `1.5px solid ${active ? "#1D4ED8" : GALLERY_COLORS.inkMuted}`,
                                }}
                              />
                              <span style={{ fontFamily: MONO_FAMILY, fontSize: 10.5, fontWeight: 700 }}>
                                {ratio.id}
                              </span>
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  </div>

                  <button
                    type="button"
                    disabled={generatingImages}
                    onClick={handleGenerateImages}
                    style={{
                      height: 44,
                      borderRadius: 10,
                      border: "none",
                      background: "linear-gradient(135deg, #1D4ED8 0%, #2563EB 100%)",
                      color: "#FFFFFF",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      gap: 8,
                      fontSize: 14,
                      fontWeight: 700,
                      boxShadow: "0 6px 18px rgba(37, 99, 235, 0.28)",
                    }}
                  >
                    {generatingImages ? <Loader2 size={16} /> : <Sparkles size={16} />}
                    <span>
                      {generatingImages
                        ? "正在注入材质视觉约束并生成设计方案..."
                        : `生成设计图（${imageCount} 张 · ${aspectRatio}）`}
                    </span>
                  </button>
                </section>

                {/* Agent 5 Vision Analysis Report */}
                <section
                  style={{
                    borderRadius: 14,
                    backgroundColor: GALLERY_COLORS.card,
                    border: visionAnalyzed
                      ? "1.5px solid #818CF8"
                      : `1px solid ${GALLERY_COLORS.border}`,
                    boxShadow: SHADOWS.card,
                    padding: "16px 18px",
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "space-between",
                    gap: 10,
                  }}
                >
                  <div>
                    <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 8 }}>
                      <div style={{ display: "flex", alignItems: "center", gap: 8, fontSize: 15.5, fontWeight: 700 }}>
                        <Eye size={16} color="#4F46E5" />
                        <span>智能体 5: 识图优化</span>
                      </div>
                      <span
                        style={{
                          fontSize: 11,
                          fontWeight: 600,
                          color: visionAnalyzed ? "#4338CA" : GALLERY_COLORS.inkMuted,
                          backgroundColor: visionAnalyzed ? "#EEF2FF" : GALLERY_COLORS.container,
                          padding: "2px 9px",
                          borderRadius: 9999,
                        }}
                      >
                        {visionAnalyzed ? "识图完成" : "等待收藏方案图"}
                      </span>
                    </div>
                    <p style={{ margin: "0 0 10px 0", fontSize: 12, color: GALLERY_COLORS.inkSecondary }}>
                      点击下方生成图库中的任意图片 → 点击「收藏」→ 即可触发智能体 5 识图分析并向提示词包反哺琥珀色增量词
                    </p>

                    {visionAnalyzed ? (
                      <div
                        className="fade-slide-in"
                        style={{
                          borderRadius: 10,
                          backgroundColor: "#EEF2FF",
                          border: "1px solid #C7D2FE",
                          padding: "12px 14px",
                        }}
                      >
                        <div style={{ fontSize: 12, fontWeight: 700, color: "#3730A3", marginBottom: 5 }}>
                          识别结果与反哺摘要
                        </div>
                        <p style={{ margin: 0, fontSize: 12.5, lineHeight: 1.6, color: "#312E81" }}>
                          {AGENT5_VISION_ANALYSIS}
                        </p>
                      </div>
                    ) : (
                      <div
                        style={{
                          borderRadius: 10,
                          border: `1px dashed ${GALLERY_COLORS.borderStrong}`,
                          backgroundColor: GALLERY_COLORS.cardWarm,
                          padding: "22px 14px",
                          textAlign: "center",
                          color: GALLERY_COLORS.inkMuted,
                          fontSize: 12,
                        }}
                      >
                        <Eye size={20} style={{ marginBottom: 6 }} />
                        <div>生成方案后，在「大图详览」中先收藏再运行识图优化</div>
                      </div>
                    )}
                  </div>

                  <div
                    style={{
                      borderRadius: 9,
                      backgroundColor: GALLERY_COLORS.container,
                      padding: "8px 12px",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between",
                      fontSize: 11.5,
                      color: GALLERY_COLORS.inkSecondary,
                    }}
                  >
                    <span>材质对照：{primaryMaterial?.code ?? "ONA1207"}</span>
                    <span
                      style={{
                        fontWeight: 700,
                        color: visionAnalyzed ? ACCENT_COLORS.eco : GALLERY_COLORS.inkMuted,
                      }}
                    >
                      {visionAnalyzed ? "胞腔肌理一致性验证通过 ✓" : "待验证"}
                    </span>
                  </div>
                </section>
              </div>
            </div>
          )}

          {/* ---------- SECTION 5: 生成图库 (Generated Gallery) ---------- */}
          <section
            style={{
              borderRadius: 14,
              backgroundColor: GALLERY_COLORS.card,
              border: `1px solid ${GALLERY_COLORS.border}`,
              boxShadow: SHADOWS.card,
              padding: "16px 20px",
              display: "flex",
              flexDirection: "column",
              gap: 12,
            }}
          >
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
              <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                <Sparkles size={16} color={ACCENT_COLORS.promptBlue} />
                <span style={{ fontSize: 15.5, fontWeight: 700 }}>生成图库</span>
                <span
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: 5,
                    padding: "2px 10px",
                    borderRadius: 9999,
                    backgroundColor:
                      favoritedCaseIds.length > 0
                        ? ACCENT_COLORS.goldTint
                        : GALLERY_COLORS.container,
                    border: `1px solid ${
                      favoritedCaseIds.length > 0
                        ? ACCENT_COLORS.gold
                        : GALLERY_COLORS.border
                    }`,
                    color:
                      favoritedCaseIds.length > 0 ? "#A16207" : GALLERY_COLORS.inkSecondary,
                    fontSize: 11.5,
                    fontWeight: 700,
                  }}
                >
                  <Star
                    size={12}
                    fill={favoritedCaseIds.length > 0 ? ACCENT_COLORS.gold : "none"}
                    color={
                      favoritedCaseIds.length > 0 ? ACCENT_COLORS.gold : GALLERY_COLORS.inkMuted
                    }
                  />
                  <span>{favoritedCaseIds.length} 已收藏</span>
                </span>
              </div>

              {generatedCases.length > 0 && (
                <button
                  type="button"
                  onClick={() => onOpenImageViewer(0)}
                  style={{
                    height: 30,
                    padding: "0 12px",
                    borderRadius: 7,
                    border: `1px solid ${GALLERY_COLORS.borderStrong}`,
                    backgroundColor: GALLERY_COLORS.cardWarm,
                    display: "inline-flex",
                    alignItems: "center",
                    gap: 6,
                    fontSize: 12,
                    fontWeight: 600,
                    color: GALLERY_COLORS.inkPrimary,
                  }}
                >
                  <Maximize2 size={12.5} />
                  <span>全屏详览</span>
                </button>
              )}
            </div>

            {generatedCases.length === 0 ? (
              <div
                style={{
                  borderRadius: 11,
                  border: `1.5px dashed ${GALLERY_COLORS.borderStrong}`,
                  backgroundColor: GALLERY_COLORS.cardWarm,
                  padding: "36px 20px",
                  textAlign: "center",
                  color: GALLERY_COLORS.inkMuted,
                }}
              >
                <Sparkles size={24} style={{ marginBottom: 8 }} />
                <div style={{ fontSize: 13.5, fontWeight: 600, color: GALLERY_COLORS.inkSecondary }}>
                  完成需求选定与提示词配置后，点击「生成设计图」查看高保真产品渲染方案
                </div>
                <div style={{ fontSize: 12, marginTop: 4 }}>
                  也可以点击顶部「一键展开完整视频演示态」直接体验全链路交互
                </div>
              </div>
            ) : (
              <div className="m2pdp-cases-grid fade-slide-in">
                {generatedCases.map((item, idx) => {
                  const isFav = favoritedCaseIds.includes(item.id);
                  return (
                    <div
                      key={item.id}
                      onClick={() => onOpenImageViewer(idx)}
                      style={{
                        aspectRatio: "16 / 9",
                        borderRadius: 11,
                        overflow: "hidden",
                        position: "relative",
                        border: isFav
                          ? `2px solid ${ACCENT_COLORS.gold}`
                          : `1px solid ${GALLERY_COLORS.border}`,
                        backgroundColor: "#11141B",
                        boxShadow: SHADOWS.card,
                        cursor: "pointer",
                      }}
                    >
                      <img
                        src={assetUrl(item.localImagePath)}
                        alt={item.title}
                        style={{
                          width: "100%",
                          height: "100%",
                          objectFit: "cover",
                          display: "block",
                          transition: "transform 0.25s ease",
                        }}
                        onMouseEnter={(e) => {
                          e.currentTarget.style.transform = "scale(1.03)";
                        }}
                        onMouseLeave={(e) => {
                          e.currentTarget.style.transform = "scale(1)";
                        }}
                      />
                      <div
                        style={{
                          position: "absolute",
                          left: 0,
                          right: 0,
                          bottom: 0,
                          padding: "20px 12px 9px 12px",
                          background:
                            "linear-gradient(180deg, rgba(9,12,20,0) 0%, rgba(9,12,20,0.84) 100%)",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "space-between",
                          gap: 8,
                        }}
                      >
                        <span
                          style={{
                            fontSize: 12.5,
                            fontWeight: 600,
                            color: "#F8FAFC",
                            overflow: "hidden",
                            textOverflow: "ellipsis",
                            whiteSpace: "nowrap",
                          }}
                        >
                          {item.title}
                        </span>
                        <span
                          style={{
                            fontFamily: MONO_FAMILY,
                            fontSize: 10.5,
                            color: "rgba(248, 250, 252, 0.75)",
                            flexShrink: 0,
                          }}
                        >
                          点击详览
                        </span>
                      </div>

                      {isFav && (
                        <div
                          style={{
                            position: "absolute",
                            top: 8,
                            right: 8,
                            padding: "4px 9px",
                            borderRadius: 9999,
                            backgroundColor: ACCENT_COLORS.gold,
                            color: "#FFFFFF",
                            display: "inline-flex",
                            alignItems: "center",
                            gap: 4,
                            fontSize: 11,
                            fontWeight: 700,
                            boxShadow: "0 4px 12px rgba(234, 179, 8, 0.45)",
                          }}
                        >
                          <Star size={11} fill="#FFFFFF" />
                          <span>已收藏</span>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            )}
          </section>
        </div>

        {/* ==================== RIGHT STICKY LCA CARBON RAIL ==================== */}
        <CarbonCalculatorPanel
          primaryMaterial={primaryMaterial}
          carbonModelId={carbonModelId}
          onChangeCarbonModel={onChangeCarbonModel}
          processId={processId}
          onChangeProcess={onChangeProcess}
          weight={weight}
          onChangeWeight={onChangeWeight}
          transportDistance={transportDistance}
          onChangeTransportDistance={onChangeTransportDistance}
          explicitMappingKey={mappedCarbonModelId}
        />
      </div>
    </div>
  );
};
