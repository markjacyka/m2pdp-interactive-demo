import React, { useEffect, useState } from "react";
import { CheckCircle2 } from "lucide-react";
import { AppShell, type AppRoute } from "./components/AppShell";
import {
  createInitialScaleState,
  ExperienceScaleModal,
  type ExperienceScaleFormState,
} from "./components/ExperienceScaleModal";
import { HistoryModal, type SavedSessionRecord } from "./components/HistoryModal";
import { ImageViewerModal } from "./components/ImageViewerModal";
import { MaterialPickerModal } from "./components/MaterialPickerModal";
import { calculateCarbon, DEFAULT_PROCESS_ID, DEFAULT_TRANSPORT_DISTANCE_KM } from "./data/carbonCalc";
import {
  CURATED_MATERIALS,
  HERO_MATERIAL,
  type MaterialRecord,
} from "./data/materialsData";
import {
  AGENT1_REQUIREMENTS,
  BANANA3_CASES,
  CANONICAL_OPTIMIZED_PROMPT,
  COMPLETE_SESSION_TOAST,
  CUSTOM_PROMPT_DIMENSION,
  INITIAL_MAIN_PROMPT,
  type Banana3CaseItem,
  type PromptDimension,
  type RequirementProposal,
} from "./data/scaleAndPromptData";
import { ACCENT_COLORS, SHADOWS } from "./theme";
import { MaterialDetailView } from "./views/MaterialDetailView";
import { MaterialsView } from "./views/MaterialsView";
import { WorkbenchView } from "./views/WorkbenchView";

const STORAGE_SESSIONS_KEY = "m2pdp_saved_sessions_v1";

export const App: React.FC = () => {
  // Default route starts at Material Library (exact Act 1 entry in the video!)
  const [route, setRoute] = useState<AppRoute>("materials");
  const [language, setLanguage] = useState<"zh" | "en">("zh");

  // Material database & selection state
  const [materials, setMaterials] = useState<MaterialRecord[]>([...CURATED_MATERIALS]);
  const [detailMaterialId, setDetailMaterialId] = useState<string>(HERO_MATERIAL.id);
  const [selectedMaterials, setSelectedMaterials] = useState<MaterialRecord[]>([HERO_MATERIAL]);
  const [carbonMappings, setCarbonMappings] = useState<Record<string, string | null>>({});

  // Experience scale modal state
  const [scaleModalOpen, setScaleModalOpen] = useState(false);
  const [scaleSubmitted, setScaleSubmitted] = useState(false);
  const [scaleData, setScaleData] = useState<ExperienceScaleFormState>(() =>
    createInitialScaleState(HERO_MATERIAL.name)
  );

  // Multi-agent workbench state
  const [requirements, setRequirements] = useState<RequirementProposal[]>([]);
  const [selectedReqId, setSelectedReqId] = useState<string | null>(null);
  const [currentPrompt, setCurrentPrompt] = useState<string>("");
  const [promptOptimized, setPromptOptimized] = useState(false);
  const [customDimensions, setCustomDimensions] = useState<PromptDimension[]>([]);
  const [generatedCases, setGeneratedCases] = useState<Banana3CaseItem[]>([]);
  const [favoritedCaseIds, setFavoritedCaseIds] = useState<string[]>([]);
  const [viewerIndex, setViewerIndex] = useState<number | null>(null);
  const [visionAnalyzed, setVisionAnalyzed] = useState(false);

  // Carbon LCA live parameters
  const [carbonModelId, setCarbonModelId] = useState<string>("naturalFiber");
  const [processId, setProcessId] = useState<string>(DEFAULT_PROCESS_ID);
  const [weight, setWeight] = useState<number>(0.5);
  const [transportDistance, setTransportDistance] = useState<number>(
    DEFAULT_TRANSPORT_DISTANCE_KM
  );

  // Modals & History
  const [pickerOpen, setPickerOpen] = useState(false);
  const [historyOpen, setHistoryOpen] = useState(false);
  const [sessionCompleted, setSessionCompleted] = useState(false);
  const [savedSessions, setSavedSessions] = useState<SavedSessionRecord[]>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_SESSIONS_KEY);
      return raw ? (JSON.parse(raw) as SavedSessionRecord[]) : [];
    } catch {
      return [];
    }
  });

  // Toast notification
  const [toastMsg, setToastMsg] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToastMsg(msg);
  };

  useEffect(() => {
    if (!toastMsg) return;
    const t = setTimeout(() => setToastMsg(null), 3200);
    return () => clearTimeout(t);
  }, [toastMsg]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_SESSIONS_KEY, JSON.stringify(savedSessions));
    } catch {
      // ignore storage errors
    }
  }, [savedSessions]);

  const primaryMaterial = selectedMaterials[0] ?? null;
  const detailMaterial =
    materials.find((m) => m.id === detailMaterialId) ?? HERO_MATERIAL;

  const handleUseInDesign = (material: MaterialRecord) => {
    setSelectedMaterials((prev) => {
      const rest = prev.filter((m) => m.id !== material.id);
      return [material, ...rest].slice(0, 5);
    });
    setScaleData((prev) => ({ ...prev, materialName: material.name }));
    const mapped = carbonMappings[material.id];
    if (mapped) {
      setCarbonModelId(mapped);
    }
    setRoute("workbench");
    showToast(`已锁定「${material.name}」为主材料，进入设计工作台`);
  };

  const handleTogglePickerMaterial = (material: MaterialRecord) => {
    setSelectedMaterials((prev) => {
      if (prev.some((m) => m.id === material.id)) {
        return prev.filter((m) => m.id !== material.id);
      }
      if (prev.length >= 5) return prev;
      return [...prev, material];
    });
  };

  const handleSubmitScale = (submitted: ExperienceScaleFormState) => {
    setScaleData(submitted);
    setScaleSubmitted(true);
    setScaleModalOpen(false);
    setSessionCompleted(false);
    const matPrefix = primaryMaterial
      ? primaryMaterial.name.split(" ")[0]
      : "Nabasco";
    const generated = AGENT1_REQUIREMENTS.map((r) => ({
      ...r,
      title: r.title.replace("Nabasco", matPrefix),
    }));
    setRequirements(generated);
    showToast("Ma2E4 量表已提交 · 智能体 1 已生成 3 组产品设计需求方案");
  };

  const handleSelectRequirement = (req: RequirementProposal) => {
    setSelectedReqId(req.id);
    if (!currentPrompt.trim()) {
      setCurrentPrompt(INITIAL_MAIN_PROMPT);
    }
    showToast(`已选定「${req.title}」· 智能体 2 已生成 10 维提示词矩阵`);
  };

  const handleToggleFavorite = (id: string) => {
    setFavoritedCaseIds((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  };

  const handleAnalyzeImage = (item: Banana3CaseItem) => {
    setViewerIndex(null);
    setVisionAnalyzed(true);
    showToast(`智能体 5 已完成「${item.title}」识图分析，并向提示词包追加琥珀色优化词`);
  };

  const handleDeleteImage = (id: string) => {
    const next = generatedCases.filter((c) => c.id !== id);
    setGeneratedCases(next);
    setFavoritedCaseIds((prev) => prev.filter((x) => x !== id));
    if (next.length === 0) {
      setViewerIndex(null);
    } else if (viewerIndex !== null && viewerIndex >= next.length) {
      setViewerIndex(next.length - 1);
    }
    showToast("已从当前图库移除该方案图");
  };

  const handleLoadFullDemo = () => {
    setSelectedMaterials([HERO_MATERIAL]);
    setScaleData({
      ...createInitialScaleState(HERO_MATERIAL.name),
      sensorial: {
        ...createInitialScaleState(HERO_MATERIAL.name).sensorial,
        visualSmoothRough: 6,
        tactileSoftHard: 6,
      },
      interpretive: {
        ...createInitialScaleState(HERO_MATERIAL.name).interpretive,
        culturalTraditionalModern: 6,
      },
      selectedEmotions: ["trust", "curiosity"],
      emotionDetails: {
        trust: createInitialScaleState(HERO_MATERIAL.name).emotionDetails.trust,
        curiosity: { intensity: 4, valence: 2, reason: "" },
      },
      selectedActions: ["observe", "touch"],
      actionDetails: {
        observe: createInitialScaleState(HERO_MATERIAL.name).actionDetails.observe,
        touch: { intendedAction: "", actualAction: "", observation: "" },
      },
    });
    setScaleSubmitted(true);
    setRequirements(AGENT1_REQUIREMENTS.map((r) => ({ ...r })));
    setSelectedReqId(AGENT1_REQUIREMENTS[0].id);
    setCurrentPrompt(CANONICAL_OPTIMIZED_PROMPT);
    setPromptOptimized(true);
    setCustomDimensions([CUSTOM_PROMPT_DIMENSION]);
    setGeneratedCases(BANANA3_CASES.map((c) => ({ ...c })));
    setFavoritedCaseIds([BANANA3_CASES[0].id]);
    setVisionAnalyzed(true);
    setCarbonModelId("naturalFiber");
    setProcessId("weaving");
    setWeight(1.4);
    setTransportDistance(500);
    setSessionCompleted(false);
    showToast("已载入与演示视频一致的完整 6 步交互态，可任意探索修改");
  };

  const handleResetWorkbench = () => {
    setScaleSubmitted(false);
    setScaleData(createInitialScaleState(primaryMaterial?.name));
    setRequirements([]);
    setSelectedReqId(null);
    setCurrentPrompt("");
    setPromptOptimized(false);
    setCustomDimensions([]);
    setGeneratedCases([]);
    setFavoritedCaseIds([]);
    setVisionAnalyzed(false);
    setWeight(0.5);
    setTransportDistance(500);
    setSessionCompleted(false);
    showToast("工作台已重置，可从体验量表或文本输入重新开始");
  };

  const handleCompleteSession = () => {
    const carbon = calculateCarbon(carbonModelId, weight, transportDistance, processId);
    const activeReq =
      requirements.find((r) => r.id === selectedReqId) ?? requirements[0];
    const now = new Date();
    const record: SavedSessionRecord = {
      id: `session-${Date.now()}`,
      timestamp: `${now.getFullYear()}/${String(now.getMonth() + 1).padStart(2, "0")}/${String(now.getDate()).padStart(2, "0")} ${String(now.getHours()).padStart(2, "0")}:${String(now.getMinutes()).padStart(2, "0")}`,
      primaryMaterialName: primaryMaterial?.name ?? "未指定主材料",
      primaryMaterialCode: primaryMaterial?.code ?? "AUTO",
      requirementTitle: activeReq?.title ?? "材料驱动产品概念探索",
      promptPreview: currentPrompt || INITIAL_MAIN_PROMPT,
      imageCount: generatedCases.length,
      favoriteCount: favoritedCaseIds.length,
      carbonTotal: carbon.totalCarbonFormatted,
      carbonSavedPct: carbon.savedPercentage,
    };
    setSavedSessions((prev) => [record, ...prev]);
    setSessionCompleted(true);
    showToast(COMPLETE_SESSION_TOAST);
  };

  const canCompleteSession = scaleSubmitted || requirements.length > 0 || generatedCases.length > 0;

  return (
    <>
      <AppShell
        activeRoute={route}
        onNavigate={(next) => setRoute(next)}
        routeMeta={
          route === "material-detail"
            ? `材料档案 · ${detailMaterial.code}`
            : route === "materials"
              ? "材料索引"
              : undefined
        }
        showContextBar={route === "workbench"}
        selectedMaterials={selectedMaterials}
        onRemoveMaterial={(id) =>
          setSelectedMaterials((prev) => prev.filter((m) => m.id !== id))
        }
        onClearMaterials={() => setSelectedMaterials([])}
        onOpenMaterialPicker={() => setPickerOpen(true)}
        language={language}
        onToggleLanguage={() => setLanguage((l) => (l === "zh" ? "en" : "zh"))}
        onOpenHistory={() => setHistoryOpen(true)}
        historyCount={savedSessions.length}
        canCompleteSession={canCompleteSession}
        sessionCompleted={sessionCompleted}
        onCompleteSession={handleCompleteSession}
      >
        {route === "materials" && (
          <MaterialsView
            materials={materials}
            onSelectMaterialDetail={(mat) => {
              setDetailMaterialId(mat.id);
              setRoute("material-detail");
            }}
            onUseMaterialDirectly={handleUseInDesign}
            onAddMaterial={(mat) => setMaterials((prev) => [mat, ...prev])}
            onToast={showToast}
          />
        )}

        {route === "material-detail" && (
          <MaterialDetailView
            material={detailMaterial}
            mappedCarbonModelId={carbonMappings[detailMaterial.id] ?? null}
            onUpdateCarbonMapping={(matId, modelId) => {
              setCarbonMappings((prev) => ({ ...prev, [matId]: modelId }));
              if (modelId && primaryMaterial?.id === matId) {
                setCarbonModelId(modelId);
              }
            }}
            onBack={() => setRoute("materials")}
            onUseInDesign={handleUseInDesign}
            onToast={showToast}
          />
        )}

        {route === "workbench" && (
          <WorkbenchView
            primaryMaterial={primaryMaterial}
            mappedCarbonModelId={
              primaryMaterial ? carbonMappings[primaryMaterial.id] ?? null : null
            }
            scaleSubmitted={scaleSubmitted}
            scaleData={scaleData}
            onOpenScaleModal={() => setScaleModalOpen(true)}
            requirements={requirements}
            onSetRequirements={setRequirements}
            selectedReqId={selectedReqId}
            onSelectRequirement={handleSelectRequirement}
            currentPrompt={currentPrompt}
            onChangePrompt={setCurrentPrompt}
            promptOptimized={promptOptimized}
            onSetPromptOptimized={setPromptOptimized}
            customDimensions={customDimensions}
            onAddCustomDimension={(dim) =>
              setCustomDimensions((prev) => [...prev, dim])
            }
            generatedCases={generatedCases}
            onSetGeneratedCases={setGeneratedCases}
            favoritedCaseIds={favoritedCaseIds}
            onOpenImageViewer={(idx) => setViewerIndex(idx)}
            visionAnalyzed={visionAnalyzed}
            carbonModelId={carbonModelId}
            onChangeCarbonModel={setCarbonModelId}
            processId={processId}
            onChangeProcess={setProcessId}
            weight={weight}
            onChangeWeight={setWeight}
            transportDistance={transportDistance}
            onChangeTransportDistance={setTransportDistance}
            onLoadFullDemo={handleLoadFullDemo}
            onResetWorkbench={handleResetWorkbench}
            onToast={showToast}
          />
        )}
      </AppShell>

      {/* Modals */}
      <ExperienceScaleModal
        isOpen={scaleModalOpen}
        value={scaleData}
        onChange={setScaleData}
        onClose={() => setScaleModalOpen(false)}
        onSubmit={handleSubmitScale}
        onToast={showToast}
      />

      <ImageViewerModal
        cases={generatedCases}
        activeIndex={viewerIndex}
        favoritedIds={favoritedCaseIds}
        onClose={() => setViewerIndex(null)}
        onSelectIndex={(idx) => setViewerIndex(idx)}
        onToggleFavorite={handleToggleFavorite}
        onAnalyzeImage={handleAnalyzeImage}
        onDeleteImage={handleDeleteImage}
      />

      <MaterialPickerModal
        isOpen={pickerOpen}
        allMaterials={materials}
        selectedMaterials={selectedMaterials}
        onToggleMaterial={handleTogglePickerMaterial}
        onClose={() => setPickerOpen(false)}
        onGoToLibrary={() => setRoute("materials")}
      />

      <HistoryModal
        isOpen={historyOpen}
        sessions={savedSessions}
        onClose={() => setHistoryOpen(false)}
        onDeleteSession={(id) =>
          setSavedSessions((prev) => prev.filter((s) => s.id !== id))
        }
      />

      {/* Global Toast */}
      {toastMsg && (
        <div
          className="fade-slide-in"
          style={{
            position: "fixed",
            bottom: 24,
            right: 24,
            zIndex: 120,
            padding: "11px 18px",
            borderRadius: 12,
            backgroundColor: "#0F172A",
            border: `1.5px solid ${ACCENT_COLORS.ecoBorder}`,
            boxShadow: SHADOWS.toast,
            display: "inline-flex",
            alignItems: "center",
            gap: 9,
            color: "#F8FAFC",
            fontSize: 13,
            fontWeight: 600,
            maxWidth: "min(480px, 90vw)",
          }}
        >
          <CheckCircle2 size={17} color="#34D399" style={{ flexShrink: 0 }} />
          <span>{toastMsg}</span>
        </div>
      )}
    </>
  );
};
