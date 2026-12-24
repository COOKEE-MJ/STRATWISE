import type { AgentDeckId } from "@/i18n/agent-deck-data";

type Props = {
  id: AgentDeckId;
  active?: boolean;
  speaking?: boolean;
};

/**
 * Seven distinct hovering vintage-tech robot illustrations in a minimal editorial
 * palette: warm ivory/off-white (#F6F5F2 / #EAE6DF) and crisp charcoal ink (#1C1917),
 * with minimal burnt-orange (#B45309) accents only.
 */
export function AgentRobotArt({ id, active = false, speaking = false }: Props) {
  return (
    <div
      className="relative flex h-56 w-48 shrink-0 items-center justify-center sm:h-64 sm:w-56"
      aria-hidden="true"
    >
      <style>{`
        @keyframes sw-robot-hover {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-7px); }
        }
        @keyframes sw-robot-wave {
          0%, 100% { transform: rotate(0deg); }
          25% { transform: rotate(-16deg); }
          70% { transform: rotate(8deg); }
        }
        @keyframes sw-antenna-blink {
          0%, 100% { opacity: 0.55; transform: scale(1); }
          50% { opacity: 1; transform: scale(1.18); }
        }
        @keyframes sw-thruster-pulse {
          0%, 100% { opacity: 0.45; transform: scaleY(0.88); }
          50% { opacity: 0.85; transform: scaleY(1.14); }
        }
        @keyframes sw-mouth-talk {
          0%, 100% { transform: scaleY(0.65); }
          50% { transform: scaleY(1.4); }
        }
        @keyframes sw-shadow-breathe {
          0%, 100% { transform: scaleX(1); opacity: 0.22; }
          50% { transform: scaleX(0.84); opacity: 0.14; }
        }
        .sw-hover {
          animation: sw-robot-hover 3.6s ease-in-out infinite;
          transform-origin: center center;
        }
        .sw-wave-arm {
          animation: sw-robot-wave 1.9s ease-in-out infinite;
          transform-origin: 132px 118px;
        }
        .sw-blink {
          animation: sw-antenna-blink 2.1s ease-in-out infinite;
          transform-origin: center;
          transform-box: fill-box;
        }
        .sw-thruster {
          animation: sw-thruster-pulse 1.6s ease-in-out infinite;
          transform-origin: top center;
          transform-box: fill-box;
        }
        .sw-shadow {
          animation: sw-shadow-breathe 3.6s ease-in-out infinite;
          transform-origin: center;
          transform-box: fill-box;
        }
        .sw-talk {
          animation: sw-mouth-talk 0.28s ease-in-out infinite;
          transform-origin: center;
          transform-box: fill-box;
        }
        @media (prefers-reduced-motion: reduce) {
          .sw-hover,
          .sw-wave-arm,
          .sw-blink,
          .sw-thruster,
          .sw-shadow,
          .sw-talk {
            animation: none !important;
          }
        }
      `}</style>

      <svg viewBox="0 0 200 230" className="h-full w-full overflow-visible">
        {/* Soft hover base pad & shadow */}
        <ellipse
          cx="100"
          cy="212"
          rx="46"
          ry="8"
          fill="#EAE6DF"
          stroke="#1C1917"
          strokeWidth="1.8"
        />
        <ellipse
          cx="100"
          cy="211"
          rx="28"
          ry="4.2"
          fill="#B45309"
          opacity="0.18"
          className={active ? "sw-shadow" : undefined}
        />
        <ellipse
          cx="100"
          cy="202"
          rx="32"
          ry="5"
          fill="#1C1917"
          opacity="0.16"
          className={active ? "sw-shadow" : undefined}
        />

        {/* Hovering robot assembly */}
        <g className={active ? "sw-hover" : undefined}>
          {/* Subtle thruster jet cone */}
          <g className={active ? "sw-thruster" : undefined}>
            <path d="M90 174 L110 174 L104 198 L96 198 Z" fill="#EAE6DF" opacity="0.85" />
            <path d="M94 174 L106 174 L102 194 L98 194 Z" fill="#B45309" opacity="0.32" />
            <path d="M97 174 L103 174 L101 186 L99 186 Z" fill="#F6F5F2" opacity="0.9" />
          </g>

          {/* Tapered lower hover nozzle */}
          <path
            d="M84 162 L116 162 L112 174 L88 174 Z"
            fill="#EAE6DF"
            stroke="#1C1917"
            strokeWidth="2.2"
            strokeLinejoin="round"
          />
          <line x1="87" y1="168" x2="113" y2="168" stroke="#1C1917" strokeWidth="1.4" />

          {/* ---- ANTENNA / TOP PROP PER AGENT ---- */}
          {id === "intro" && (
            <g>
              {/* Headset arch + glowing lightbulb antenna */}
              <path
                d="M54 78 C54 42 146 42 146 78"
                fill="none"
                stroke="#1C1917"
                strokeWidth="2.6"
              />
              <circle
                cx="100"
                cy="34"
                r="10"
                fill="#FFFFFF"
                stroke="#1C1917"
                strokeWidth="2.2"
                className={active ? "sw-blink" : undefined}
              />
              <path d="M96 34 Q100 28 104 34" fill="none" stroke="#B45309" strokeWidth="1.8" />
              <circle cx="100" cy="34" r="3" fill="#B45309" opacity="0.7" />
              <rect
                x="95"
                y="42"
                width="10"
                height="6"
                rx="1.5"
                fill="#EAE6DF"
                stroke="#1C1917"
                strokeWidth="1.8"
              />
              {/* Tiny ray ticks */}
              <g stroke="#B45309" strokeWidth="1.5" strokeLinecap="round" opacity="0.8">
                <line x1="100" y1="17" x2="100" y2="21" />
                <line x1="85" y1="24" x2="88" y2="27" />
                <line x1="115" y1="24" x2="112" y2="27" />
              </g>
            </g>
          )}

          {id === "agentA" && (
            <g>
              <line x1="100" y1="34" x2="100" y2="54" stroke="#1C1917" strokeWidth="2.2" />
              <circle cx="100" cy="31" r="5" fill="#EAE6DF" stroke="#1C1917" strokeWidth="2" />
              <circle
                cx="100"
                cy="31"
                r="2.2"
                fill="#B45309"
                className={active ? "sw-blink" : undefined}
              />
            </g>
          )}

          {id === "agentB" && (
            <g>
              <line x1="100" y1="38" x2="100" y2="54" stroke="#1C1917" strokeWidth="2.2" />
              <path
                d="M84 36 Q100 16 116 36 Z"
                fill="#EAE6DF"
                stroke="#1C1917"
                strokeWidth="2.2"
                transform="rotate(-14 100 32)"
              />
              <circle
                cx="99"
                cy="25"
                r="2.6"
                fill="#B45309"
                className={active ? "sw-blink" : undefined}
              />
            </g>
          )}

          {id === "agentC" && (
            <g>
              {/* Dual small vacuum bulbs */}
              <path d="M84 54 L80 40" stroke="#1C1917" strokeWidth="2.2" />
              <path d="M116 54 L120 40" stroke="#1C1917" strokeWidth="2.2" />
              <rect
                x="73"
                y="29"
                width="12"
                height="14"
                rx="5"
                fill="#F6F5F2"
                stroke="#1C1917"
                strokeWidth="2"
              />
              <rect
                x="115"
                y="29"
                width="12"
                height="14"
                rx="5"
                fill="#F6F5F2"
                stroke="#1C1917"
                strokeWidth="2"
              />
              <circle
                cx="79"
                cy="36"
                r="2.2"
                fill="#B45309"
                className={active ? "sw-blink" : undefined}
              />
              <circle cx="121" cy="36" r="2.2" fill="#B45309" opacity="0.65" />
            </g>
          )}

          {id === "agentD" && (
            <g>
              {/* Compass dial antenna */}
              <line x1="100" y1="42" x2="100" y2="54" stroke="#1C1917" strokeWidth="2.2" />
              <circle cx="100" cy="30" r="12" fill="#FFFFFF" stroke="#1C1917" strokeWidth="2.2" />
              <circle cx="100" cy="30" r="8.5" fill="#F6F5F2" stroke="#1C1917" strokeWidth="1.2" />
              <polygon points="100,22 103,30 100,38 97,30" fill="#1C1917" />
              <polygon points="100,22 103,30 100,30" fill="#B45309" />
            </g>
          )}

          {id === "agentE" && (
            <g>
              {/* Classic rounded dome cap + side antenna */}
              <path
                d="M72 54 C72 44 128 44 128 54"
                fill="#EAE6DF"
                stroke="#1C1917"
                strokeWidth="2.2"
              />
              <line x1="66" y1="62" x2="66" y2="38" stroke="#1C1917" strokeWidth="2" />
              <circle
                cx="66"
                cy="36"
                r="3.4"
                fill="#B45309"
                stroke="#1C1917"
                strokeWidth="1.6"
                className={active ? "sw-blink" : undefined}
              />
            </g>
          )}

          {id === "agentF" && (
            <g>
              {/* Compact warning beacon dome */}
              <rect
                x="90"
                y="48"
                width="20"
                height="7"
                rx="2"
                fill="#EAE6DF"
                stroke="#1C1917"
                strokeWidth="2"
              />
              <path
                d="M92 48 C92 34 108 34 108 48 Z"
                fill="#FFFFFF"
                stroke="#1C1917"
                strokeWidth="2.2"
              />
              <circle
                cx="100"
                cy="42"
                r="3.2"
                fill="#B45309"
                className={active ? "sw-blink" : undefined}
              />
              <g stroke="#B45309" strokeWidth="1.4" strokeLinecap="round" opacity="0.7">
                <line x1="100" y1="26" x2="100" y2="30" />
                <line x1="88" y1="31" x2="91" y2="34" />
                <line x1="112" y1="31" x2="109" y2="34" />
              </g>
            </g>
          )}

          {/* Side ears */}
          <rect
            x="55"
            y="70"
            width="9"
            height="22"
            rx="4"
            fill="#EAE6DF"
            stroke="#1C1917"
            strokeWidth="2"
          />
          <rect
            x="136"
            y="70"
            width="9"
            height="22"
            rx="4"
            fill="#EAE6DF"
            stroke="#1C1917"
            strokeWidth="2"
          />
          <circle cx="59.5" cy="81" r="2.2" fill="#B45309" />
          <circle cx="140.5" cy="81" r="2.2" fill="#B45309" />

          {/* Head casing */}
          <rect
            x="64"
            y="54"
            width="72"
            height="48"
            rx={id === "agentE" ? 20 : 12}
            fill="#F6F5F2"
            stroke="#1C1917"
            strokeWidth="2.4"
          />

          {/* Face CRT Screen */}
          <rect x="72" y="62" width="56" height="32" rx="7" fill="#1C1917" />

          {/* Eyes / visor content */}
          {id === "agentB" ? (
            /* Binocular scanner lenses */
            <g>
              <circle cx="87" cy="78" r="9.5" fill="#F6F5F2" stroke="#1C1917" strokeWidth="2" />
              <circle cx="113" cy="78" r="9.5" fill="#F6F5F2" stroke="#1C1917" strokeWidth="2" />
              <circle cx="87" cy="78" r="5" fill="#1C1917" />
              <circle cx="113" cy="78" r="5" fill="#1C1917" />
              <circle cx="85" cy="76" r="1.8" fill="#B45309" />
              <circle cx="111" cy="76" r="1.8" fill="#F6F5F2" />
            </g>
          ) : id === "agentD" ? (
            /* Rising trend-line visor */
            <g>
              <line x1="78" y1="86" x2="122" y2="86" stroke="#57534E" strokeWidth="1" />
              <polyline
                points="79,84 91,77 101,80 118,68"
                fill="none"
                stroke="#F6F5F2"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <polyline
                points="111,68 118,68 118,75"
                fill="none"
                stroke="#B45309"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </g>
          ) : (
            <g>
              <rect x="82" y="70" width="9" height="8" rx="3" fill="#F6F5F2" />
              <rect x="109" y="70" width="9" height="8" rx="3" fill="#F6F5F2" />
              <circle cx="86.5" cy="74" r="1.6" fill="#B45309" />
              <circle cx="113.5" cy="74" r="1.6" fill="#B45309" />
            </g>
          )}

          {/* Mouth / speaking pulse */}
          {id !== "agentB" && id !== "agentD" && (
            <g className={speaking ? "sw-talk" : undefined}>
              {speaking ? (
                <rect x="88" y="83" width="24" height="5" rx="2.5" fill="#B45309" />
              ) : (
                <path
                  d="M90 84 Q100 90 110 84"
                  fill="none"
                  stroke="#F6F5F2"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                />
              )}
            </g>
          )}

          {/* Neck */}
          <rect
            x="91"
            y="102"
            width="18"
            height="8"
            rx="2"
            fill="#EAE6DF"
            stroke="#1C1917"
            strokeWidth="2"
          />

          {/* ---- LEFT ARM (resting / holding prop) ---- */}
          <g>
            <circle cx="63" cy="118" r="6" fill="#EAE6DF" stroke="#1C1917" strokeWidth="2" />
            <path
              d="M60 120 L48 136 L60 144"
              fill="none"
              stroke="#1C1917"
              strokeWidth="9"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M60 120 L48 136 L60 144"
              fill="none"
              stroke="#F6F5F2"
              strokeWidth="4.6"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </g>

          {/* ---- RIGHT ARM (waving or holding flag) ---- */}
          <g className={active && id !== "agentF" ? "sw-wave-arm" : undefined}>
            <circle cx="137" cy="118" r="6" fill="#EAE6DF" stroke="#1C1917" strokeWidth="2" />
            <path
              d="M140 120 L156 106 L159 90"
              fill="none"
              stroke="#1C1917"
              strokeWidth="9"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M140 120 L156 106 L159 90"
              fill="none"
              stroke="#F6F5F2"
              strokeWidth="4.6"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            {/* Hand */}
            <circle cx="159" cy="88" r="6" fill="#EAE6DF" stroke="#1C1917" strokeWidth="2" />
            {id === "agentF" && (
              /* Risk Review small warning flag */
              <g>
                <line x1="161" y1="88" x2="161" y2="54" stroke="#1C1917" strokeWidth="2.4" />
                <path
                  d="M161 54 L184 62 L161 72 Z"
                  fill="#F6F5F2"
                  stroke="#1C1917"
                  strokeWidth="2"
                  strokeLinejoin="round"
                />
                <circle cx="169" cy="63" r="2.2" fill="#B45309" />
              </g>
            )}
          </g>

          {/* Torso */}
          <rect
            x="68"
            y="110"
            width="64"
            height="52"
            rx="11"
            fill="#F6F5F2"
            stroke="#1C1917"
            strokeWidth="2.4"
          />

          {/* ---- CHEST DETAILS & FOREGROUND PROPS ---- */}
          {id === "intro" && (
            <g>
              {/* Chest mini indicator panel */}
              <rect
                x="86"
                y="122"
                width="32"
                height="26"
                rx="4"
                fill="#EAE6DF"
                stroke="#1C1917"
                strokeWidth="1.8"
              />
              <line x1="92" y1="130" x2="112" y2="130" stroke="#1C1917" strokeWidth="1.5" />
              <line x1="92" y1="136" x2="106" y2="136" stroke="#1C1917" strokeWidth="1.5" />
              <circle cx="111" cy="141" r="2.5" fill="#B45309" />
              {/* Clipboard prop on left */}
              <g transform="rotate(-8 62 146)">
                <rect
                  x="46"
                  y="132"
                  width="30"
                  height="36"
                  rx="3.5"
                  fill="#FFFFFF"
                  stroke="#1C1917"
                  strokeWidth="2"
                />
                <rect
                  x="55"
                  y="129"
                  width="12"
                  height="6"
                  rx="1.5"
                  fill="#EAE6DF"
                  stroke="#1C1917"
                  strokeWidth="1.6"
                />
                <line x1="52" y1="142" x2="70" y2="142" stroke="#1C1917" strokeWidth="1.4" />
                <line x1="52" y1="149" x2="68" y2="149" stroke="#1C1917" strokeWidth="1.4" />
                <line x1="52" y1="156" x2="64" y2="156" stroke="#B45309" strokeWidth="1.6" />
              </g>
            </g>
          )}

          {id === "agentA" && (
            <g>
              {/* Chest dial */}
              <circle cx="112" cy="134" r="10" fill="#FFFFFF" stroke="#1C1917" strokeWidth="1.8" />
              <line
                x1="112"
                y1="134"
                x2="117"
                y2="128"
                stroke="#B45309"
                strokeWidth="2"
                strokeLinecap="round"
              />
              <circle cx="112" cy="134" r="1.8" fill="#1C1917" />
              {/* Checklist clipboard */}
              <g transform="rotate(-10 72 148)">
                <rect
                  x="54"
                  y="132"
                  width="32"
                  height="38"
                  rx="3.5"
                  fill="#FFFFFF"
                  stroke="#1C1917"
                  strokeWidth="2"
                />
                <rect
                  x="64"
                  y="129"
                  width="12"
                  height="6"
                  rx="1.5"
                  fill="#EAE6DF"
                  stroke="#1C1917"
                  strokeWidth="1.6"
                />
                <path
                  d="M60 143 L62.5 145.5 L67 140.5"
                  fill="none"
                  stroke="#B45309"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                />
                <line x1="70" y1="143" x2="80" y2="143" stroke="#1C1917" strokeWidth="1.4" />
                <path
                  d="M60 152 L62.5 154.5 L67 149.5"
                  fill="none"
                  stroke="#1C1917"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                />
                <line x1="70" y1="152" x2="80" y2="152" stroke="#1C1917" strokeWidth="1.4" />
                <line x1="60" y1="160" x2="78" y2="160" stroke="#1C1917" strokeWidth="1.4" />
              </g>
            </g>
          )}

          {id === "agentB" && (
            <g>
              {/* Magnifying glass held over chest */}
              <circle cx="94" cy="138" r="15" fill="#FFFFFF" stroke="#1C1917" strokeWidth="2.8" />
              <circle cx="94" cy="138" r="11" fill="#F6F5F2" stroke="#B45309" strokeWidth="1.5" />
              <path
                d="M88 134 Q92 130 98 132"
                fill="none"
                stroke="#1C1917"
                strokeWidth="1.3"
                strokeLinecap="round"
                opacity="0.5"
              />
              <line
                x1="83"
                y1="149"
                x2="72"
                y2="162"
                stroke="#1C1917"
                strokeWidth="5"
                strokeLinecap="round"
              />
            </g>
          )}

          {id === "agentC" && (
            <g>
              {/* Bar-chart chest screen */}
              <rect x="80" y="121" width="40" height="24" rx="4" fill="#1C1917" />
              <rect x="86" y="135" width="5" height="6" rx="1" fill="#F6F5F2" />
              <rect x="94" y="131" width="5" height="10" rx="1" fill="#B45309" />
              <rect x="102" y="127" width="5" height="14" rx="1" fill="#F6F5F2" />
              <rect x="110" y="133" width="5" height="8" rx="1" fill="#EAE6DF" />
              {/* Small caliper prop on left */}
              <g transform="rotate(-32 62 152)" stroke="#1C1917" strokeWidth="2.2" fill="#EAE6DF">
                <rect x="50" y="146" width="32" height="5" rx="1" />
                <path d="M56 146 V135 L60 139 V146 Z" />
                <path d="M68 146 V135 L64 139 V146 Z" />
              </g>
            </g>
          )}

          {id === "agentD" && (
            <g>
              {/* Secondary mini chart window */}
              <rect x="80" y="121" width="40" height="22" rx="4" fill="#1C1917" />
              <polyline
                points="85,137 94,132 103,134 114,126"
                fill="none"
                stroke="#F6F5F2"
                strokeWidth="1.8"
                strokeLinecap="round"
              />
              <circle cx="114" cy="126" r="2.2" fill="#B45309" />
              {/* Rolled scroll on left */}
              <g transform="rotate(-24 64 148)">
                <rect
                  x="44"
                  y="142"
                  width="40"
                  height="10"
                  rx="4"
                  fill="#FFFFFF"
                  stroke="#1C1917"
                  strokeWidth="2"
                />
                <circle cx="46" cy="147" r="3" fill="#EAE6DF" stroke="#1C1917" strokeWidth="1.4" />
                <line x1="62" y1="142" x2="62" y2="152" stroke="#B45309" strokeWidth="2" />
              </g>
            </g>
          )}

          {id === "agentE" && (
            <g>
              {/* Chest interlocking gears */}
              <circle
                cx="92"
                cy="128"
                r="8"
                fill="#EAE6DF"
                stroke="#1C1917"
                strokeWidth="2"
                strokeDasharray="3 2"
              />
              <circle cx="92" cy="128" r="3" fill="#B45309" />
              <circle
                cx="108"
                cy="130"
                r="6"
                fill="#FFFFFF"
                stroke="#1C1917"
                strokeWidth="1.8"
                strokeDasharray="2.5 2"
              />
              <circle cx="108" cy="130" r="2" fill="#1C1917" />
              {/* Unfolded roadmap scroll */}
              <g>
                <rect
                  x="66"
                  y="138"
                  width="68"
                  height="28"
                  rx="4"
                  fill="#FFFFFF"
                  stroke="#1C1917"
                  strokeWidth="2"
                />
                <path
                  d="M76 156 Q90 144 102 154 T124 146"
                  fill="none"
                  stroke="#B45309"
                  strokeWidth="1.8"
                  strokeDasharray="3 2"
                />
                <circle cx="76" cy="156" r="2.2" fill="#1C1917" />
                <circle cx="124" cy="146" r="2.6" fill="#B45309" />
              </g>
            </g>
          )}

          {id === "agentF" && (
            <g>
              {/* Shield emblem on chest */}
              <path
                d="M100 120 L116 126 V139 C116 147 108 153 100 156 C92 153 84 147 84 139 V126 Z"
                fill="#FFFFFF"
                stroke="#1C1917"
                strokeWidth="2.2"
              />
              <path
                d="M100 125 L111 129.5 V138.5 C111 144 106 148.5 100 151 C94 148.5 89 144 89 138.5 V129.5 Z"
                fill="#EAE6DF"
                stroke="#B45309"
                strokeWidth="1.6"
              />
              <path
                d="M95 138 L98.5 141.5 L106 133.5"
                fill="none"
                stroke="#1C1917"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </g>
          )}
        </g>
      </svg>
    </div>
  );
}
