"use client";

import { useEffect, useState } from "react";
import {
  THEME_STORAGE_KEY,
  getNextTheme,
  resolveInitialTheme,
  type ThemeMode,
} from "@/lib/theme";

function applyThemeToDocument(theme: ThemeMode) {
  const root = document.documentElement;
  if (theme === "dark") {
    root.classList.add("dark");
    root.classList.remove("light");
    root.style.colorScheme = "dark";
  } else {
    root.classList.remove("dark");
    root.classList.add("light");
    root.style.colorScheme = "light";
  }
}

export function ThemeToggle() {
  const [theme, setTheme] = useState<ThemeMode>("light");
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    let stored: string | null = null;
    try {
      stored = window.localStorage.getItem(THEME_STORAGE_KEY);
    } catch {
      stored = null;
    }
    const systemPrefersDark =
      typeof window !== "undefined" &&
      window.matchMedia &&
      window.matchMedia("(prefers-color-scheme: dark)").matches;

    const initial = resolveInitialTheme(stored, systemPrefersDark);
    setTheme(initial);
    applyThemeToDocument(initial);
    setMounted(true);
  }, []);

  const handleToggle = () => {
    const next = getNextTheme(theme);
    setTheme(next);
    applyThemeToDocument(next);
    try {
      window.localStorage.setItem(THEME_STORAGE_KEY, next);
    } catch {
      // ignore storage errors in restricted contexts
    }
  };

  const isDark = theme === "dark";

  return (
    <button
      type="button"
      role="switch"
      aria-checked={isDark}
      aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
      title={isDark ? "Switch to light mode" : "Switch to dark mode"}
      onClick={handleToggle}
      data-theme={theme}
      data-ready={mounted ? "true" : "false"}
      className="group relative inline-flex h-[44px] w-[112px] shrink-0 cursor-pointer items-center rounded-full border-0 bg-transparent p-0 focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-[var(--diamond)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--mc-card)] active:scale-[0.97] transition-transform duration-150"
      style={{
        boxShadow: isDark
          ? "0 6px 14px -4px rgba(3, 22, 68, 0.55), 0 2px 6px rgba(10, 88, 214, 0.35)"
          : "0 6px 14px -4px rgba(242, 140, 0, 0.45), 0 2px 6px rgba(255, 190, 20, 0.3)",
      }}
    >
      {/* Full-bleed glossy pill scene */}
      <svg
        viewBox="0 0 112 44"
        width="112"
        height="44"
        className="pointer-events-none block h-full w-full overflow-visible rounded-full"
        aria-hidden="true"
      >
        <defs>
          <clipPath id="tg-track-clip">
            <rect x="2.5" y="2.5" width="107" height="39" rx="19.5" />
          </clipPath>

          {/* Day gradients */}
          <linearGradient id="tg-day-rim" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#ffe42b" />
            <stop offset="50%" stopColor="#ffae00" />
            <stop offset="100%" stopColor="#f07e00" />
          </linearGradient>
          <linearGradient id="tg-day-sky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#ffea38" />
            <stop offset="58%" stopColor="#ffd119" />
            <stop offset="100%" stopColor="#ff9e00" />
          </linearGradient>
          <radialGradient id="tg-sun-glow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#ffffff" stopOpacity="1" />
            <stop offset="42%" stopColor="#fffde0" stopOpacity="0.92" />
            <stop offset="70%" stopColor="#ffe852" stopOpacity="0.4" />
            <stop offset="100%" stopColor="#ffd000" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="tg-day-mtn-back" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#ffb308" />
            <stop offset="100%" stopColor="#ff8800" />
          </linearGradient>
          <linearGradient id="tg-day-mtn-front" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#ff8f00" />
            <stop offset="100%" stopColor="#ee6b00" />
          </linearGradient>

          {/* Night gradients */}
          <linearGradient id="tg-night-rim" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#0a5be6" />
            <stop offset="35%" stopColor="#042973" />
            <stop offset="75%" stopColor="#021b54" />
            <stop offset="100%" stopColor="#0c6ee8" />
          </linearGradient>
          <linearGradient id="tg-night-sky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#022161" />
            <stop offset="55%" stopColor="#053387" />
            <stop offset="100%" stopColor="#0a4fb8" />
          </linearGradient>
          <linearGradient id="tg-night-mtn-back" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#1e8eff" />
            <stop offset="100%" stopColor="#0b55c7" />
          </linearGradient>
          <linearGradient id="tg-night-mtn-mid" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#187ff5" />
            <stop offset="100%" stopColor="#0842a3" />
          </linearGradient>
          <linearGradient id="tg-night-mtn-front" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#04276e" />
            <stop offset="100%" stopColor="#021742" />
          </linearGradient>
          <filter id="tg-moon-glow" x="-60%" y="-60%" width="220%" height="220%">
            <feGaussianBlur stdDeviation="2.2" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>

          {/* White rim sheen */}
          <linearGradient id="tg-glass-top" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#ffffff" stopOpacity="0.82" />
            <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="tg-glass-bottom" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#ffffff" stopOpacity="0" />
            <stop offset="100%" stopColor="#ffffff" stopOpacity="0.45" />
          </linearGradient>
        </defs>

        {/* Outer metallic/glass bezel */}
        <rect
          x="0"
          y="0"
          width="112"
          height="44"
          rx="22"
          fill="url(#tg-day-rim)"
          style={{
            opacity: isDark ? 0 : 1,
            transition: "opacity 220ms cubic-bezier(0.16, 1, 0.3, 1)",
          }}
        />
        <rect
          x="0"
          y="0"
          width="112"
          height="44"
          rx="22"
          fill="url(#tg-night-rim)"
          style={{
            opacity: isDark ? 1 : 0,
            transition: "opacity 220ms cubic-bezier(0.16, 1, 0.3, 1)",
          }}
        />

        {/* Inner clipped track scenes */}
        <g clipPath="url(#tg-track-clip)">
          {/* DAY SCENE */}
          <g
            style={{
              opacity: isDark ? 0 : 1,
              transform: isDark ? "translateY(4px)" : "translateY(0px)",
              transition:
                "opacity 220ms cubic-bezier(0.16, 1, 0.3, 1), transform 260ms cubic-bezier(0.16, 1, 0.3, 1)",
            }}
          >
            <rect x="0" y="0" width="112" height="44" fill="url(#tg-day-sky)" />
            {/* Sun ambient halo */}
            <circle cx="24" cy="18" r="18" fill="url(#tg-sun-glow)" />
            {/* Crisp sun disc */}
            <circle cx="24" cy="17.5" r="9.2" fill="#ffffff" />

            {/* Back sunlit mountain ridge */}
            <path
              d="M -2 43 L 16 28 Q 22 25 28 29 L 44 19.5 Q 48 17 52 20 L 72 34 L 90 27 L 114 43 Z"
              fill="url(#tg-day-mtn-back)"
            />
            {/* Front left deeper amber ridge */}
            <path
              d="M -2 44 L 8 34 Q 12 31 16 34 L 28 40 L 42 35 Q 46 33 50 36 L 64 44 Z"
              fill="url(#tg-day-mtn-front)"
            />
            {/* Lower amber horizon curve */}
            <path
              d="M -2 38 Q 56 45 114 38 L 114 44 L -2 44 Z"
              fill="#f27a00"
              opacity="0.65"
            />
            {/* Left glossy glass arc */}
            <path
              d="M 7 22 A 16.5 16.5 0 0 1 24 5.5"
              fill="none"
              stroke="#ffffff"
              strokeWidth="2.4"
              strokeLinecap="round"
              opacity="0.88"
            />
          </g>

          {/* NIGHT SCENE */}
          <g
            style={{
              opacity: isDark ? 1 : 0,
              transform: isDark ? "translateY(0px)" : "translateY(-4px)",
              transition:
                "opacity 220ms cubic-bezier(0.16, 1, 0.3, 1), transform 260ms cubic-bezier(0.16, 1, 0.3, 1)",
            }}
          >
            <rect x="0" y="0" width="112" height="44" fill="url(#tg-night-sky)" />

            {/* Twinkling 4-point diamond stars & specks */}
            <g fill="#ffffff">
              <path d="M51 8 L51.7 10.2 L53.9 10.9 L51.7 11.6 L51 13.8 L50.3 11.6 L48.1 10.9 L50.3 10.2 Z" opacity="0.95" />
              <path d="M62 5.2 L62.5 6.8 L64.1 7.3 L62.5 7.8 L62 9.4 L61.5 7.8 L59.9 7.3 L61.5 6.8 Z" opacity="0.9" />
              <path d="M77.5 12 L78 13.3 L79.3 13.8 L78 14.3 L77.5 15.6 L77 14.3 L75.7 13.8 L77 13.3 Z" opacity="0.82" />
              <path d="M100 18.5 L100.6 20 L102.1 20.6 L100.6 21.2 L100 22.7 L99.4 21.2 L97.9 20.6 L99.4 20 Z" opacity="0.95" />
              <circle cx="57" cy="18.5" r="0.85" opacity="0.85" />
              <circle cx="46" cy="19.5" r="0.7" opacity="0.72" />
              <circle cx="69" cy="13.5" r="0.8" opacity="0.9" />
              <circle cx="72" cy="21" r="0.65" opacity="0.7" />
              <circle cx="96.5" cy="9.5" r="0.75" opacity="0.85" />
              <circle cx="65" cy="26" r="0.6" opacity="0.55" />
            </g>

            {/* Glowing crescent moon */}
            <g filter="url(#tg-moon-glow)">
              <path
                d="M 88.2 7.2 A 9.6 9.6 0 1 1 78.2 22.8 A 7.8 7.8 0 0 0 88.2 7.2 Z"
                fill="#ffffff"
              />
            </g>

            {/* Layered cool night mountains */}
            <path
              d="M 28 43 L 45 26 Q 48 23.5 51.5 26 L 62 34 L 74 27 Q 77.5 25 81 27.5 L 94 37 L 114 29 L 114 44 L 28 44 Z"
              fill="url(#tg-night-mtn-back)"
            />
            <path
              d="M 18 44 L 38 29 Q 42 26 46 29.5 L 58 38 L 69 32 Q 73 30 76.5 33 L 92 44 Z"
              fill="url(#tg-night-mtn-mid)"
              opacity="0.92"
            />
            <path
              d="M -2 44 L 18 33 L 36 42 L 72 42 L 88 36 Q 92 34.5 96 36.5 L 114 44 Z"
              fill="url(#tg-night-mtn-front)"
            />
            {/* Cyan lower edge glint */}
            <path
              d="M 16 40.2 Q 56 43 96 40.2"
              fill="none"
              stroke="#5bc3ff"
              strokeWidth="1.2"
              strokeLinecap="round"
              opacity="0.55"
            />
          </g>

          {/* Subtle glass top & bottom specular arcs */}
          <path
            d="M 19 3.6 L 93 3.6"
            stroke="url(#tg-glass-top)"
            strokeWidth="1.4"
            strokeLinecap="round"
          />
          <path
            d="M 22 40.5 L 90 40.5"
            stroke="url(#tg-glass-bottom)"
            strokeWidth="1.3"
            strokeLinecap="round"
          />
        </g>

        {/* Crisp inset rim stroke */}
        <rect
          x="1.5"
          y="1.5"
          width="109"
          height="41"
          rx="20.5"
          fill="none"
          stroke={isDark ? "#40a9ff" : "#fff5a8"}
          strokeWidth="0.9"
          opacity={isDark ? 0.55 : 0.72}
          style={{ transition: "stroke 220ms ease, opacity 220ms ease" }}
        />
      </svg>

      {/* Tactile sliding pure-white 3D circular knob */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute left-[4px] top-[4px] h-[36px] w-[36px] rounded-full"
        style={{
          transform: isDark ? "translateX(0px)" : "translateX(68px)",
          transition: "transform 260ms cubic-bezier(0.16, 1, 0.3, 1), box-shadow 220ms ease",
          background:
            "radial-gradient(circle at 32% 28%, #ffffff 0%, #fbfdff 68%, #e9eef5 100%)",
          boxShadow: isDark
            ? "inset 0 -2px 4px rgba(10, 42, 102, 0.18), inset 0 2px 3px #ffffff, 0 3px 8px rgba(1, 12, 42, 0.48), 0 0 0 1.5px rgba(215, 232, 255, 0.9)"
            : "inset 0 -2px 4px rgba(190, 125, 18, 0.16), inset 0 2px 3px #ffffff, 0 3px 8px rgba(168, 84, 0, 0.36), 0 0 0 1.5px rgba(255, 250, 235, 0.95)",
        }}
      >
        <span
          className="absolute inset-[2px] rounded-full"
          style={{
            border: isDark
              ? "1px solid rgba(198, 218, 245, 0.65)"
              : "1px solid rgba(235, 224, 200, 0.7)",
          }}
        />
      </span>
    </button>
  );
}
