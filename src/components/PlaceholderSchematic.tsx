import type { PlaceholderVariant } from '../config/media';

interface PlaceholderSchematicProps {
  variant: PlaceholderVariant;
}

/**
 * Architectural Nordic Petrol & Copper wireframe schematics shown gracefully
 * whenever local `/assets/...` PNGs/GIFs are not yet mounted.
 */
export function PlaceholderSchematic({ variant }: PlaceholderSchematicProps) {
  switch (variant) {
    case 'nba-card':
      return (
        <svg viewBox="0 0 640 360" className="h-full w-full" aria-hidden="true">
          <rect width="640" height="360" fill="#EBF0F2" />
          {/* Subtle architectural city route grid */}
          <path d="M0 90 H640 M0 180 H640 M0 270 H640 M160 0 V360 M320 0 V360 M480 0 V360" stroke="#D6DFE2" strokeWidth="1" />
          {/* Route transit curve */}
          <path
            d="M70 250 C170 250, 195 145, 310 145 C425 145, 450 215, 565 110"
            fill="none"
            stroke="#0F4C5C"
            strokeWidth="4"
            strokeLinecap="round"
          />
          {/* Transit stops */}
          {[
            { cx: 70, cy: 250, label: 'CBS Depot' },
            { cx: 210, cy: 176, label: 'College Rd' },
            { cx: 365, cy: 162, label: 'Gangapur' },
            { cx: 565, cy: 110, label: 'Nashik Rd' },
          ].map((stop) => (
            <g key={stop.label}>
              <circle cx={stop.cx} cy={stop.cy} r="7" fill="#FFFFFF" stroke="#0F4C5C" strokeWidth="3" />
              <rect x={stop.cx - 34} y={stop.cy + 14} width="68" height="18" rx="4" fill="#FFFFFF" stroke="#D6DFE2" />
              <text x={stop.cx} y={stop.cy + 26} textAnchor="middle" fontSize="9" fontFamily="JetBrains Mono, monospace" fill="#102026">
                {stop.label}
              </text>
            </g>
          ))}
          {/* Floating ETA card */}
          <rect x="38" y="34" width="212" height="74" rx="8" fill="#FFFFFF" stroke="#D6DFE2" />
          <text x="54" y="57" fontSize="10" fontFamily="JetBrains Mono, monospace" fill="#B45A32" fontWeight="600">
            ROUTE 104 · 90 ROUTES INDEXED
          </text>
          <text x="54" y="77" fontSize="14" fontFamily="Plus Jakarta Sans, sans-serif" fill="#102026" fontWeight="700">
            Est. Arrival: 8 min
          </text>
          <text x="54" y="94" fontSize="10" fontFamily="Plus Jakarta Sans, sans-serif" fill="#4A626B">
            Zero-GPS Heuristic · Offline Sync
          </text>
        </svg>
      );

    case 'jarvis-card':
      return (
        <svg viewBox="0 0 640 360" className="h-full w-full" aria-hidden="true">
          <rect width="640" height="360" fill="#0B161B" />
          <rect x="28" y="28" width="166" height="304" rx="8" fill="#102026" stroke="#1C343D" />
          <text x="44" y="54" fontSize="10" fontFamily="JetBrains Mono, monospace" fill="#7EA6B2">
            PEOPLE PROFILES
          </text>
          {['Ananya · Staff Eng', 'Rohit · Backend', 'Meera · Design'].map((name, i) => (
            <g key={name}>
              <rect
                x="40"
                y={72 + i * 44}
                width="142"
                height="34"
                rx="6"
                fill={i === 1 ? '#0F4C5C' : '#0B161B'}
                stroke={i === 1 ? '#29798F' : '#1C343D'}
              />
              <text x="52" y={93 + i * 44} fontSize="11" fontFamily="Plus Jakarta Sans, sans-serif" fill="#F4F6F7">
                {name}
              </text>
            </g>
          ))}
          {/* Main workspace */}
          <rect x="210" y="28" width="402" height="196" rx="8" fill="#102026" stroke="#1C343D" />
          <rect x="228" y="46" width="194" height="22" rx="4" fill="#0E7C66" fillOpacity="0.2" stroke="#0E7C66" strokeOpacity="0.5" />
          <text x="238" y="61" fontSize="9.5" fontFamily="JetBrains Mono, monospace" fill="#5CE1C6">
            GROUNDING: CONTEXT-VERIFIED
          </text>
          <text x="228" y="94" fontSize="13" fontFamily="Plus Jakarta Sans, sans-serif" fill="#FFFFFF" fontWeight="600">
            “What challenges is Rohit facing?”
          </text>
          <rect x="228" y="110" width="366" height="10" rx="3" fill="#1C343D" />
          <rect x="228" y="130" width="318" height="10" rx="3" fill="#1C343D" />
          <rect x="228" y="150" width="260" height="10" rx="3" fill="#1C343D" />
          <rect x="228" y="176" width="84" height="26" rx="5" fill="#0B161B" stroke="#1C343D" />
          <text x="247" y="193" fontSize="10" fontFamily="Plus Jakarta Sans, sans-serif" fill="#B5CDD4">
            Edit Note
          </text>
          {/* Voice capture bar */}
          <rect x="210" y="240" width="402" height="92" rx="8" fill="#102026" stroke="#1C343D" />
          <text x="228" y="266" fontSize="10" fontFamily="JetBrains Mono, monospace" fill="#D98A63">
            VOICE-FIRST CAPTURE · CLOUD RUN
          </text>
          {[18, 30, 22, 38, 16, 32, 42, 24, 34, 20, 28, 16, 36, 26].map((h, idx) => (
            <rect
              key={idx}
              x={228 + idx * 14}
              y={300 - h / 2}
              width="6"
              height={h}
              rx="3"
              fill={idx % 3 === 0 ? '#B45A32' : '#29798F'}
            />
          ))}
        </svg>
      );

    case 'nba-tension':
      return (
        <svg viewBox="0 0 800 360" className="h-full w-full" aria-hidden="true">
          <rect width="800" height="360" fill="#F4F6F7" />
          <line x1="250" y1="180" x2="550" y2="180" stroke="#D6DFE2" strokeWidth="2" strokeDasharray="5 5" />
          <line x1="400" y1="75" x2="400" y2="285" stroke="#D6DFE2" strokeWidth="2" strokeDasharray="5 5" />
          <circle cx="400" cy="180" r="54" fill="#0F4C5C" />
          <text x="400" y="176" textAnchor="middle" fontSize="11" fontFamily="Plus Jakarta Sans, sans-serif" fill="#FFFFFF" fontWeight="700">
            NBA System
          </text>
          <text x="400" y="193" textAnchor="middle" fontSize="9" fontFamily="JetBrains Mono, monospace" fill="#E3F1F2">
            90 Routes
          </text>
          {[
            { x: 40, y: 40, title: '70,000+ Commuters', sub: '30–90 min stop waits', accent: '#0F4C5C' },
            { x: 540, y: 40, title: 'MSRTC Constraints', sub: '110 buses · ₹11.8Cr loss', accent: '#B45A32' },
            { x: 40, y: 244, title: 'NMC Transition', sub: 'Governance handover', accent: '#B4690E' },
            { x: 540, y: 244, title: 'Zero-GPS Tech', sub: 'Offline Firebase + ETA', accent: '#0E7C66' },
          ].map((box) => (
            <g key={box.title}>
              <rect x={box.x} y={box.y} width="220" height="76" rx="8" fill="#FFFFFF" stroke="#D6DFE2" />
              <text x={box.x + 16} y={box.y + 30} fontSize="12" fontFamily="Plus Jakarta Sans, sans-serif" fill={box.accent} fontWeight="700">
                {box.title}
              </text>
              <text x={box.x + 16} y={box.y + 52} fontSize="11" fontFamily="Plus Jakarta Sans, sans-serif" fill="#4A626B">
                {box.sub}
              </text>
            </g>
          ))}
        </svg>
      );

    case 'nba-pivot':
      return (
        <svg viewBox="0 0 800 340" className="h-full w-full" aria-hidden="true">
          <rect width="800" height="340" fill="#F4F6F7" />
          {/* Left Rejected Path */}
          <rect x="44" y="54" width="300" height="232" rx="10" fill="#FFFFFF" stroke="#D6DFE2" />
          <rect x="64" y="76" width="136" height="22" rx="4" fill="#FBECEF" />
          <text x="74" y="91" fontSize="10" fontFamily="JetBrains Mono, monospace" fill="#A62639" fontWeight="600">
            SAID NO · LIVE GPS
          </text>
          <text x="64" y="128" fontSize="14" fontFamily="Plus Jakarta Sans, sans-serif" fill="#102026" fontWeight="700">
            Hardware-Heavy Fleet Tracking
          </text>
          <text x="64" y="156" fontSize="11.5" fontFamily="Plus Jakarta Sans, sans-serif" fill="#4A626B">
            • No GPS units installed on buses
          </text>
          <text x="64" y="180" fontSize="11.5" fontFamily="Plus Jakarta Sans, sans-serif" fill="#4A626B">
            • Incomplete stop coordinate registry
          </text>
          <text x="64" y="204" fontSize="11.5" fontFamily="Plus Jakarta Sans, sans-serif" fill="#4A626B">
            • Exceeded civic budget constraints
          </text>

          {/* Pivot Arrow */}
          <path d="M362 170 H434 M424 160 L436 170 L424 180" stroke="#0F4C5C" strokeWidth="2.5" fill="none" strokeLinecap="round" strokeLinejoin="round" />

          {/* Right Chosen Path */}
          <rect x="456" y="54" width="300" height="232" rx="10" fill="#FFFFFF" stroke="#0F4C5C" strokeWidth="1.5" />
          <rect x="476" y="76" width="170" height="22" rx="4" fill="#E6F5F1" />
          <text x="486" y="91" fontSize="10" fontFamily="JetBrains Mono, monospace" fill="#0E7C66" fontWeight="600">
            SHIPPED · HEURISTIC ETA
          </text>
          <text x="476" y="128" fontSize="14" fontFamily="Plus Jakarta Sans, sans-serif" fill="#102026" fontWeight="700">
            Two-Sided Transit Platform
          </text>
          <text x="476" y="156" fontSize="11.5" fontFamily="Plus Jakarta Sans, sans-serif" fill="#4A626B">
            • 90 digitized routes + stop distances
          </text>
          <text x="476" y="180" fontSize="11.5" fontFamily="Plus Jakarta Sans, sans-serif" fill="#4A626B">
            • Staff departure sync (NBA Manage)
          </text>
          <text x="476" y="204" fontSize="11.5" fontFamily="Plus Jakarta Sans, sans-serif" fill="#4A626B">
            • Zero-login commuter app + offline cache
          </text>
        </svg>
      );

    case 'jarvis-context-loss':
      return (
        <svg viewBox="0 0 800 340" className="h-full w-full" aria-hidden="true">
          <rect width="800" height="340" fill="#F4F6F7" />
          {[
            { x: 40, step: '01', title: 'Back-to-Back 1:1s', detail: '8–12 direct reports · 30–40% admin' },
            { x: 292, step: '02', title: 'Fragmented Notes', detail: 'Sticky notes · chat threads · memory' },
            { x: 544, step: '03', title: 'Context Loss', detail: 'Recency bias · forgotten promises' },
          ].map((node, idx) => (
            <g key={node.step}>
              <rect x={node.x} y="92" width="216" height="156" rx="10" fill="#FFFFFF" stroke={idx === 2 ? '#B45A32' : '#D6DFE2'} />
              <text x={node.x + 18} y="122" fontSize="11" fontFamily="JetBrains Mono, monospace" fill={idx === 2 ? '#B45A32' : '#0F4C5C'} fontWeight="600">
                STAGE {node.step}
              </text>
              <text x={node.x + 18} y="156" fontSize="15" fontFamily="Plus Jakarta Sans, sans-serif" fill="#102026" fontWeight="700">
                {node.title}
              </text>
              <text x={node.x + 18} y="184" fontSize="11.5" fontFamily="Plus Jakarta Sans, sans-serif" fill="#4A626B">
                {node.detail}
              </text>
              {idx < 2 && (
                <path
                  d={`M${node.x + 224} 170 H${node.x + 244}`}
                  stroke="#0F4C5C"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
              )}
            </g>
          ))}
        </svg>
      );

    case 'nba-screen-search':
    case 'nba-screen-eta':
    case 'nba-screen-token':
    case 'nba-screen-editor': {
      const titles: Record<string, { header: string; tag: string; rows: string[] }> = {
        'nba-screen-search': {
          header: 'Route Search',
          tag: 'ZERO-LOGIN',
          rows: ['Origin: CBS Depot', 'Destination: Nashik Rd', '3 Direct Routes Found'],
        },
        'nba-screen-eta': {
          header: 'Stop-by-Stop ETA',
          tag: 'EN / मराठी · OFFLINE',
          rows: ['09:10 · CBS (0.0 km)', '09:22 · Shalimar (3.2 km)', '09:38 · Dwarka (6.8 km)'],
        },
        'nba-screen-token': {
          header: 'NBA Manage · Staff',
          tag: 'Tokens Left: 10',
          rows: ['Phone OTP Verified', '7-Day Audit Log Active', 'Daily Edit Cap Guardrail'],
        },
        'nba-screen-editor': {
          header: 'Timetable Editor',
          tag: 'LIVE FIREBASE SYNC',
          rows: ['Add Departure Slot', 'Edit Delay (+10 min)', 'Publish to Route 104'],
        },
      };
      const cfg = titles[variant];
      return (
        <svg viewBox="0 0 260 440" className="h-full w-full" aria-hidden="true">
          <rect width="260" height="440" fill="#EBF0F2" />
          <rect x="20" y="18" width="220" height="404" rx="22" fill="#FFFFFF" stroke="#D6DFE2" strokeWidth="2" />
          <rect x="20" y="18" width="220" height="72" rx="22" fill="#0F4C5C" />
          <rect x="20" y="68" width="220" height="22" fill="#0F4C5C" />
          <text x="38" y="54" fontSize="13" fontFamily="Plus Jakarta Sans, sans-serif" fill="#FFFFFF" fontWeight="700">
            {cfg.header}
          </text>
          <text x="38" y="75" fontSize="9.5" fontFamily="JetBrains Mono, monospace" fill="#E3F1F2">
            {cfg.tag}
          </text>
          {cfg.rows.map((row, idx) => (
            <g key={row}>
              <rect x="36" y={114 + idx * 72} width="188" height="56" rx="8" fill="#F4F6F7" stroke="#D6DFE2" />
              <text x="48" y={146 + idx * 72} fontSize="11" fontFamily="Plus Jakarta Sans, sans-serif" fill="#102026" fontWeight="600">
                {row}
              </text>
            </g>
          ))}
          <rect x="36" y="346" width="188" height="42" rx="8" fill="#E3F1F2" />
          <text x="130" y="371" textAnchor="middle" fontSize="10" fontFamily="JetBrains Mono, monospace" fill="#0F4C5C" fontWeight="600">
            Android Pilot Screen
          </text>
        </svg>
      );
    }

    case 'jarvis-screen-profile':
    case 'jarvis-screen-qa':
    case 'jarvis-screen-briefing':
    case 'jarvis-screen-reminders': {
      const darkCfg: Record<string, { badge: string; badgeColor: string; title: string; lines: string[] }> = {
        'jarvis-screen-profile': {
          badge: 'PEOPLE TIMELINE · EDITABLE',
          badgeColor: '#5CE1C6',
          title: 'Voice Note → Structured Entry',
          lines: ['Dated summary filed to profile', 'One-click Edit / Delete controls', 'Zero auto-send actions'],
        },
        'jarvis-screen-qa': {
          badge: 'GROUNDING: CONTEXT-VERIFIED',
          badgeColor: '#5CE1C6',
          title: 'What challenges is Rohit facing?',
          lines: ['Retrieved strictly from Rohit’s logs', 'Refuses to extrapolate missing facts', 'Asks 1 follow-up if sparse'],
        },
        'jarvis-screen-briefing': {
          badge: 'PRE-MEETING 1:1 BRIEFING',
          badgeColor: '#D98A63',
          title: 'Fri 11:30 AM · 1:1 with Ananya',
          lines: ['Linked upcoming calendar reminder', 'Surfaced open action items', 'Prior discussion context ready'],
        },
        'jarvis-screen-reminders': {
          badge: 'HYBRID CLICK WORKSPACE',
          badgeColor: '#9DC4D1',
          title: 'Click-Editable Reminders',
          lines: ['Office-friendly silent navigation', 'Direct card edit & completion', 'Synced across People timelines'],
        },
      };
      const cfg = darkCfg[variant];
      return (
        <svg viewBox="0 0 560 320" className="h-full w-full" aria-hidden="true">
          <rect width="560" height="320" fill="#0B161B" />
          <rect x="24" y="24" width="512" height="272" rx="10" fill="#102026" stroke="#1C343D" />
          <text x="44" y="56" fontSize="10" fontFamily="JetBrains Mono, monospace" fill={cfg.badgeColor} fontWeight="600">
            {cfg.badge}
          </text>
          <text x="44" y="88" fontSize="16" fontFamily="Plus Jakarta Sans, sans-serif" fill="#FFFFFF" fontWeight="700">
            {cfg.title}
          </text>
          {cfg.lines.map((line, i) => (
            <g key={line}>
              <rect x="44" y={110 + i * 50} width="472" height="38" rx="6" fill="#0B161B" stroke="#1C343D" />
              <text x="60" y={133 + i * 50} fontSize="12" fontFamily="Plus Jakarta Sans, sans-serif" fill="#D6DFE2">
                {line}
              </text>
            </g>
          ))}
        </svg>
      );
    }
  }
}
