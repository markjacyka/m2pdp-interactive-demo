import React, { useState } from "react";
import { ArrowLeft, ArrowUpRight, ExternalLink, Pencil, Trash2 } from "lucide-react";
import { CARBON_MATERIALS } from "../data/carbonCalc";
import {
  getMaterialDurabilityAttributes,
  getMaterialProfileFacts,
  type MaterialRecord,
} from "../data/materialsData";
import { ACCENT_COLORS, GALLERY_COLORS, MONO_FAMILY, SHADOWS } from "../theme";
import { assetUrl } from "../utils/assetUrl";

export interface MaterialDetailViewProps {
  material: MaterialRecord;
  mappedCarbonModelId: string | null;
  onUpdateCarbonMapping: (materialId: string, modelId: string | null) => void;
  onBack: () => void;
  onUseInDesign: (material: MaterialRecord) => void;
  onToast: (msg: string) => void;
}

export const MaterialDetailView: React.FC<MaterialDetailViewProps> = ({
  material,
  mappedCarbonModelId,
  onUpdateCarbonMapping,
  onBack,
  onUseInDesign,
  onToast,
}) => {
  const [configuringMap, setConfiguringMap] = useState(false);

  const profileFacts = getMaterialProfileFacts(material);
  const durabilityAttrs = getMaterialDurabilityAttributes(material);
  const mappedModel = CARBON_MATERIALS.find((m) => m.id === mappedCarbonModelId);

  return (
    <div style={{ padding: "18px 28px 36px 28px", display: "flex", flexDirection: "column", gap: 16 }}>
      {/* Top Action Row */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          flexWrap: "wrap",
          gap: 12,
        }}
      >
        <button
          type="button"
          onClick={onBack}
          style={{
            border: "none",
            background: "transparent",
            padding: "6px 0",
            display: "inline-flex",
            alignItems: "center",
            gap: 8,
            fontSize: 13.5,
            fontWeight: 600,
            color: GALLERY_COLORS.inkSecondary,
          }}
        >
          <ArrowLeft size={15} />
          <span>返回材料库</span>
        </button>

        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <button
            type="button"
            onClick={() => onToast("内置 MaterialDistrict 档案为只读基准，可在材料库新增自定义材料")}
            style={{
              height: 36,
              padding: "0 13px",
              borderRadius: 8,
              border: "none",
              background: "transparent",
              display: "inline-flex",
              alignItems: "center",
              gap: 6,
              fontSize: 13,
              color: GALLERY_COLORS.inkSecondary,
            }}
          >
            <Trash2 size={14} />
            <span>删除</span>
          </button>
          <button
            type="button"
            onClick={() => setConfiguringMap((prev) => !prev)}
            style={{
              height: 36,
              padding: "0 14px",
              borderRadius: 8,
              border: `1px solid ${GALLERY_COLORS.borderStrong}`,
              backgroundColor: GALLERY_COLORS.card,
              display: "inline-flex",
              alignItems: "center",
              gap: 6,
              fontSize: 13,
              fontWeight: 600,
              color: GALLERY_COLORS.inkPrimary,
            }}
          >
            <Pencil size={14} />
            <span>配置碳映射</span>
          </button>
          <button
            type="button"
            onClick={() => onUseInDesign(material)}
            style={{
              height: 38,
              padding: "0 18px",
              borderRadius: 8,
              border: "none",
              backgroundColor: GALLERY_COLORS.primaryButtonBg,
              color: GALLERY_COLORS.primaryButtonText,
              display: "inline-flex",
              alignItems: "center",
              gap: 7,
              fontSize: 13.5,
              fontWeight: 700,
              boxShadow: "0 4px 12px rgba(21, 21, 19, 0.18)",
            }}
          >
            <span>用于设计</span>
            <ArrowUpRight size={15} />
          </button>
        </div>
      </div>

      {/* Material Title Header */}
      <div
        style={{
          paddingBottom: 14,
          borderBottom: `1px solid ${GALLERY_COLORS.border}`,
          display: "flex",
          alignItems: "flex-end",
          justifyContent: "space-between",
          flexWrap: "wrap",
          gap: 12,
        }}
      >
        <div>
          <div
            style={{
              fontFamily: MONO_FAMILY,
              fontSize: 11.5,
              fontWeight: 700,
              letterSpacing: "0.18em",
              color: GALLERY_COLORS.inkMuted,
            }}
          >
            {material.code}
          </div>
          <h1
            style={{
              margin: "4px 0 0 0",
              fontSize: 30,
              fontWeight: 700,
              letterSpacing: "-0.03em",
              color: GALLERY_COLORS.inkPrimary,
            }}
          >
            {material.name}
          </h1>
          <div style={{ marginTop: 6, fontSize: 13.5, color: GALLERY_COLORS.inkSecondary }}>
            {material.category} · {material.country} · {material.brand}
          </div>
        </div>

        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <span
            style={{
              padding: "5px 13px",
              borderRadius: 9999,
              backgroundColor: ACCENT_COLORS.ecoTint,
              border: `1px solid ${ACCENT_COLORS.ecoBorder}`,
              color: ACCENT_COLORS.eco,
              fontSize: 12,
              fontWeight: 700,
            }}
          >
            {material.eco_theme}
          </span>
          <span
            style={{
              padding: "5px 13px",
              borderRadius: 9999,
              backgroundColor: GALLERY_COLORS.card,
              border: `1px solid ${GALLERY_COLORS.borderStrong}`,
              color: GALLERY_COLORS.inkSecondary,
              fontSize: 12,
              fontWeight: 600,
            }}
          >
            可再生 · {material.renewable}
          </span>
        </div>
      </div>

      {/* Upper Feature Row: Real Material Photo + Obsidian #181816 MATERIAL PROFILE */}
      <div className="m2pdp-detail-hero">
        <div
          style={{
            minHeight: 340,
            maxHeight: 420,
            borderRadius: 14,
            overflow: "hidden",
            border: `1px solid ${GALLERY_COLORS.borderStrong}`,
            backgroundColor: GALLERY_COLORS.container,
            position: "relative",
            boxShadow: SHADOWS.card,
          }}
        >
          <img
            src={assetUrl(material.localImagePath)}
            alt={material.name}
            style={{
              width: "100%",
              height: "100%",
              objectFit: "cover",
              display: "block",
            }}
          />
          <div
            style={{
              position: "absolute",
              bottom: 12,
              left: 12,
              padding: "4px 11px",
              borderRadius: 9999,
              backgroundColor: "rgba(24, 24, 22, 0.78)",
              color: "#F5F2EA",
              fontFamily: MONO_FAMILY,
              fontSize: 11,
            }}
          >
            MaterialDistrict 真实材料实拍 · {material.imageWidth} × {material.imageHeight}
          </div>
        </div>

        <aside
          style={{
            borderRadius: 14,
            backgroundColor: GALLERY_COLORS.obsidianCardBg,
            color: GALLERY_COLORS.obsidianCardInk,
            padding: "22px 26px",
            boxShadow: SHADOWS.cardElevated,
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            gap: 16,
          }}
        >
          <div>
            <div
              style={{
                fontFamily: MONO_FAMILY,
                fontSize: 10.5,
                fontWeight: 700,
                letterSpacing: "0.22em",
                color: GALLERY_COLORS.obsidianCardLabel,
              }}
            >
              MATERIAL PROFILE
            </div>
            <h2
              style={{
                margin: "8px 0 10px 0",
                fontSize: 18,
                fontWeight: 600,
                color: GALLERY_COLORS.obsidianCardInk,
              }}
            >
              材料概述
            </h2>
            <p
              style={{
                margin: 0,
                fontSize: 12.5,
                lineHeight: 1.62,
                color: GALLERY_COLORS.obsidianCardMuted,
              }}
            >
              {material.description}
            </p>
          </div>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(3, 1fr)",
              gap: "12px 18px",
            }}
          >
            {profileFacts.map((fact) => (
              <div
                key={fact.label}
                style={{
                  borderTop: `1px solid ${GALLERY_COLORS.obsidianCardDivider}`,
                  paddingTop: 8,
                }}
              >
                <div style={{ fontSize: 10.5, color: GALLERY_COLORS.obsidianCardLabel }}>
                  {fact.label}
                </div>
                <div
                  style={{
                    marginTop: 3,
                    fontSize: 14,
                    fontWeight: 600,
                    color: GALLERY_COLORS.obsidianCardInk,
                  }}
                >
                  {fact.value}
                </div>
              </div>
            ))}
          </div>
        </aside>
      </div>

      {/* Lower Detail Cards */}
      <div className="m2pdp-detail-lower">
        {/* 10 Durability Attributes */}
        <section
          style={{
            borderRadius: 12,
            backgroundColor: GALLERY_COLORS.card,
            border: `1px solid ${GALLERY_COLORS.border}`,
            padding: "16px 18px",
            boxShadow: SHADOWS.card,
          }}
        >
          <h3 style={{ margin: "0 0 12px 0", fontSize: 14, fontWeight: 700 }}>
            视觉、触感与耐久性能
          </h3>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fill, minmax(110px, 1fr))",
              gap: 10,
            }}
          >
            {durabilityAttrs.map((attr) => (
              <div
                key={attr.key}
                style={{
                  padding: "9px 11px",
                  borderRadius: 8,
                  backgroundColor: GALLERY_COLORS.cardWarm,
                  border: `1px solid ${GALLERY_COLORS.border}`,
                }}
              >
                <div style={{ fontSize: 10.5, color: GALLERY_COLORS.inkMuted }}>
                  {attr.label}
                </div>
                <div
                  style={{
                    marginTop: 3,
                    fontSize: 13,
                    fontWeight: 700,
                    color:
                      attr.value === "Good" ? ACCENT_COLORS.eco : GALLERY_COLORS.inkPrimary,
                  }}
                >
                  {attr.value}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Typical Uses & Carbon Mapping */}
        <section
          style={{
            borderRadius: 12,
            backgroundColor: GALLERY_COLORS.card,
            border: `1px solid ${GALLERY_COLORS.border}`,
            padding: "16px 18px",
            boxShadow: SHADOWS.card,
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            gap: 12,
          }}
        >
          <div>
            <h3 style={{ margin: "0 0 8px 0", fontSize: 14, fontWeight: 700 }}>
              典型应用与环保信息
            </h3>
            <div style={{ fontSize: 12.5, color: GALLERY_COLORS.inkSecondary, lineHeight: 1.5 }}>
              典型应用：{material.typical_uses || "未记录"} · 可再生性：{material.renewable} · 环保主题：{material.eco_theme}
            </div>
          </div>

          <div
            style={{
              borderRadius: 9,
              backgroundColor: GALLERY_COLORS.container,
              padding: "12px 14px",
              display: "flex",
              flexDirection: "column",
              gap: 8,
            }}
          >
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 8 }}>
              <span style={{ fontSize: 12.5, fontWeight: 700, color: GALLERY_COLORS.inkPrimary }}>
                碳计算模型映射：
                {mappedModel ? `${mappedModel.icon} ${mappedModel.name}` : "尚未映射通用碳模型"}
              </span>
              <button
                type="button"
                onClick={() => setConfiguringMap((prev) => !prev)}
                style={{
                  border: "none",
                  background: "transparent",
                  fontSize: 12,
                  fontWeight: 600,
                  textDecoration: "underline",
                  color: ACCENT_COLORS.eco,
                  padding: 0,
                }}
              >
                {configuringMap ? "收起" : "配置映射"}
              </button>
            </div>

            {configuringMap ? (
              <select
                value={mappedCarbonModelId ?? ""}
                onChange={(e) => {
                  const next = e.target.value || null;
                  onUpdateCarbonMapping(material.id, next);
                  onToast(
                    next
                      ? `已将「${material.name}」显式映射至通用碳模型`
                      : "已取消显式碳模型映射"
                  );
                }}
                style={{
                  height: 36,
                  borderRadius: 7,
                  border: `1px solid ${GALLERY_COLORS.borderStrong}`,
                  backgroundColor: GALLERY_COLORS.card,
                  padding: "0 10px",
                  fontSize: 12.5,
                }}
              >
                <option value="">不映射（保留未映射 EPD 声明）</option>
                {CARBON_MATERIALS.map((m) => (
                  <option key={m.id} value={m.id}>
                    {m.icon} {m.name} ({m.category === "eco" ? "生态" : "传统"})
                  </option>
                ))}
              </select>
            ) : (
              <div style={{ fontSize: 11.5, lineHeight: 1.5, color: GALLERY_COLORS.inkSecondary }}>
                定性环保信息不能直接换算碳排放，可在工作台碳计算器中手动指定或在此处配置显式通用模型。
              </div>
            )}
          </div>
        </section>

        {/* Source & Maintenance */}
        <section
          style={{
            borderRadius: 12,
            backgroundColor: GALLERY_COLORS.card,
            border: `1px solid ${GALLERY_COLORS.border}`,
            padding: "16px 18px",
            boxShadow: SHADOWS.card,
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            gap: 12,
          }}
        >
          <div>
            <h3 style={{ margin: "0 0 8px 0", fontSize: 14, fontWeight: 700 }}>
              来源与维护
            </h3>
            <div style={{ fontSize: 11.5, color: GALLERY_COLORS.inkMuted }}>来源链接</div>
            <div
              style={{
                marginTop: 3,
                fontFamily: MONO_FAMILY,
                fontSize: 11,
                color: GALLERY_COLORS.inkSecondary,
                wordBreak: "break-all",
              }}
            >
              {material.source_url}
            </div>
            <div style={{ marginTop: 10, fontSize: 11.5, color: GALLERY_COLORS.inkMuted }}>
              最近更新：{material.updatedDisplay} 14:40
            </div>
          </div>

          <a
            href={material.source_url}
            target="_blank"
            rel="noreferrer"
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 6,
              fontSize: 12.5,
              fontWeight: 600,
              color: GALLERY_COLORS.inkPrimary,
              textDecoration: "none",
            }}
          >
            <span>访问原始材料页面</span>
            <ExternalLink size={13} />
          </a>
        </section>
      </div>
    </div>
  );
};
