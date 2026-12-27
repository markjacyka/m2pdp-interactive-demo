export const GALLERY_COLORS = {
  ground: "#F8F7F3",
  card: "#FFFFFF",
  cardWarm: "#FCFBF8",
  container: "#F0EDE6",
  containerHigh: "#E9E4DA",
  border: "#E2DDD3",
  borderStrong: "#D6CFC3",
  inkPrimary: "#151513",
  inkSecondary: "#646058",
  inkMuted: "#8C877E",
  primaryButtonBg: "#151513",
  primaryButtonHover: "#2D2C28",
  primaryButtonText: "#FAF9F6",
  obsidianCardBg: "#181816",
  obsidianCardInk: "#F5F2EA",
  obsidianCardMuted: "rgba(245, 242, 234, 0.72)",
  obsidianCardLabel: "rgba(245, 242, 234, 0.48)",
  obsidianCardDivider: "rgba(255, 255, 255, 0.12)",
} as const;

export const MODAL_COLORS = {
  backdrop: "rgba(9, 12, 20, 0.72)",
  surface: "#0F172A",
  surfaceElevated: "#1E293B",
  surfaceInput: "#162033",
  border: "rgba(148, 163, 184, 0.22)",
  borderSubtle: "rgba(148, 163, 184, 0.14)",
  inkPrimary: "#F8FAFC",
  inkSecondary: "#CBD5E1",
  inkMuted: "#94A3B8",
  inkSubtle: "#64748B",
  trackBg: "#334155",

  sensorial: "#22D3EE",
  sensorialSoft: "rgba(8, 51, 68, 0.45)",
  sensorialBorder: "rgba(34, 211, 238, 0.28)",
  sensorialText: "#67E8F9",

  interpretive: "#34D399",
  interpretiveSoft: "rgba(6, 78, 59, 0.38)",
  interpretiveBorder: "rgba(52, 211, 153, 0.28)",
  interpretiveText: "#6EE7B7",

  affective: "#A78BFA",
  affectiveSoft: "rgba(46, 16, 101, 0.42)",
  affectiveBorder: "rgba(167, 139, 250, 0.30)",
  affectiveText: "#C4B5FD",

  performative: "#FBBF24",
  performativeSoft: "rgba(69, 26, 3, 0.42)",
  performativeBorder: "rgba(251, 191, 36, 0.30)",
  performativeText: "#FDE68A",

  submitBg: "#7C3AED",
  submitActiveBg: "#6D28D9",
} as const;

export const ACCENT_COLORS = {
  eco: "#2E6A4E",
  ecoTint: "#E8F3EC",
  ecoBorder: "#B7DAC5",
  rose: "#C03A5A",
  roseTint: "#FCECEF",
  roseBorder: "#F3C3CE",
  teal: "#0F766E",
  tealTint: "#E6F6F4",
  tealBorder: "#B5E4DE",
  amber: "#B45309",
  amberBright: "#F59E0B",
  amberTint: "#FEF3C7",
  amberBorder: "#F59E0B",
  violet: "#6D28D9",
  violetTint: "#F3EEFF",
  violetBorder: "#C4B5FD",
  promptBlue: "#1D4ED8",
  promptBlueTint: "#EFF6FF",
  promptBlueBorder: "#BFDBFE",
  gold: "#EAB308",
  goldTint: "#FEF9C3",
  danger: "#DC2626",
  dangerTint: "#FEE2E2",
} as const;

export const SHADOWS = {
  card: "0 1px 2px rgba(21, 21, 19, 0.04), 0 6px 20px rgba(21, 21, 19, 0.04)",
  cardElevated: "0 10px 30px rgba(21, 21, 19, 0.09), 0 1px 3px rgba(21, 21, 19, 0.06)",
  modal: "0 32px 96px rgba(0, 0, 0, 0.65), 0 0 0 1px rgba(148, 163, 184, 0.22)",
  dropdown: "0 16px 38px rgba(21, 21, 19, 0.14), 0 2px 6px rgba(21, 21, 19, 0.06)",
  toast: "0 18px 44px rgba(15, 23, 42, 0.28)",
} as const;

export const FONT_FAMILY =
  '"Noto Sans SC", "Inter", "HarmonyOS Sans SC", "Microsoft YaHei", "Segoe UI", sans-serif';

export const MONO_FAMILY =
  '"JetBrains Mono", "Consolas", "Segoe UI", monospace';
