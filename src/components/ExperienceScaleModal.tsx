import React, { useRef, useState } from "react";
import {
  AlertTriangle,
  CheckCircle2,
  Clock,
  Cloud,
  Download,
  Eye,
  Frown,
  GitBranch,
  GitCompare,
  Hand,
  Heart,
  HeartCrack,
  HelpCircle,
  Lightbulb,
  Loader2,
  MessageCircle,
  Pointer,
  RotateCcw,
  Save,
  Scale3D,
  Search,
  ShieldCheck,
  SlidersHorizontal,
  Smile,
  Sparkles,
  Wind,
  X,
} from "lucide-react";
import {
  ACTION_TAG_ITEMS,
  EMOTION_TAG_ITEMS,
  EXPERIENCE_SCALE_LABELS,
  INITIAL_SCALE_DRAFT,
  INTERPRETIVE_SLIDERS,
  SCALE_TICKS_1_7,
  SENSORIAL_SLIDERS,
  VALENCE_TICKS,
  type ActionDetail,
  type ActionTag,
  type EmotionDetail,
  type EmotionTag,
  type InterpretiveSliderKey,
  type ScaleValue,
  type SensorialSliderKey,
} from "../data/scaleAndPromptData";
import { FONT_FAMILY, MODAL_COLORS, MONO_FAMILY, SHADOWS } from "../theme";

export interface ExperienceScaleFormState {
  materialName: string;
  evaluatorName: string;
  sensorial: Record<SensorialSliderKey, number>;
  interpretive: Record<InterpretiveSliderKey, number>;
  selectedEmotions: EmotionTag[];
  emotionDetails: Record<string, EmotionDetail>;
  selectedActions: ActionTag[];
  actionDetails: Record<string, ActionDetail>;
  physicalProperties: string;
}

export function createInitialScaleState(materialName?: string): ExperienceScaleFormState {
  return {
    materialName: materialName || INITIAL_SCALE_DRAFT.basicInfo.materialName,
    evaluatorName: INITIAL_SCALE_DRAFT.basicInfo.evaluatorName,
    sensorial: { ...INITIAL_SCALE_DRAFT.sensorial },
    interpretive: { ...INITIAL_SCALE_DRAFT.interpretive },
    selectedEmotions: [...INITIAL_SCALE_DRAFT.affective.selectedEmotions],
    emotionDetails: {
      trust: { ...INITIAL_SCALE_DRAFT.affective.draftTrustDetail },
    },
    selectedActions: [...INITIAL_SCALE_DRAFT.performative.selectedActions],
    actionDetails: {
      observe: { ...INITIAL_SCALE_DRAFT.performative.draftObserveDetail },
    },
    physicalProperties: INITIAL_SCALE_DRAFT.physicalProperties,
  };
}

export function createBlankScaleState(materialName?: string): ExperienceScaleFormState {
  return {
    materialName: materialName || "",
    evaluatorName: "",
    sensorial: {
      visualSmoothRough: 4,
      visualGlossyMatte: 4,
      visualLightHeavy: 4,
      tactileSoftHard: 4,
      tactileWarmCold: 4,
      tactileFlexibleRigid: 4,
      auditorySilentResonant: 4,
      olfactoryScentlessScented: 4,
    },
    interpretive: {
      culturalTraditionalModern: 4,
      culturalEasternWestern: 4,
      culturalNaturalArtificial: 4,
      emotionalColdWarm: 4,
      emotionalSeriousPlayful: 4,
      emotionalSimpleComplex: 4,
      symbolicLuxuriousPlain: 4,
      symbolicUniqueOrdinary: 4,
      symbolicDurableFleeting: 4,
    },
    selectedEmotions: [],
    emotionDetails: {},
    selectedActions: [],
    actionDetails: {},
    physicalProperties: "",
  };
}

const EmotionGlyph: React.FC<{ name: string; size?: number }> = ({
  name,
  size = 13,
}) => {
  const props = { size, strokeWidth: 2 };
  switch (name) {
    case "Smile":
      return <Smile {...props} />;
    case "Search":
      return <Search {...props} />;
    case "Sparkles":
      return <Sparkles {...props} />;
    case "Cloud":
      return <Cloud {...props} />;
    case "Clock":
      return <Clock {...props} />;
    case "ShieldCheck":
      return <ShieldCheck {...props} />;
    case "Frown":
      return <Frown {...props} />;
    case "AlertTriangle":
      return <AlertTriangle {...props} />;
    case "HelpCircle":
      return <HelpCircle {...props} />;
    case "HeartCrack":
      return <HeartCrack {...props} />;
    default:
      return <Smile {...props} />;
  }
};

const ActionGlyph: React.FC<{ name: string; size?: number }> = ({
  name,
  size = 13,
}) => {
  const props = { size, strokeWidth: 2 };
  switch (name) {
    case "Hand":
      return <Hand {...props} />;
    case "Pointer":
      return <Pointer {...props} />;
    case "Scale3D":
      return <Scale3D {...props} />;
    case "GitBranch":
      return <GitBranch {...props} />;
    case "Wind":
      return <Wind {...props} />;
    case "Eye":
      return <Eye {...props} />;
    case "GitCompare":
      return <GitCompare {...props} />;
    case "MessageCircle":
      return <MessageCircle {...props} />;
    default:
      return <Hand {...props} />;
  }
};

interface InteractiveBipolarSliderProps {
  labelLeft?: string;
  labelRight?: string;
  centerLabel?: string;
  value: number;
  min: number;
  max: number;
  ticks: readonly number[];
  accentColor: string;
  onChange: (value: number) => void;
  hideTopLabels?: boolean;
}

const InteractiveBipolarSlider: React.FC<InteractiveBipolarSliderProps> = ({
  labelLeft = "",
  labelRight = "",
  centerLabel,
  value,
  min,
  max,
  ticks,
  accentColor,
  onChange,
  hideTopLabels = false,
}) => {
  const pct = ((value - min) / (max - min)) * 100;
  const formattedVal = min < 0 && value > 0 ? `+${value}` : `${value}`;

  return (
    <div style={{ marginBottom: 8 }}>
      {!hideTopLabels && (
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            fontSize: 11.5,
            color: MODAL_COLORS.inkSecondary,
            marginBottom: 4,
          }}
        >
          <span style={{ fontWeight: 500 }}>{labelLeft}</span>
          {centerLabel ? (
            <span style={{ fontSize: 10.5, color: MODAL_COLORS.inkMuted }}>
              {centerLabel}
            </span>
          ) : (
            <span
              style={{
                fontFamily: MONO_FAMILY,
                fontSize: 10.5,
                fontWeight: 700,
                color: accentColor,
                padding: "1px 6px",
                borderRadius: 4,
                backgroundColor: "rgba(255,255,255,0.06)",
              }}
            >
              {formattedVal} / {max}
            </span>
          )}
          <span style={{ fontWeight: 500 }}>{labelRight}</span>
        </div>
      )}

      <input
        type="range"
        className="ma2e4-range"
        min={min}
        max={max}
        step={1}
        value={value}
        onChange={(e) => onChange(parseInt(e.target.value, 10))}
        style={{
          ["--accent" as string]: accentColor,
          background: `linear-gradient(to right, ${accentColor} 0%, ${accentColor} ${pct}%, ${MODAL_COLORS.trackBg} ${pct}%, ${MODAL_COLORS.trackBg} 100%)`,
        }}
      />

      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          marginTop: 3,
          fontFamily: MONO_FAMILY,
          fontSize: 10,
          color: MODAL_COLORS.inkSubtle,
        }}
      >
        {ticks.map((tk) => (
          <button
            key={tk}
            type="button"
            onClick={() => onChange(tk)}
            style={{
              border: "none",
              background: "transparent",
              padding: "0 2px",
              fontFamily: MONO_FAMILY,
              fontSize: 10,
              color: tk === value ? accentColor : MODAL_COLORS.inkSubtle,
              fontWeight: tk === value ? 700 : 500,
            }}
          >
            {min < 0 && tk > 0 ? `+${tk}` : tk}
          </button>
        ))}
      </div>
    </div>
  );
};

export interface ExperienceScaleModalProps {
  isOpen: boolean;
  value: ExperienceScaleFormState;
  onChange: (next: ExperienceScaleFormState) => void;
  onClose: () => void;
  onSubmit: (submitted: ExperienceScaleFormState) => void;
  onToast: (msg: string) => void;
}

export const ExperienceScaleModal: React.FC<ExperienceScaleModalProps> = ({
  isOpen,
  value,
  onChange,
  onClose,
  onSubmit,
  onToast,
}) => {
  const [submitting, setSubmitting] = useState(false);
  const [exportMenuOpen, setExportMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<"part1" | "part2">("part1");
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const part2Ref = useRef<HTMLDivElement>(null);

  if (!isOpen) return null;

  const sensorialGroups = ["视觉", "触觉", "听觉", "嗅觉"] as const;
  const interpretiveGroups = ["文化", "情感", "象征"] as const;

  const toggleEmotion = (id: EmotionTag) => {
    const exists = value.selectedEmotions.includes(id);
    if (exists) {
      onChange({
        ...value,
        selectedEmotions: value.selectedEmotions.filter((e) => e !== id),
      });
    } else {
      const existingDetail = value.emotionDetails[id] || {
        intensity: 4,
        valence: 0,
        reason: "",
      };
      onChange({
        ...value,
        selectedEmotions: [...value.selectedEmotions, id],
        emotionDetails: {
          ...value.emotionDetails,
          [id]: existingDetail,
        },
      });
    }
  };

  const updateEmotionDetail = (id: EmotionTag, patch: Partial<EmotionDetail>) => {
    const prev = value.emotionDetails[id] || {
      intensity: 4,
      valence: 0,
      reason: "",
    };
    onChange({
      ...value,
      emotionDetails: {
        ...value.emotionDetails,
        [id]: { ...prev, ...patch },
      },
    });
  };

  const toggleAction = (id: ActionTag) => {
    const exists = value.selectedActions.includes(id);
    if (exists) {
      onChange({
        ...value,
        selectedActions: value.selectedActions.filter((a) => a !== id),
      });
    } else {
      const existingDetail = value.actionDetails[id] || {
        intendedAction: "",
        actualAction: "",
        observation: "",
      };
      onChange({
        ...value,
        selectedActions: [...value.selectedActions, id],
        actionDetails: {
          ...value.actionDetails,
          [id]: existingDetail,
        },
      });
    }
  };

  const updateActionDetail = (id: ActionTag, patch: Partial<ActionDetail>) => {
    const prev = value.actionDetails[id] || {
      intendedAction: "",
      actualAction: "",
      observation: "",
    };
    onChange({
      ...value,
      actionDetails: {
        ...value.actionDetails,
        [id]: { ...prev, ...patch },
      },
    });
  };

  const handleSaveDraft = () => {
    try {
      localStorage.setItem("m2pdp_experience_scale_draft", JSON.stringify(value));
    } catch {
      // ignore storage errors
    }
    onToast("已保存 Ma2E4 四维体验量表草稿到本地");
  };

  const handleReset = () => {
    onChange(createBlankScaleState(value.materialName));
    onToast("已重置表单为初始中性刻度");
  };

  const handleExport = (format: "json" | "csv") => {
    setExportMenuOpen(false);
    const filename = `Ma2E4_${(value.materialName || "material").replace(/[^a-zA-Z0-9_-]/g, "_")}.${format}`;
    let content = "";
    let mime = "application/json";
    if (format === "json") {
      content = JSON.stringify(value, null, 2);
    } else {
      mime = "text/csv;charset=utf-8;";
      const rows = [
        ["dimension", "key", "value"],
        ["basicInfo", "materialName", value.materialName],
        ["basicInfo", "evaluatorName", value.evaluatorName],
        ...Object.entries(value.sensorial).map(([k, v]) => ["sensorial", k, String(v)]),
        ...Object.entries(value.interpretive).map(([k, v]) => ["interpretive", k, String(v)]),
        ["affective", "selectedEmotions", value.selectedEmotions.join("|")],
        ["performative", "selectedActions", value.selectedActions.join("|")],
        ["physicalProperties", "description", value.physicalProperties.replace(/\n/g, " ")],
      ];
      content = "\uFEFF" + rows.map((r) => r.map((c) => `"${c.replace(/"/g, '""')}"`).join(",")).join("\n");
    }
    const blob = new Blob([content], { type: mime });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = filename;
    a.click();
    URL.revokeObjectURL(url);
    onToast(`已导出量表数据：${filename}`);
  };

  const handleSubmit = () => {
    setSubmitting(true);
    setTimeout(() => {
      setSubmitting(false);
      onSubmit(value);
    }, 550);
  };

  const scrollToPart = (part: "part1" | "part2") => {
    setActiveSection(part);
    if (part === "part1") {
      scrollContainerRef.current?.scrollTo({ top: 0, behavior: "smooth" });
    } else {
      part2Ref.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <div
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 80,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: 18,
        backgroundColor: MODAL_COLORS.backdrop,
        backdropFilter: "blur(6px)",
        fontFamily: FONT_FAMILY,
      }}
    >
      <div
        className="fade-slide-in"
        style={{
          width: "min(1440px, 96vw)",
          height: "min(860px, 92vh)",
          borderRadius: 16,
          backgroundColor: MODAL_COLORS.surface,
          border: `1px solid ${MODAL_COLORS.border}`,
          boxShadow: SHADOWS.modal,
          display: "flex",
          flexDirection: "column",
          overflow: "hidden",
          color: MODAL_COLORS.inkPrimary,
        }}
      >
        {/* Sticky Header */}
        <div
          style={{
            minHeight: 56,
            flexShrink: 0,
            padding: "8px 22px",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            flexWrap: "wrap",
            gap: 10,
            backgroundColor: "rgba(15, 23, 42, 0.98)",
            borderBottom: `1px solid ${MODAL_COLORS.border}`,
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 10, flexWrap: "wrap" }}>
            <SlidersHorizontal size={18} color={MODAL_COLORS.sensorial} />
            <span style={{ fontSize: 16, fontWeight: 700 }}>
              {EXPERIENCE_SCALE_LABELS.modalTitle}
            </span>
            <span
              style={{
                fontFamily: MONO_FAMILY,
                fontSize: 10.5,
                fontWeight: 600,
                letterSpacing: "0.12em",
                color: MODAL_COLORS.inkMuted,
                padding: "2px 8px",
                borderRadius: 6,
                backgroundColor: "rgba(255,255,255,0.05)",
                border: `1px solid ${MODAL_COLORS.borderSubtle}`,
              }}
            >
              Ma2E4 · 4D EXPERIENCE
            </span>
            <span
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 5,
                fontSize: 11,
                fontWeight: 600,
                color: MODAL_COLORS.interpretiveText,
                padding: "3px 10px",
                borderRadius: 9999,
                backgroundColor: MODAL_COLORS.interpretiveSoft,
                border: `1px solid ${MODAL_COLORS.interpretiveBorder}`,
              }}
            >
              <CheckCircle2 size={12} />
              <span>{EXPERIENCE_SCALE_LABELS.draftRestoredBadge}</span>
            </span>
          </div>

          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <div
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 6,
                padding: "4px 8px",
                borderRadius: 8,
                backgroundColor: MODAL_COLORS.surfaceElevated,
                fontSize: 11.5,
              }}
            >
              <button
                type="button"
                onClick={() => scrollToPart("part1")}
                style={{
                  border: "none",
                  background: "transparent",
                  padding: "2px 6px",
                  color:
                    activeSection === "part1"
                      ? MODAL_COLORS.sensorial
                      : MODAL_COLORS.inkMuted,
                  fontWeight: activeSection === "part1" ? 700 : 500,
                  fontSize: 11.5,
                }}
              >
                01 感官 / 02 意义
              </button>
              <span style={{ color: MODAL_COLORS.inkSubtle }}>·</span>
              <button
                type="button"
                onClick={() => scrollToPart("part2")}
                style={{
                  border: "none",
                  background: "transparent",
                  padding: "2px 6px",
                  color:
                    activeSection === "part2"
                      ? MODAL_COLORS.affective
                      : MODAL_COLORS.inkMuted,
                  fontWeight: activeSection === "part2" ? 700 : 500,
                  fontSize: 11.5,
                }}
              >
                03 情绪 / 04 行为 / 物理特性
              </button>
            </div>

            <button
              type="button"
              onClick={onClose}
              aria-label="关闭量表"
              style={{
                width: 32,
                height: 32,
                borderRadius: 7,
                border: `1px solid ${MODAL_COLORS.borderSubtle}`,
                backgroundColor: MODAL_COLORS.surfaceElevated,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                color: MODAL_COLORS.inkMuted,
              }}
            >
              <X size={16} />
            </button>
          </div>
        </div>

        {/* Scrollable Body */}
        <div
          ref={scrollContainerRef}
          onScroll={(e) => {
            const top = e.currentTarget.scrollTop;
            setActiveSection(top > 360 ? "part2" : "part1");
          }}
          style={{
            flex: 1,
            overflowY: "auto",
            padding: "16px 22px 24px 22px",
            display: "flex",
            flexDirection: "column",
            gap: 16,
          }}
        >
          {/* Basic Info */}
          <div
            style={{
              borderRadius: 10,
              backgroundColor: MODAL_COLORS.surfaceElevated,
              border: `1px solid ${MODAL_COLORS.borderSubtle}`,
              padding: "12px 16px",
              display: "flex",
              alignItems: "center",
              flexWrap: "wrap",
              gap: 18,
            }}
          >
            <div
              style={{
                fontSize: 13,
                fontWeight: 700,
                color: MODAL_COLORS.inkPrimary,
                paddingRight: 14,
                borderRight: `1px solid ${MODAL_COLORS.borderSubtle}`,
              }}
            >
              {EXPERIENCE_SCALE_LABELS.basicInfoTitle}
            </div>
            <label style={{ flex: 1.4, minWidth: 220, display: "flex", alignItems: "center", gap: 10 }}>
              <span style={{ fontSize: 12, color: MODAL_COLORS.inkMuted, flexShrink: 0 }}>
                {EXPERIENCE_SCALE_LABELS.materialName}
              </span>
              <input
                type="text"
                value={value.materialName}
                onChange={(e) => onChange({ ...value, materialName: e.target.value })}
                placeholder={EXPERIENCE_SCALE_LABELS.materialNamePlaceholder}
                style={{
                  flex: 1,
                  height: 36,
                  borderRadius: 7,
                  backgroundColor: MODAL_COLORS.surfaceInput,
                  border: `1px solid ${MODAL_COLORS.borderSubtle}`,
                  padding: "0 12px",
                  fontSize: 13,
                  fontWeight: 600,
                  color: MODAL_COLORS.inkPrimary,
                  outline: "none",
                }}
              />
            </label>
            <label style={{ flex: 1, minWidth: 180, display: "flex", alignItems: "center", gap: 10 }}>
              <span style={{ fontSize: 12, color: MODAL_COLORS.inkMuted, flexShrink: 0 }}>
                {EXPERIENCE_SCALE_LABELS.evaluatorName}
              </span>
              <input
                type="text"
                value={value.evaluatorName}
                onChange={(e) => onChange({ ...value, evaluatorName: e.target.value })}
                placeholder={EXPERIENCE_SCALE_LABELS.evaluatorNamePlaceholder}
                style={{
                  flex: 1,
                  height: 36,
                  borderRadius: 7,
                  backgroundColor: MODAL_COLORS.surfaceInput,
                  border: `1px solid ${MODAL_COLORS.borderSubtle}`,
                  padding: "0 12px",
                  fontSize: 13,
                  fontWeight: 600,
                  color: MODAL_COLORS.inkPrimary,
                  outline: "none",
                }}
              />
            </label>
          </div>

          {/* Part 1: Sensorial (8 sliders) + Interpretive (9 sliders) */}
          <div className="m2pdp-modal-two-col">
            {/* Sensorial */}
            <section
              style={{
                borderRadius: 12,
                backgroundColor: MODAL_COLORS.sensorialSoft,
                border: `1px solid ${MODAL_COLORS.sensorialBorder}`,
                padding: "14px 18px",
              }}
            >
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  marginBottom: 12,
                }}
              >
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: 8,
                    fontSize: 14.5,
                    fontWeight: 700,
                    color: MODAL_COLORS.sensorial,
                  }}
                >
                  <Eye size={15} />
                  <span>{EXPERIENCE_SCALE_LABELS.sensorialTitle}</span>
                </div>
                <span style={{ fontSize: 11, color: MODAL_COLORS.inkMuted }}>
                  {EXPERIENCE_SCALE_LABELS.sensorialInstruction}
                </span>
              </div>

              <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                {sensorialGroups.map((groupName) => {
                  const items = SENSORIAL_SLIDERS.filter((s) => s.group === groupName);
                  return (
                    <div key={groupName}>
                      <div
                        style={{
                          fontSize: 11.5,
                          fontWeight: 700,
                          color: MODAL_COLORS.sensorialText,
                          marginBottom: 4,
                        }}
                      >
                        {groupName}
                      </div>
                      {items.map((sl) => (
                        <InteractiveBipolarSlider
                          key={sl.key}
                          labelLeft={sl.labelLeft}
                          labelRight={sl.labelRight}
                          value={value.sensorial[sl.key]}
                          min={1}
                          max={7}
                          ticks={SCALE_TICKS_1_7}
                          accentColor={MODAL_COLORS.sensorial}
                          onChange={(v) =>
                            onChange({
                              ...value,
                              sensorial: {
                                ...value.sensorial,
                                [sl.key]: v as ScaleValue,
                              },
                            })
                          }
                        />
                      ))}
                    </div>
                  );
                })}
              </div>
            </section>

            {/* Interpretive */}
            <section
              style={{
                borderRadius: 12,
                backgroundColor: MODAL_COLORS.interpretiveSoft,
                border: `1px solid ${MODAL_COLORS.interpretiveBorder}`,
                padding: "14px 18px",
              }}
            >
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  marginBottom: 12,
                }}
              >
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: 8,
                    fontSize: 14.5,
                    fontWeight: 700,
                    color: MODAL_COLORS.interpretive,
                  }}
                >
                  <Lightbulb size={15} />
                  <span>{EXPERIENCE_SCALE_LABELS.interpretiveTitle}</span>
                </div>
                <span style={{ fontSize: 11, color: MODAL_COLORS.inkMuted }}>
                  {EXPERIENCE_SCALE_LABELS.interpretiveInstruction}
                </span>
              </div>

              <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                {interpretiveGroups.map((groupName) => {
                  const items = INTERPRETIVE_SLIDERS.filter(
                    (s) => s.group === groupName
                  );
                  return (
                    <div key={groupName}>
                      <div
                        style={{
                          fontSize: 11.5,
                          fontWeight: 700,
                          color: MODAL_COLORS.interpretiveText,
                          marginBottom: 4,
                        }}
                      >
                        {groupName}
                      </div>
                      {items.map((sl) => (
                        <InteractiveBipolarSlider
                          key={sl.key}
                          labelLeft={sl.labelLeft}
                          labelRight={sl.labelRight}
                          value={value.interpretive[sl.key]}
                          min={1}
                          max={7}
                          ticks={SCALE_TICKS_1_7}
                          accentColor={MODAL_COLORS.interpretive}
                          onChange={(v) =>
                            onChange({
                              ...value,
                              interpretive: {
                                ...value.interpretive,
                                [sl.key]: v as ScaleValue,
                              },
                            })
                          }
                        />
                      ))}
                    </div>
                  );
                })}
              </div>
            </section>
          </div>

          {/* Part 2: Affective + Performative */}
          <div ref={part2Ref} className="m2pdp-modal-two-col">
            {/* Affective */}
            <section
              style={{
                borderRadius: 12,
                backgroundColor: MODAL_COLORS.affectiveSoft,
                border: `1px solid ${MODAL_COLORS.affectiveBorder}`,
                padding: "14px 18px",
                display: "flex",
                flexDirection: "column",
                gap: 12,
              }}
            >
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  flexWrap: "wrap",
                  gap: 6,
                }}
              >
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: 8,
                    fontSize: 14.5,
                    fontWeight: 700,
                    color: MODAL_COLORS.affective,
                  }}
                >
                  <Heart size={15} />
                  <span>{EXPERIENCE_SCALE_LABELS.affectiveTitle}</span>
                </div>
                <span style={{ fontSize: 11, color: MODAL_COLORS.inkMuted }}>
                  点击下方标签展开情绪卡片（可多选）
                </span>
              </div>

              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "repeat(5, minmax(0, 1fr))",
                  gap: 7,
                }}
              >
                {EMOTION_TAG_ITEMS.map((item) => {
                  const isSel = value.selectedEmotions.includes(item.id);
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => toggleEmotion(item.id)}
                      style={{
                        height: 34,
                        padding: "0 8px",
                        borderRadius: 9999,
                        border: isSel
                          ? `1.5px solid ${MODAL_COLORS.affective}`
                          : `1px solid ${MODAL_COLORS.border}`,
                        backgroundColor: isSel
                          ? "rgba(167, 139, 250, 0.24)"
                          : "rgba(15, 23, 42, 0.55)",
                        color: isSel
                          ? MODAL_COLORS.affectiveText
                          : MODAL_COLORS.inkMuted,
                        display: "inline-flex",
                        alignItems: "center",
                        justifyContent: "center",
                        gap: 5,
                        fontSize: 12,
                        fontWeight: isSel ? 700 : 500,
                      }}
                    >
                      <EmotionGlyph name={item.iconName} size={13} />
                      <span>{item.label}</span>
                    </button>
                  );
                })}
              </div>

              <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                {value.selectedEmotions.map((id) => {
                  const meta = EMOTION_TAG_ITEMS.find((e) => e.id === id);
                  const detail = value.emotionDetails[id] || {
                    intensity: 4,
                    valence: 0,
                    reason: "",
                  };
                  return (
                    <div
                      key={id}
                      className="fade-slide-in"
                      style={{
                        borderRadius: 10,
                        backgroundColor: "rgba(30, 17, 68, 0.6)",
                        border: `1px solid ${MODAL_COLORS.affectiveBorder}`,
                        padding: "12px 14px",
                      }}
                    >
                      <div
                        style={{
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "space-between",
                          marginBottom: 10,
                        }}
                      >
                        <div
                          style={{
                            display: "flex",
                            alignItems: "center",
                            gap: 7,
                            color: MODAL_COLORS.affectiveText,
                            fontSize: 13.5,
                            fontWeight: 700,
                          }}
                        >
                          <EmotionGlyph name={meta?.iconName || "Smile"} size={15} />
                          <span>{meta?.label || id}</span>
                        </div>
                        <button
                          type="button"
                          onClick={() => toggleEmotion(id)}
                          style={{
                            border: "none",
                            background: "transparent",
                            color: MODAL_COLORS.inkMuted,
                            padding: 2,
                          }}
                        >
                          <X size={14} />
                        </button>
                      </div>

                      <div
                        style={{
                          display: "grid",
                          gridTemplateColumns: "1fr 1fr",
                          gap: 14,
                          marginBottom: 8,
                        }}
                      >
                        <div>
                          <div
                            style={{
                              fontSize: 11,
                              color: MODAL_COLORS.inkMuted,
                              marginBottom: 4,
                            }}
                          >
                            {EXPERIENCE_SCALE_LABELS.intensity} ({detail.intensity} / 7)
                          </div>
                          <InteractiveBipolarSlider
                            hideTopLabels
                            value={detail.intensity}
                            min={1}
                            max={7}
                            ticks={SCALE_TICKS_1_7}
                            accentColor={MODAL_COLORS.affective}
                            onChange={(v) =>
                              updateEmotionDetail(id, { intensity: v })
                            }
                          />
                        </div>
                        <div>
                          <div
                            style={{
                              fontSize: 11,
                              color: MODAL_COLORS.inkMuted,
                              marginBottom: 4,
                            }}
                          >
                            {EXPERIENCE_SCALE_LABELS.valence} (
                            {detail.valence > 0
                              ? `+${detail.valence}`
                              : detail.valence}
                            )
                          </div>
                          <InteractiveBipolarSlider
                            labelLeft={EXPERIENCE_SCALE_LABELS.negativeValence}
                            centerLabel={EXPERIENCE_SCALE_LABELS.neutralValence}
                            labelRight={EXPERIENCE_SCALE_LABELS.positiveValence}
                            value={detail.valence}
                            min={-3}
                            max={3}
                            ticks={VALENCE_TICKS}
                            accentColor={MODAL_COLORS.affective}
                            onChange={(v) =>
                              updateEmotionDetail(id, { valence: v })
                            }
                          />
                        </div>
                      </div>

                      <div
                        style={{
                          fontSize: 11,
                          color: MODAL_COLORS.inkMuted,
                          marginBottom: 4,
                        }}
                      >
                        {EXPERIENCE_SCALE_LABELS.reason}
                      </div>
                      <input
                        type="text"
                        value={detail.reason}
                        onChange={(e) =>
                          updateEmotionDetail(id, { reason: e.target.value })
                        }
                        placeholder={EXPERIENCE_SCALE_LABELS.reasonPlaceholder}
                        style={{
                          width: "100%",
                          borderRadius: 7,
                          backgroundColor: MODAL_COLORS.surfaceInput,
                          border: `1px solid ${MODAL_COLORS.borderSubtle}`,
                          padding: "7px 10px",
                          fontSize: 12,
                          color: MODAL_COLORS.inkPrimary,
                          outline: "none",
                        }}
                      />
                    </div>
                  );
                })}
              </div>
            </section>

            {/* Performative */}
            <section
              style={{
                borderRadius: 12,
                backgroundColor: MODAL_COLORS.performativeSoft,
                border: `1px solid ${MODAL_COLORS.performativeBorder}`,
                padding: "14px 18px",
                display: "flex",
                flexDirection: "column",
                gap: 12,
              }}
            >
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  flexWrap: "wrap",
                  gap: 6,
                }}
              >
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: 8,
                    fontSize: 14.5,
                    fontWeight: 700,
                    color: MODAL_COLORS.performative,
                  }}
                >
                  <Hand size={15} />
                  <span>{EXPERIENCE_SCALE_LABELS.performativeTitle}</span>
                </div>
                <span style={{ fontSize: 11, color: MODAL_COLORS.inkMuted }}>
                  点击下方动作记录交互行为（可多选）
                </span>
              </div>

              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "repeat(4, minmax(0, 1fr))",
                  gap: 7,
                }}
              >
                {ACTION_TAG_ITEMS.map((item) => {
                  const isSel = value.selectedActions.includes(item.id);
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => toggleAction(item.id)}
                      style={{
                        height: 34,
                        padding: "0 10px",
                        borderRadius: 9999,
                        border: isSel
                          ? `1.5px solid ${MODAL_COLORS.performative}`
                          : `1px solid ${MODAL_COLORS.border}`,
                        backgroundColor: isSel
                          ? "rgba(251, 191, 36, 0.22)"
                          : "rgba(15, 23, 42, 0.55)",
                        color: isSel
                          ? MODAL_COLORS.performativeText
                          : MODAL_COLORS.inkMuted,
                        display: "inline-flex",
                        alignItems: "center",
                        justifyContent: "center",
                        gap: 6,
                        fontSize: 12,
                        fontWeight: isSel ? 700 : 500,
                      }}
                    >
                      <ActionGlyph name={item.iconName} size={13} />
                      <span>{item.label}</span>
                    </button>
                  );
                })}
              </div>

              <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                {value.selectedActions.map((id) => {
                  const meta = ACTION_TAG_ITEMS.find((a) => a.id === id);
                  const detail = value.actionDetails[id] || {
                    intendedAction: "",
                    actualAction: "",
                    observation: "",
                  };
                  return (
                    <div
                      key={id}
                      className="fade-slide-in"
                      style={{
                        borderRadius: 10,
                        backgroundColor: "rgba(69, 26, 3, 0.55)",
                        border: `1px solid ${MODAL_COLORS.performativeBorder}`,
                        padding: "12px 14px",
                        display: "flex",
                        flexDirection: "column",
                        gap: 8,
                      }}
                    >
                      <div
                        style={{
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "space-between",
                        }}
                      >
                        <div
                          style={{
                            display: "flex",
                            alignItems: "center",
                            gap: 7,
                            color: MODAL_COLORS.performativeText,
                            fontSize: 13.5,
                            fontWeight: 700,
                          }}
                        >
                          <ActionGlyph name={meta?.iconName || "Hand"} size={15} />
                          <span>{meta?.label || id}</span>
                        </div>
                        <button
                          type="button"
                          onClick={() => toggleAction(id)}
                          style={{
                            border: "none",
                            background: "transparent",
                            color: MODAL_COLORS.inkMuted,
                            padding: 2,
                          }}
                        >
                          <X size={14} />
                        </button>
                      </div>

                      {(
                        [
                          {
                            field: "intendedAction",
                            label: EXPERIENCE_SCALE_LABELS.intendedAction,
                            ph: EXPERIENCE_SCALE_LABELS.intendedActionPlaceholder,
                          },
                          {
                            field: "actualAction",
                            label: EXPERIENCE_SCALE_LABELS.actualAction,
                            ph: EXPERIENCE_SCALE_LABELS.actualActionPlaceholder,
                          },
                          {
                            field: "observation",
                            label: EXPERIENCE_SCALE_LABELS.observation,
                            ph: EXPERIENCE_SCALE_LABELS.observationPlaceholder,
                          },
                        ] as const
                      ).map((row) => (
                        <div key={row.field}>
                          <div
                            style={{
                              fontSize: 11,
                              color: MODAL_COLORS.inkMuted,
                              marginBottom: 3,
                            }}
                          >
                            {row.label}
                          </div>
                          <input
                            type="text"
                            value={detail[row.field]}
                            onChange={(e) =>
                              updateActionDetail(id, {
                                [row.field]: e.target.value,
                              })
                            }
                            placeholder={row.ph}
                            style={{
                              width: "100%",
                              borderRadius: 6,
                              backgroundColor: MODAL_COLORS.surfaceInput,
                              border: `1px solid ${MODAL_COLORS.borderSubtle}`,
                              padding: "6px 10px",
                              fontSize: 12,
                              color: MODAL_COLORS.inkPrimary,
                              outline: "none",
                            }}
                          />
                        </div>
                      ))}
                    </div>
                  );
                })}
              </div>
            </section>
          </div>

          {/* Physical Properties */}
          <section
            style={{
              borderRadius: 10,
              backgroundColor: MODAL_COLORS.surfaceElevated,
              border: `1px solid ${MODAL_COLORS.borderSubtle}`,
              padding: "12px 16px",
              display: "flex",
              flexDirection: "column",
              gap: 8,
            }}
          >
            <div style={{ fontSize: 13.5, fontWeight: 700 }}>
              {EXPERIENCE_SCALE_LABELS.physicalPropertiesTitle}
            </div>
            <textarea
              rows={3}
              value={value.physicalProperties}
              onChange={(e) =>
                onChange({ ...value, physicalProperties: e.target.value })
              }
              placeholder={EXPERIENCE_SCALE_LABELS.physicalPropertiesPlaceholder}
              style={{
                width: "100%",
                borderRadius: 8,
                backgroundColor: MODAL_COLORS.surfaceInput,
                border: `1px solid ${MODAL_COLORS.borderSubtle}`,
                padding: "9px 12px",
                fontSize: 12.5,
                lineHeight: 1.55,
                color: MODAL_COLORS.inkPrimary,
                resize: "vertical",
                outline: "none",
              }}
            />
          </section>
        </div>

        {/* Sticky Footer */}
        <div
          style={{
            minHeight: 60,
            flexShrink: 0,
            padding: "8px 22px",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            flexWrap: "wrap",
            gap: 10,
            backgroundColor: "rgba(15, 23, 42, 0.98)",
            borderTop: `1px solid ${MODAL_COLORS.border}`,
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <button
              type="button"
              onClick={handleSaveDraft}
              style={{
                height: 36,
                padding: "0 14px",
                borderRadius: 8,
                backgroundColor: MODAL_COLORS.surfaceElevated,
                border: `1px solid ${MODAL_COLORS.borderSubtle}`,
                display: "inline-flex",
                alignItems: "center",
                gap: 6,
                fontSize: 12.5,
                fontWeight: 500,
                color: MODAL_COLORS.inkSecondary,
              }}
            >
              <Save size={13.5} />
              <span>{EXPERIENCE_SCALE_LABELS.saveDraft}</span>
            </button>
            <button
              type="button"
              onClick={handleReset}
              style={{
                height: 36,
                padding: "0 14px",
                borderRadius: 8,
                backgroundColor: MODAL_COLORS.surfaceElevated,
                border: `1px solid ${MODAL_COLORS.borderSubtle}`,
                display: "inline-flex",
                alignItems: "center",
                gap: 6,
                fontSize: 12.5,
                fontWeight: 500,
                color: MODAL_COLORS.inkSecondary,
              }}
            >
              <RotateCcw size={13.5} />
              <span>{EXPERIENCE_SCALE_LABELS.resetForm}</span>
            </button>
          </div>

          <div style={{ display: "flex", alignItems: "center", gap: 10, position: "relative" }}>
            <div style={{ position: "relative" }}>
              <button
                type="button"
                onClick={() => setExportMenuOpen((prev) => !prev)}
                style={{
                  height: 36,
                  padding: "0 14px",
                  borderRadius: 8,
                  backgroundColor: MODAL_COLORS.surfaceElevated,
                  border: `1px solid ${MODAL_COLORS.borderSubtle}`,
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 6,
                  fontSize: 12.5,
                  fontWeight: 500,
                  color: MODAL_COLORS.inkSecondary,
                }}
              >
                <Download size={13.5} />
                <span>{EXPERIENCE_SCALE_LABELS.exportLabel}</span>
              </button>
              {exportMenuOpen && (
                <div
                  style={{
                    position: "absolute",
                    bottom: 42,
                    right: 0,
                    width: 148,
                    borderRadius: 9,
                    backgroundColor: MODAL_COLORS.surfaceElevated,
                    border: `1px solid ${MODAL_COLORS.border}`,
                    boxShadow: SHADOWS.modal,
                    padding: 5,
                    display: "flex",
                    flexDirection: "column",
                    gap: 2,
                    zIndex: 10,
                  }}
                >
                  <button
                    type="button"
                    onClick={() => handleExport("json")}
                    style={{
                      height: 34,
                      padding: "0 10px",
                      borderRadius: 6,
                      border: "none",
                      background: "transparent",
                      color: MODAL_COLORS.inkPrimary,
                      fontSize: 12.5,
                      textAlign: "left",
                    }}
                  >
                    {EXPERIENCE_SCALE_LABELS.exportJson}
                  </button>
                  <button
                    type="button"
                    onClick={() => handleExport("csv")}
                    style={{
                      height: 34,
                      padding: "0 10px",
                      borderRadius: 6,
                      border: "none",
                      background: "transparent",
                      color: MODAL_COLORS.inkPrimary,
                      fontSize: 12.5,
                      textAlign: "left",
                    }}
                  >
                    {EXPERIENCE_SCALE_LABELS.exportCsv}
                  </button>
                </div>
              )}
            </div>

            <button
              type="button"
              onClick={handleSubmit}
              disabled={submitting}
              style={{
                height: 38,
                padding: "0 22px",
                borderRadius: 8,
                border: "1px solid rgba(196, 181, 253, 0.35)",
                backgroundColor: submitting
                  ? MODAL_COLORS.submitActiveBg
                  : MODAL_COLORS.submitBg,
                color: "#FFFFFF",
                display: "inline-flex",
                alignItems: "center",
                justifyContent: "center",
                gap: 7,
                fontSize: 13.5,
                fontWeight: 700,
                boxShadow: "0 4px 16px rgba(124, 58, 237, 0.40)",
              }}
            >
              {submitting && <Loader2 size={15} className="animate-spin" />}
              <span>
                {submitting
                  ? EXPERIENCE_SCALE_LABELS.submitting
                  : EXPERIENCE_SCALE_LABELS.submitEvaluation}
              </span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
