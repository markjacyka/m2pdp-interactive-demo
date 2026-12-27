import React, { useMemo, useState } from "react";
import {
  ArrowUpRight,
  ChevronDown,
  Download,
  Eye,
  Plus,
  Search,
  Upload,
  X,
} from "lucide-react";
import {
  formatRenewableLabel,
  MATERIAL_DB_STATS,
  type MaterialRecord,
} from "../data/materialsData";
import { ACCENT_COLORS, GALLERY_COLORS, MONO_FAMILY, SHADOWS } from "../theme";
import { assetUrl } from "../utils/assetUrl";

export interface MaterialsViewProps {
  materials: readonly MaterialRecord[];
  onSelectMaterialDetail: (material: MaterialRecord) => void;
  onUseMaterialDirectly: (material: MaterialRecord) => void;
  onAddMaterial: (material: MaterialRecord) => void;
  onToast: (msg: string) => void;
}

export const MaterialsView: React.FC<MaterialsViewProps> = ({
  materials,
  onSelectMaterialDetail,
  onUseMaterialDirectly,
  onAddMaterial,
  onToast,
}) => {
  const [searchText, setSearchText] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("");
  const [countryFilter, setCountryFilter] = useState("");
  const [ecoFilter, setEcoFilter] = useState("");
  const [renewableFilter, setRenewableFilter] = useState("");
  const [ecoMenuOpen, setEcoMenuOpen] = useState(false);
  const [addModalOpen, setAddModalOpen] = useState(false);

  // Add material form state
  const [newName, setNewName] = useState("");
  const [newCode, setNewCode] = useState("BIO901");
  const [newCategory, setNewCategory] = useState("Other naturals");
  const [newCountry, setNewCountry] = useState("China");
  const [newBrand, setNewBrand] = useState("M2PDP Lab");
  const [newEco, setNewEco] = useState("Biobased");
  const [newDesc, setNewDesc] = useState("");

  const categories = useMemo(
    () => Array.from(new Set(materials.map((m) => m.category))),
    [materials]
  );
  const countries = useMemo(
    () => Array.from(new Set(materials.map((m) => m.country))),
    [materials]
  );

  const filtered = useMemo(() => {
    const q = searchText.trim().toLowerCase();
    return materials.filter((m) => {
      if (categoryFilter && m.category !== categoryFilter) return false;
      if (countryFilter && m.country !== countryFilter) return false;
      if (ecoFilter && m.eco_theme !== ecoFilter) return false;
      if (renewableFilter && (m.renewable ?? "").toLowerCase() !== renewableFilter.toLowerCase()) {
        return false;
      }
      if (!q) return true;
      return (
        m.name.toLowerCase().includes(q) ||
        m.code.toLowerCase().includes(q) ||
        m.brand.toLowerCase().includes(q) ||
        m.description.toLowerCase().includes(q) ||
        (m.typical_uses ?? "").toLowerCase().includes(q)
      );
    });
  }, [materials, searchText, categoryFilter, countryFilter, ecoFilter, renewableFilter]);

  const hasActiveFilter = Boolean(
    searchText || categoryFilter || countryFilter || ecoFilter || renewableFilter
  );

  const clearFilters = () => {
    setSearchText("");
    setCategoryFilter("");
    setCountryFilter("");
    setEcoFilter("");
    setRenewableFilter("");
  };

  const handleExportCsv = () => {
    const headers = [
      "code",
      "name",
      "category",
      "country",
      "brand",
      "renewable",
      "eco_theme",
      "typical_uses",
      "source_url",
    ];
    const rows = filtered.map((m) => [
      m.code,
      m.name,
      m.category,
      m.country,
      m.brand,
      m.renewable ?? "",
      m.eco_theme ?? "",
      m.typical_uses ?? "",
      m.source_url,
    ]);
    const csv =
      "\uFEFF" +
      [headers, ...rows]
        .map((r) => r.map((c) => `"${String(c).replace(/"/g, '""')}"`).join(","))
        .join("\n");
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "M2PDP_Materials_Export.csv";
    a.click();
    URL.revokeObjectURL(url);
    onToast(`已导出 ${filtered.length} 条材料记录为 CSV`);
  };

  const handleCreateMaterial = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newName.trim()) return;
    const now = new Date();
    const record: MaterialRecord = {
      id: `custom-${Date.now()}`,
      name: newName.trim(),
      code: newCode.trim() || `MAT${Math.floor(100 + Math.random() * 900)}`,
      category: newCategory,
      country: newCountry,
      brand: newBrand.trim() || "M2PDP Lab",
      displayBrand: newBrand.trim() || "M2PDP Lab",
      description:
        newDesc.trim() ||
        "用户自定义新增的生物基或可持续探索材料记录，可用于 M2PDP 四维体验量表与多智能体设计推演。",
      typical_uses: "Product",
      color: "Natural",
      texture: "Medium",
      structure: "Closed",
      gloss: "Matte",
      transparency: "0%",
      hardness: "Hard",
      temperature_feel: "Warm",
      weight: "Medium",
      chemical_props: "Good",
      weather_resistance: "Good",
      uv_resistance: "Good",
      scratch_resistance: "Good",
      flame_retardant: "Moderate",
      acoustic: "Moderate",
      odor: "None",
      renewable: "Yes",
      eco_theme: newEco,
      source_url: "https://materialdistrict.com/",
      image_url: "",
      localImagePath: "assets/materials/ONA1207_nabasco.jpg",
      imageWidth: 2560,
      imageHeight: 1920,
      tags: ["自定义"],
      carbon_material_key: null,
      created_at: now.toISOString(),
      updated_at: now.toISOString(),
      updatedDisplay: `${now.getFullYear()}/${String(now.getMonth() + 1).padStart(2, "0")}/${String(now.getDate()).padStart(2, "0")}`,
    };
    onAddMaterial(record);
    setAddModalOpen(false);
    setNewName("");
    setNewDesc("");
    onToast(`已新增材料「${record.name}」至材料索引`);
  };

  return (
    <div style={{ padding: "22px 26px 36px 26px", display: "flex", flexDirection: "column", gap: 16 }}>
      {/* Archive Title Header */}
      <div
        style={{
          display: "flex",
          alignItems: "flex-end",
          justifyContent: "space-between",
          flexWrap: "wrap",
          gap: 14,
        }}
      >
        <div>
          <div
            style={{
              fontFamily: MONO_FAMILY,
              fontSize: 10.5,
              fontWeight: 700,
              letterSpacing: "0.22em",
              color: GALLERY_COLORS.inkMuted,
            }}
          >
            MATERIAL ARCHIVE
          </div>
          <div
            style={{
              marginTop: 4,
              display: "flex",
              alignItems: "baseline",
              flexWrap: "wrap",
              gap: 14,
            }}
          >
            <h1
              style={{
                margin: 0,
                fontSize: 28,
                fontWeight: 700,
                letterSpacing: "-0.03em",
                color: GALLERY_COLORS.inkPrimary,
              }}
            >
              材料索引
            </h1>
            <span style={{ fontSize: 13, color: GALLERY_COLORS.inkSecondary }}>
              {ecoFilter === "Biobased"
                ? `${MATERIAL_DB_STATS.biobasedCount} 条匹配材料（当前展示 ${filtered.length} 条精选高清实拍 · 库内共 ${MATERIAL_DB_STATS.totalCount} 条）`
                : `共 ${MATERIAL_DB_STATS.totalCount} 条材料档案（当前精选 ${filtered.length} 条高清实拍）· 连接需求、提示词、图像与碳估算`}
            </span>
          </div>
        </div>

        {/* Actions */}
        <div style={{ display: "flex", alignItems: "center", gap: 9, flexWrap: "wrap" }}>
          <button
            type="button"
            onClick={() => onToast("提示：演示版支持通过「+ 新增材料」或直接导出当前表格 CSV")}
            style={{
              height: 36,
              padding: "0 13px",
              borderRadius: 8,
              border: `1px solid ${GALLERY_COLORS.borderStrong}`,
              backgroundColor: GALLERY_COLORS.card,
              display: "inline-flex",
              alignItems: "center",
              gap: 7,
              fontSize: 12.5,
              fontWeight: 600,
              color: GALLERY_COLORS.inkPrimary,
            }}
          >
            <Upload size={14} />
            <span>导入 CSV</span>
          </button>
          <button
            type="button"
            onClick={handleExportCsv}
            style={{
              height: 36,
              padding: "0 13px",
              borderRadius: 8,
              border: `1px solid ${GALLERY_COLORS.borderStrong}`,
              backgroundColor: GALLERY_COLORS.card,
              display: "inline-flex",
              alignItems: "center",
              gap: 7,
              fontSize: 12.5,
              fontWeight: 600,
              color: GALLERY_COLORS.inkPrimary,
            }}
          >
            <Download size={14} />
            <span>导出</span>
          </button>
          <button
            type="button"
            onClick={() => setAddModalOpen(true)}
            style={{
              height: 36,
              padding: "0 15px",
              borderRadius: 8,
              border: "none",
              backgroundColor: GALLERY_COLORS.primaryButtonBg,
              color: GALLERY_COLORS.primaryButtonText,
              display: "inline-flex",
              alignItems: "center",
              gap: 7,
              fontSize: 12.5,
              fontWeight: 600,
              boxShadow: "0 3px 10px rgba(21, 21, 19, 0.16)",
            }}
          >
            <Plus size={14} />
            <span>新增材料</span>
          </button>
        </div>
      </div>

      {/* Search + 4 Facet Dropdowns */}
      <div
        style={{
          borderRadius: 12,
          backgroundColor: GALLERY_COLORS.card,
          border: `1px solid ${GALLERY_COLORS.border}`,
          boxShadow: SHADOWS.card,
          padding: "12px 14px",
          display: "flex",
          alignItems: "center",
          flexWrap: "wrap",
          gap: 10,
          position: "relative",
          zIndex: 35,
        }}
      >
        <div
          style={{
            flex: "1.6 1 260px",
            height: 38,
            borderRadius: 8,
            backgroundColor: GALLERY_COLORS.cardWarm,
            border: `1px solid ${GALLERY_COLORS.borderStrong}`,
            padding: "0 12px",
            display: "flex",
            alignItems: "center",
            gap: 8,
          }}
        >
          <Search size={14} color={GALLERY_COLORS.inkMuted} />
          <input
            type="text"
            value={searchText}
            onChange={(e) => setSearchText(e.target.value)}
            placeholder="搜索材料名称、代码、品牌、描述或用途（如 Nabasco、ONA1207、Cork）"
            style={{
              flex: 1,
              border: "none",
              background: "transparent",
              fontSize: 12.5,
              color: GALLERY_COLORS.inkPrimary,
              outline: "none",
            }}
          />
          {searchText && (
            <button
              type="button"
              onClick={() => setSearchText("")}
              style={{ border: "none", background: "transparent", padding: 0, color: GALLERY_COLORS.inkMuted }}
            >
              <X size={13} />
            </button>
          )}
        </div>

        {/* Category */}
        <select
          value={categoryFilter}
          onChange={(e) => setCategoryFilter(e.target.value)}
          style={{
            width: 165,
            height: 38,
            borderRadius: 8,
            border: `1px solid ${categoryFilter ? ACCENT_COLORS.eco : GALLERY_COLORS.borderStrong}`,
            backgroundColor: categoryFilter ? ACCENT_COLORS.ecoTint : GALLERY_COLORS.cardWarm,
            padding: "0 10px",
            fontSize: 12.5,
            color: categoryFilter ? ACCENT_COLORS.eco : GALLERY_COLORS.inkSecondary,
            fontWeight: categoryFilter ? 600 : 500,
          }}
        >
          <option value="">全部分类</option>
          {categories.map((c) => (
            <option key={c} value={c}>
              {c}
            </option>
          ))}
        </select>

        {/* Country */}
        <select
          value={countryFilter}
          onChange={(e) => setCountryFilter(e.target.value)}
          style={{
            width: 155,
            height: 38,
            borderRadius: 8,
            border: `1px solid ${countryFilter ? ACCENT_COLORS.eco : GALLERY_COLORS.borderStrong}`,
            backgroundColor: countryFilter ? ACCENT_COLORS.ecoTint : GALLERY_COLORS.cardWarm,
            padding: "0 10px",
            fontSize: 12.5,
            color: countryFilter ? ACCENT_COLORS.eco : GALLERY_COLORS.inkSecondary,
            fontWeight: countryFilter ? 600 : 500,
          }}
        >
          <option value="">全部国家</option>
          {countries.map((c) => (
            <option key={c} value={c}>
              {c}
            </option>
          ))}
        </select>

        {/* Eco-Theme Custom Dropdown (Matches Video E01/E02) */}
        <div style={{ position: "relative", width: 215 }}>
          <button
            type="button"
            onClick={() => setEcoMenuOpen((prev) => !prev)}
            style={{
              width: "100%",
              height: 38,
              borderRadius: 8,
              border:
                ecoMenuOpen || ecoFilter
                  ? `1.5px solid ${ACCENT_COLORS.eco}`
                  : `1px solid ${GALLERY_COLORS.borderStrong}`,
              backgroundColor: ecoFilter ? ACCENT_COLORS.ecoTint : GALLERY_COLORS.card,
              padding: "0 12px",
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              fontSize: 12.5,
              fontWeight: ecoMenuOpen || ecoFilter ? 700 : 500,
              color: ecoFilter ? ACCENT_COLORS.eco : GALLERY_COLORS.inkPrimary,
              boxShadow: ecoMenuOpen ? "0 0 0 3px rgba(46, 106, 78, 0.14)" : undefined,
            }}
          >
            <span>
              {ecoFilter
                ? `${ecoFilter} (${MATERIAL_DB_STATS.ecoThemeFacets.find((f) => f.value === ecoFilter)?.count ?? filtered.length})`
                : "全部环保主题"}
            </span>
            <ChevronDown size={14} />
          </button>

          {ecoMenuOpen && (
            <div
              className="fade-slide-in"
              style={{
                position: "absolute",
                top: 44,
                left: 0,
                width: 245,
                borderRadius: 10,
                backgroundColor: "#FFFFFF",
                border: `1px solid ${GALLERY_COLORS.borderStrong}`,
                boxShadow: "0 18px 40px rgba(21, 21, 19, 0.18)",
                padding: 6,
                zIndex: 60,
                display: "flex",
                flexDirection: "column",
                gap: 2,
              }}
            >
              <button
                type="button"
                onClick={() => {
                  setEcoFilter("");
                  setEcoMenuOpen(false);
                }}
                style={{
                  height: 34,
                  padding: "0 11px",
                  borderRadius: 7,
                  border: "none",
                  backgroundColor: !ecoFilter ? GALLERY_COLORS.container : "transparent",
                  color: GALLERY_COLORS.inkPrimary,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  fontSize: 12.5,
                  fontWeight: !ecoFilter ? 700 : 500,
                }}
              >
                <span>全部环保主题</span>
                <span style={{ fontFamily: MONO_FAMILY, fontSize: 11, color: GALLERY_COLORS.inkMuted }}>
                  ({MATERIAL_DB_STATS.totalCount})
                </span>
              </button>
              {MATERIAL_DB_STATS.ecoThemeFacets.map((facet) => {
                const active = ecoFilter === facet.value;
                return (
                  <button
                    key={facet.value}
                    type="button"
                    onClick={() => {
                      setEcoFilter(facet.value);
                      setEcoMenuOpen(false);
                    }}
                    style={{
                      height: 34,
                      padding: "0 11px",
                      borderRadius: 7,
                      border: active
                        ? `1px solid ${ACCENT_COLORS.eco}`
                        : "1px solid transparent",
                      backgroundColor: active ? ACCENT_COLORS.ecoTint : "transparent",
                      color: active ? ACCENT_COLORS.eco : GALLERY_COLORS.inkPrimary,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between",
                      fontSize: 12.5,
                      fontWeight: active ? 700 : 500,
                    }}
                  >
                    <span>{facet.value}</span>
                    <span
                      style={{
                        fontFamily: MONO_FAMILY,
                        fontSize: 11,
                        color: active ? ACCENT_COLORS.eco : GALLERY_COLORS.inkMuted,
                      }}
                    >
                      ({facet.count})
                    </span>
                  </button>
                );
              })}
            </div>
          )}
        </div>

        {/* Renewable */}
        <select
          value={renewableFilter}
          onChange={(e) => setRenewableFilter(e.target.value)}
          style={{
            width: 138,
            height: 38,
            borderRadius: 8,
            border: `1px solid ${renewableFilter ? ACCENT_COLORS.eco : GALLERY_COLORS.borderStrong}`,
            backgroundColor: renewableFilter ? ACCENT_COLORS.ecoTint : GALLERY_COLORS.cardWarm,
            padding: "0 10px",
            fontSize: 12.5,
            color: renewableFilter ? ACCENT_COLORS.eco : GALLERY_COLORS.inkSecondary,
            fontWeight: renewableFilter ? 600 : 500,
          }}
        >
          <option value="">可再生性</option>
          <option value="Yes">是 (Yes)</option>
          <option value="No">否 (No)</option>
        </select>

        {hasActiveFilter && (
          <button
            type="button"
            onClick={clearFilters}
            style={{
              height: 38,
              padding: "0 12px",
              borderRadius: 8,
              border: "none",
              backgroundColor: GALLERY_COLORS.container,
              display: "inline-flex",
              alignItems: "center",
              gap: 5,
              fontSize: 12,
              fontWeight: 600,
              color: GALLERY_COLORS.inkPrimary,
            }}
          >
            <X size={13} />
            <span>清除筛选</span>
          </button>
        )}
      </div>

      {/* Table */}
      <div
        style={{
          borderRadius: 12,
          backgroundColor: GALLERY_COLORS.card,
          border: `1px solid ${GALLERY_COLORS.border}`,
          boxShadow: SHADOWS.card,
          overflow: "hidden",
          position: "relative",
          zIndex: 1,
        }}
      >
        {/* Header */}
        <div
          className="m2pdp-materials-grid-row"
          style={{
            minHeight: 40,
            padding: "0 20px",
            backgroundColor: GALLERY_COLORS.container,
            borderBottom: `1px solid ${GALLERY_COLORS.border}`,
            fontSize: 11.5,
            fontWeight: 700,
            letterSpacing: "0.06em",
            color: GALLERY_COLORS.inkSecondary,
          }}
        >
          <span>材料</span>
          <span>分类</span>
          <span>品牌 / 国家</span>
          <span className="hide-md">可再生</span>
          <span className="hide-md">环保主题</span>
          <span className="hide-md">更新时间</span>
          <span style={{ textAlign: "right" }}>操作</span>
        </div>

        {/* Rows */}
        {filtered.length === 0 ? (
          <div style={{ padding: "48px 20px", textAlign: "center", color: GALLERY_COLORS.inkMuted }}>
            <div style={{ fontSize: 14.5, fontWeight: 600, color: GALLERY_COLORS.inkSecondary }}>
              没有匹配的材料记录
            </div>
            <button
              type="button"
              onClick={clearFilters}
              style={{
                marginTop: 12,
                height: 34,
                padding: "0 14px",
                borderRadius: 8,
                border: `1px solid ${GALLERY_COLORS.borderStrong}`,
                backgroundColor: GALLERY_COLORS.cardWarm,
                fontSize: 12.5,
                fontWeight: 600,
                color: GALLERY_COLORS.inkPrimary,
              }}
            >
              重置筛选条件
            </button>
          </div>
        ) : (
          filtered.map((mat, idx) => {
            const isYes = /^yes$/i.test(mat.renewable ?? "");
            const isHero = mat.code === "ONA1207";
            return (
              <div
                key={mat.id}
                onClick={() => onSelectMaterialDetail(mat)}
                className="m2pdp-materials-grid-row"
                style={{
                  minHeight: 88,
                  padding: "10px 20px",
                  borderBottom:
                    idx < filtered.length - 1 ? `1px solid ${GALLERY_COLORS.border}` : "none",
                  backgroundColor: isHero ? "#FAF9F5" : GALLERY_COLORS.card,
                  cursor: "pointer",
                  transition: "background-color 0.14s ease",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.backgroundColor = "#EEF6F1";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.backgroundColor = isHero ? "#FAF9F5" : GALLERY_COLORS.card;
                }}
              >
                {/* Thumbnail + Name + Code */}
                <div style={{ display: "flex", alignItems: "center", gap: 14, minWidth: 0 }}>
                  <img
                    src={assetUrl(mat.localImagePath)}
                    alt={mat.name}
                    style={{
                      width: 64,
                      height: 64,
                      borderRadius: 8,
                      objectFit: "cover",
                      flexShrink: 0,
                      border: `1px solid ${GALLERY_COLORS.border}`,
                    }}
                  />
                  <div style={{ minWidth: 0 }}>
                    <div style={{ display: "flex", alignItems: "center", gap: 7 }}>
                      <span
                        style={{
                          fontSize: 14.5,
                          fontWeight: 700,
                          color: GALLERY_COLORS.inkPrimary,
                          overflow: "hidden",
                          textOverflow: "ellipsis",
                          whiteSpace: "nowrap",
                        }}
                      >
                        {mat.name}
                      </span>
                      {isHero && (
                        <span
                          style={{
                            fontSize: 10,
                            fontWeight: 700,
                            padding: "1px 6px",
                            borderRadius: 4,
                            backgroundColor: ACCENT_COLORS.ecoTint,
                            color: ACCENT_COLORS.eco,
                            flexShrink: 0,
                          }}
                        >
                          视频主材
                        </span>
                      )}
                    </div>
                    <div
                      style={{
                        marginTop: 4,
                        fontFamily: MONO_FAMILY,
                        fontSize: 11.5,
                        color: GALLERY_COLORS.inkMuted,
                      }}
                    >
                      {mat.code}
                    </div>
                  </div>
                </div>

                {/* Category */}
                <div style={{ fontSize: 13, color: GALLERY_COLORS.inkSecondary }}>
                  {mat.category}
                </div>

                {/* Brand / Country */}
                <div style={{ minWidth: 0 }}>
                  <div
                    style={{
                      fontSize: 13,
                      fontWeight: 600,
                      color: GALLERY_COLORS.inkPrimary,
                      overflow: "hidden",
                      textOverflow: "ellipsis",
                      whiteSpace: "nowrap",
                    }}
                  >
                    {mat.displayBrand}
                  </div>
                  <div style={{ marginTop: 2, fontSize: 11.5, color: GALLERY_COLORS.inkMuted }}>
                    {mat.country}
                  </div>
                </div>

                {/* Renewable */}
                <div className="hide-md">
                  <span
                    style={{
                      display: "inline-flex",
                      padding: "3px 10px",
                      borderRadius: 9999,
                      fontSize: 11.5,
                      fontWeight: 600,
                      backgroundColor: isYes ? ACCENT_COLORS.ecoTint : GALLERY_COLORS.containerHigh,
                      color: isYes ? ACCENT_COLORS.eco : GALLERY_COLORS.inkSecondary,
                    }}
                  >
                    {formatRenewableLabel(mat.renewable)}
                  </span>
                </div>

                {/* Eco Theme */}
                <div className="hide-md">
                  <span
                    style={{
                      display: "inline-flex",
                      padding: "3px 10px",
                      borderRadius: 9999,
                      fontSize: 11.5,
                      fontWeight: 600,
                      border: `1px solid ${
                        mat.eco_theme === "Biobased"
                          ? ACCENT_COLORS.ecoBorder
                          : GALLERY_COLORS.border
                      }`,
                      backgroundColor:
                        mat.eco_theme === "Biobased" ? "#F2F8F4" : GALLERY_COLORS.cardWarm,
                      color:
                        mat.eco_theme === "Biobased"
                          ? ACCENT_COLORS.eco
                          : GALLERY_COLORS.inkSecondary,
                    }}
                  >
                    {mat.eco_theme}
                  </span>
                </div>

                {/* Updated */}
                <div
                  className="hide-md"
                  style={{ fontFamily: MONO_FAMILY, fontSize: 12, color: GALLERY_COLORS.inkMuted }}
                >
                  {mat.updatedDisplay}
                </div>

                {/* Row Actions */}
                <div
                  style={{ display: "flex", alignItems: "center", justifyContent: "flex-end", gap: 6 }}
                  onClick={(e) => e.stopPropagation()}
                >
                  <button
                    type="button"
                    onClick={() => onSelectMaterialDetail(mat)}
                    title="查看材料详情档案"
                    style={{
                      height: 30,
                      padding: "0 10px",
                      borderRadius: 7,
                      border: `1px solid ${GALLERY_COLORS.borderStrong}`,
                      backgroundColor: GALLERY_COLORS.card,
                      display: "inline-flex",
                      alignItems: "center",
                      gap: 4,
                      fontSize: 12,
                      fontWeight: 600,
                      color: GALLERY_COLORS.inkPrimary,
                      whiteSpace: "nowrap",
                      flexShrink: 0,
                    }}
                  >
                    <Eye size={13} />
                    <span>详情</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => onUseMaterialDirectly(mat)}
                    title="直接导入设计工作台"
                    style={{
                      height: 30,
                      padding: "0 10px",
                      borderRadius: 7,
                      border: "none",
                      backgroundColor: GALLERY_COLORS.inkPrimary,
                      color: "#FFFFFF",
                      display: "inline-flex",
                      alignItems: "center",
                      gap: 3,
                      fontSize: 12,
                      fontWeight: 600,
                      whiteSpace: "nowrap",
                      flexShrink: 0,
                    }}
                  >
                    <span>设计</span>
                    <ArrowUpRight size={13} />
                  </button>
                </div>
              </div>
            );
          })
        )}
      </div>

      {/* Add Material Modal */}
      {addModalOpen && (
        <div
          onClick={(e) => {
            if (e.target === e.currentTarget) setAddModalOpen(false);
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
          <form
            onSubmit={handleCreateMaterial}
            className="fade-slide-in"
            style={{
              width: "min(540px, 95vw)",
              borderRadius: 16,
              backgroundColor: GALLERY_COLORS.card,
              border: `1px solid ${GALLERY_COLORS.borderStrong}`,
              boxShadow: SHADOWS.modal,
              padding: "20px 22px",
              display: "flex",
              flexDirection: "column",
              gap: 14,
            }}
          >
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
              <h2 style={{ margin: 0, fontSize: 17, fontWeight: 700 }}>新增材料记录</h2>
              <button
                type="button"
                onClick={() => setAddModalOpen(false)}
                style={{ border: "none", background: "transparent", color: GALLERY_COLORS.inkMuted }}
              >
                <X size={18} />
              </button>
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "1.6fr 1fr", gap: 10 }}>
              <label style={{ display: "flex", flexDirection: "column", gap: 4, fontSize: 12, fontWeight: 600 }}>
                <span>材料名称 *</span>
                <input
                  required
                  value={newName}
                  onChange={(e) => setNewName(e.target.value)}
                  placeholder="例如：阻燃稻草生物基复合材料"
                  style={{
                    height: 36,
                    borderRadius: 8,
                    border: `1px solid ${GALLERY_COLORS.borderStrong}`,
                    padding: "0 10px",
                    fontSize: 13,
                  }}
                />
              </label>
              <label style={{ display: "flex", flexDirection: "column", gap: 4, fontSize: 12, fontWeight: 600 }}>
                <span>材料代码</span>
                <input
                  value={newCode}
                  onChange={(e) => setNewCode(e.target.value)}
                  style={{
                    height: 36,
                    borderRadius: 8,
                    border: `1px solid ${GALLERY_COLORS.borderStrong}`,
                    padding: "0 10px",
                    fontSize: 13,
                    fontFamily: MONO_FAMILY,
                  }}
                />
              </label>
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 10 }}>
              <label style={{ display: "flex", flexDirection: "column", gap: 4, fontSize: 12, fontWeight: 600 }}>
                <span>分类</span>
                <select
                  value={newCategory}
                  onChange={(e) => setNewCategory(e.target.value)}
                  style={{
                    height: 36,
                    borderRadius: 8,
                    border: `1px solid ${GALLERY_COLORS.borderStrong}`,
                    padding: "0 8px",
                    fontSize: 12.5,
                  }}
                >
                  <option value="Other naturals">Other naturals</option>
                  <option value="Wood">Wood</option>
                  <option value="Ceramics">Ceramics</option>
                  <option value="Natural stones">Natural stones</option>
                </select>
              </label>
              <label style={{ display: "flex", flexDirection: "column", gap: 4, fontSize: 12, fontWeight: 600 }}>
                <span>环保主题</span>
                <select
                  value={newEco}
                  onChange={(e) => setNewEco(e.target.value)}
                  style={{
                    height: 36,
                    borderRadius: 8,
                    border: `1px solid ${GALLERY_COLORS.borderStrong}`,
                    padding: "0 8px",
                    fontSize: 12.5,
                  }}
                >
                  <option value="Biobased">Biobased</option>
                  <option value="Sustainable">Sustainable</option>
                  <option value="Recycled">Recycled</option>
                  <option value="Sense & Sensibility">Sense & Sensibility</option>
                </select>
              </label>
              <label style={{ display: "flex", flexDirection: "column", gap: 4, fontSize: 12, fontWeight: 600 }}>
                <span>国家 / 品牌</span>
                <input
                  value={newCountry}
                  onChange={(e) => setNewCountry(e.target.value)}
                  style={{
                    height: 36,
                    borderRadius: 8,
                    border: `1px solid ${GALLERY_COLORS.borderStrong}`,
                    padding: "0 10px",
                    fontSize: 12.5,
                  }}
                />
              </label>
            </div>

            <label style={{ display: "flex", flexDirection: "column", gap: 4, fontSize: 12, fontWeight: 600 }}>
              <span>品牌 / 研发机构</span>
              <input
                value={newBrand}
                onChange={(e) => setNewBrand(e.target.value)}
                style={{
                  height: 36,
                  borderRadius: 8,
                  border: `1px solid ${GALLERY_COLORS.borderStrong}`,
                  padding: "0 10px",
                  fontSize: 13,
                }}
              />
            </label>

            <label style={{ display: "flex", flexDirection: "column", gap: 4, fontSize: 12, fontWeight: 600 }}>
              <span>材料描述</span>
              <textarea
                rows={3}
                value={newDesc}
                onChange={(e) => setNewDesc(e.target.value)}
                placeholder="描述材料来源、结构纹理、触感与典型适用场景..."
                style={{
                  borderRadius: 8,
                  border: `1px solid ${GALLERY_COLORS.borderStrong}`,
                  padding: "8px 10px",
                  fontSize: 13,
                  resize: "vertical",
                }}
              />
            </label>

            <div style={{ display: "flex", justifyContent: "flex-end", gap: 10 }}>
              <button
                type="button"
                onClick={() => setAddModalOpen(false)}
                style={{
                  height: 36,
                  padding: "0 14px",
                  borderRadius: 8,
                  border: `1px solid ${GALLERY_COLORS.borderStrong}`,
                  backgroundColor: GALLERY_COLORS.card,
                  fontSize: 13,
                }}
              >
                取消
              </button>
              <button
                type="submit"
                style={{
                  height: 36,
                  padding: "0 18px",
                  borderRadius: 8,
                  border: "none",
                  backgroundColor: GALLERY_COLORS.primaryButtonBg,
                  color: "#FFFFFF",
                  fontSize: 13,
                  fontWeight: 600,
                }}
              >
                保存至材料库
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
};
