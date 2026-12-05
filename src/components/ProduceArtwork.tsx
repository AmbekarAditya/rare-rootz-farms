import React from "react";
import type { ProduceItem } from "@/data/produce";

interface ProduceArtworkProps {
  artworkKey: ProduceItem["artworkKey"];
  className?: string;
}

export function ProduceArtwork({ artworkKey, className = "" }: ProduceArtworkProps) {
  return (
    <div
      className={`relative w-full h-44 bg-[#F6F6F6] overflow-hidden flex items-center justify-center select-none ${className}`}
    >
      {/* Subtle architectural grading grid lines */}
      <div
        className="absolute inset-0 opacity-[0.045] pointer-events-none"
        style={{
          backgroundImage:
            "linear-gradient(to right, #0A0A0A 1px, transparent 1px), linear-gradient(to bottom, #0A0A0A 1px, transparent 1px)",
          backgroundSize: "24px 24px",
        }}
      />

      {/* Studio soft radial spotlight */}
      <div className="absolute w-36 h-36 rounded-full bg-white/90 blur-xl pointer-events-none" />

      <svg
        viewBox="0 0 240 160"
        className="relative z-10 w-48 h-36 drop-shadow-[0_8px_12px_rgba(10,10,10,0.12)] transition-transform duration-300 group-hover:scale-105"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        {artworkKey === "zucchini" && (
          <g>
            {/* Golden Zucchini behind */}
            <path
              d="M45 108C68 72 135 46 188 46C201 46 207 55 204 65C199 81 132 108 62 126C48 129 38 119 45 108Z"
              fill="#FACC15"
              stroke="#0A0A0A"
              strokeWidth="3.5"
            />
            <path d="M196 49L211 43L208 55" stroke="#0A0A0A" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" fill="#15803D" />
            {/* Dark Green Courgette foreground */}
            <path
              d="M34 116C68 92 142 74 196 82C208 84 212 95 206 104C198 117 124 134 50 135C36 135 26 123 34 116Z"
              fill="#15803D"
              stroke="#0A0A0A"
              strokeWidth="3.5"
            />
            <path d="M58 120C98 109 152 98 188 99" stroke="#86EFAC" strokeWidth="2.5" strokeLinecap="round" strokeDasharray="6 8" />
            <path d="M202 86L218 85L213 96" fill="#166534" stroke="#0A0A0A" strokeWidth="3.5" strokeLinejoin="round" />
          </g>
        )}

        {artworkKey === "bell-peppers" && (
          <g>
            {/* Yellow Bell Pepper */}
            <rect x="48" y="48" width="68" height="76" rx="22" fill="#FACC15" stroke="#0A0A0A" strokeWidth="3.5" />
            <path d="M72 48V122M94 48V122" stroke="#0A0A0A" strokeWidth="2.5" strokeOpacity="0.35" />
            <path d="M82 48C82 35 90 28 98 30" stroke="#15803D" strokeWidth="6" strokeLinecap="round" />
            {/* Red Bell Pepper */}
            <rect x="112" y="54" width="72" height="78" rx="24" fill="#EF4444" stroke="#0A0A0A" strokeWidth="3.5" />
            <path d="M136 56V130M160 56V130" stroke="#0A0A0A" strokeWidth="2.5" strokeOpacity="0.35" />
            <path d="M148 54C148 40 140 32 131 34" stroke="#15803D" strokeWidth="6" strokeLinecap="round" />
            <path d="M124 72C124 66 129 63 133 63" stroke="#FCA5A5" strokeWidth="3" strokeLinecap="round" />
          </g>
        )}

        {artworkKey === "asparagus" && (
          <g>
            {[72, 96, 120, 144, 166].map((x, idx) => (
              <g key={x} transform={`rotate(${(idx - 2) * 4} 120 120)`}>
                <rect x={x} y={32 + (idx % 2) * 6} width="11" height="104" rx="5" fill="#16A34A" stroke="#0A0A0A" strokeWidth="3" />
                <path
                  d={`M${x} ${42 + (idx % 2) * 6}L${x + 5.5} ${22 + (idx % 2) * 6}L${x + 11} ${42 + (idx % 2) * 6}Z`}
                  fill="#15803D"
                  stroke="#0A0A0A"
                  strokeWidth="3"
                  strokeLinejoin="round"
                />
                <path d={`M${x + 1} 58L${x + 5.5} 51L${x + 10} 58`} stroke="#0A0A0A" strokeWidth="2.2" />
              </g>
            ))}
            {/* Pink Kitchen Tie Band */}
            <rect x="66" y="96" width="112" height="13" rx="4" fill="#FF52C1" stroke="#0A0A0A" strokeWidth="3" />
          </g>
        )}

        {artworkKey === "avocado" && (
          <g>
            {/* Whole dark pebbled Hass behind */}
            <path
              d="M78 36C62 36 46 66 46 96C46 122 64 138 86 138C108 138 124 122 124 96C124 66 94 36 78 36Z"
              fill="#1E293B"
              stroke="#0A0A0A"
              strokeWidth="3.5"
            />
            {/* Halved Hass foreground */}
            <path
              d="M148 34C131 34 112 66 112 98C112 125 131 142 154 142C177 142 196 125 196 98C196 66 165 34 148 34Z"
              fill="#166534"
              stroke="#0A0A0A"
              strokeWidth="3.5"
            />
            <path
              d="M149 43C136 43 121 70 121 98C121 120 136 133 154 133C172 133 187 120 187 98C187 70 163 43 149 43Z"
              fill="#BEF264"
              stroke="#0A0A0A"
              strokeWidth="2.5"
            />
            <circle cx="154" cy="101" r="20" fill="#78350F" stroke="#0A0A0A" strokeWidth="3.5" />
            <path d="M146 93C149 89 154 88 158 90" stroke="#FDE68A" strokeWidth="2.5" strokeLinecap="round" />
          </g>
        )}

        {artworkKey === "baby-corn" && (
          <g>
            {[
              { x: 56, y: 42, rot: -14 },
              { x: 104, y: 34, rot: 0 },
              { x: 150, y: 44, rot: 14 },
            ].map((ear, idx) => (
              <g key={idx} transform={`rotate(${ear.rot} ${ear.x + 16} 90)`}>
                <path
                  d={`M${ear.x + 16} ${ear.y}C${ear.x + 6} ${ear.y + 18} ${ear.x + 3} ${ear.y + 68} ${ear.x + 6} ${ear.y + 92}H${ear.x + 26}C${ear.x + 29} ${ear.y + 68} ${ear.x + 26} ${ear.y + 18} ${ear.x + 16} ${ear.y}Z`}
                  fill="#FDE047"
                  stroke="#0A0A0A"
                  strokeWidth="3.2"
                />
                <path
                  d={`M${ear.x + 11} ${ear.y + 24}H${ear.x + 21}M${ear.x + 9} ${ear.y + 42}H${ear.x + 23}M${ear.x + 8} ${ear.y + 60}H${ear.x + 24}M${ear.x + 9} ${ear.y + 78}H${ear.x + 23}`}
                  stroke="#CA8A04"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                />
              </g>
            ))}
          </g>
        )}

        {artworkKey === "purple-cabbage" && (
          <g>
            <circle cx="120" cy="84" r="52" fill="#7E22CE" stroke="#0A0A0A" strokeWidth="3.5" />
            <circle cx="120" cy="84" r="40" fill="#9333EA" stroke="#F3E8FF" strokeWidth="3" />
            <path
              d="M120 44C104 58 104 106 120 124M120 44C138 60 136 106 120 124M84 74C102 68 138 68 156 74M86 98C104 106 136 106 154 98"
              stroke="#FAF5FF"
              strokeWidth="3"
              strokeLinecap="round"
            />
            <path d="M114 122H126L123 136H117L114 122Z" fill="#F3E8FF" stroke="#0A0A0A" strokeWidth="2.5" />
          </g>
        )}

        {artworkKey === "cherry-tomatoes" && (
          <g>
            <path d="M54 52C94 42 148 44 188 58" stroke="#15803D" strokeWidth="4" strokeLinecap="round" />
            {[
              { cx: 68, cy: 82, fill: "#EF4444" },
              { cx: 106, cy: 104, fill: "#FACC15" },
              { cx: 138, cy: 78, fill: "#EF4444" },
              { cx: 174, cy: 98, fill: "#EF4444" },
            ].map((t, i) => (
              <g key={i}>
                <path d={`M${t.cx} 50L${t.cx} ${t.cy - 18}`} stroke="#15803D" strokeWidth="3" />
                <circle cx={t.cx} cy={t.cy} r="21" fill={t.fill} stroke="#0A0A0A" strokeWidth="3.2" />
                <path d={`M${t.cx - 8} ${t.cy - 8}C${t.cx - 5} ${t.cy - 12} ${t.cx} ${t.cy - 13} ${t.cx + 3} ${t.cy - 12}`} stroke="#FFFFFF" strokeWidth="2.5" strokeLinecap="round" />
              </g>
            ))}
          </g>
        )}

        {artworkKey === "arugula" && (
          <g>
            {[-22, 0, 22].map((deg, idx) => (
              <g key={deg} transform={`rotate(${deg} 120 132)`}>
                <path
                  d="M120 132V34M120 34C106 34 98 46 108 56C94 60 92 76 108 82C96 90 98 106 114 110L120 124L126 110C142 106 144 90 132 82C148 76 146 60 132 56C142 46 134 34 120 34Z"
                  fill={idx === 1 ? "#22C55E" : "#15803D"}
                  stroke="#0A0A0A"
                  strokeWidth="3.2"
                  strokeLinejoin="round"
                />
                <path d="M120 126V44" stroke="#DCFCE7" strokeWidth="2.2" strokeLinecap="round" />
              </g>
            ))}
          </g>
        )}

        {artworkKey === "butterhead" && (
          <g>
            {/* Lollo Rosso burgundy frills behind */}
            <circle cx="94" cy="78" r="38" fill="#881337" stroke="#0A0A0A" strokeWidth="3.2" />
            <circle cx="148" cy="78" r="38" fill="#9F1239" stroke="#0A0A0A" strokeWidth="3.2" />
            {/* Butterhead emerald rosette */}
            <circle cx="120" cy="88" r="42" fill="#22C55E" stroke="#0A0A0A" strokeWidth="3.5" />
            <circle cx="120" cy="90" r="28" fill="#86EFAC" stroke="#0A0A0A" strokeWidth="3" />
            <circle cx="120" cy="92" r="15" fill="#DCFCE7" stroke="#0A0A0A" strokeWidth="2.5" />
          </g>
        )}

        {artworkKey === "baby-spinach" && (
          <g>
            {[
              { cx: 82, cy: 84, rot: -24, fill: "#15803D" },
              { cx: 156, cy: 86, rot: 22, fill: "#16A34A" },
              { cx: 120, cy: 76, rot: 0, fill: "#22C55E" },
            ].map((leaf, i) => (
              <g key={i} transform={`rotate(${leaf.rot} ${leaf.cx} ${leaf.cy + 36})`}>
                <path
                  d={`M${leaf.cx} ${leaf.cy - 34}C${leaf.cx - 26} ${leaf.cy - 30} ${leaf.cx - 32} ${leaf.cy + 8} ${leaf.cx} ${leaf.cy + 26}C${leaf.cx + 32} ${leaf.cy + 8} ${leaf.cx + 26} ${leaf.cy - 30} ${leaf.cx} ${leaf.cy - 34}Z`}
                  fill={leaf.fill}
                  stroke="#0A0A0A"
                  strokeWidth="3.2"
                />
                <path d={`M${leaf.cx} ${leaf.cy - 22}V${leaf.cy + 42}`} stroke="#0A0A0A" strokeWidth="3" strokeLinecap="round" />
              </g>
            ))}
          </g>
        )}

        {artworkKey === "micro-basil" && (
          <g>
            {/* Punnet Tray */}
            <path d="M52 108H188L176 138H64L52 108Z" fill="#0A0A0A" />
            <rect x="70" y="116" width="100" height="8" rx="4" fill="#FF52C1" />
            {[68, 92, 118, 144, 168].map((x, idx) => (
              <g key={x}>
                <path d={`M${x} 108V${58 + (idx % 2) * 8}`} stroke="#16A34A" strokeWidth="3.5" strokeLinecap="round" />
                <ellipse cx={x - 10} cy={56 + (idx % 2) * 8} rx="11" ry="7" transform={`rotate(-20 ${x - 10} 56)`} fill="#22C55E" stroke="#0A0A0A" strokeWidth="2.8" />
                <ellipse cx={x + 10} cy={56 + (idx % 2) * 8} rx="11" ry="7" transform={`rotate(20 ${x + 10} 56)`} fill="#22C55E" stroke="#0A0A0A" strokeWidth="2.8" />
              </g>
            ))}
          </g>
        )}

        {artworkKey === "red-amaranth" && (
          <g>
            <path d="M52 110H188L176 138H64L52 110Z" fill="#0A0A0A" />
            {[66, 88, 110, 132, 154, 174].map((x, idx) => (
              <g key={x}>
                <path d={`M${x} 110C${x - 3} 88 ${x + 3} 74 ${x} ${52 + (idx % 2) * 10}`} stroke="#FF52C1" strokeWidth="3.5" strokeLinecap="round" />
                <ellipse cx={x - 8} cy={50 + (idx % 2) * 10} rx="9" ry="6" transform={`rotate(-25 ${x - 8} 50)`} fill="#E11D48" stroke="#0A0A0A" strokeWidth="2.6" />
                <ellipse cx={x + 8} cy={50 + (idx % 2) * 10} rx="9" ry="6" transform={`rotate(25 ${x + 8} 50)`} fill="#FF52C1" stroke="#0A0A0A" strokeWidth="2.6" />
              </g>
            ))}
          </g>
        )}

        {artworkKey === "italian-herbs" && (
          <g>
            {/* Rosemary needles left */}
            <path d="M74 134L98 38" stroke="#0A0A0A" strokeWidth="3.5" strokeLinecap="round" />
            {[52, 68, 84, 100, 114].map((y, idx) => (
              <g key={y}>
                <path d={`M${94 - idx * 4} ${y}L${76 - idx * 4} ${y - 12}`} stroke="#15803D" strokeWidth="4" strokeLinecap="round" />
                <path d={`M${94 - idx * 4} ${y}L${110 - idx * 4} ${y - 8}`} stroke="#15803D" strokeWidth="4" strokeLinecap="round" />
              </g>
            ))}
            {/* Sweet Basil sprig right */}
            <path d="M148 134V46" stroke="#0A0A0A" strokeWidth="3.5" strokeLinecap="round" />
            <ellipse cx="130" cy="68" rx="18" ry="11" transform="rotate(-25 130 68)" fill="#22C55E" stroke="#0A0A0A" strokeWidth="3" />
            <ellipse cx="166" cy="68" rx="18" ry="11" transform="rotate(25 166 68)" fill="#22C55E" stroke="#0A0A0A" strokeWidth="3" />
            <ellipse cx="148" cy="44" rx="13" ry="18" fill="#4ADE80" stroke="#0A0A0A" strokeWidth="3" />
          </g>
        )}

        {artworkKey === "nashik-onions" && (
          <g>
            {/* Left Onion */}
            <path d="M84 42C78 56 52 68 52 96C52 120 68 134 88 134C108 134 124 120 124 96C124 68 90 56 84 42Z" fill="#BE185D" stroke="#0A0A0A" strokeWidth="3.5" />
            {/* Center-Right Graded 55mm+ Onion */}
            <path d="M148 34C142 50 110 64 110 96C110 122 128 138 150 138C172 138 190 122 190 96C190 64 156 50 148 34Z" fill="#9D174D" stroke="#0A0A0A" strokeWidth="3.5" />
            <path d="M150 48C136 68 136 114 150 136M150 48C164 68 164 114 150 136" stroke="#FBCFE8" strokeWidth="2.2" strokeOpacity="0.65" />
            {/* Caliper 55mm+ indicator */}
            <path d="M110 26H190M110 21V31M190 21V31" stroke="#0A0A0A" strokeWidth="2.5" />
          </g>
        )}

        {artworkKey === "byadgi-chilies" && (
          <g>
            {/* Crimson Byadgi Pod */}
            <path
              d="M52 68C86 64 142 86 188 122C168 134 104 114 56 88C46 82 44 70 52 68Z"
              fill="#DC2626"
              stroke="#0A0A0A"
              strokeWidth="3.5"
              strokeLinejoin="round"
            />
            <path d="M48 76C36 72 32 62 36 54" stroke="#15803D" strokeWidth="4.5" strokeLinecap="round" />
            {/* Fiery Guntur Pod */}
            <path
              d="M74 44C112 42 162 58 202 88C184 100 124 84 78 62C68 57 66 46 74 44Z"
              fill="#EF4444"
              stroke="#0A0A0A"
              strokeWidth="3.5"
              strokeLinejoin="round"
            />
            <path d="M70 52C58 48 54 38 58 30" stroke="#15803D" strokeWidth="4.5" strokeLinecap="round" />
          </g>
        )}

        {artworkKey === "curry-leaves" && (
          <g>
            <path d="M52 128C92 98 138 66 188 38" stroke="#166534" strokeWidth="4" strokeLinecap="round" />
            {[
              { x: 78, y: 108 },
              { x: 104, y: 90 },
              { x: 130, y: 72 },
              { x: 156, y: 55 },
            ].map((pt, i) => (
              <g key={i}>
                <ellipse cx={pt.x - 14} cy={pt.y - 12} rx="14" ry="7" transform={`rotate(-48 ${pt.x - 14} ${pt.y - 12})`} fill="#15803D" stroke="#0A0A0A" strokeWidth="2.8" />
                <ellipse cx={pt.x + 14} cy={pt.y + 10} rx="14" ry="7" transform={`rotate(-12 ${pt.x + 14} ${pt.y + 10})`} fill="#22C55E" stroke="#0A0A0A" strokeWidth="2.8" />
              </g>
            ))}
          </g>
        )}
      </svg>
    </div>
  );
}
