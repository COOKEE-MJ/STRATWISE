import type { AgentDeckId } from "@/i18n/agent-deck-data";

type Props = {
  id: AgentDeckId;
  active?: boolean;
  speaking?: boolean;
};

/**
 * Vintage-tech inline SVG robot illustrations rendered strictly in the Stratwise
 * palette (#1C1917 charcoal, #B45309 copper, #F6F5F2 warm stone, #FFFFFF crisp).
 */
export function AgentRobotArt({ id, active = false, speaking = false }: Props) {
  return (
    <div
      className="relative flex size-44 shrink-0 items-center justify-center rounded-2xl border border-[#E5E2DC] bg-[#F6F5F2] sm:size-48"
      aria-hidden="true"
    >
      <style>{`
        @keyframes stratwise-robot-sway {
          0%, 100% { transform: translateY(0px) rotate(-0.6deg); }
          50% { transform: translateY(-4px) rotate(0.6deg); }
        }
        @keyframes stratwise-robot-pulse {
          0%, 100% { opacity: 0.7; transform: scale(1); }
          50% { opacity: 1; transform: scale(1.18); }
        }
        @keyframes stratwise-robot-wave {
          0%, 100% { transform: rotate(0deg); }
          25% { transform: rotate(-18deg); }
          75% { transform: rotate(10deg); }
        }
        @keyframes stratwise-robot-talk {
          0%, 100% { transform: scaleY(0.6); }
          50% { transform: scaleY(1.35); }
        }
        .sw-robot-sway {
          animation: stratwise-robot-sway 4.2s ease-in-out infinite;
          transform-origin: center bottom;
        }
        .sw-robot-pulse {
          animation: stratwise-robot-pulse 2.2s ease-in-out infinite;
          transform-origin: center;
          transform-box: fill-box;
        }
        .sw-robot-wave {
          animation: stratwise-robot-wave 1.8s ease-in-out infinite;
          transform-origin: 14px 104px;
        }
        .sw-robot-talk {
          animation: stratwise-robot-talk 0.32s ease-in-out infinite;
          transform-origin: center;
          transform-box: fill-box;
        }
        @media (prefers-reduced-motion: reduce) {
          .sw-robot-sway,
          .sw-robot-pulse,
          .sw-robot-wave,
          .sw-robot-talk {
            animation: none !important;
          }
        }
      `}</style>

      {/* Subtle vintage grid backdrop */}
      <svg viewBox="0 0 180 180" className="h-full w-full p-2">
        <defs>
          <pattern id={`grid-${id}`} width="18" height="18" patternUnits="userSpaceOnUse">
            <path d="M 18 0 L 0 0 0 18" fill="none" stroke="#E5E2DC" strokeWidth="0.7" />
          </pattern>
        </defs>
        <rect x="4" y="4" width="172" height="172" rx="14" fill={`url(#grid-${id})`} />
        <ellipse cx="90" cy="158" rx="44" ry="7" fill="#1C1917" opacity="0.09" />

        <g className={active ? "sw-robot-sway" : undefined}>
          {/* Antenna / crest unique to each helper */}
          {id === "intro" && (
            <g>
              <line x1="90" y1="30" x2="90" y2="48" stroke="#1C1917" strokeWidth="3.5" />
              <circle
                cx="90"
                cy="25"
                r="7"
                fill="#B45309"
                stroke="#1C1917"
                strokeWidth="2.5"
                className={active ? "sw-robot-pulse" : undefined}
              />
            </g>
          )}
          {id === "agentA" && (
            <g>
              <line x1="90" y1="28" x2="90" y2="48" stroke="#1C1917" strokeWidth="3.5" />
              <rect
                x="78"
                y="20"
                width="24"
                height="12"
                rx="4"
                fill="#B45309"
                stroke="#1C1917"
                strokeWidth="2.5"
                className={active ? "sw-robot-pulse" : undefined}
              />
            </g>
          )}
          {id === "agentB" && (
            <g>
              <line x1="90" y1="32" x2="90" y2="48" stroke="#1C1917" strokeWidth="3.5" />
              <path d="M72 30 Q90 12 108 30 Z" fill="#FFFFFF" stroke="#1C1917" strokeWidth="2.5" />
              <circle
                cx="90"
                cy="22"
                r="4"
                fill="#B45309"
                className={active ? "sw-robot-pulse" : undefined}
              />
            </g>
          )}
          {id === "agentC" && (
            <g>
              <line x1="78" y1="30" x2="84" y2="48" stroke="#1C1917" strokeWidth="3" />
              <line x1="102" y1="30" x2="96" y2="48" stroke="#1C1917" strokeWidth="3" />
              <circle cx="77" cy="28" r="4.5" fill="#B45309" stroke="#1C1917" strokeWidth="2" />
              <circle cx="103" cy="28" r="4.5" fill="#1C1917" />
            </g>
          )}
          {id === "agentD" && (
            <g>
              <line x1="72" y1="24" x2="72" y2="48" stroke="#1C1917" strokeWidth="3" />
              <line x1="108" y1="28" x2="108" y2="48" stroke="#1C1917" strokeWidth="3" />
              <circle
                cx="72"
                cy="22"
                r="5"
                fill="#B45309"
                className={active ? "sw-robot-pulse" : undefined}
              />
              <circle cx="108" cy="26" r="4.5" fill="#B45309" />
            </g>
          )}
          {id === "agentE" && (
            <g>
              <line x1="90" y1="22" x2="90" y2="48" stroke="#1C1917" strokeWidth="3.5" />
              <path d="M90 22 L112 28 L90 36 Z" fill="#B45309" stroke="#1C1917" strokeWidth="2" />
            </g>
          )}
          {id === "agentF" && (
            <g>
              <path
                d="M74 48 C74 26 106 26 106 48 Z"
                fill="#B45309"
                stroke="#1C1917"
                strokeWidth="2.5"
                className={active ? "sw-robot-pulse" : undefined}
              />
              <rect x="87" y="31" width="6" height="9" rx="2" fill="#FFFFFF" />
            </g>
          )}

          {/* Side ears */}
          <rect
            x="38"
            y="64"
            width="12"
            height="22"
            rx="4"
            fill="#B45309"
            stroke="#1C1917"
            strokeWidth="2.5"
          />
          <rect
            x="130"
            y="64"
            width="12"
            height="22"
            rx="4"
            fill="#B45309"
            stroke="#1C1917"
            strokeWidth="2.5"
          />

          {/* Head */}
          <rect
            x="48"
            y="48"
            width="84"
            height="54"
            rx={id === "intro" ? 20 : 12}
            fill="#FFFFFF"
            stroke="#1C1917"
            strokeWidth="3"
          />
          {/* CRT Face Screen */}
          <rect x="57" y="57" width="66" height="36" rx="8" fill="#1C1917" />

          {/* Eyes */}
          <circle cx="75" cy="72" r={id === "agentA" ? 6.5 : 5} fill="#F6F5F2" />
          <circle cx="105" cy="72" r="5" fill="#F6F5F2" />
          <circle cx="75" cy="72" r={id === "agentA" ? 3 : 2.2} fill="#B45309" />
          <circle cx="105" cy="72" r="2.2" fill="#B45309" />
          {id === "agentC" && (
            <g stroke="#B45309" strokeWidth="2" fill="none">
              <circle cx="75" cy="72" r="8" />
              <circle cx="105" cy="72" r="8" />
              <line x1="83" y1="72" x2="97" y2="72" />
            </g>
          )}

          {/* Mouth / speaking waveform */}
          <g className={speaking ? "sw-robot-talk" : undefined}>
            {speaking ? (
              <rect x="76" y="81" width="28" height="6" rx="3" fill="#B45309" />
            ) : (
              <path
                d="M78 83 Q90 89 102 83"
                fill="none"
                stroke="#F6F5F2"
                strokeWidth="2.6"
                strokeLinecap="round"
              />
            )}
          </g>

          {/* Neck */}
          <rect x="80" y="102" width="20" height="8" rx="2" fill="#1C1917" />

          {/* Left Arm */}
          <g className={id === "intro" && active ? "sw-robot-wave" : undefined}>
            <rect
              x="36"
              y="110"
              width="16"
              height="32"
              rx="8"
              fill="#FFFFFF"
              stroke="#1C1917"
              strokeWidth="2.8"
            />
            <circle cx="44" cy="144" r="5" fill="#B45309" stroke="#1C1917" strokeWidth="2" />
          </g>

          {/* Right Arm */}
          <rect
            x="128"
            y="110"
            width="16"
            height="32"
            rx="8"
            fill="#FFFFFF"
            stroke="#1C1917"
            strokeWidth="2.8"
          />
          <circle cx="136" cy="144" r="5" fill="#B45309" stroke="#1C1917" strokeWidth="2" />

          {/* Torso */}
          <rect
            x="54"
            y="110"
            width="72"
            height="44"
            rx="10"
            fill="#FFFFFF"
            stroke="#1C1917"
            strokeWidth="3"
          />

          {/* Chest badge unique to each helper */}
          {id === "intro" && (
            <g>
              <rect
                x="72"
                y="120"
                width="36"
                height="24"
                rx="6"
                fill="#F6F5F2"
                stroke="#1C1917"
                strokeWidth="2"
              />
              <path d="M90 125 L94 132 L90 139 L86 132 Z" fill="#B45309" />
            </g>
          )}
          {id === "agentA" && (
            <g>
              <rect
                x="70"
                y="119"
                width="40"
                height="26"
                rx="5"
                fill="#F6F5F2"
                stroke="#1C1917"
                strokeWidth="2"
              />
              <path
                d="M79 132 L87 139 L101 125"
                fill="none"
                stroke="#B45309"
                strokeWidth="3.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </g>
          )}
          {id === "agentB" && (
            <g>
              <circle cx="90" cy="132" r="13" fill="#F6F5F2" stroke="#1C1917" strokeWidth="2" />
              <circle cx="88" cy="130" r="6" fill="none" stroke="#B45309" strokeWidth="2.5" />
              <line
                x1="92.5"
                y1="134.5"
                x2="98"
                y2="140"
                stroke="#1C1917"
                strokeWidth="2.8"
                strokeLinecap="round"
              />
            </g>
          )}
          {id === "agentC" && (
            <g>
              <rect
                x="68"
                y="119"
                width="44"
                height="26"
                rx="5"
                fill="#F6F5F2"
                stroke="#1C1917"
                strokeWidth="2"
              />
              <rect x="75" y="132" width="7" height="9" rx="1.5" fill="#1C1917" />
              <rect x="86" y="126" width="7" height="15" rx="1.5" fill="#B45309" />
              <rect x="97" y="129" width="7" height="12" rx="1.5" fill="#1C1917" />
            </g>
          )}
          {id === "agentD" && (
            <g>
              <rect x="68" y="119" width="44" height="26" rx="5" fill="#1C1917" />
              <polyline
                points="74,139 84,133 93,136 106,125"
                fill="none"
                stroke="#B45309"
                strokeWidth="3"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <circle cx="106" cy="125" r="2.8" fill="#F6F5F2" />
            </g>
          )}
          {id === "agentE" && (
            <g>
              <circle cx="90" cy="132" r="13" fill="#F6F5F2" stroke="#1C1917" strokeWidth="2" />
              <polygon points="90,122 94,132 90,142 86,132" fill="#B45309" />
              <circle cx="90" cy="132" r="2.2" fill="#FFFFFF" />
            </g>
          )}
          {id === "agentF" && (
            <g>
              <path
                d="M90 119 L104 124 V134 C104 140 97 145 90 147 C83 145 76 140 76 134 V124 Z"
                fill="#B45309"
                stroke="#1C1917"
                strokeWidth="2.2"
              />
              <path
                d="M84 133 L89 138 L97 128"
                fill="none"
                stroke="#FFFFFF"
                strokeWidth="2.8"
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
