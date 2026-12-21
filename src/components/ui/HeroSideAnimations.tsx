"use client";

import { useEffect } from "react";
import {
  motion,
  useMotionValue,
  useSpring,
  useTransform,
  useReducedMotion,
} from "framer-motion";

/**
 * Award-level animated SVG vector wings flanking the Hero section.
 * Strictly sits behind hero text (z-[1], pointer-events-none).
 * Uses pure GPU-composited transforms + SVG stroke animations for 60fps performance.
 */
export default function HeroSideAnimations() {
  const prefersReduced = useReducedMotion();

  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);

  const smoothX = useSpring(pointerX, { stiffness: 60, damping: 24, mass: 0.9 });
  const smoothY = useSpring(pointerY, { stiffness: 60, damping: 24, mass: 0.9 });

  // Subtle counter-parallax for depth between left/right layers
  const leftX = useTransform(smoothX, [-1, 1], [-18, 18]);
  const leftY = useTransform(smoothY, [-1, 1], [-14, 14]);
  const rightX = useTransform(smoothX, [-1, 1], [18, -18]);
  const rightY = useTransform(smoothY, [-1, 1], [14, -14]);

  useEffect(() => {
    if (prefersReduced) return;
    const isDesktop = window.innerWidth >= 1024 && !("ontouchstart" in window);
    if (!isDesktop) return;

    const handleMove = (e: MouseEvent) => {
      const nx = (e.clientX / window.innerWidth - 0.5) * 2;
      const ny = (e.clientY / window.innerHeight - 0.5) * 2;
      pointerX.set(nx);
      pointerY.set(ny);
    };

    window.addEventListener("mousemove", handleMove, { passive: true });
    return () => window.removeEventListener("mousemove", handleMove);
  }, [pointerX, pointerY, prefersReduced]);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none select-none absolute inset-0 z-[1] overflow-hidden"
    >
      {/* ══════════════════════════════════════════════
          LEFT WING — Engineering / Code / Orbital Core
      ══════════════════════════════════════════════ */}
      <motion.div
        style={{
          x: prefersReduced ? 0 : leftX,
          y: prefersReduced ? 0 : leftY,
          willChange: "transform",
        }}
        className="absolute -left-24 sm:-left-16 lg:-left-6 xl:left-4 top-[14%] sm:top-[16%] lg:top-[13%] w-[260px] sm:w-[330px] lg:w-[400px] xl:w-[470px] opacity-30 sm:opacity-45 lg:opacity-75 xl:opacity-90"
      >
        <svg
          viewBox="0 0 480 540"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full h-auto overflow-visible"
        >
          <defs>
            <linearGradient id="hero-left-arc" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#FD4F00" stopOpacity="0.95" />
              <stop offset="55%" stopColor="#ff8a4c" stopOpacity="0.45" />
              <stop offset="100%" stopColor="#6C24FA" stopOpacity="0.05" />
            </linearGradient>
            <linearGradient id="hero-left-card" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#141928" stopOpacity="0.88" />
              <stop offset="100%" stopColor="#090D16" stopOpacity="0.55" />
            </linearGradient>
            <linearGradient id="hero-left-stroke" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#FD4F00" stopOpacity="0.6" />
              <stop offset="55%" stopColor="#ffffff" stopOpacity="0.16" />
              <stop offset="100%" stopColor="#6C24FA" stopOpacity="0.35" />
            </linearGradient>
            <linearGradient id="hero-pulse-orange" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#FD4F00" stopOpacity="0" />
              <stop offset="50%" stopColor="#FD4F00" stopOpacity="1" />
              <stop offset="100%" stopColor="#ffb380" stopOpacity="0" />
            </linearGradient>
            <radialGradient id="hero-left-glow" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#FD4F00" stopOpacity="0.28" />
              <stop offset="60%" stopColor="#6C24FA" stopOpacity="0.06" />
              <stop offset="100%" stopColor="#070C12" stopOpacity="0" />
            </radialGradient>
            <filter id="hero-soft-glow-l" x="-40%" y="-40%" width="180%" height="180%">
              <feGaussianBlur stdDeviation="3.5" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>

          {/* Soft ambient halo */}
          <circle cx="205" cy="270" r="205" fill="url(#hero-left-glow)" />

          {/* Subtle blueprint dot grid */}
          <g opacity="0.22">
            {[0, 1, 2, 3, 4].map((row) =>
              [0, 1, 2, 3].map((col) => (
                <circle
                  key={`ld-${row}-${col}`}
                  cx={46 + col * 36}
                  cy={82 + row * 36}
                  r="1.35"
                  fill="#ffffff"
                />
              ))
            )}
          </g>

          {/* Outer rotating orbital ring with dashes */}
          <motion.g
            style={{ transformOrigin: "205px 270px" }}
            animate={prefersReduced ? undefined : { rotate: 360 }}
            transition={{ duration: 48, repeat: Infinity, ease: "linear" }}
          >
            <circle
              cx="205"
              cy="270"
              r="182"
              stroke="url(#hero-left-arc)"
              strokeWidth="1.25"
              strokeDasharray="6 10"
              opacity="0.65"
            />
            <circle
              cx="205"
              cy="88"
              r="5"
              fill="#FD4F00"
              filter="url(#hero-soft-glow-l)"
            />
            <circle
              cx="387"
              cy="270"
              r="3.2"
              fill="#6C24FA"
              filter="url(#hero-soft-glow-l)"
            />
          </motion.g>

          {/* Inner counter-rotating precision ring */}
          <motion.g
            style={{ transformOrigin: "205px 270px" }}
            animate={prefersReduced ? undefined : { rotate: -360 }}
            transition={{ duration: 34, repeat: Infinity, ease: "linear" }}
          >
            <circle
              cx="205"
              cy="270"
              r="142"
              stroke="rgba(255,255,255,0.14)"
              strokeWidth="1"
              strokeDasharray="34 14 4 14"
            />
            <path
              d="M 105 170 A 142 142 0 0 1 255 137"
              stroke="#FD4F00"
              strokeWidth="2.4"
              strokeLinecap="round"
              filter="url(#hero-soft-glow-l)"
            />
            <circle cx="80" cy="338" r="3" fill="#ff925c" />
          </motion.g>

          {/* Curved neural circuit trace lines streaming energy */}
          <path
            d="M 10 420 C 90 420, 125 360, 178 320 C 228 282, 315 268, 435 280"
            stroke="rgba(253,79,0,0.18)"
            strokeWidth="1.25"
            strokeLinecap="round"
          />
          <motion.path
            d="M 10 420 C 90 420, 125 360, 178 320 C 228 282, 315 268, 435 280"
            stroke="url(#hero-pulse-orange)"
            strokeWidth="2.4"
            strokeLinecap="round"
            strokeDasharray="70 360"
            filter="url(#hero-soft-glow-l)"
            animate={prefersReduced ? undefined : { strokeDashoffset: [430, 0] }}
            transition={{ duration: 4.5, repeat: Infinity, ease: "linear" }}
          />

          <path
            d="M 30 135 C 125 110, 170 165, 250 185 C 320 202, 385 188, 450 160"
            stroke="rgba(108,36,250,0.22)"
            strokeWidth="1.1"
            strokeLinecap="round"
          />
          <motion.path
            d="M 30 135 C 125 110, 170 165, 250 185 C 320 202, 385 188, 450 160"
            stroke="#9b6bff"
            strokeWidth="2"
            strokeLinecap="round"
            strokeDasharray="55 345"
            filter="url(#hero-soft-glow-l)"
            animate={prefersReduced ? undefined : { strokeDashoffset: [400, 0] }}
            transition={{ duration: 5.8, repeat: Infinity, ease: "linear", delay: 0.9 }}
          />

          {/* Floating Dark Glass Wireframe Panel — Code Window (zero text) */}
          <motion.g
            animate={prefersReduced ? undefined : { y: [-7, 7, -7] }}
            transition={{ duration: 6.5, repeat: Infinity, ease: "easeInOut" }}
          >
            <g transform="translate(86, 178) rotate(-5)">
              {/* Shadow frame */}
              <rect
                x="6"
                y="10"
                width="206"
                height="136"
                rx="18"
                fill="rgba(0,0,0,0.45)"
              />
              {/* Main glass panel */}
              <rect
                x="0"
                y="0"
                width="206"
                height="136"
                rx="18"
                fill="url(#hero-left-card)"
                stroke="url(#hero-left-stroke)"
                strokeWidth="1.4"
              />
              {/* Header divider */}
              <line
                x1="0"
                y1="28"
                x2="206"
                y2="28"
                stroke="rgba(255,255,255,0.08)"
                strokeWidth="1"
              />
              {/* Window dots */}
              <circle cx="18" cy="14" r="3.2" fill="#FD4F00" opacity="0.9" />
              <circle cx="30" cy="14" r="3.2" fill="#ffae42" opacity="0.7" />
              <circle cx="42" cy="14" r="3.2" fill="#6C24FA" opacity="0.85" />
              {/* Top pill indicator */}
              <rect
                x="148"
                y="10"
                width="42"
                height="8"
                rx="4"
                fill="rgba(253,79,0,0.25)"
              />

              {/* Animated abstract syntax bars */}
              <motion.rect
                x="18"
                y="46"
                height="7"
                rx="3.5"
                fill="#FD4F00"
                opacity="0.85"
                animate={prefersReduced ? { width: 58 } : { width: [38, 64, 48, 58, 38] }}
                transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
              />
              <rect x="90" y="46" width="72" height="7" rx="3.5" fill="rgba(255,255,255,0.18)" />

              <rect x="30" y="64" width="44" height="7" rx="3.5" fill="#9b6bff" opacity="0.85" />
              <motion.rect
                x="82"
                y="64"
                height="7"
                rx="3.5"
                fill="rgba(255,255,255,0.3)"
                animate={prefersReduced ? { width: 88 } : { width: [60, 96, 74, 88, 60] }}
                transition={{ duration: 4.4, repeat: Infinity, ease: "easeInOut", delay: 0.4 }}
              />

              <rect x="30" y="82" width="108" height="7" rx="3.5" fill="rgba(255,255,255,0.14)" />
              <motion.rect
                x="146"
                y="82"
                width="36"
                height="7"
                rx="3.5"
                fill="#FD4F00"
                opacity="0.7"
                animate={prefersReduced ? undefined : { opacity: [0.35, 0.95, 0.35] }}
                transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
              />

              <rect x="18" y="100" width="52" height="7" rx="3.5" fill="rgba(108,36,250,0.6)" />
              <rect x="78" y="100" width="40" height="7" rx="3.5" fill="rgba(255,255,255,0.18)" />
              {/* Blinking caret bar */}
              <motion.rect
                x="126"
                y="98"
                width="3"
                height="11"
                rx="1.5"
                fill="#FD4F00"
                animate={prefersReduced ? undefined : { opacity: [1, 0, 1] }}
                transition={{ duration: 1.05, repeat: Infinity, ease: "linear" }}
              />
            </g>
          </motion.g>

          {/* Floating geometric mini badge — Bracket emblem */}
          <motion.g
            animate={prefersReduced ? undefined : { y: [6, -8, 6], rotate: [0, 3, 0] }}
            transition={{ duration: 7.4, repeat: Infinity, ease: "easeInOut" }}
            style={{ transformOrigin: "286px 142px" }}
          >
            <rect
              x="258"
              y="114"
              width="56"
              height="56"
              rx="16"
              fill="rgba(10,14,26,0.9)"
              stroke="rgba(253,79,0,0.55)"
              strokeWidth="1.4"
            />
            <path
              d="M 278 134 L 270 142 L 278 150 M 294 134 L 302 142 L 294 150 M 289 131 L 283 153"
              stroke="#FD4F00"
              strokeWidth="2.4"
              strokeLinecap="round"
              strokeLinejoin="round"
              filter="url(#hero-soft-glow-l)"
            />
          </motion.g>

          {/* Floating diamond satellite + ping ring */}
          <g transform="translate(114, 378)">
            {!prefersReduced && (
              <motion.circle
                cx="0"
                cy="0"
                r="10"
                stroke="#6C24FA"
                strokeWidth="1.4"
                fill="none"
                animate={{ scale: [0.8, 2.7], opacity: [0.7, 0] }}
                transition={{ duration: 3.1, repeat: Infinity, ease: "easeOut" }}
              />
            )}
            <rect
              x="-11"
              y="-11"
              width="22"
              height="22"
              rx="5"
              transform="rotate(45)"
              fill="#0d1220"
              stroke="#6C24FA"
              strokeWidth="1.6"
            />
            <circle cx="0" cy="0" r="3.2" fill="#c4a7ff" />
          </g>

          {/* Subtle wireframe cube outline bottom-left */}
          <motion.g
            transform="translate(248, 392)"
            opacity="0.45"
            animate={prefersReduced ? undefined : { rotate: [0, 360] }}
            transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
            style={{ transformOrigin: "248px 392px" }}
          >
            <polygon
              points="0,-24 21,-12 21,12 0,24 -21,12 -21,-12"
              stroke="#FD4F00"
              strokeWidth="1.15"
              fill="rgba(253,79,0,0.04)"
            />
            <line x1="0" y1="-24" x2="0" y2="24" stroke="rgba(255,255,255,0.18)" strokeWidth="0.9" />
            <line x1="-21" y1="-12" x2="21" y2="12" stroke="rgba(255,255,255,0.18)" strokeWidth="0.9" />
            <line x1="21" y1="-12" x2="-21" y2="12" stroke="rgba(255,255,255,0.18)" strokeWidth="0.9" />
          </motion.g>
        </svg>
      </motion.div>

      {/* ══════════════════════════════════════════════
          RIGHT WING — Performance / Analytics / Growth
      ══════════════════════════════════════════════ */}
      <motion.div
        style={{
          x: prefersReduced ? 0 : rightX,
          y: prefersReduced ? 0 : rightY,
          willChange: "transform",
        }}
        className="absolute -right-24 sm:-right-16 lg:-right-6 xl:right-4 top-[14%] sm:top-[16%] lg:top-[13%] w-[260px] sm:w-[330px] lg:w-[400px] xl:w-[470px] opacity-30 sm:opacity-45 lg:opacity-75 xl:opacity-90"
      >
        <svg
          viewBox="0 0 480 540"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full h-auto overflow-visible"
        >
          <defs>
            <linearGradient id="hero-right-arc" x1="1" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#6C24FA" stopOpacity="0.95" />
              <stop offset="55%" stopColor="#9f67ff" stopOpacity="0.45" />
              <stop offset="100%" stopColor="#FD4F00" stopOpacity="0.06" />
            </linearGradient>
            <linearGradient id="hero-right-card" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#161428" stopOpacity="0.88" />
              <stop offset="100%" stopColor="#090D16" stopOpacity="0.55" />
            </linearGradient>
            <linearGradient id="hero-right-stroke" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#6C24FA" stopOpacity="0.65" />
              <stop offset="55%" stopColor="#ffffff" stopOpacity="0.16" />
              <stop offset="100%" stopColor="#FD4F00" stopOpacity="0.4" />
            </linearGradient>
            <linearGradient id="hero-chart-line" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#6C24FA" />
              <stop offset="55%" stopColor="#ff7a33" />
              <stop offset="100%" stopColor="#FD4F00" />
            </linearGradient>
            <linearGradient id="hero-chart-fill" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#6C24FA" stopOpacity="0.32" />
              <stop offset="100%" stopColor="#6C24FA" stopOpacity="0" />
            </linearGradient>
            <radialGradient id="hero-right-glow" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#6C24FA" stopOpacity="0.3" />
              <stop offset="60%" stopColor="#FD4F00" stopOpacity="0.06" />
              <stop offset="100%" stopColor="#070C12" stopOpacity="0" />
            </radialGradient>
            <filter id="hero-soft-glow-r" x="-40%" y="-40%" width="180%" height="180%">
              <feGaussianBlur stdDeviation="3.5" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>

          {/* Soft ambient halo */}
          <circle cx="275" cy="270" r="205" fill="url(#hero-right-glow)" />

          {/* Subtle blueprint dot grid */}
          <g opacity="0.22">
            {[0, 1, 2, 3, 4].map((row) =>
              [0, 1, 2, 3].map((col) => (
                <circle
                  key={`rd-${row}-${col}`}
                  cx={326 + col * 36}
                  cy={290 + row * 36}
                  r="1.35"
                  fill="#ffffff"
                />
              ))
            )}
          </g>

          {/* Outer counter-rotating orbital ring */}
          <motion.g
            style={{ transformOrigin: "275px 270px" }}
            animate={prefersReduced ? undefined : { rotate: -360 }}
            transition={{ duration: 52, repeat: Infinity, ease: "linear" }}
          >
            <circle
              cx="275"
              cy="270"
              r="182"
              stroke="url(#hero-right-arc)"
              strokeWidth="1.25"
              strokeDasharray="6 10"
              opacity="0.65"
            />
            <circle
              cx="275"
              cy="88"
              r="5"
              fill="#6C24FA"
              filter="url(#hero-soft-glow-r)"
            />
            <circle
              cx="93"
              cy="270"
              r="3.2"
              fill="#FD4F00"
              filter="url(#hero-soft-glow-r)"
            />
          </motion.g>

          {/* Inner rotating precision gauge ring */}
          <motion.g
            style={{ transformOrigin: "275px 270px" }}
            animate={prefersReduced ? undefined : { rotate: 360 }}
            transition={{ duration: 36, repeat: Infinity, ease: "linear" }}
          >
            <circle
              cx="275"
              cy="270"
              r="142"
              stroke="rgba(255,255,255,0.14)"
              strokeWidth="1"
              strokeDasharray="30 14 5 14"
            />
            <path
              d="M 380 175 A 142 142 0 0 1 395 344"
              stroke="#6C24FA"
              strokeWidth="2.4"
              strokeLinecap="round"
              filter="url(#hero-soft-glow-r)"
            />
            <circle cx="220" cy="400" r="3" fill="#c4a7ff" />
          </motion.g>

          {/* Curved energy streams */}
          <path
            d="M 470 155 C 380 155, 345 215, 290 255 C 235 295, 160 288, 40 278"
            stroke="rgba(108,36,250,0.2)"
            strokeWidth="1.25"
            strokeLinecap="round"
          />
          <motion.path
            d="M 470 155 C 380 155, 345 215, 290 255 C 235 295, 160 288, 40 278"
            stroke="#9f67ff"
            strokeWidth="2.4"
            strokeLinecap="round"
            strokeDasharray="70 360"
            filter="url(#hero-soft-glow-r)"
            animate={prefersReduced ? undefined : { strokeDashoffset: [430, 0] }}
            transition={{ duration: 4.9, repeat: Infinity, ease: "linear" }}
          />

          <path
            d="M 450 405 C 350 420, 295 365, 225 348 C 165 334, 105 342, 35 372"
            stroke="rgba(253,79,0,0.2)"
            strokeWidth="1.1"
            strokeLinecap="round"
          />
          <motion.path
            d="M 450 405 C 350 420, 295 365, 225 348 C 165 334, 105 342, 35 372"
            stroke="#FD4F00"
            strokeWidth="2"
            strokeLinecap="round"
            strokeDasharray="55 365"
            filter="url(#hero-soft-glow-r)"
            animate={prefersReduced ? undefined : { strokeDashoffset: [420, 0] }}
            transition={{ duration: 6.1, repeat: Infinity, ease: "linear", delay: 0.7 }}
          />

          {/* Floating Dark Glass Wireframe Panel — Analytics Chart (zero text) */}
          <motion.g
            animate={prefersReduced ? undefined : { y: [7, -7, 7] }}
            transition={{ duration: 6.9, repeat: Infinity, ease: "easeInOut" }}
          >
            <g transform="translate(182, 198) rotate(5)">
              <rect
                x="6"
                y="10"
                width="206"
                height="136"
                rx="18"
                fill="rgba(0,0,0,0.45)"
              />
              <rect
                x="0"
                y="0"
                width="206"
                height="136"
                rx="18"
                fill="url(#hero-right-card)"
                stroke="url(#hero-right-stroke)"
                strokeWidth="1.4"
              />

              {/* Subtle grid lines */}
              <line x1="20" y1="36" x2="186" y2="36" stroke="rgba(255,255,255,0.06)" strokeWidth="1" />
              <line x1="20" y1="64" x2="186" y2="64" stroke="rgba(255,255,255,0.06)" strokeWidth="1" />
              <line x1="20" y1="92" x2="186" y2="92" stroke="rgba(255,255,255,0.06)" strokeWidth="1" />

              {/* Top decorative legend bars */}
              <rect x="20" y="16" width="38" height="7" rx="3.5" fill="rgba(108,36,250,0.85)" />
              <rect x="66" y="16" width="24" height="7" rx="3.5" fill="rgba(255,255,255,0.22)" />
              <circle cx="180" cy="19.5" r="4" fill="#22c55e" opacity="0.85" />

              {/* Area fill under growth curve */}
              <path
                d="M 22 108 L 56 96 L 86 102 L 122 68 L 154 74 L 184 38 L 184 118 L 22 118 Z"
                fill="url(#hero-chart-fill)"
              />

              {/* Animated ascending line chart */}
              <motion.path
                d="M 22 108 L 56 96 L 86 102 L 122 68 L 154 74 L 184 38"
                stroke="url(#hero-chart-line)"
                strokeWidth="2.8"
                strokeLinecap="round"
                strokeLinejoin="round"
                filter="url(#hero-soft-glow-r)"
                initial={{ pathLength: prefersReduced ? 1 : 0 }}
                animate={prefersReduced ? { pathLength: 1 } : { pathLength: [0, 1, 1, 0] }}
                transition={{
                  duration: 6,
                  times: [0, 0.45, 0.82, 1],
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              />

              {/* Pulsing apex node */}
              {!prefersReduced && (
                <motion.circle
                  cx="184"
                  cy="38"
                  r="6"
                  fill="none"
                  stroke="#FD4F00"
                  strokeWidth="1.5"
                  animate={{ scale: [0.9, 2.3], opacity: [0.8, 0] }}
                  transition={{ duration: 2.2, repeat: Infinity, ease: "easeOut" }}
                  style={{ transformOrigin: "184px 38px" }}
                />
              )}
              <circle cx="184" cy="38" r="4.2" fill="#FD4F00" />
              <circle cx="122" cy="68" r="3" fill="#ff925c" />
            </g>
          </motion.g>

          {/* Floating Radial Performance Ring Badge */}
          <motion.g
            animate={prefersReduced ? undefined : { y: [-6, 8, -6] }}
            transition={{ duration: 7.1, repeat: Infinity, ease: "easeInOut" }}
          >
            <g transform="translate(178, 134)">
              <rect
                x="-30"
                y="-30"
                width="60"
                height="60"
                rx="18"
                fill="rgba(10,14,26,0.92)"
                stroke="rgba(108,36,250,0.55)"
                strokeWidth="1.4"
              />
              <circle
                cx="0"
                cy="0"
                r="17"
                stroke="rgba(255,255,255,0.12)"
                strokeWidth="3.5"
                fill="none"
              />
              <motion.circle
                cx="0"
                cy="0"
                r="17"
                stroke="#6C24FA"
                strokeWidth="3.5"
                strokeLinecap="round"
                fill="none"
                strokeDasharray="107"
                transform="rotate(-90)"
                filter="url(#hero-soft-glow-r)"
                animate={
                  prefersReduced
                    ? { strokeDashoffset: 18 }
                    : { strokeDashoffset: [90, 12, 18, 90] }
                }
                transition={{ duration: 5.5, repeat: Infinity, ease: "easeInOut" }}
              />
              <circle cx="0" cy="0" r="4" fill="#FD4F00" />
            </g>
          </motion.g>

          {/* Mini animated bars card bottom-right */}
          <motion.g
            animate={prefersReduced ? undefined : { y: [5, -6, 5] }}
            transition={{ duration: 5.8, repeat: Infinity, ease: "easeInOut" }}
          >
            <g transform="translate(314, 376) rotate(-4)">
              <rect
                x="0"
                y="0"
                width="82"
                height="50"
                rx="14"
                fill="rgba(10,14,26,0.88)"
                stroke="rgba(255,255,255,0.14)"
                strokeWidth="1.2"
              />
              {[0, 1, 2, 3, 4].map((idx) => {
                const heights = [16, 28, 20, 34, 24];
                const barX = 14 + idx * 12;
                const fill = idx % 2 === 0 ? "#6C24FA" : "#FD4F00";
                return (
                  <motion.rect
                    key={`bar-${idx}`}
                    x={barX}
                    width="6"
                    rx="3"
                    fill={fill}
                    animate={
                      prefersReduced
                        ? { y: 40 - heights[idx], height: heights[idx] }
                        : {
                            y: [
                              40 - heights[idx] * 0.55,
                              40 - heights[idx],
                              40 - heights[idx] * 0.55,
                            ],
                            height: [
                              heights[idx] * 0.55,
                              heights[idx],
                              heights[idx] * 0.55,
                            ],
                          }
                    }
                    transition={{
                      duration: 2.6 + idx * 0.25,
                      repeat: Infinity,
                      ease: "easeInOut",
                    }}
                  />
                );
              })}
            </g>
          </motion.g>

          {/* Subtle hexagon node top-right */}
          <motion.g
            transform="translate(362, 134)"
            opacity="0.5"
            animate={prefersReduced ? undefined : { rotate: [360, 0] }}
            transition={{ duration: 42, repeat: Infinity, ease: "linear" }}
            style={{ transformOrigin: "362px 134px" }}
          >
            <polygon
              points="0,-20 17,-10 17,10 0,20 -17,10 -17,-10"
              stroke="#6C24FA"
              strokeWidth="1.2"
              fill="rgba(108,36,250,0.06)"
            />
            <circle cx="0" cy="0" r="4" fill="#FD4F00" />
          </motion.g>
        </svg>
      </motion.div>

      {/* Soft central readability vignette so hero headline & body stay ultra crisp */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 46% 62% at 50% 48%, rgba(7,12,18,0.68) 0%, rgba(7,12,18,0.22) 60%, transparent 100%)",
        }}
      />
    </div>
  );
}
