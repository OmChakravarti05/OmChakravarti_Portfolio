import React from 'react';
import { ProjectItem } from '../types/portfolio';

interface ProjectArtworkProps {
  type: ProjectItem['artworkType'];
}

export const ProjectArtwork: React.FC<ProjectArtworkProps> = ({ type }) => {
  switch (type) {
    case 'cybersecurity':
      return (
        <div className="relative h-full w-full overflow-hidden bg-gradient-to-br from-[#2b2b2b] via-[#1c1c1c] to-[#111111] grayscale">
          {/* Subtle grid */}
          <svg
            viewBox="0 0 400 260"
            className="h-full w-full opacity-90 transition-transform duration-500 ease-out group-hover:scale-105"
            aria-hidden="true"
          >
            <defs>
              <pattern id="cyber-grid" width="24" height="24" patternUnits="userSpaceOnUse">
                <path d="M 24 0 L 0 0 0 24" fill="none" stroke="rgba(255,255,255,0.08)" strokeWidth="0.8" />
              </pattern>
            </defs>
            <rect width="400" height="260" fill="url(#cyber-grid)" />
            {/* Regression frame */}
            <rect x="34" y="42" width="332" height="176" rx="10" fill="rgba(255,255,255,0.03)" stroke="rgba(255,255,255,0.16)" />
            {/* Diagonal ideal line */}
            <line x1="60" y1="196" x2="338" y2="62" stroke="rgba(255,255,255,0.45)" strokeWidth="1.5" strokeDasharray="5 4" />
            {/* Fitted trend band */}
            <polygon points="60,180 338,50 338,76 60,210" fill="rgba(255,255,255,0.08)" />
            {/* Scatter nodes representing severity predictions */}
            {[
              [84, 182], [96, 174], [112, 169], [128, 158], [142, 150],
              [158, 146], [174, 134], [186, 139], [202, 126], [218, 118],
              [232, 110], [248, 108], [260, 96], [278, 92], [292, 82],
              [306, 76], [322, 69], [118, 180], [190, 115], [242, 122],
              [274, 78], [150, 162], [214, 104], [312, 86],
            ].map(([cx, cy], idx) => (
              <circle
                key={idx}
                cx={cx}
                cy={cy}
                r={idx % 3 === 0 ? 4 : 2.8}
                fill={idx % 4 === 0 ? '#ffffff' : 'rgba(255,255,255,0.55)'}
              />
            ))}
            {/* Bottom bar readout */}
            <text x="52" y="206" fill="rgba(255,255,255,0.6)" fontSize="9" fontFamily="JetBrains Mono, monospace">
              R² = 0.79
            </text>
            <text x="128" y="206" fill="rgba(255,255,255,0.45)" fontSize="9" fontFamily="JetBrains Mono, monospace">
              MAE 0.41 vs 1.46
            </text>
            <text x="278" y="206" fill="rgba(255,255,255,0.45)" fontSize="9" fontFamily="JetBrains Mono, monospace">
              n = 3,415 × 85
            </text>
            {/* Top label lines */}
            <rect x="52" y="58" width="90" height="6" rx="2" fill="rgba(255,255,255,0.5)" />
            <rect x="52" y="70" width="54" height="4" rx="2" fill="rgba(255,255,255,0.22)" />
          </svg>
        </div>
      );

    case 'vault':
      return (
        <div className="relative h-full w-full overflow-hidden bg-gradient-to-br from-[#232426] via-[#17181a] to-[#0f1011] grayscale">
          <svg
            viewBox="0 0 400 260"
            className="h-full w-full transition-transform duration-500 ease-out group-hover:scale-105"
            aria-hidden="true"
          >
            {/* Document cards left */}
            <g opacity="0.9">
              <rect x="34" y="64" width="76" height="96" rx="6" fill="rgba(255,255,255,0.06)" stroke="rgba(255,255,255,0.25)" />
              <rect x="46" y="82" width="44" height="4" rx="2" fill="rgba(255,255,255,0.5)" />
              <rect x="46" y="94" width="52" height="3" rx="1.5" fill="rgba(255,255,255,0.22)" />
              <rect x="46" y="103" width="48" height="3" rx="1.5" fill="rgba(255,255,255,0.22)" />
              <rect x="46" y="112" width="38" height="3" rx="1.5" fill="rgba(255,255,255,0.22)" />
              <rect x="46" y="132" width="30" height="12" rx="2" fill="rgba(255,255,255,0.12)" stroke="rgba(255,255,255,0.3)" />
              <text x="51" y="140.5" fill="rgba(255,255,255,0.75)" fontSize="6.5" fontFamily="JetBrains Mono, monospace">PII</text>
            </g>
            {/* Connector paths */}
            <path d="M 110 112 C 134 112, 134 112, 154 112" fill="none" stroke="rgba(255,255,255,0.4)" strokeWidth="1.4" strokeDasharray="3 3" />
            <path d="M 244 112 C 266 112, 266 112, 286 112" fill="none" stroke="rgba(255,255,255,0.4)" strokeWidth="1.4" strokeDasharray="3 3" />
            {/* Center Vault / pgvector core */}
            <rect x="154" y="54" width="90" height="116" rx="10" fill="rgba(255,255,255,0.09)" stroke="rgba(255,255,255,0.5)" strokeWidth="1.3" />
            <circle cx="199" cy="96" r="18" fill="none" stroke="rgba(255,255,255,0.6)" strokeWidth="1.4" />
            <circle cx="199" cy="96" r="8" fill="rgba(255,255,255,0.75)" />
            <text x="199" y="136" textAnchor="middle" fill="#ffffff" fontSize="8" fontFamily="JetBrains Mono, monospace">pgvector</text>
            <text x="199" y="150" textAnchor="middle" fill="rgba(255,255,255,0.5)" fontSize="6.5" fontFamily="JetBrains Mono, monospace">JWT · ACL</text>
            {/* Right Llama output block */}
            <rect x="286" y="64" width="80" height="96" rx="6" fill="rgba(255,255,255,0.06)" stroke="rgba(255,255,255,0.28)" />
            <rect x="298" y="82" width="54" height="5" rx="2" fill="rgba(255,255,255,0.55)" />
            <rect x="298" y="95" width="46" height="3" rx="1.5" fill="rgba(255,255,255,0.28)" />
            <rect x="298" y="104" width="56" height="3" rx="1.5" fill="rgba(255,255,255,0.28)" />
            <rect x="298" y="113" width="38" height="3" rx="1.5" fill="rgba(255,255,255,0.28)" />
            <text x="298" y="141" fill="rgba(255,255,255,0.65)" fontSize="6.8" fontFamily="JetBrains Mono, monospace">Llama 3.2</text>
            {/* Bottom bar */}
            <text x="34" y="206" fill="rgba(255,255,255,0.5)" fontSize="8.5" fontFamily="JetBrains Mono, monospace">
              Streamlit  →  FastAPI  →  LangChain  →  Ollama
            </text>
          </svg>
        </div>
      );

    case 'automotive':
      return (
        <div className="relative h-full w-full overflow-hidden bg-gradient-to-br from-[#2d2d2d] via-[#1c1c1c] to-[#121212] grayscale">
          <svg
            viewBox="0 0 400 260"
            className="h-full w-full transition-transform duration-500 ease-out group-hover:scale-105"
            aria-hidden="true"
          >
            {/* Horizontal guidelines */}
            {[64, 102, 140, 178].map((y) => (
              <line key={y} x1="36" y1={y} x2="364" y2={y} stroke="rgba(255,255,255,0.08)" strokeWidth="1" />
            ))}
            {/* Multi-drivetrain forecast series */}
            <path
              d="M 40 168 L 88 156 L 136 142 L 184 128 L 232 110 L 280 96 L 328 74 L 360 66"
              fill="none"
              stroke="rgba(255,255,255,0.9)"
              strokeWidth="2.2"
            />
            <path
              d="M 40 176 L 88 170 L 136 158 L 184 150 L 232 140 L 280 132"
              fill="none"
              stroke="rgba(255,255,255,0.45)"
              strokeWidth="1.5"
            />
            <path
              d="M 280 132 L 328 122 L 360 116"
              fill="none"
              stroke="rgba(255,255,255,0.45)"
              strokeWidth="1.5"
              strokeDasharray="4 4"
            />
            {/* Confidence ribbon */}
            <polygon
              points="232,110 280,82 328,54 360,44 360,86 328,94 280,110 232,110"
              fill="rgba(255,255,255,0.1)"
            />
            {/* Vertical forecast split */}
            <line x1="232" y1="54" x2="232" y2="184" stroke="rgba(255,255,255,0.35)" strokeDasharray="3 3" />
            <text x="238" y="64" fill="rgba(255,255,255,0.6)" fontSize="8" fontFamily="JetBrains Mono, monospace">
              FORECAST
            </text>
            {/* Bottom bar columns */}
            {[
              [48, 22], [78, 30], [108, 26], [138, 38], [168, 34],
              [198, 46], [228, 40], [258, 52], [288, 58], [318, 64],
            ].map(([x, h], idx) => (
              <rect
                key={idx}
                x={x}
                y={180 - h * 0.45}
                width="14"
                height={h * 0.45}
                fill={idx > 6 ? 'rgba(255,255,255,0.32)' : 'rgba(255,255,255,0.16)'}
              />
            ))}
            <text x="36" y="210" fill="rgba(255,255,255,0.55)" fontSize="8.5" fontFamily="JetBrains Mono, monospace">
              32,808 records · 57 areas · 8 drivetrains
            </text>
          </svg>
        </div>
      );

    case 'churn':
      return (
        <div className="relative h-full w-full overflow-hidden bg-gradient-to-br from-[#262626] to-[#121212] grayscale">
          <svg viewBox="0 0 360 180" className="h-full w-full" aria-hidden="true">
            <path d="M 28 42 C 95 44, 150 76, 200 104 C 250 132, 295 142, 332 146" fill="none" stroke="rgba(255,255,255,0.85)" strokeWidth="2.2" />
            <path d="M 28 60 C 100 66, 152 106, 204 128 C 256 146, 296 150, 332 152" fill="none" stroke="rgba(255,255,255,0.3)" strokeWidth="1.5" strokeDasharray="4 4" />
            {[28, 104, 180, 256, 332].map((x, idx) => (
              <circle key={idx} cx={x} cy={[42, 62, 96, 128, 146][idx]} r="3.5" fill="#fff" />
            ))}
            <text x="28" y="166" fill="rgba(255,255,255,0.5)" fontSize="9" fontFamily="JetBrains Mono, monospace">
              Retention Decay & Classification
            </text>
          </svg>
        </div>
      );

    case 'resume':
      return (
        <div className="relative h-full w-full overflow-hidden bg-gradient-to-br from-[#262626] to-[#121212] grayscale">
          <svg viewBox="0 0 360 180" className="h-full w-full" aria-hidden="true">
            <rect x="44" y="28" width="118" height="126" rx="6" fill="rgba(255,255,255,0.06)" stroke="rgba(255,255,255,0.3)" />
            <rect x="60" y="48" width="70" height="5" rx="2" fill="rgba(255,255,255,0.65)" />
            <rect x="60" y="64" width="84" height="3.5" rx="1.5" fill="rgba(255,255,255,0.28)" />
            <rect x="60" y="76" width="74" height="3.5" rx="1.5" fill="rgba(255,255,255,0.28)" />
            <rect x="60" y="88" width="80" height="3.5" rx="1.5" fill="rgba(255,255,255,0.28)" />
            <rect x="60" y="110" width="54" height="14" rx="2" fill="rgba(255,255,255,0.16)" />
            <rect x="196" y="42" width="120" height="14" rx="3" fill="rgba(255,255,255,0.16)" />
            <rect x="196" y="42" width="94" height="14" rx="3" fill="rgba(255,255,255,0.55)" />
            <rect x="196" y="74" width="120" height="14" rx="3" fill="rgba(255,255,255,0.16)" />
            <rect x="196" y="74" width="72" height="14" rx="3" fill="rgba(255,255,255,0.42)" />
            <rect x="196" y="106" width="120" height="14" rx="3" fill="rgba(255,255,255,0.16)" />
            <rect x="196" y="106" width="108" height="14" rx="3" fill="rgba(255,255,255,0.68)" />
            <text x="196" y="148" fill="rgba(255,255,255,0.5)" fontSize="8.5" fontFamily="JetBrains Mono, monospace">
              Role-Skill Alignment
            </text>
          </svg>
        </div>
      );

    case 'sales':
      return (
        <div className="relative h-full w-full overflow-hidden bg-gradient-to-br from-[#262626] to-[#121212] grayscale">
          <svg viewBox="0 0 360 180" className="h-full w-full" aria-hidden="true">
            {[
              [44, 58], [86, 84], [128, 72], [170, 102], [212, 88], [254, 118], [296, 98],
            ].map(([x, h], idx) => (
              <rect
                key={idx}
                x={x}
                y={144 - h}
                width="26"
                height={h}
                rx="3"
                fill={idx === 5 ? 'rgba(255,255,255,0.85)' : 'rgba(255,255,255,0.28)'}
              />
            ))}
            <line x1="34" y1="144" x2="332" y2="144" stroke="rgba(255,255,255,0.3)" />
            <text x="36" y="164" fill="rgba(255,255,255,0.5)" fontSize="9" fontFamily="JetBrains Mono, monospace">
              Regional & Category BI
            </text>
          </svg>
        </div>
      );

    case 'banking':
      return (
        <div className="relative h-full w-full overflow-hidden bg-gradient-to-br from-[#262626] to-[#121212] grayscale">
          <svg viewBox="0 0 360 180" className="h-full w-full" aria-hidden="true">
            <circle cx="110" cy="88" r="44" fill="none" stroke="rgba(255,255,255,0.2)" strokeWidth="14" />
            <circle
              cx="110"
              cy="88"
              r="44"
              fill="none"
              stroke="rgba(255,255,255,0.78)"
              strokeWidth="14"
              strokeDasharray="175 102"
              transform="rotate(-90 110 88)"
            />
            {[46, 72, 98, 124].map((y, idx) => (
              <g key={y}>
                <rect x="184" y={y} width={[126, 98, 114, 78][idx]} height="10" rx="2" fill="rgba(255,255,255,0.3)" />
                <rect x="184" y={y} width={[90, 62, 74, 44][idx]} height="10" rx="2" fill="rgba(255,255,255,0.72)" />
              </g>
            ))}
            <text x="36" y="164" fill="rgba(255,255,255,0.5)" fontSize="9" fontFamily="JetBrains Mono, monospace">
              SQL Accounts & Transactions
            </text>
          </svg>
        </div>
      );
  }
};
