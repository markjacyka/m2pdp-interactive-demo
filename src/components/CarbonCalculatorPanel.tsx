import React from "react";
import { Car, Leaf, Trees } from "lucide-react";
import {
  calculateCarbon,
  CARBON_MATERIALS,
  CARBON_PROCESSES,
  ECO_TO_TRADITIONAL_MAP,
  getEpdDisclaimer,
} from "../data/carbonCalc";
import type { MaterialRecord } from "../data/materialsData";
import { ACCENT_COLORS, GALLERY_COLORS, MONO_FAMILY, SHADOWS } from "../theme";

export interface CarbonCalculatorPanelProps {
  primaryMaterial: MaterialRecord | null;
  carbonModelId: string;
  onChangeCarbonModel: (id: string) => void;
  processId: string;
  onChangeProcess: (id: string) => void;
  weight: number;
  onChangeWeight: (weight: number) => void;
  transportDistance: number;
  onChangeTransportDistance: (dist: number) => void;
  explicitMappingKey?: string | null;
}

export const CarbonCalculatorPanel: React.FC<CarbonCalculatorPanelProps> = ({
  primaryMaterial,
  carbonModelId,
  onChangeCarbonModel,
  processId,
  onChangeProcess,
  weight,
  onChangeWeight,
  transportDistance,
  onChangeTransportDistance,
  explicitMappingKey = null,
}) => {
  const carbon = calculateCarbon(
    carbonModelId,
    weight,
    transportDistance,
    processId
  );
  const ecoRes = carbon.comparison.ecoResult;
  const maxBar = Math.max(carbon.maxCarbon, 1);

  const selectedModel = CARBON_MATERIALS.find((m) => m.id === carbonModelId);
  const comparedTradId = ECO_TO_TRADITIONAL_MAP[carbonModelId] || "plastic";
  const comparedTrad = CARBON_MATERIALS.find((m) => m.id === comparedTradId);
  const activeProcess = CARBON_PROCESSES.find((p) => p.id === processId);

  const ecoMaterials = CARBON_MATERIALS.filter((m) => m.category === "eco");
  const tradMaterials = CARBON_MATERIALS.filter(
    (m) => m.category === "traditional"
  );

  return (
    <aside
      style={{
        borderRadius: 14,
        backgroundColor: "#F3F0E9",
        border: `1px solid ${GALLERY_COLORS.borderStrong}`,
        boxShadow: SHADOWS.card,
        padding: "18px 20px",
        display: "flex",
        flexDirection: "column",
        gap: 14,
        position: "sticky",
        top: 72,
      }}
    >
      {/* Header */}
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
            gap: 8,
            fontSize: 16,
            fontWeight: 700,
            color: GALLERY_COLORS.inkPrimary,
          }}
        >
          <Leaf size={18} color={ACCENT_COLORS.eco} />
          <span>碳排放计算</span>
        </div>
        <span
          style={{
            fontFamily: MONO_FAMILY,
            fontSize: 11,
            fontWeight: 600,
            color: GALLERY_COLORS.inkMuted,
          }}
        >
          LCA · {activeProcess?.name ?? "编织"}工艺
        </span>
      </div>

      {/* Generic Carbon Model Dropdown */}
      <div>
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            fontSize: 12,
            fontWeight: 600,
            color: GALLERY_COLORS.inkSecondary,
            marginBottom: 6,
          }}
        >
          <span>通用碳模型</span>
          <span style={{ fontSize: 11, color: GALLERY_COLORS.inkMuted }}>
            {CARBON_MATERIALS.length} 组模型（6 生态 / 6 传统）
          </span>
        </div>
        <select
          value={carbonModelId}
          onChange={(e) => onChangeCarbonModel(e.target.value)}
          style={{
            width: "100%",
            height: 40,
            borderRadius: 9,
            backgroundColor: GALLERY_COLORS.card,
            border: `1px solid ${GALLERY_COLORS.borderStrong}`,
            padding: "0 12px",
            fontSize: 13.5,
            fontWeight: 600,
            color: GALLERY_COLORS.inkPrimary,
            outline: "none",
          }}
        >
          <optgroup label="生态材料模型">
            {ecoMaterials.map((m) => (
              <option key={m.id} value={m.id}>
                {m.icon} {m.name}（生态模型）
              </option>
            ))}
          </optgroup>
          <optgroup label="传统材料模型">
            {tradMaterials.map((m) => (
              <option key={m.id} value={m.id}>
                {m.icon} {m.name}（传统对照）
              </option>
            ))}
          </optgroup>
        </select>
      </div>

      {/* Manufacturing Process Pills */}
      <div>
        <div
          style={{
            fontSize: 11.5,
            fontWeight: 600,
            color: GALLERY_COLORS.inkSecondary,
            marginBottom: 6,
          }}
        >
          加工工艺
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 6 }}>
          {CARBON_PROCESSES.map((proc) => {
            const active = proc.id === processId;
            return (
              <button
                key={proc.id}
                type="button"
                onClick={() => onChangeProcess(proc.id)}
                style={{
                  height: 30,
                  borderRadius: 7,
                  border: active
                    ? `1.5px solid ${ACCENT_COLORS.eco}`
                    : `1px solid ${GALLERY_COLORS.border}`,
                  backgroundColor: active
                    ? ACCENT_COLORS.ecoTint
                    : GALLERY_COLORS.card,
                  color: active ? ACCENT_COLORS.eco : GALLERY_COLORS.inkSecondary,
                  fontSize: 11.5,
                  fontWeight: active ? 700 : 500,
                }}
              >
                {proc.name}
              </button>
            );
          })}
        </div>
      </div>

      {/* Verbatim EPD Boundary Disclaimer */}
      <div
        style={{
          borderRadius: 9,
          backgroundColor: GALLERY_COLORS.card,
          border: `1px solid ${GALLERY_COLORS.border}`,
          padding: "9px 12px",
          fontSize: 11.5,
          lineHeight: 1.5,
          color: GALLERY_COLORS.inkSecondary,
        }}
      >
        {getEpdDisclaimer(
          primaryMaterial?.name,
          explicitMappingKey ?? primaryMaterial?.carbon_material_key
        )}
      </div>

      {/* Sliders: Weight & Transport Distance */}
      <div
        style={{
          borderRadius: 11,
          backgroundColor: GALLERY_COLORS.card,
          border: `1px solid ${GALLERY_COLORS.border}`,
          padding: "14px 16px",
          display: "flex",
          flexDirection: "column",
          gap: 16,
        }}
      >
        {/* Weight Slider */}
        <div>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              marginBottom: 8,
            }}
          >
            <span
              style={{
                fontSize: 13,
                fontWeight: 600,
                color: GALLERY_COLORS.inkPrimary,
              }}
            >
              材料重量
            </span>
            <div style={{ display: "inline-flex", alignItems: "center", gap: 6 }}>
              <input
                type="number"
                min={0.1}
                max={10}
                step={0.1}
                value={weight}
                onChange={(e) => {
                  const v = parseFloat(e.target.value);
                  if (!Number.isNaN(v)) {
                    onChangeWeight(Math.min(10, Math.max(0.1, Math.round(v * 10) / 10)));
                  }
                }}
                style={{
                  width: 64,
                  padding: "3px 8px",
                  borderRadius: 6,
                  border: `1px solid ${GALLERY_COLORS.borderStrong}`,
                  backgroundColor: GALLERY_COLORS.cardWarm,
                  fontFamily: MONO_FAMILY,
                  fontSize: 13.5,
                  fontWeight: 700,
                  color: GALLERY_COLORS.inkPrimary,
                  textAlign: "right",
                }}
              />
              <span style={{ fontSize: 12, color: GALLERY_COLORS.inkMuted }}>
                kg
              </span>
            </div>
          </div>

          <input
            type="range"
            className="eco-range"
            min={0.1}
            max={10}
            step={0.1}
            value={weight}
            onChange={(e) => onChangeWeight(parseFloat(e.target.value))}
            style={{
              ["--accent" as string]: ACCENT_COLORS.eco,
              background: `linear-gradient(to right, ${ACCENT_COLORS.eco} 0%, ${ACCENT_COLORS.eco} ${((weight - 0.1) / 9.9) * 100}%, #E9E4DA ${((weight - 0.1) / 9.9) * 100}%, #E9E4DA 100%)`,
            }}
          />
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              marginTop: 4,
              fontFamily: MONO_FAMILY,
              fontSize: 10.5,
              color: GALLERY_COLORS.inkMuted,
            }}
          >
            <span>0.1 kg</span>
            <span>5.0 kg</span>
            <span>10.0 kg</span>
          </div>
        </div>

        {/* Transport Distance Slider */}
        <div>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              marginBottom: 8,
            }}
          >
            <span
              style={{
                fontSize: 13,
                fontWeight: 600,
                color: GALLERY_COLORS.inkPrimary,
              }}
            >
              运输距离
            </span>
            <div style={{ display: "inline-flex", alignItems: "center", gap: 6 }}>
              <span
                style={{
                  minWidth: 56,
                  padding: "3px 10px",
                  borderRadius: 6,
                  border: `1px solid ${GALLERY_COLORS.borderStrong}`,
                  backgroundColor: GALLERY_COLORS.cardWarm,
                  fontFamily: MONO_FAMILY,
                  fontSize: 13.5,
                  fontWeight: 700,
                  color: GALLERY_COLORS.inkPrimary,
                  textAlign: "right",
                }}
              >
                {transportDistance}
              </span>
              <span style={{ fontSize: 12, color: GALLERY_COLORS.inkMuted }}>
                km
              </span>
            </div>
          </div>

          <input
            type="range"
            className="eco-range"
            min={100}
            max={5000}
            step={50}
            value={transportDistance}
            onChange={(e) => onChangeTransportDistance(parseInt(e.target.value, 10))}
            style={{
              ["--accent" as string]: GALLERY_COLORS.inkSecondary,
              background: `linear-gradient(to right, ${GALLERY_COLORS.inkSecondary} 0%, ${GALLERY_COLORS.inkSecondary} ${((transportDistance - 100) / 4900) * 100}%, #E9E4DA ${((transportDistance - 100) / 4900) * 100}%, #E9E4DA 100%)`,
            }}
          />
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              marginTop: 4,
              fontFamily: MONO_FAMILY,
              fontSize: 10.5,
              color: GALLERY_COLORS.inkMuted,
            }}
          >
            <span>100 km</span>
            <span>2500 km</span>
            <span>5000 km</span>
          </div>
        </div>
      </div>

      {/* Stage Breakdown Bars */}
      <div
        style={{
          borderRadius: 11,
          backgroundColor: GALLERY_COLORS.card,
          border: `1px solid ${GALLERY_COLORS.border}`,
          padding: "14px 16px",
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
          <span
            style={{
              fontSize: 12.5,
              fontWeight: 700,
              color: GALLERY_COLORS.inkPrimary,
            }}
          >
            总碳排放（各阶段拆解 · kg CO₂e）
          </span>
          <span
            style={{
              fontFamily: MONO_FAMILY,
              fontSize: 11,
              color: ecoRes.endOfLifeCarbon <= 0 ? ACCENT_COLORS.eco : ACCENT_COLORS.amber,
            }}
          >
            回收阶段 {ecoRes.endOfLifeCarbon.toFixed(2)}
          </span>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 9 }}>
          {[
            {
              label: "原材料",
              val: ecoRes.rawMaterialCarbon,
              color: ACCENT_COLORS.eco,
            },
            {
              label: "制造",
              val: ecoRes.manufacturingCarbon,
              color: GALLERY_COLORS.inkPrimary,
            },
            {
              label: "运输",
              val: ecoRes.transportCarbon,
              color: GALLERY_COLORS.inkSecondary,
            },
          ].map((bar) => (
            <div
              key={bar.label}
              style={{ display: "flex", alignItems: "center", gap: 10 }}
            >
              <span
                style={{
                  width: 44,
                  fontSize: 12,
                  color: GALLERY_COLORS.inkSecondary,
                }}
              >
                {bar.label}
              </span>
              <div
                style={{
                  flex: 1,
                  height: 10,
                  borderRadius: 9999,
                  backgroundColor: GALLERY_COLORS.container,
                  overflow: "hidden",
                }}
              >
                <div
                  style={{
                    height: "100%",
                    width: `${Math.min(100, Math.max(4, (bar.val / maxBar) * 100))}%`,
                    borderRadius: 9999,
                    backgroundColor: bar.color,
                    transition: "width 0.2s ease",
                  }}
                />
              </div>
              <span
                style={{
                  width: 46,
                  textAlign: "right",
                  fontFamily: MONO_FAMILY,
                  fontSize: 12.5,
                  fontWeight: 700,
                  color: GALLERY_COLORS.inkPrimary,
                }}
              >
                {bar.val.toFixed(2)}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* KPI Card */}
      <div
        style={{
          borderRadius: 11,
          backgroundColor: GALLERY_COLORS.card,
          border: `1.5px solid ${ACCENT_COLORS.ecoBorder}`,
          padding: "14px 16px",
          display: "flex",
          flexDirection: "column",
          gap: 10,
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <span style={{ fontSize: 12.5, color: GALLERY_COLORS.inkSecondary }}>
            碳足迹
          </span>
          <span
            style={{
              fontFamily: MONO_FAMILY,
              fontSize: 19,
              fontWeight: 700,
              color: carbon.ecoLevel.color,
            }}
          >
            {carbon.totalCarbonFormatted}
          </span>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            paddingTop: 8,
            borderTop: `1px solid ${GALLERY_COLORS.border}`,
          }}
        >
          <span style={{ fontSize: 12.5, color: GALLERY_COLORS.inkSecondary }}>
            环保等级
          </span>
          <div style={{ display: "flex", alignItems: "baseline", gap: 6 }}>
            <span
              style={{
                fontSize: 18,
                fontWeight: 700,
                color: carbon.ecoLevel.color,
              }}
            >
              {carbon.ecoLevel.level}级
            </span>
            <span
              style={{
                fontSize: 12,
                fontWeight: 600,
                color: carbon.ecoLevel.color,
                padding: "2px 8px",
                borderRadius: 9999,
                backgroundColor: ACCENT_COLORS.ecoTint,
              }}
            >
              {carbon.ecoLevel.description}
            </span>
          </div>
        </div>

        {selectedModel?.category === "eco" && (
          <>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                paddingTop: 8,
                borderTop: `1px solid ${GALLERY_COLORS.border}`,
              }}
            >
              <span style={{ fontSize: 12.5, color: GALLERY_COLORS.inkSecondary }}>
                vs传统（{comparedTrad?.name ?? "普通塑料"}）
              </span>
              <span
                style={{
                  fontFamily: MONO_FAMILY,
                  fontSize: 16.5,
                  fontWeight: 700,
                  color: ACCENT_COLORS.eco,
                }}
              >
                减排比例 {carbon.savedPercentage}%
              </span>
            </div>

            <div
              style={{
                display: "grid",
                gridTemplateColumns: "1fr 1fr",
                gap: 8,
                paddingTop: 8,
                borderTop: `1px solid ${GALLERY_COLORS.border}`,
              }}
            >
              <div
                style={{
                  borderRadius: 8,
                  backgroundColor: GALLERY_COLORS.cardWarm,
                  padding: "7px 10px",
                  display: "flex",
                  alignItems: "center",
                  gap: 7,
                  fontSize: 11.5,
                  color: GALLERY_COLORS.inkSecondary,
                }}
              >
                <Trees size={14} color={ACCENT_COLORS.eco} />
                <span>≈ {carbon.comparison.treeEquivalent} 棵树/年</span>
              </div>
              <div
                style={{
                  borderRadius: 8,
                  backgroundColor: GALLERY_COLORS.cardWarm,
                  padding: "7px 10px",
                  display: "flex",
                  alignItems: "center",
                  gap: 7,
                  fontSize: 11.5,
                  color: GALLERY_COLORS.inkSecondary,
                }}
              >
                <Car size={14} color={ACCENT_COLORS.eco} />
                <span>≈ 减驶 {carbon.comparison.carEquivalent} km</span>
              </div>
            </div>
          </>
        )}
      </div>
    </aside>
  );
};
