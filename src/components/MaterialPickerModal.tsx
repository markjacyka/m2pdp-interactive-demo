import React, { useState } from "react";
import { Check, Search, X } from "lucide-react";
import type { MaterialRecord } from "../data/materialsData";
import { ACCENT_COLORS, GALLERY_COLORS, MONO_FAMILY, SHADOWS } from "../theme";
import { assetUrl } from "../utils/assetUrl";

export interface MaterialPickerModalProps {
  isOpen: boolean;
  allMaterials: readonly MaterialRecord[];
  selectedMaterials: readonly MaterialRecord[];
  onToggleMaterial: (material: MaterialRecord) => void;
  onClose: () => void;
  onGoToLibrary: () => void;
}

export const MaterialPickerModal: React.FC<MaterialPickerModalProps> = ({
  isOpen,
  allMaterials,
  selectedMaterials,
  onToggleMaterial,
  onClose,
  onGoToLibrary,
}) => {
  const [query, setQuery] = useState("");
  if (!isOpen) return null;

  const q = query.trim().toLowerCase();
  const filtered = allMaterials.filter(
    (m) =>
      !q ||
      m.name.toLowerCase().includes(q) ||
      m.code.toLowerCase().includes(q) ||
      m.category.toLowerCase().includes(q) ||
      m.displayBrand.toLowerCase().includes(q) ||
      (m.eco_theme ?? "").toLowerCase().includes(q)
  );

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
          width: "min(760px, 95vw)",
          maxHeight: "86vh",
          borderRadius: 16,
          backgroundColor: GALLERY_COLORS.card,
          border: `1px solid ${GALLERY_COLORS.borderStrong}`,
          boxShadow: SHADOWS.modal,
          display: "flex",
          flexDirection: "column",
          overflow: "hidden",
        }}
      >
        {/* Header */}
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
              选择材料上下文（{selectedMaterials.length}/5）
            </div>
            <div style={{ fontSize: 12, color: GALLERY_COLORS.inkSecondary, marginTop: 2 }}>
              首位选定材料将作为主材料同步至量表、需求、提示词、生图与识图 Agent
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

        {/* Search */}
        <div style={{ padding: "12px 20px", borderBottom: `1px solid ${GALLERY_COLORS.border}` }}>
          <div
            style={{
              height: 38,
              borderRadius: 8,
              border: `1px solid ${GALLERY_COLORS.borderStrong}`,
              backgroundColor: GALLERY_COLORS.cardWarm,
              padding: "0 12px",
              display: "flex",
              alignItems: "center",
              gap: 8,
            }}
          >
            <Search size={14} color={GALLERY_COLORS.inkMuted} />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="搜索材料名称、代码、分类或环保主题..."
              style={{
                flex: 1,
                border: "none",
                background: "transparent",
                fontSize: 13,
                color: GALLERY_COLORS.inkPrimary,
                outline: "none",
              }}
            />
          </div>
        </div>

        {/* List */}
        <div style={{ flex: 1, overflowY: "auto", padding: "12px 20px", display: "flex", flexDirection: "column", gap: 8 }}>
          {filtered.map((mat) => {
            const idx = selectedMaterials.findIndex((s) => s.id === mat.id);
            const isSelected = idx !== -1;
            const disabled = !isSelected && selectedMaterials.length >= 5;
            return (
              <button
                key={mat.id}
                type="button"
                disabled={disabled}
                onClick={() => onToggleMaterial(mat)}
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  gap: 12,
                  padding: "10px 12px",
                  borderRadius: 10,
                  border: isSelected
                    ? `1.5px solid ${ACCENT_COLORS.eco}`
                    : `1px solid ${GALLERY_COLORS.border}`,
                  backgroundColor: isSelected ? ACCENT_COLORS.ecoTint : GALLERY_COLORS.cardWarm,
                  textAlign: "left",
                  opacity: disabled ? 0.5 : 1,
                }}
              >
                <div style={{ display: "flex", alignItems: "center", gap: 12, minWidth: 0 }}>
                  <img
                    src={assetUrl(mat.localImagePath)}
                    alt={mat.name}
                    style={{
                      width: 48,
                      height: 48,
                      borderRadius: 7,
                      objectFit: "cover",
                      border: `1px solid ${GALLERY_COLORS.border}`,
                    }}
                  />
                  <div style={{ minWidth: 0 }}>
                    <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                      <span style={{ fontSize: 13.5, fontWeight: 700, color: GALLERY_COLORS.inkPrimary }}>
                        {mat.name}
                      </span>
                      {idx === 0 && (
                        <span
                          style={{
                            padding: "1px 6px",
                            borderRadius: 4,
                            backgroundColor: GALLERY_COLORS.inkPrimary,
                            color: "#FFFFFF",
                            fontSize: 10,
                            fontWeight: 600,
                          }}
                        >
                          主材料
                        </span>
                      )}
                    </div>
                    <div style={{ fontSize: 11.5, color: GALLERY_COLORS.inkSecondary, marginTop: 2 }}>
                      <span style={{ fontFamily: MONO_FAMILY }}>{mat.code}</span> · {mat.category} · {mat.displayBrand} · {mat.eco_theme}
                    </div>
                  </div>
                </div>

                <div
                  style={{
                    width: 24,
                    height: 24,
                    borderRadius: 6,
                    border: isSelected
                      ? `1.5px solid ${ACCENT_COLORS.eco}`
                      : `1px solid ${GALLERY_COLORS.borderStrong}`,
                    backgroundColor: isSelected ? ACCENT_COLORS.eco : "#FFFFFF",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    color: "#FFFFFF",
                    flexShrink: 0,
                  }}
                >
                  {isSelected && <Check size={14} strokeWidth={2.5} />}
                </div>
              </button>
            );
          })}
        </div>

        {/* Footer */}
        <div
          style={{
            padding: "12px 20px",
            borderTop: `1px solid ${GALLERY_COLORS.border}`,
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <button
            type="button"
            onClick={() => {
              onClose();
              onGoToLibrary();
            }}
            style={{
              height: 36,
              padding: "0 14px",
              borderRadius: 8,
              border: `1px solid ${GALLERY_COLORS.borderStrong}`,
              backgroundColor: GALLERY_COLORS.card,
              fontSize: 12.5,
              fontWeight: 600,
              color: GALLERY_COLORS.inkPrimary,
            }}
          >
            前往完整材料库浏览
          </button>
          <button
            type="button"
            onClick={onClose}
            style={{
              height: 36,
              padding: "0 18px",
              borderRadius: 8,
              border: "none",
              backgroundColor: GALLERY_COLORS.primaryButtonBg,
              color: GALLERY_COLORS.primaryButtonText,
              fontSize: 13,
              fontWeight: 600,
            }}
          >
            确认使用 ({selectedMaterials.length})
          </button>
        </div>
      </div>
    </div>
  );
};
