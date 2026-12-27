import React from "react";
import { Clock, Download, Leaf, Sparkles, Trash2, X } from "lucide-react";
import { ACCENT_COLORS, GALLERY_COLORS, MONO_FAMILY, SHADOWS } from "../theme";

export interface SavedSessionRecord {
  id: string;
  timestamp: string;
  primaryMaterialName: string;
  primaryMaterialCode: string;
  requirementTitle: string;
  promptPreview: string;
  imageCount: number;
  favoriteCount: number;
  carbonTotal: string;
  carbonSavedPct: number;
}

export interface HistoryModalProps {
  isOpen: boolean;
  sessions: readonly SavedSessionRecord[];
  onClose: () => void;
  onDeleteSession: (id: string) => void;
}

export const HistoryModal: React.FC<HistoryModalProps> = ({
  isOpen,
  sessions,
  onClose,
  onDeleteSession,
}) => {
  if (!isOpen) return null;

  const handleExportSession = (s: SavedSessionRecord) => {
    const blob = new Blob([JSON.stringify(s, null, 2)], {
      type: "application/json",
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `M2PDP_Session_${s.primaryMaterialCode}_${s.id.slice(-6)}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 85,
        backgroundColor: "rgba(9, 12, 20, 0.65)",
        backdropFilter: "blur(5px)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: 18,
      }}
    >
      <div
        className="fade-slide-in"
        style={{
          width: "min(740px, 95vw)",
          maxHeight: "82vh",
          borderRadius: 16,
          backgroundColor: GALLERY_COLORS.card,
          border: `1px solid ${GALLERY_COLORS.borderStrong}`,
          boxShadow: SHADOWS.modal,
          display: "flex",
          flexDirection: "column",
          overflow: "hidden",
        }}
      >
        <div
          style={{
            padding: "16px 20px",
            borderBottom: `1px solid ${GALLERY_COLORS.border}`,
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <div>
            <div style={{ fontSize: 16, fontWeight: 700, color: GALLERY_COLORS.inkPrimary }}>
              设计研究历史记录（{sessions.length}）
            </div>
            <div style={{ fontSize: 12, color: GALLERY_COLORS.inkSecondary, marginTop: 2 }}>
              点击工作台右上角「完成会话」后，自动归档材料上下文、量表、提示词、图库与碳足迹
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            style={{
              width: 32,
              height: 32,
              borderRadius: 8,
              border: `1px solid ${GALLERY_COLORS.border}`,
              backgroundColor: GALLERY_COLORS.cardWarm,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              color: GALLERY_COLORS.inkSecondary,
            }}
          >
            <X size={16} />
          </button>
        </div>

        <div style={{ flex: 1, overflowY: "auto", padding: "16px 20px", display: "flex", flexDirection: "column", gap: 12 }}>
          {sessions.length === 0 ? (
            <div
              style={{
                padding: "44px 20px",
                textAlign: "center",
                borderRadius: 12,
                border: `1px dashed ${GALLERY_COLORS.borderStrong}`,
                backgroundColor: GALLERY_COLORS.cardWarm,
                color: GALLERY_COLORS.inkMuted,
              }}
            >
              <Sparkles size={24} style={{ marginBottom: 8 }} />
              <div style={{ fontSize: 14, fontWeight: 600, color: GALLERY_COLORS.inkSecondary }}>
                暂无已归档会话记录
              </div>
              <div style={{ fontSize: 12, marginTop: 4 }}>
                完成体验量表或生成方案后，点击右上角「完成会话」即可保存研究摘要
              </div>
            </div>
          ) : (
            sessions.map((s) => (
              <div
                key={s.id}
                style={{
                  borderRadius: 12,
                  border: `1px solid ${GALLERY_COLORS.border}`,
                  backgroundColor: GALLERY_COLORS.cardWarm,
                  padding: "14px 16px",
                  display: "flex",
                  flexDirection: "column",
                  gap: 8,
                }}
              >
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 10 }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 8, flexWrap: "wrap" }}>
                    <span
                      style={{
                        fontFamily: MONO_FAMILY,
                        fontSize: 11,
                        fontWeight: 700,
                        padding: "2px 8px",
                        borderRadius: 5,
                        backgroundColor: GALLERY_COLORS.inkPrimary,
                        color: "#FFFFFF",
                      }}
                    >
                      {s.primaryMaterialCode}
                    </span>
                    <span style={{ fontSize: 14, fontWeight: 700, color: GALLERY_COLORS.inkPrimary }}>
                      {s.requirementTitle}
                    </span>
                  </div>
                  <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
                    <button
                      type="button"
                      onClick={() => handleExportSession(s)}
                      title="导出 JSON"
                      style={{
                        height: 28,
                        padding: "0 9px",
                        borderRadius: 6,
                        border: `1px solid ${GALLERY_COLORS.borderStrong}`,
                        backgroundColor: GALLERY_COLORS.card,
                        display: "inline-flex",
                        alignItems: "center",
                        gap: 4,
                        fontSize: 11.5,
                        color: GALLERY_COLORS.inkPrimary,
                      }}
                    >
                      <Download size={12} />
                      <span>导出</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => onDeleteSession(s.id)}
                      title="删除记录"
                      style={{
                        width: 28,
                        height: 28,
                        borderRadius: 6,
                        border: `1px solid ${GALLERY_COLORS.border}`,
                        backgroundColor: GALLERY_COLORS.card,
                        display: "inline-flex",
                        alignItems: "center",
                        justifyContent: "center",
                        color: GALLERY_COLORS.inkMuted,
                      }}
                    >
                      <Trash2 size={13} />
                    </button>
                  </div>
                </div>

                <div style={{ fontSize: 12, color: GALLERY_COLORS.inkSecondary, lineHeight: 1.45 }}>
                  主材料：{s.primaryMaterialName} · 方案图：{s.imageCount} 张（收藏 {s.favoriteCount}）
                </div>

                <div
                  style={{
                    fontSize: 11.5,
                    color: GALLERY_COLORS.inkMuted,
                    backgroundColor: GALLERY_COLORS.card,
                    border: `1px solid ${GALLERY_COLORS.border}`,
                    borderRadius: 7,
                    padding: "6px 10px",
                    overflow: "hidden",
                    textOverflow: "ellipsis",
                    whiteSpace: "nowrap",
                  }}
                >
                  {s.promptPreview}
                </div>

                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", fontSize: 11.5 }}>
                  <span style={{ display: "inline-flex", alignItems: "center", gap: 5, color: ACCENT_COLORS.eco, fontWeight: 600 }}>
                    <Leaf size={13} />
                    <span>
                      LCA：{s.carbonTotal} · 较传统减排 {s.carbonSavedPct}%
                    </span>
                  </span>
                  <span style={{ display: "inline-flex", alignItems: "center", gap: 4, color: GALLERY_COLORS.inkMuted }}>
                    <Clock size={12} />
                    <span>{s.timestamp}</span>
                  </span>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};
