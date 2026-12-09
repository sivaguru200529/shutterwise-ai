import type { SimulatorColorTemp, SimulatorDirection, SimulatorDistance, SimulatorQuality } from "@/types/lighting";

interface LightingDiagramSvgProps {
  /** Horizontal overhead light angle in degrees relative to camera axis: 0 = front/camera, 90 = subject right/viewer right, -90 = viewer left, 180 = behind */
  lightAngleDeg: number;
  quality?: SimulatorQuality;
  distance?: SimulatorDistance;
  colorTemperature?: SimulatorColorTemp;
  intensity?: number;
  directionMode?: SimulatorDirection;
  showReflector?: boolean;
  reflectorAngleDeg?: number;
  secondaryRimAngleDeg?: number;
  elevationNote?: string;
  title?: string;
}

const COLOR_HEX: Record<SimulatorColorTemp, string> = {
  warm: "#fbbf24",
  neutral: "#f8fafc",
  cool: "#60a5fa",
};

/**
 * Crisp educational 2D overhead studio lighting schematic SVG.
 * Zero external graphics libraries required.
 * Center of stage = Subject at (200, 140); Camera sits at bottom (200, 248); Background Wall at top (y=28).
 */
export function LightingDiagramSvg({
  lightAngleDeg,
  quality = "soft",
  distance = "medium",
  colorTemperature = "warm",
  intensity = 75,
  directionMode,
  showReflector = false,
  reflectorAngleDeg,
  secondaryRimAngleDeg,
  elevationNote,
  title = "Overhead lighting studio schematic",
}: LightingDiagramSvgProps) {
  const cx = 200;
  const cy = 140;

  const radius = distance === "near" ? 66 : distance === "medium" ? 94 : 118;
  // Convert angle where 0 deg = straight down (camera front side: y increases), +90 = right, 180 = behind subject (top: y decreases)
  const rad = (lightAngleDeg * Math.PI) / 180;
  const lx = cx + radius * Math.sin(rad);
  const ly = cy + radius * Math.cos(rad);

  // Opposite shadow cone direction from key light
  const shadowLen = quality === "hard" ? 54 : 42;
  const sx = cx - shadowLen * Math.sin(rad);
  const sy = cy - shadowLen * Math.cos(rad);

  const beamColor = COLOR_HEX[colorTemperature];
  const opacityScale = 0.2 + (Math.min(100, Math.max(10, intensity)) / 100) * 0.55;

  // Reflector automatically sits opposite the key side unless explicitly supplied
  const autoReflectorAngle =
    reflectorAngleDeg !== undefined
      ? reflectorAngleDeg
      : lightAngleDeg === 180
        ? 25
        : lightAngleDeg === 0
          ? -38
          : -lightAngleDeg;
  const refRad = (autoReflectorAngle * Math.PI) / 180;
  const rx = cx + 76 * Math.sin(refRad);
  const ry = cy + 76 * Math.cos(refRad);

  // Secondary rim/hair light if multi-light setup
  const rimRad = ((secondaryRimAngleDeg ?? -145) * Math.PI) / 180;
  const rimX = cx + 96 * Math.sin(rimRad);
  const rimY = cy + 96 * Math.cos(rimRad);

  // Calculate beam triangle cone edges hitting subject
  const halfConeSpan = quality === "soft" ? 30 : 14;
  const perpX = Math.cos(rad);
  const perpY = -Math.sin(rad);
  const coneP1x = cx + perpX * halfConeSpan;
  const coneP1y = cy + perpY * halfConeSpan;
  const coneP2x = cx - perpX * halfConeSpan;
  const coneP2y = cy - perpY * halfConeSpan;

  const isOverheadTop = directionMode === "top";

  return (
    <div className="w-full overflow-hidden rounded-2xl border border-neutral-800 bg-[#0d0d10]">
      <svg
        viewBox="0 0 400 280"
        className="h-auto w-full select-none"
        role="img"
        aria-label={title}
      >
        <defs>
          <radialGradient id={`beam-${lightAngleDeg}-${colorTemperature}-${quality}`} cx="50%" cy="50%" r="55%">
            <stop offset="0%" stopColor={beamColor} stopOpacity={opacityScale} />
            <stop offset="100%" stopColor={beamColor} stopOpacity="0.02" />
          </radialGradient>
        </defs>

        {/* Subtle floor grid */}
        <rect x="0" y="0" width="400" height="280" fill="#0c0c0f" />
        <circle cx={cx} cy={cy} r="66" fill="none" stroke="#26262c" strokeWidth="1" strokeDasharray="3 3" />
        <circle cx={cx} cy={cy} r="94" fill="none" stroke="#26262c" strokeWidth="1" strokeDasharray="3 3" />
        <circle cx={cx} cy={cy} r="118" fill="none" stroke="#26262c" strokeWidth="1" strokeDasharray="3 3" />

        {/* Background backdrop line */}
        <line x1="72" y1="26" x2="328" y2="26" stroke="#3f3f46" strokeWidth="4" strokeLinecap="round" />
        <text x="200" y="17" textAnchor="middle" fill="#a1a1aa" fontSize="9" fontFamily="monospace">
          BACKGROUND / BACKDROP
        </text>

        {/* Light cone from source toward subject */}
        {!isOverheadTop && (
          <polygon
            points={`${lx},${ly} ${coneP1x},${coneP1y} ${coneP2x},${coneP2y}`}
            fill={beamColor}
            fillOpacity={opacityScale * 0.42}
          />
        )}

        {/* Overhead soft glow if direction is TOP */}
        {isOverheadTop && (
          <circle
            cx={cx}
            cy={cy}
            r={quality === "soft" ? 56 : 36}
            fill={beamColor}
            fillOpacity={opacityScale * 0.4}
          />
        )}

        {/* Cast Shadow indicator opposite key */}
        {!isOverheadTop && (
          <g>
            <line
              x1={cx}
              y1={cy}
              x2={sx}
              y2={sy}
              stroke="#52525b"
              strokeWidth={quality === "soft" ? 14 : 7}
              strokeOpacity={quality === "soft" ? 0.35 : 0.65}
              strokeLinecap="round"
            />
            <text
              x={sx}
              y={sy + (sy < cy ? -10 : 15)}
              textAnchor="middle"
              fill="#71717a"
              fontSize="8"
              fontFamily="monospace"
            >
              SHADOW FALLOFF
            </text>
          </g>
        )}

        {/* Secondary Rim / Hair light if active */}
        {secondaryRimAngleDeg !== undefined && (
          <g>
            <line
              x1={rimX}
              y1={rimY}
              x2={cx}
              y2={cy}
              stroke="#38bdf8"
              strokeWidth="1.5"
              strokeDasharray="3 3"
              strokeOpacity="0.65"
            />
            <circle cx={rimX} cy={rimY} r="10" fill="#0ea5e9" fillOpacity="0.25" stroke="#38bdf8" strokeWidth="1.5" />
            <text x={rimX} y={rimY - 14} textAnchor="middle" fill="#7dd3fc" fontSize="8" fontFamily="monospace">
              RIM / HAIR
            </text>
          </g>
        )}

        {/* Reflector Fill Bounce */}
        {showReflector && (
          <g>
            <line
              x1={rx}
              y1={ry}
              x2={cx}
              y2={cy}
              stroke="#34d399"
              strokeWidth="1.75"
              strokeDasharray="4 3"
              strokeOpacity="0.7"
            />
            <g transform={`translate(${rx}, ${ry}) rotate(${-autoReflectorAngle})`}>
              <rect x="-18" y="-3.5" width="36" height="7" rx="3" fill="#e2e8f0" stroke="#34d399" strokeWidth="1.5" />
            </g>
            <text
              x={rx}
              y={ry + (ry > cy ? 17 : -12)}
              textAnchor="middle"
              fill="#6ee7b7"
              fontSize="8"
              fontFamily="monospace"
            >
              REFLECTOR FILL
            </text>
          </g>
        )}

        {/* Key Light Source Indicator */}
        {!isOverheadTop ? (
          <g>
            <circle
              cx={lx}
              cy={ly}
              r={quality === "soft" ? 18 : 10}
              fill={beamColor}
              fillOpacity="0.28"
              stroke={beamColor}
              strokeWidth="2"
            />
            <circle cx={lx} cy={ly} r="4.5" fill={beamColor} />
            <text
              x={lx}
              y={ly + (ly > 205 ? 24 : -22)}
              textAnchor="middle"
              fill="#ffffff"
              fontSize="9"
              fontFamily="monospace"
              fontWeight="bold"
            >
              {quality === "soft" ? "SOFT KEY LIGHT" : "HARD KEY LIGHT"}
            </text>
          </g>
        ) : (
          <g>
            <circle
              cx={cx}
              cy={cy - 54}
              r={quality === "soft" ? 16 : 9}
              fill={beamColor}
              fillOpacity="0.3"
              stroke={beamColor}
              strokeWidth="2"
            />
            <text x={cx} y={cy - 76} textAnchor="middle" fill="#ffffff" fontSize="9" fontFamily="monospace" fontWeight="bold">
              OVERHEAD KEY (TOP)
            </text>
          </g>
        )}

        {/* Subject representation in center (shoulders + head + nose facing camera down) */}
        <g>
          <ellipse cx={cx} cy={cy} rx="22" ry="12" fill="#27272a" stroke="#71717a" strokeWidth="1.5" />
          <circle cx={cx} cy={cy} r="10" fill="#e4e4e7" stroke="#18181b" strokeWidth="1.5" />
          {/* Nose / Gaze triangle pointing toward Camera (bottom) */}
          <polygon points={`${cx - 3},${cy + 9} ${cx + 3},${cy + 9} ${cx},${cy + 15}`} fill="#f59e0b" />
          <text x={cx + 29} y={cy + 3} fill="#e4e4e7" fontSize="9" fontFamily="monospace" fontWeight="bold">
            SUBJECT
          </text>
        </g>

        {/* Camera at Bottom Axis */}
        <g>
          <line x1={cx} y1="232" x2={cx} y2={cy + 18} stroke="#52525b" strokeWidth="1" strokeDasharray="2 3" />
          <rect x="184" y="236" width="32" height="20" rx="4" fill="#18181b" stroke="#f59e0b" strokeWidth="1.5" />
          <rect x="193" y="231" width="14" height="5" rx="1.5" fill="#f59e0b" />
          <text x="200" y="271" textAnchor="middle" fill="#fbbf24" fontSize="9" fontFamily="monospace" fontWeight="bold">
            CAMERA {elevationNote ? `· ${elevationNote}` : ""}
          </text>
        </g>
      </svg>
    </div>
  );
}
