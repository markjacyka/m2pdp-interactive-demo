import React from "react";
import { ChevronLeft, ChevronRight, Clock, Eye, Star, Trash2, X } from "lucide-react";
import type { Banana3CaseItem } from "../data/scaleAndPromptData";
import { ACCENT_COLORS, FONT_FAMILY, SHADOWS } from "../theme";
import { assetUrl } from "../utils/assetUrl";

export interface ImageViewerModalProps {
  cases: readonly Banana3CaseItem[];
  activeIndex: number | null;
  favoritedIds: readonly string[];
  onClose: () => void;
  onSelectIndex: (index: number) => void;
  onToggleFavorite: (id: string) => void;
  onAnalyzeImage: (item: Banana3CaseItem) => void;
  onDeleteImage: (id: string) => void;
}

export const ImageViewerModal: React.FC<ImageViewerModalProps> = ({
  cases,
  activeIndex,
  favoritedIds,
  onClose,
  onSelectIndex,
  onToggleFavorite,
  onAnalyzeImage,
  onDeleteImage,
}) => {
  if (activeIndex === null || !cases[activeIndex]) return null;

  const item = cases[activeIndex];
  const isFav = favoritedIds.includes(item.id);
  const canPrev = activeIndex > 0;
  const canNext = activeIndex < cases.length - 1;

  return (
    <div
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 90,
        backgroundColor: "rgba(9, 12, 20, 0.86)",
        backdropFilter: "blur(6px)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: 18,
        fontFamily: FONT_FAMILY,
      }}
    >
      <div
        className="fade-slide-in"
        style={{
          width: "min(1260px, 95vw)",
          maxHeight: "92vh",
          borderRadius: 16,
          backgroundColor: "#0F172A",
          border: "1px solid rgba(255, 255, 255, 0.16)",
          boxShadow: SHADOWS.modal,
          padding: "18px 22px",
          display: "flex",
          flexDirection: "column",
          gap: 14,
          color: "#F8FAFC",
          overflow: "hidden",
        }}
      >
        {/* Header */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            gap: 12,
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 10, flexWrap: "wrap" }}>
            <span style={{ fontSize: 16, fontWeight: 700 }}>{item.title}</span>
            <span
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 5,
                fontSize: 12,
                color: "#94A3B8",
              }}
            >
              <Clock size={13} />
              <span>生成时间: {item.timestampDisplay}</span>
            </span>
            <span
              style={{
                fontSize: 11.5,
                padding: "2px 8px",
                borderRadius: 9999,
                backgroundColor: "rgba(255,255,255,0.08)",
                color: "#CBD5E1",
              }}
            >
              {activeIndex + 1} / {cases.length}
            </span>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="关闭大图详览"
            style={{
              width: 34,
              height: 34,
              borderRadius: 8,
              border: "none",
              backgroundColor: "rgba(255,255,255,0.08)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              color: "#CBD5E1",
            }}
          >
            <X size={17} />
          </button>
        </div>

        {/* Main Image Stage with Prev/Next */}
        <div
          style={{
            position: "relative",
            flex: 1,
            minHeight: 280,
            maxHeight: "56vh",
            borderRadius: 12,
            overflow: "hidden",
            backgroundColor: "#05070D",
            border: "1px solid rgba(255,255,255,0.12)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <img
            src={assetUrl(item.localImagePath)}
            alt={item.title}
            style={{
              width: "100%",
              height: "100%",
              maxHeight: "56vh",
              objectFit: "contain",
              display: "block",
            }}
          />

          {canPrev && (
            <button
              type="button"
              onClick={() => onSelectIndex(activeIndex - 1)}
              aria-label="上一张"
              style={{
                position: "absolute",
                left: 14,
                top: "50%",
                transform: "translateY(-50%)",
                width: 40,
                height: 40,
                borderRadius: "50%",
                border: "1px solid rgba(255,255,255,0.18)",
                backgroundColor: "rgba(15, 23, 42, 0.78)",
                color: "#F8FAFC",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <ChevronLeft size={20} />
            </button>
          )}
          {canNext && (
            <button
              type="button"
              onClick={() => onSelectIndex(activeIndex + 1)}
              aria-label="下一张"
              style={{
                position: "absolute",
                right: 14,
                top: "50%",
                transform: "translateY(-50%)",
                width: 40,
                height: 40,
                borderRadius: "50%",
                border: "1px solid rgba(255,255,255,0.18)",
                backgroundColor: "rgba(15, 23, 42, 0.78)",
                color: "#F8FAFC",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <ChevronRight size={20} />
            </button>
          )}
        </div>

        {/* Complete Prompt */}
        <div
          style={{
            borderRadius: 9,
            backgroundColor: "rgba(255, 255, 255, 0.08)",
            padding: "10px 14px",
            maxHeight: 88,
            overflowY: "auto",
          }}
        >
          <div style={{ fontSize: 11.5, lineHeight: 1.48, color: "#E2E8F0" }}>
            {item.prompt}
          </div>
        </div>

        {/* Exact 3 Source Action Buttons */}
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 12 }}>
          <button
            type="button"
            onClick={() => onToggleFavorite(item.id)}
            style={{
              height: 46,
              borderRadius: 10,
              border: isFav
                ? "1px solid #FDE047"
                : "1px solid rgba(255, 255, 255, 0.22)",
              backgroundColor: isFav
                ? ACCENT_COLORS.gold
                : "rgba(255, 255, 255, 0.16)",
              color: "#FFFFFF",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: 8,
              fontSize: 14.5,
              fontWeight: 700,
              boxShadow: isFav
                ? "0 0 20px rgba(234, 179, 8, 0.42)"
                : undefined,
            }}
          >
            <Star size={17} fill={isFav ? "#FFFFFF" : "none"} />
            <span>{isFav ? "已收藏" : "收藏"}</span>
          </button>

          <button
            type="button"
            disabled={!isFav}
            onClick={() => onAnalyzeImage(item)}
            title={
              isFav
                ? "触发智能体 5 识图分析，向提示词包追加优化词"
                : "请先点击左侧「收藏」解锁智能体 5 识图优化"
            }
            style={{
              height: 46,
              borderRadius: 10,
              border: isFav
                ? "1px solid #A5B4FC"
                : "1px solid rgba(255,255,255,0.1)",
              backgroundColor: "#4F46E5",
              color: "#FFFFFF",
              opacity: isFav ? 1 : 0.45,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: 8,
              fontSize: 14.5,
              fontWeight: 700,
            }}
          >
            <Eye size={17} />
            <span>
              {isFav ? "智能体5: 识图优化" : "收藏后解锁识图优化"}
            </span>
          </button>

          <button
            type="button"
            onClick={() => onDeleteImage(item.id)}
            style={{
              height: 46,
              borderRadius: 10,
              backgroundColor: "rgba(239, 68, 68, 0.18)",
              border: "1px solid rgba(239, 68, 68, 0.30)",
              color: "#FCA5A5",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: 8,
              fontSize: 14.5,
              fontWeight: 700,
            }}
          >
            <Trash2 size={17} />
            <span>删除</span>
          </button>
        </div>
      </div>
    </div>
  );
};
