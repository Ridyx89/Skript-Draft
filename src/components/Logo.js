export function SkriptLogo({ className = "w-9 h-9", size }) {
  const style = size ? { width: size, height: size } : undefined;
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 512 512"
      className={className}
      style={style}
      aria-label="Logo Skript Draft"
    >
      <defs>
        <linearGradient id="skript-bg" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#7c3aed" />
          <stop offset="55%" stopColor="#a855f7" />
          <stop offset="100%" stopColor="#ec4899" />
        </linearGradient>

        <linearGradient id="glass-sheen" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#ffffff" stopOpacity="0.28" />
          <stop offset="100%" stopColor="#ffffff" stopOpacity="0.0" />
        </linearGradient>

        <filter id="soft-shadow" x="-15%" y="-15%" width="130%" height="130%">
          <feDropShadow
            dx="0"
            dy="12"
            stdDeviation="14"
            floodColor="#2e1065"
            floodOpacity="0.28"
          />
        </filter>
      </defs>

      <rect x="24" y="24" width="464" height="464" rx="112" fill="url(#skript-bg)" />
      <rect x="24" y="24" width="464" height="464" rx="112" fill="url(#glass-sheen)" />
      <rect
        x="26"
        y="26"
        width="460"
        height="460"
        rx="110"
        fill="none"
        stroke="#ffffff"
        strokeOpacity="0.22"
        strokeWidth="4"
      />

      <g filter="url(#soft-shadow)">
        <rect x="128" y="108" width="236" height="296" rx="34" fill="#ffffff" />

        <line
          x1="176"
          y1="126"
          x2="176"
          y2="386"
          stroke="#ec4899"
          strokeOpacity="0.45"
          strokeWidth="5"
          strokeLinecap="round"
        />

        <rect x="198" y="164" width="126" height="16" rx="8" fill="#7c3aed" fillOpacity="0.85" />
        <rect x="198" y="206" width="110" height="14" rx="7" fill="#94a3b8" fillOpacity="0.55" />
        <rect x="198" y="244" width="124" height="14" rx="7" fill="#94a3b8" fillOpacity="0.55" />
        <rect x="198" y="282" width="76" height="14" rx="7" fill="#94a3b8" fillOpacity="0.55" />
      </g>

      <g transform="translate(332, 312) rotate(38)">
        <rect
          x="-18"
          y="-76"
          width="36"
          height="112"
          rx="12"
          fill="#1e1b4b"
          stroke="#ffffff"
          strokeWidth="6"
        />
        <rect x="-15" y="12" width="30" height="10" fill="#ec4899" />
        <polygon
          points="-16,36 16,36 0,68"
          fill="#ffffff"
          stroke="#1e1b4b"
          strokeWidth="5"
          strokeLinejoin="round"
        />
      </g>
    </svg>
  );
}

