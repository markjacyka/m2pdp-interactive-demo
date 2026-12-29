import React from "react";
import { ArrowUpRight, Check, History, LibraryBig, Plus, X } from "lucide-react";
import {
  MATERIAL_CONTEXT_FOOTER_NOTE,
  type MaterialRecord,
} from "../data/materialsData";
import { ACCENT_COLORS, FONT_FAMILY, GALLERY_COLORS, MONO_FAMILY } from "../theme";
import { assetUrl } from "../utils/assetUrl";
import { M2PDPLogo } from "./M2PDPLogo";

export type AppRoute = "materials" | "material-detail" | "workbench";

export interface AppShellProps {
  activeRoute: AppRoute;
  onNavigate: (route: AppRoute) => void;
  routeMeta?: string;
  showContextBar?: boolean;
  selectedMaterials: readonly MaterialRecord[];
  onRemoveMaterial: (id: string) => void;
  onClearMaterials: () => void;
  onOpenMaterialPicker: () => void;
  language: "zh" | "en";
  onToggleLanguage: () => void;
  onOpenHistory: () => void;
  historyCount: number;
  canCompleteSession: boolean;
  sessionCompleted: boolean;
  onCompleteSession: () => void;
  children: React.ReactNode;
}

export const AppShell: React.FC<AppShellProps> = ({
  activeRoute,
  onNavigate,
  routeMeta,
  showContextBar = activeRoute === "workbench",
  selectedMaterials,
  onRemoveMaterial,
  onClearMaterials,
  onOpenMaterialPicker,
  language,
  onToggleLanguage,
  onOpenHistory,
  historyCount,
  canCompleteSession,
  sessionCompleted,
  onCompleteSession,
  children,
}) => {
  const isWorkbench = activeRoute === "workbench";
  const isMaterialsArea =
    activeRoute === "materials" || activeRoute === "material-detail";
  const isEn = language === "en";

  return (
    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        backgroundColor: GALLERY_COLORS.ground,
        color: GALLERY_COLORS.inkPrimary,
        fontFamily: FONT_FAMILY,
      }}
    >
      {/* ==================== SiteHeader ==================== */}
      <header
        style={{
          position: "sticky",
          top: 0,
          zIndex: 40,
          minHeight: 56,
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          flexWrap: "wrap",
          gap: 12,
          padding: "8px 24px",
          backgroundColor: "rgba(252, 251, 248, 0.96)",
          backdropFilter: "blur(10px)",
          borderBottom: `1px solid ${GALLERY_COLORS.border}`,
        }}
      >
        {/* Left: Brand + Primary Nav */}
        <div style={{ display: "flex", alignItems: "center", gap: 22, flexWrap: "wrap" }}>
          <button
            type="button"
            onClick={() => onNavigate("materials")}
            style={{
              display: "flex",
              alignItems: "center",
              gap: 10,
              border: "none",
              background: "transparent",
              padding: 0,
            }}
          >
            <div
              style={{
                width: 30,
                height: 30,
                borderRadius: 7,
                backgroundColor: GALLERY_COLORS.inkPrimary,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                boxShadow: "0 2px 6px rgba(21, 21, 19, 0.18)",
              }}
            >
              <M2PDPLogo size={20} variant="light" />
            </div>
            <div style={{ display: "flex", alignItems: "baseline", gap: 8 }}>
              <span
                style={{
                  fontSize: 15.5,
                  fontWeight: 700,
                  letterSpacing: "0.08em",
                  color: GALLERY_COLORS.inkPrimary,
                }}
              >
                材美工巧
              </span>
              <span
                style={{
                  fontFamily: MONO_FAMILY,
                  fontSize: 10.5,
                  fontWeight: 600,
                  letterSpacing: "0.18em",
                  color: GALLERY_COLORS.inkMuted,
                }}
              >
                M2PDP
              </span>
            </div>
          </button>

          <nav aria-label="主导航" style={{ display: "flex", alignItems: "center", gap: 6 }}>
            <button
              type="button"
              onClick={() => onNavigate("workbench")}
              style={{
                height: 34,
                padding: "0 14px",
                borderRadius: 7,
                display: "inline-flex",
                alignItems: "center",
                fontSize: 13.5,
                fontWeight: isWorkbench ? 600 : 500,
                backgroundColor: isWorkbench
                  ? GALLERY_COLORS.containerHigh
                  : "transparent",
                color: isWorkbench
                  ? GALLERY_COLORS.inkPrimary
                  : GALLERY_COLORS.inkSecondary,
                border: isWorkbench
                  ? `1px solid ${GALLERY_COLORS.borderStrong}`
                  : "1px solid transparent",
              }}
            >
              {isEn ? "Design Workbench" : "设计工作台"}
            </button>
            <button
              type="button"
              onClick={() => onNavigate("materials")}
              style={{
                height: 34,
                padding: "0 14px",
                borderRadius: 7,
                display: "inline-flex",
                alignItems: "center",
                fontSize: 13.5,
                fontWeight: isMaterialsArea ? 600 : 500,
                backgroundColor: isMaterialsArea
                  ? GALLERY_COLORS.containerHigh
                  : "transparent",
                color: isMaterialsArea
                  ? GALLERY_COLORS.inkPrimary
                  : GALLERY_COLORS.inkSecondary,
                border: isMaterialsArea
                  ? `1px solid ${GALLERY_COLORS.borderStrong}`
                  : "1px solid transparent",
              }}
            >
              {isEn ? "Material Library" : "材料库"}
            </button>
            <a
              href="https://www.vincentwey.top"
              style={{
                height: 34,
                padding: "0 14px",
                borderRadius: 7,
                display: "inline-flex",
                alignItems: "center",
                gap: 5,
                fontSize: 13.5,
                fontWeight: 500,
                backgroundColor: "transparent",
                color: GALLERY_COLORS.inkSecondary,
                border: "1px solid transparent",
                textDecoration: "none",
                whiteSpace: "nowrap",
                transition: "background-color 0.15s ease, color 0.15s ease",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.backgroundColor = GALLERY_COLORS.container;
                e.currentTarget.style.color = GALLERY_COLORS.inkPrimary;
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.backgroundColor = "transparent";
                e.currentTarget.style.color = GALLERY_COLORS.inkSecondary;
              }}
            >
              <span>About Me</span>
              <ArrowUpRight size={13.5} strokeWidth={2} />
            </a>
          </nav>

          <div
            className="hide-md"
            style={{
              display: "flex",
              alignItems: "center",
              gap: 10,
              paddingLeft: 14,
              borderLeft: `1px solid ${GALLERY_COLORS.border}`,
            }}
          >
            <span
              style={{
                fontFamily: MONO_FAMILY,
                fontSize: 10,
                fontWeight: 600,
                letterSpacing: "0.2em",
                color: GALLERY_COLORS.inkMuted,
              }}
            >
              {isWorkbench
                ? "MATERIAL-DRIVEN DESIGN"
                : activeRoute === "material-detail"
                  ? "MATERIAL ARCHIVE"
                  : "MATERIAL LIBRARY"}
            </span>
            <span
              style={{
                fontSize: 12,
                fontWeight: 500,
                color: GALLERY_COLORS.inkSecondary,
              }}
            >
              {routeMeta ??
                (isWorkbench
                  ? isEn
                    ? "Start product design from a material"
                    : "从一种材料，开始产品设计"
                  : isEn
                    ? "Material Knowledge Base"
                    : "材料知识底座")}
            </span>
          </div>
        </div>

        {/* Right Actions */}
        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <button
            type="button"
            onClick={onToggleLanguage}
            title="切换中英文界面标签"
            style={{
              height: 34,
              padding: "0 11px",
              borderRadius: 7,
              border: `1px solid ${GALLERY_COLORS.borderStrong}`,
              backgroundColor: GALLERY_COLORS.card,
              display: "inline-flex",
              alignItems: "center",
              fontSize: 12,
              fontWeight: 600,
              color: GALLERY_COLORS.inkSecondary,
              fontFamily: MONO_FAMILY,
            }}
          >
            {language === "zh" ? "EN" : "中"}
          </button>

          {isWorkbench ? (
            <>
              <button
                type="button"
                onClick={onOpenHistory}
                style={{
                  height: 34,
                  padding: "0 13px",
                  borderRadius: 7,
                  border: `1px solid ${GALLERY_COLORS.borderStrong}`,
                  backgroundColor: GALLERY_COLORS.card,
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 6,
                  fontSize: 12.5,
                  fontWeight: 500,
                  color: GALLERY_COLORS.inkPrimary,
                }}
              >
                <History size={13.5} strokeWidth={2} />
                <span>
                  {isEn ? "History" : "历史记录"}
                  {historyCount > 0 ? ` (${historyCount})` : ""}
                </span>
              </button>
              <button
                type="button"
                onClick={onCompleteSession}
                disabled={!canCompleteSession && !sessionCompleted}
                title={
                  canCompleteSession
                    ? "保存当前设计研究会话记录"
                    : "请先完成体验量表或生成设计需求以启用归档"
                }
                style={{
                  height: 34,
                  padding: "0 16px",
                  borderRadius: 7,
                  border: sessionCompleted
                    ? `1px solid ${ACCENT_COLORS.eco}`
                    : "1px solid transparent",
                  backgroundColor: sessionCompleted
                    ? ACCENT_COLORS.eco
                    : GALLERY_COLORS.primaryButtonBg,
                  color: GALLERY_COLORS.primaryButtonText,
                  display: "inline-flex",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: 6,
                  fontSize: 12.5,
                  fontWeight: 600,
                  opacity: canCompleteSession || sessionCompleted ? 1 : 0.45,
                  boxShadow: sessionCompleted
                    ? "0 0 0 3px rgba(46, 106, 78, 0.2)"
                    : "0 2px 6px rgba(21, 21, 19, 0.14)",
                }}
              >
                {sessionCompleted && <Check size={14} strokeWidth={2.4} />}
                <span>
                  {sessionCompleted
                    ? isEn
                      ? "Session Saved"
                      : "会话已完成"
                    : isEn
                      ? "Complete Session"
                      : "完成会话"}
                </span>
              </button>
            </>
          ) : (
            <div
              className="hide-md"
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 8,
                padding: "5px 12px",
                borderRadius: 9999,
                backgroundColor: GALLERY_COLORS.container,
                border: `1px solid ${GALLERY_COLORS.border}`,
                fontSize: 11.5,
                color: GALLERY_COLORS.inkSecondary,
              }}
            >
              <span
                style={{
                  width: 7,
                  height: 7,
                  borderRadius: "50%",
                  backgroundColor: ACCENT_COLORS.eco,
                }}
              />
              <span>MaterialDistrict 真实材料档案 · 939 条记录</span>
            </div>
          )}
        </div>
      </header>

      {/* ==================== MaterialContextBar ==================== */}
      {showContextBar && (
        <section
          style={{
            minHeight: 60,
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            flexWrap: "wrap",
            gap: 14,
            padding: "8px 24px",
            backgroundColor: GALLERY_COLORS.cardWarm,
            borderBottom: `1px solid ${GALLERY_COLORS.border}`,
          }}
        >
          {/* Left Label */}
          <div style={{ flexShrink: 0, minWidth: 150 }}>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 6,
                fontSize: 13,
                fontWeight: 700,
                color: GALLERY_COLORS.inkPrimary,
              }}
            >
              <LibraryBig size={14} strokeWidth={2} />
              <span>{isEn ? "Active Materials" : "当前材料"}</span>
            </div>
            <div
              style={{
                marginTop: 2,
                fontSize: 11,
                color: GALLERY_COLORS.inkSecondary,
              }}
            >
              {selectedMaterials.length}/5 {isEn ? "selected · #1 Primary" : "已选 · 首位为主材料"}
            </div>
          </div>

          {/* Center Chips + Sync Note */}
          <div
            style={{
              flex: 1,
              minWidth: 260,
              display: "flex",
              alignItems: "center",
              flexWrap: "wrap",
              gap: 10,
            }}
          >
            {selectedMaterials.length > 0 ? (
              selectedMaterials.map((mat, index) => (
                <div
                  key={mat.id}
                  style={{
                    height: 44,
                    display: "inline-flex",
                    alignItems: "center",
                    gap: 10,
                    padding: "4px 10px 4px 5px",
                    borderRadius: 8,
                    backgroundColor: GALLERY_COLORS.container,
                    border: `1px solid ${GALLERY_COLORS.borderStrong}`,
                  }}
                >
                  <img
                    src={assetUrl(mat.localImagePath)}
                    alt={mat.name}
                    style={{
                      width: 34,
                      height: 34,
                      borderRadius: 5,
                      objectFit: "cover",
                      border: `1px solid ${GALLERY_COLORS.border}`,
                    }}
                  />
                  <div>
                    <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
                      <span
                        style={{
                          fontSize: 12.5,
                          fontWeight: 600,
                          color: GALLERY_COLORS.inkPrimary,
                          maxWidth: 200,
                          overflow: "hidden",
                          textOverflow: "ellipsis",
                          whiteSpace: "nowrap",
                        }}
                      >
                        {mat.name}
                      </span>
                      {index === 0 && (
                        <span
                          style={{
                            padding: "1px 6px",
                            borderRadius: 4,
                            backgroundColor: GALLERY_COLORS.inkPrimary,
                            color: GALLERY_COLORS.primaryButtonText,
                            fontSize: 10,
                            fontWeight: 600,
                          }}
                        >
                          主材料
                        </span>
                      )}
                    </div>
                    <div
                      style={{
                        marginTop: 1,
                        fontFamily: MONO_FAMILY,
                        fontSize: 10.5,
                        color: GALLERY_COLORS.inkSecondary,
                      }}
                    >
                      {mat.code} · {mat.category}
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => onRemoveMaterial(mat.id)}
                    title="移除该材料"
                    style={{
                      border: "none",
                      background: "transparent",
                      padding: 2,
                      display: "inline-flex",
                      color: GALLERY_COLORS.inkMuted,
                    }}
                  >
                    <X size={13} />
                  </button>
                </div>
              ))
            ) : (
              <button
                type="button"
                onClick={onOpenMaterialPicker}
                style={{
                  height: 40,
                  padding: "0 14px",
                  borderRadius: 8,
                  border: `1px dashed ${GALLERY_COLORS.borderStrong}`,
                  backgroundColor: "transparent",
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 6,
                  fontSize: 12,
                  color: GALLERY_COLORS.inkSecondary,
                }}
              >
                <Plus size={14} />
                <span>选择材料，建立设计约束；不选择时仍可使用自动检索</span>
              </button>
            )}

            <div
              className="hide-md"
              style={{
                flex: 1,
                minWidth: 220,
                paddingLeft: 12,
                borderLeft: `1px solid ${GALLERY_COLORS.border}`,
                fontSize: 11,
                lineHeight: 1.4,
                color: GALLERY_COLORS.inkSecondary,
              }}
            >
              {MATERIAL_CONTEXT_FOOTER_NOTE}
            </div>
          </div>

          {/* Right Actions */}
          <div style={{ display: "flex", alignItems: "center", gap: 10, flexShrink: 0 }}>
            {selectedMaterials.length > 0 && (
              <button
                type="button"
                onClick={onClearMaterials}
                style={{
                  border: "none",
                  background: "transparent",
                  fontSize: 12,
                  fontWeight: 500,
                  color: GALLERY_COLORS.inkSecondary,
                  padding: "4px 6px",
                }}
              >
                {isEn ? "Clear" : "清空"}
              </button>
            )}
            <button
              type="button"
              onClick={onOpenMaterialPicker}
              style={{
                height: 32,
                padding: "0 12px",
                borderRadius: 7,
                border: `1px solid ${GALLERY_COLORS.borderStrong}`,
                backgroundColor: GALLERY_COLORS.card,
                display: "inline-flex",
                alignItems: "center",
                gap: 5,
                fontSize: 12,
                fontWeight: 600,
                color: GALLERY_COLORS.inkPrimary,
              }}
            >
              <Plus size={13.5} strokeWidth={2.2} />
              <span>{isEn ? "Select Material" : "选择材料"}</span>
            </button>
          </div>
        </section>
      )}

      {/* ==================== Main Content ==================== */}
      <main style={{ flex: 1, width: "100%", maxWidth: 1680, margin: "0 auto" }}>
        {children}
      </main>
    </div>
  );
};
