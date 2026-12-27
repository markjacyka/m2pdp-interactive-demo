import React from "react";

export interface M2PDPLogoProps {
  size?: number;
  variant?: "light" | "dark";
  glow?: boolean;
  progress?: number;
}

/**
 * Precision vector molecular brand mark for M2PDP ("材美工巧").
 * - variant="light": luminous white/ice mark on dark obsidian backgrounds (outro, dark badge)
 * - variant="dark": crisp obsidian ink mark on light warm-stone gallery surfaces
 */
export const M2PDPLogo: React.FC<M2PDPLogoProps> = ({
  size = 40,
  variant = "light",
  glow = false,
  progress = 1,
}) => {
  const clamped = Math.max(0, Math.min(1, progress));
  const scale = 0.78 + 0.22 * clamped;
  const isLight = variant === "light";

  const gradId = `m2pdp-logo-grad-${variant}`;
  const accentId = `m2pdp-logo-accent-${variant}`;
  const hollowFill = isLight ? "#090C14" : "#F8F7F3";

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 200 200"
      fill="none"
      style={{
        display: "block",
        transform: `scale(${scale})`,
        filter:
          glow && isLight
            ? "drop-shadow(0 0 18px rgba(56, 189, 248, 0.42)) drop-shadow(0 0 42px rgba(234, 179, 8, 0.16))"
            : undefined,
      }}
    >
      <defs>
        <linearGradient
          id={gradId}
          x1="24"
          y1="24"
          x2="176"
          y2="176"
          gradientUnits="userSpaceOnUse"
        >
          {isLight ? (
            <>
              <stop offset="0%" stopColor="#FFFFFF" />
              <stop offset="60%" stopColor="#E2E8F0" />
              <stop offset="100%" stopColor="#BAE6FD" />
            </>
          ) : (
            <>
              <stop offset="0%" stopColor="#151513" />
              <stop offset="100%" stopColor="#3B3934" />
            </>
          )}
        </linearGradient>
        <linearGradient
          id={accentId}
          x1="30"
          y1="160"
          x2="170"
          y2="40"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0%" stopColor="#22D3EE" />
          <stop offset="100%" stopColor="#34D399" />
        </linearGradient>
      </defs>

      {/* Molecular connecting bridges & central fusion core */}
      <g opacity={clamped}>
        <path
          d="M 64 56 Q 96 92 144 62"
          stroke={`url(#${gradId})`}
          strokeWidth="15"
          strokeLinecap="round"
        />
        <path
          d="M 56 138 Q 98 104 148 142"
          stroke={`url(#${gradId})`}
          strokeWidth="15"
          strokeLinecap="round"
        />
        <circle cx="99" cy="100" r="18" fill={`url(#${gradId})`} />
        <line
          x1="64"
          y1="57"
          x2="99"
          y2="100"
          stroke={`url(#${gradId})`}
          strokeWidth="17"
          strokeLinecap="round"
        />
        <line
          x1="146"
          y1="60"
          x2="99"
          y2="100"
          stroke={`url(#${gradId})`}
          strokeWidth="14"
          strokeLinecap="round"
        />
        <line
          x1="56"
          y1="139"
          x2="99"
          y2="100"
          stroke={`url(#${gradId})`}
          strokeWidth="15"
          strokeLinecap="round"
        />
        <line
          x1="149"
          y1="143"
          x2="99"
          y2="100"
          stroke={`url(#${gradId})`}
          strokeWidth="16"
          strokeLinecap="round"
        />
      </g>

      {/* Top-Left Solid Node */}
      <circle cx="58" cy="52" r={21 * clamped} fill={`url(#${gradId})`} />

      {/* Bottom-Right Solid Node */}
      <circle cx="152" cy="146" r={20 * clamped} fill={`url(#${gradId})`} />

      {/* Top-Right Hollow Ring Node (matches intro iris origin ring) */}
      <circle
        cx="150"
        cy="56"
        r={17 * clamped}
        fill={hollowFill}
        stroke={`url(#${gradId})`}
        strokeWidth="8.5"
      />

      {/* Bottom-Left Large Hollow Ring Node */}
      <circle
        cx="52"
        cy="144"
        r={24 * clamped}
        fill={hollowFill}
        stroke={`url(#${gradId})`}
        strokeWidth="9.5"
      />

      {/* Micro Accent Core */}
      <circle
        cx="52"
        cy="144"
        r={5.5 * clamped}
        fill={`url(#${accentId})`}
        opacity={0.9 * clamped}
      />
    </svg>
  );
};
