"use client";

import type { SVGProps } from "react";

export function GlossyOrbIcon({
  variant,
}: {
  variant: "green" | "cyan" | "blue";
}) {
  const palette = {
    green: {
      top: "#a8ff98",
      mid: "#27df4b",
      bot: "#059626",
      ring: "#d8ffe0",
      glow: "rgba(39, 223, 75, 0.5)",
    },
    cyan: {
      top: "#c4fbff",
      mid: "#18d4f5",
      bot: "#0582c9",
      ring: "#e0fcff",
      glow: "rgba(24, 212, 245, 0.5)",
    },
    blue: {
      top: "#c8f2ff",
      mid: "#25b8ff",
      bot: "#0d5ce8",
      ring: "#e4f8ff",
      glow: "rgba(37, 184, 255, 0.55)",
    },
  }[variant];

  const id = `orb-${variant}`;
  return (
    <svg viewBox="0 0 32 32" width="28" height="28" aria-hidden="true">
      <defs>
        <radialGradient id={id} cx="38%" cy="32%" r="65%">
          <stop offset="0%" stopColor={palette.top} />
          <stop offset="48%" stopColor={palette.mid} />
          <stop offset="100%" stopColor={palette.bot} />
        </radialGradient>
      </defs>
      <circle
        cx="16"
        cy="16"
        r="12.5"
        fill={`url(#${id})`}
        stroke={palette.ring}
        strokeWidth="2.4"
        style={{ filter: `drop-shadow(0 0 5px ${palette.glow})` }}
      />
      <ellipse
        cx="12.5"
        cy="11"
        rx="4.8"
        ry="2.6"
        transform="rotate(-28 12.5 11)"
        fill="#ffffff"
        opacity="0.78"
      />
    </svg>
  );
}

export function GoldenCubeIcon() {
  return (
    <svg viewBox="0 0 32 32" width="28" height="28" aria-hidden="true">
      <defs>
        <linearGradient id="gc-top" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#fff088" />
          <stop offset="100%" stopColor="#ffb703" />
        </linearGradient>
        <linearGradient id="gc-left" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#ffca28" />
          <stop offset="100%" stopColor="#ef8300" />
        </linearGradient>
        <linearGradient id="gc-right" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#ff9f00" />
          <stop offset="100%" stopColor="#d95f00" />
        </linearGradient>
      </defs>
      <g style={{ filter: "drop-shadow(0 2px 5px rgba(255,152,0,0.5))" }}>
        <polygon points="16,4 27,10.2 16,16.5 5,10.2" fill="url(#gc-top)" />
        <polygon points="5,10.2 16,16.5 16,28 5,21.6" fill="url(#gc-left)" />
        <polygon points="27,10.2 16,16.5 16,28 27,21.6" fill="url(#gc-right)" />
        <path
          d="M16 4L27 10.2L27 21.6L16 28L5 21.6L5 10.2Z"
          fill="none"
          stroke="#fff6c4"
          strokeWidth="1.2"
          strokeLinejoin="round"
        />
      </g>
    </svg>
  );
}

export function PinkOctagonIcon() {
  return (
    <svg viewBox="0 0 32 32" width="28" height="28" aria-hidden="true">
      <defs>
        <linearGradient id="po-grad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#ff9ee0" />
          <stop offset="48%" stopColor="#f5299a" />
          <stop offset="100%" stopColor="#b00868" />
        </linearGradient>
      </defs>
      <polygon
        points="11,4 21,4 28,11 28,21 21,28 11,28 4,21 4,11"
        fill="url(#po-grad)"
        stroke="#ffe0f4"
        strokeWidth="1.8"
        strokeLinejoin="round"
        style={{ filter: "drop-shadow(0 2px 6px rgba(255,41,158,0.55))" }}
      />
      <rect x="12" y="12" width="8" height="8" rx="1.2" fill="#ffe6f6" />
    </svg>
  );
}

export function PixelPyramidIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 28 28" width="24" height="24" fill="currentColor" aria-hidden="true" {...props}>
      <rect x="11" y="4" width="6" height="6" rx="1.2" />
      <rect x="7" y="11" width="6" height="6" rx="1.2" />
      <rect x="15" y="11" width="6" height="6" rx="1.2" />
      <rect x="3" y="18" width="6" height="6" rx="1.2" />
      <rect x="11" y="18" width="6" height="6" rx="1.2" />
      <rect x="19" y="18" width="6" height="6" rx="1.2" />
    </svg>
  );
}

export function WireframeCubeIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 48 48"
      width="40"
      height="40"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <polygon
        points="24,5 41,14.5 24,24 7,14.5"
        fill="rgba(130, 232, 255, 0.34)"
      />
      <polygon
        points="7,14.5 24,24 24,43 7,33.5"
        fill="rgba(30, 140, 255, 0.28)"
      />
      <polygon
        points="41,14.5 24,24 24,43 41,33.5"
        fill="rgba(14, 90, 224, 0.38)"
      />
      <polygon
        points="24,5 41,14.5 41,33.5 24,43 7,33.5 7,14.5"
        fill="none"
        stroke="rgba(255,255,255,0.95)"
        strokeWidth="2.3"
        strokeLinejoin="round"
      />
      <path
        d="M7 14.5L24 24L41 14.5M24 24V43"
        stroke="rgba(255,255,255,0.92)"
        strokeWidth="2.1"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function ClockBadgeIcon() {
  return (
    <svg viewBox="0 0 32 32" width="26" height="26" aria-hidden="true">
      <defs>
        <radialGradient id="cb-orb" cx="35%" cy="28%" r="72%">
          <stop offset="0%" stopColor="#d9b3ff" />
          <stop offset="48%" stopColor="#7c4dff" />
          <stop offset="100%" stopColor="#451cc9" />
        </radialGradient>
      </defs>
      <circle
        cx="16"
        cy="16"
        r="13"
        fill="url(#cb-orb)"
        stroke="#f3e8ff"
        strokeWidth="2"
      />
      <circle
        cx="16"
        cy="16"
        r="8.4"
        fill="none"
        stroke="#ffffff"
        strokeWidth="2"
      />
      <path
        d="M16 11V16.2L19.6 18.4"
        fill="none"
        stroke="#ffffff"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function LayersBadgeIcon() {
  return (
    <svg viewBox="0 0 32 32" width="26" height="26" aria-hidden="true">
      <defs>
        <radialGradient id="lb-orb" cx="35%" cy="28%" r="72%">
          <stop offset="0%" stopColor="#b0ffa8" />
          <stop offset="50%" stopColor="#26d658" />
          <stop offset="100%" stopColor="#078f32" />
        </radialGradient>
      </defs>
      <circle
        cx="16"
        cy="16"
        r="13"
        fill="url(#lb-orb)"
        stroke="#e2ffe5"
        strokeWidth="2"
      />
      <polygon
        points="16,9 23.5,12.8 16,16.5 8.5,12.8"
        fill="#ffffff"
        opacity="0.96"
      />
      <path
        d="M8.5 16.5L16 20.2L23.5 16.5"
        fill="none"
        stroke="#ffffff"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M8.5 20L16 23.6L23.5 20"
        fill="none"
        stroke="#e6ffea"
        strokeWidth="1.9"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function RotateBadgeIcon() {
  return (
    <svg viewBox="0 0 32 32" width="26" height="26" aria-hidden="true">
      <defs>
        <radialGradient id="rb-orb" cx="35%" cy="28%" r="72%">
          <stop offset="0%" stopColor="#bff5ff" />
          <stop offset="48%" stopColor="#12aeff" />
          <stop offset="100%" stopColor="#0856d6" />
        </radialGradient>
      </defs>
      <circle
        cx="16"
        cy="16"
        r="13"
        fill="url(#rb-orb)"
        stroke="#e0f9ff"
        strokeWidth="2"
      />
      <path
        d="M21.8 13.6A6.4 6.4 0 1 0 21.4 19.4"
        fill="none"
        stroke="#ffffff"
        strokeWidth="2.3"
        strokeLinecap="round"
      />
      <path
        d="M19.2 13.7H22.6V10.3"
        fill="none"
        stroke="#ffffff"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function ScaleExpandBadgeIcon() {
  return (
    <svg viewBox="0 0 32 32" width="26" height="26" aria-hidden="true">
      <defs>
        <radialGradient id="sb-orb" cx="35%" cy="28%" r="72%">
          <stop offset="0%" stopColor="#fff09a" />
          <stop offset="50%" stopColor="#ffaa14" />
          <stop offset="100%" stopColor="#e06500" />
        </radialGradient>
      </defs>
      <circle
        cx="16"
        cy="16"
        r="13"
        fill="url(#sb-orb)"
        stroke="#fff3cc"
        strokeWidth="2"
      />
      <path
        d="M11.2 20.8L20.8 11.2M16.2 11.2H20.8V15.8M15.8 20.8H11.2V16.2"
        fill="none"
        stroke="#ffffff"
        strokeWidth="2.3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function LandscapeUploadIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 64 50"
      width="58"
      height="46"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <rect
        x="3"
        y="3"
        width="58"
        height="44"
        rx="9"
        fill="rgba(255,255,255,0.92)"
        stroke="#d8ecff"
        strokeWidth="2.2"
      />
      <circle cx="20" cy="17" r="5" fill="#4f96ff" />
      <path
        d="M8 39L22.5 23.5L33 34L42 24.5L56 39V40C56 42.2 54.2 44 52 44H12C9.8 44 8 42.2 8 40V39Z"
        fill="url(#lu-mtn)"
      />
      <defs>
        <linearGradient id="lu-mtn" x1="8" y1="23" x2="56" y2="44" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#6eb4ff" />
          <stop offset="55%" stopColor="#4272f5" />
          <stop offset="100%" stopColor="#8b63ff" />
        </linearGradient>
      </defs>
    </svg>
  );
}

export function MinecraftGrassBlockIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 40 40"
      width="32"
      height="32"
      className={className}
      aria-hidden="true"
      style={{ filter: "drop-shadow(0 2px 3px rgba(15, 23, 42, 0.3))" }}
    >
      {/* Top grassy diamond */}
      <polygon points="20,4 35,12 20,20 5,12" fill="#5bd43b" />
      <polygon points="20,4 27,7.7 20,11.5 13,7.7" fill="#77eb4d" />
      <polygon points="10,12 16,8.8 22,12 16,15.2" fill="#4cb830" />
      <polygon points="22,14 29,10.2 33,12.3 26,16.1" fill="#6ee048" />
      <polygon points="16,16.2 21,13.5 25,15.8 20,18.5" fill="#45a82a" />

      {/* Left dirt face */}
      <polygon points="5,12 20,20 20,36 5,28" fill="#8b5a34" />
      <polygon points="8,19 12,21.1 12,24.8 8,22.7" fill="#724626" />
      <polygon points="14,24 18,26.1 18,30.5 14,28.4" fill="#9c6941" />
      <polygon points="6.5,24.8 10.5,26.9 10.5,30.6 6.5,28.5" fill="#673e20" />
      <polygon points="12.5,29 16,30.9 16,33.6 12.5,31.7" fill="#744726" />
      {/* Left grass overhang lip */}
      <path
        d="M5 12L20 20V24.5L17 22.9V24.2L14 22.6V20.5L11 18.9V21.2L8 19.6V17.4L5 15.8Z"
        fill="#44b52c"
      />

      {/* Right shaded dirt face */}
      <polygon points="35,12 20,20 20,36 35,28" fill="#694123" />
      <polygon points="23,23 27,20.9 27,24.6 23,26.7" fill="#523118" />
      <polygon points="29,20 33,17.9 33,22 29,24.1" fill="#7d4f2c" />
      <polygon points="22,29 26,26.9 26,31 22,33.1" fill="#784b29" />
      <polygon points="28.5,26.5 32.5,24.4 32.5,28.2 28.5,30.3" fill="#4c2c15" />
      {/* Right shaded grass overhang lip */}
      <path
        d="M35 12L20 20V24.5L23 22.9V21.2L26 19.6V22L29 20.4V18.3L32 16.7V18.8L35 17.2Z"
        fill="#318c1e"
      />

      {/* Crisp pixel outline edge highlights */}
      <path
        d="M20 4L35 12V28L20 36L5 28V12Z"
        fill="none"
        stroke="rgba(30, 50, 15, 0.35)"
        strokeWidth="0.9"
        strokeLinejoin="round"
      />
      <path
        d="M5 12L20 20L35 12"
        fill="none"
        stroke="rgba(255, 255, 255, 0.25)"
        strokeWidth="0.8"
      />
    </svg>
  );
}

export function CloudUploadHeroIcon() {
  return (
    <svg viewBox="0 0 160 112" width="136" height="96" aria-hidden="true">
      <defs>
        <linearGradient id="cu-cloud" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#ffffff" />
          <stop offset="72%" stopColor="#eef7ff" />
          <stop offset="100%" stopColor="#cce4ff" />
        </linearGradient>
        <linearGradient id="cu-arrow" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#58f2ff" />
          <stop offset="52%" stopColor="#1ca0ff" />
          <stop offset="100%" stopColor="#145ce8" />
        </linearGradient>
        <linearGradient id="cu-ring" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#54f2d8" stopOpacity="0.95" />
          <stop offset="50%" stopColor="#5cc8ff" stopOpacity="0.85" />
          <stop offset="100%" stopColor="#c578ff" stopOpacity="0.9" />
        </linearGradient>
      </defs>

      {/* Subtle cloud shadow */}
      <ellipse cx="80" cy="96" rx="44" ry="7" fill="#0d2a8c" opacity="0.22" />

      {/* Back sparkles */}
      <path
        d="M27 25L29.2 31.8L36 34L29.2 36.2L27 43L24.8 36.2L18 34L24.8 31.8Z"
        fill="#ffffff"
        opacity="0.95"
      />
      <path
        d="M126 52L127.6 56.8L132.4 58.4L127.6 60L126 64.8L124.4 60L119.6 58.4L124.4 56.8Z"
        fill="#e8f9ff"
        opacity="0.9"
      />

      {/* Orbital glow arc behind */}
      <path
        d="M36 52C38 28 112 18 124 44"
        fill="none"
        stroke="url(#cu-ring)"
        strokeWidth="3.2"
        strokeLinecap="round"
        opacity="0.7"
      />

      {/* Glossy cloud body */}
      <path
        d="M46 84H115C128 84 137 74 137 62C137 51 129 42 118 40C115 24 101 13 84 13C66 13 51 26 49 44C35 45 24 54 24 65C24 76 34 84 46 84Z"
        fill="url(#cu-cloud)"
        stroke="#0f3e9e"
        strokeWidth="4.2"
        strokeLinejoin="round"
        style={{ filter: "drop-shadow(0 8px 16px rgba(14, 48, 152, 0.28))" }}
      />

      {/* Front orbital ribbon sweep */}
      <path
        d="M20 62C36 90 124 90 140 54"
        fill="none"
        stroke="url(#cu-ring)"
        strokeWidth="3.6"
        strokeLinecap="round"
      />

      {/* Chunky upward glossy arrow */}
      <path
        d="M80 35L103 60H89V89C89 92.3 86.3 95 83 95H77C73.7 95 71 92.3 71 89V60H57L80 35Z"
        fill="url(#cu-arrow)"
        stroke="#0d3491"
        strokeWidth="3.8"
        strokeLinejoin="round"
      />
      {/* Arrow top sheen */}
      <path
        d="M80 41L94 56H83"
        fill="none"
        stroke="#ffffff"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
        opacity="0.72"
      />
    </svg>
  );
}

export function RefreshBadgeIcon() {
  return (
    <span
      className="relative inline-flex h-[34px] w-[34px] shrink-0 items-center justify-center rounded-full"
      style={{
        background:
          "radial-gradient(circle at 35% 30%, #44f0ff 0%, #0d79ff 52%, #002ca8 100%)",
        border: "2px solid #ffffff",
        boxShadow:
          "0 0 0 1.5px rgba(24, 156, 255, 0.7), 0 0 10px rgba(0, 184, 255, 0.65), inset 0 2px 3px rgba(255,255,255,0.65)",
      }}
      aria-hidden="true"
    >
      <svg viewBox="0 0 24 24" width="20" height="20" fill="none">
        <path
          d="M19.2 10.5A7.5 7.5 0 0 0 6.5 6.8L4.8 8.5M4.8 4.6V8.6H8.8"
          stroke="#ffffff"
          strokeWidth="2.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M4.8 13.5A7.5 7.5 0 0 0 17.5 17.2L19.2 15.5M19.2 19.4V15.4H15.2"
          stroke="#ffffff"
          strokeWidth="2.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </span>
  );
}

export function SparklePairIcon() {
  return (
    <svg viewBox="0 0 20 20" width="16" height="16" fill="#00b4ff" aria-hidden="true">
      <path d="M12.5 2L13.7 6.1L17.8 7.3L13.7 8.5L12.5 12.6L11.3 8.5L7.2 7.3L11.3 6.1Z" />
      <path d="M5.5 11.2L6.3 13.7L8.8 14.5L6.3 15.3L5.5 17.8L4.7 15.3L2.2 14.5L4.7 13.7Z" opacity="0.82" />
    </svg>
  );
}
