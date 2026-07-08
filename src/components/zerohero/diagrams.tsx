// Visual diagram library — pure inline SVG, no external assets, fully offline.
// Each diagram is a React component that takes an optional className.

import React from "react";

// ─────────────────────────────────────────────────────────
// ATOM STRUCTURE — Bohr model with K, L, M shells
// ─────────────────────────────────────────────────────────
export function AtomDiagram({
  protons = 11,
  neutrons = 12,
  shells = [2, 8, 1],
  label = "Sodium (Na)",
  className = "",
}: {
  protons?: number;
  neutrons?: number;
  shells?: number[];
  label?: string;
  className?: string;
}) {
  const size = 320;
  const cx = size / 2;
  const cy = size / 2;
  const shellRadii = shells.map((_, i) => 50 + i * 32);
  const electronColors = ["#0EA5E9", "#10B981", "#F59E0B", "#EF4444"];

  return (
    <svg viewBox={`0 0 ${size} ${size + 30}`} className={`w-full max-w-md ${className}`}>
      <text x={cx} y={18} textAnchor="middle" className="fill-slate-700 text-sm font-semibold">
        {label} — {protons}p, {neutrons}n
      </text>
      {/* Nucleus */}
      <circle cx={cx} cy={cy + 15} r={22} fill="#FCD34D" stroke="#92400E" strokeWidth={1.5} />
      <text x={cx} y={cy + 19} textAnchor="middle" className="fill-amber-900 text-[11px] font-bold">
        {protons}p<br />{neutrons}n
      </text>
      <text x={cx} y={cy + 11} textAnchor="middle" className="fill-amber-900 text-[10px] font-bold">+</text>
      <text x={cx} y={cy + 25} textAnchor="middle" className="fill-amber-900 text-[10px]">p</text>

      {/* Shells */}
      {shellRadii.map((r, i) => (
        <circle
          key={i}
          cx={cx}
          cy={cy + 15}
          r={r}
          fill="none"
          stroke="#CBD5E1"
          strokeWidth={1}
          strokeDasharray="3 2"
        />
      ))}
      {/* Electrons */}
      {shells.map((count, shellIdx) => {
        const r = shellRadii[shellIdx];
        return Array.from({ length: count }).map((_, i) => {
          const angle = (i / count) * 2 * Math.PI - Math.PI / 2;
          const ex = cx + r * Math.cos(angle);
          const ey = cy + 15 + r * Math.sin(angle);
          return (
            <g key={`${shellIdx}-${i}`}>
              <circle
                cx={ex}
                cy={ey}
                r={5}
                fill={electronColors[shellIdx % electronColors.length]}
                stroke="#1E293B"
                strokeWidth={0.5}
              />
              <text x={ex} y={ey + 2} textAnchor="middle" className="fill-white text-[8px] font-bold">−</text>
            </g>
          );
        });
      })}
      {/* Shell labels */}
      {shellRadii.map((r, i) => (
        <text
          key={`label-${i}`}
          x={cx + r}
          y={cy + 13}
          textAnchor="start"
          className="fill-slate-500 text-[10px]"
        >
          {["K", "L", "M", "N"][i] || `Shell ${i + 1}`} ({shells[i]})
        </text>
      ))}
    </svg>
  );
}

// ─────────────────────────────────────────────────────────
// ANIMAL CELL — labelled cross-section
// ─────────────────────────────────────────────────────────
export function AnimalCellDiagram({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 400 320" className={`w-full max-w-lg ${className}`}>
      {/* Cell membrane */}
      <ellipse cx={200} cy={160} rx={170} ry={130} fill="#FEF3C7" stroke="#D97706" strokeWidth={2.5} />
      {/* Cytoplasm shading */}
      <ellipse cx={200} cy={160} rx={160} ry={120} fill="#FFFBEB" opacity={0.6} />

      {/* Nucleus */}
      <circle cx={180} cy={140} r={45} fill="#A78BFA" stroke="#6D28D9" strokeWidth={1.5} />
      <circle cx={175} cy={135} r={18} fill="#7C3AED" stroke="#5B21B6" strokeWidth={1} />

      {/* Mitochondria */}
      <g>
        <ellipse cx={120} cy={200} rx={24} ry={12} fill="#FCA5A5" stroke="#B91C1C" strokeWidth={1.2} transform="rotate(-20 120 200)" />
        <path d="M100 200 Q120 192 140 200 M100 204 Q120 196 140 204 M100 208 Q120 200 140 208" stroke="#7F1D1D" strokeWidth={0.7} fill="none" transform="rotate(-20 120 200)" />
      </g>
      <g>
        <ellipse cx={280} cy={190} rx={22} ry={10} fill="#FCA5A5" stroke="#B91C1C" strokeWidth={1.2} transform="rotate(25 280 190)" />
        <path d="M262 190 Q280 184 298 190 M262 193 Q280 187 298 193 M262 196 Q280 190 298 196" stroke="#7F1D1D" strokeWidth={0.6} fill="none" transform="rotate(25 280 190)" />
      </g>

      {/* Endoplasmic reticulum */}
      <path d="M 80 120 Q 110 110 130 130 Q 150 150 110 165 Q 80 175 90 150 Q 100 130 80 120 Z" fill="none" stroke="#0EA5E9" strokeWidth={1.2} />
      <path d="M 80 120 Q 110 110 130 130" stroke="#0284C7" strokeWidth={0.5} fill="none" />
      <path d="M 110 165 Q 80 175 90 150" stroke="#0284C7" strokeWidth={0.5} fill="none" />

      {/* Ribosomes (small dots) */}
      {[[95, 130], [115, 140], [105, 160], [85, 145], [125, 125]].map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r={3} fill="#1E293B" />
      ))}

      {/* Vacuole (small) */}
      <circle cx={300} cy={130} r={20} fill="#BAE6FD" stroke="#0369A1" strokeWidth={1} />
      <circle cx={305} cy={128} r={6} fill="#E0F2FE" />

      {/* Labels */}
      <Label x={5} y={50} lineTo={[180, 130]} text="Nucleus" />
      <Label x={5} y={100} lineTo={[170, 130]} text="Nucleolus" />
      <Label x={5} y={200} lineTo={[120, 200]} text="Mitochondrion" sub="(respiration)" />
      <Label x={5} y={260} lineTo={[100, 140]} text="Endoplasmic" sub="reticulum" />
      <Label x={5} y={300} lineTo={[105, 150]} text="Ribosomes" />
      <Label x={295} y={50} lineTo={[300, 130]} text="Vacuole" />
      <Label x={295} y={290} lineTo={[200, 160]} text="Cytoplasm" />
      <Label x={295} y={260} lineTo={[200, 35]} text="Cell membrane" />
    </svg>
  );
}

// ─────────────────────────────────────────────────────────
// PLANT CELL — with chloroplasts, wall, large vacuole
// ─────────────────────────────────────────────────────────
export function PlantCellDiagram({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 400 320" className={`w-full max-w-lg ${className}`}>
      {/* Cell wall (outer rectangle, rounded) */}
      <rect x={20} y={20} width={360} height={280} rx={12} fill="#D9F99D" stroke="#65A30D" strokeWidth={3} />
      {/* Cell membrane (inner) */}
      <rect x={28} y={28} width={344} height={264} rx={9} fill="#ECFCCB" stroke="#84CC16" strokeWidth={1} />

      {/* Large central vacuole */}
      <rect x={80} y={70} width={240} height={170} rx={20} fill="#BAE6FD" stroke="#0369A1" strokeWidth={1.5} opacity={0.7} />
      <text x={200} y={160} textAnchor="middle" className="fill-sky-800 text-[11px] font-semibold">
        Large Central
      </text>
      <text x={200} y={174} textAnchor="middle" className="fill-sky-800 text-[11px] font-semibold">
        Vacuole
      </text>

      {/* Nucleus */}
      <circle cx={335} cy={70} r={28} fill="#A78BFA" stroke="#6D28D9" strokeWidth={1.5} />
      <circle cx={332} cy={67} r={11} fill="#7C3AED" />

      {/* Chloroplasts (oval green with stripes) */}
      {[
        [60, 90, -15], [340, 250, 20], [60, 250, 15], [340, 130, -25], [120, 30, 0], [280, 30, 0],
      ].map(([x, y, rot], i) => (
        <g key={i} transform={`rotate(${rot} ${x} ${y})`}>
          <ellipse cx={x} cy={y} rx={22} ry={10} fill="#4ADE80" stroke="#166534" strokeWidth={1.2} />
          <path d={`M ${x - 16} ${y - 4} Q ${x} ${y - 8} ${x + 16} ${y - 4} M ${x - 16} ${y} Q ${x} ${y - 4} ${x + 16} ${y} M ${x - 16} ${y + 4} Q ${x} ${y} ${x + 16} ${y + 4}`} stroke="#14532D" strokeWidth={0.8} fill="none" />
        </g>
      ))}

      {/* Mitochondria */}
      <g>
        <ellipse cx={120} cy={265} rx={18} ry={8} fill="#FCA5A5" stroke="#B91C1C" strokeWidth={1} transform="rotate(15 120 265)" />
      </g>

      {/* Labels */}
      <Label x={5} y={50} lineTo={[20, 30]} text="Cell wall" sub="(cellulose)" />
      <Label x={295} y={50} lineTo={[335, 70]} text="Nucleus" />
      <Label x={295} y={200} lineTo={[60, 90]} text="Chloroplast" sub="(photosynthesis)" />
      <Label x={5} y={200} lineTo={[120, 265]} text="Mitochondrion" />
      <Label x={5} y={260} lineTo={[80, 70]} text="Cell membrane" />
    </svg>
  );
}

// ─────────────────────────────────────────────────────────
// LEAF CROSS-SECTION
// ─────────────────────────────────────────────────────────
export function LeafCrossSectionDiagram({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 460 300" className={`w-full max-w-xl ${className}`}>
      {/* Cuticle */}
      <rect x={20} y={40} width={420} height={4} fill="#FCD34D" />
      {/* Upper epidermis */}
      <rect x={20} y={44} width={420} height={14} fill="#FEF3C7" stroke="#92400E" strokeWidth={0.8} />
      {/* Palisade mesophyll (tall green cells) */}
      {Array.from({ length: 14 }).map((_, i) => (
        <rect key={`p-${i}`} x={28 + i * 30} y={62} width={26} height={60} fill="#4ADE80" stroke="#166534" strokeWidth={0.6} rx={3} />
      ))}
      {/* Spongy mesophyll (irregular round cells) */}
      {Array.from({ length: 40 }).map((_, i) => {
        const x = 30 + (i % 14) * 30 + (i % 2) * 12;
        const y = 130 + Math.floor(i / 14) * 28 + (i % 3) * 4;
        return <circle key={`s-${i}`} cx={x} cy={y} r={11} fill="#86EFAC" stroke="#15803D" strokeWidth={0.6} opacity={0.85} />;
      })}
      {/* Lower epidermis */}
      <rect x={20} y={210} width={420} height={12} fill="#FEF3C7" stroke="#92400E" strokeWidth={0.8} />
      {/* Stoma with guard cells */}
      <g>
        <ellipse cx={150} cy={228} rx={6} ry={3} fill="#1E293B" />
        <ellipse cx={143} cy={226} rx={9} ry={5} fill="#4ADE80" stroke="#166534" strokeWidth={0.8} />
        <ellipse cx={157} cy={226} rx={9} ry={5} fill="#4ADE80" stroke="#166534" strokeWidth={0.8} />
      </g>
      <g>
        <ellipse cx={310} cy={228} rx={6} ry={3} fill="#1E293B" />
        <ellipse cx={303} cy={226} rx={9} ry={5} fill="#4ADE80" stroke="#166534" strokeWidth={0.8} />
        <ellipse cx={317} cy={226} rx={9} ry={5} fill="#4ADE80" stroke="#166534" strokeWidth={0.8} />
      </g>
      {/* Vein (xylem/phloem) */}
      <ellipse cx={230} cy={150} rx={8} ry={3} fill="#A78BFA" />
      <ellipse cx={230} cy={153} rx={8} ry={3} fill="#FCA5A5" />

      {/* Labels */}
      <Label x={5} y={20} lineTo={[20, 42]} text="Cuticle" />
      <Label x={5} y={70} lineTo={[60, 50]} text="Upper epidermis" />
      <Label x={5} y={130} lineTo={[60, 90]} text="Palisade mesophyll" sub="(most chloroplasts)" />
      <Label x={5} y={200} lineTo={[60, 150]} text="Spongy mesophyll" sub="(gas exchange)" />
      <Label x={295} y={20} lineTo={[230, 150]} text="Vein (xylem + phloem)" />
      <Label x={295} y={280} lineTo={[150, 226]} text="Stoma + guard cells" />
      <Label x={5} y={270} lineTo={[20, 215]} text="Lower epidermis" />
    </svg>
  );
}

// ─────────────────────────────────────────────────────────
// HUMAN HEART — labelled 4-chamber view
// ─────────────────────────────────────────────────────────
export function HeartDiagram({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 380 360" className={`w-full max-w-md ${className}`}>
      {/* Outer heart shape */}
      <path
        d="M 190 60 Q 110 30 80 110 Q 50 200 110 270 Q 160 330 190 340 Q 220 330 270 270 Q 330 200 300 110 Q 270 30 190 60 Z"
        fill="#FECACA"
        stroke="#7F1D1D"
        strokeWidth={2}
      />
      {/* Septum */}
      <line x1={190} y1={75} x2={190} y2={320} stroke="#7F1D1D" strokeWidth={2} />

      {/* Right atrium (top right) */}
      <path d="M 190 80 Q 130 80 110 130 Q 110 160 145 175 Q 175 170 190 150 Z" fill="#FCA5A5" stroke="#991B1B" strokeWidth={1.2} />
      {/* Right ventricle */}
      <path d="M 145 175 Q 130 240 170 290 Q 190 295 190 250 L 190 150 Q 170 170 145 175 Z" fill="#EF4444" stroke="#991B1B" strokeWidth={1.2} />

      {/* Left atrium */}
      <path d="M 190 80 Q 250 80 270 130 Q 270 160 235 175 Q 205 170 190 150 Z" fill="#FCA5A5" stroke="#991B1B" strokeWidth={1.2} />
      {/* Left ventricle (thicker walls) */}
      <path d="M 235 175 Q 250 240 210 290 Q 190 295 190 250 L 190 150 Q 210 170 235 175 Z" fill="#DC2626" stroke="#991B1B" strokeWidth={1.5} />

      {/* Vessels at top */}
      {/* Superior vena cava */}
      <rect x={115} y={20} width={18} height={50} fill="#3B82F6" stroke="#1E3A8A" strokeWidth={1} />
      {/* Aorta */}
      <path d="M 220 30 Q 235 10 250 30 L 250 75" fill="none" stroke="#B91C1C" strokeWidth={6} strokeLinecap="round" />
      {/* Pulmonary artery */}
      <path d="M 175 30 Q 195 10 215 30 L 215 75" fill="none" stroke="#7DD3FC" strokeWidth={5} strokeLinecap="round" />
      {/* Pulmonary veins */}
      <rect x={255} y={30} width={10} height={45} fill="#7DD3FC" stroke="#0369A1" strokeWidth={0.8} />

      {/* Arrows showing flow */}
      <g stroke="#1E40AF" strokeWidth={1.5} fill="#1E40AF">
        <path d="M 124 35 L 124 75 M 119 70 L 124 78 L 129 70" fill="none" />
        <text x={140} y={48} className="fill-blue-900 text-[9px] font-semibold">deoxy</text>
      </g>
      <g stroke="#991B1B" strokeWidth={1.5} fill="#991B1B">
        <path d="M 232 30 L 232 75 M 227 70 L 232 78 L 237 70" fill="none" />
        <text x={195} y={48} className="fill-red-900 text-[9px] font-semibold">oxy</text>
      </g>

      {/* Labels */}
      <Label x={5} y={20} lineTo={[124, 25]} text="Superior" sub="vena cava" />
      <Label x={295} y={20} lineTo={[245, 30]} text="Aorta" />
      <Label x={295} y={70} lineTo={[195, 25]} text="Pulmonary" sub="artery" />
      <Label x={295} y={120} lineTo={[260, 40]} text="Pulmonary" sub="vein" />
      <Label x={5} y={120} lineTo={[140, 110]} text="Right atrium" />
      <Label x={295} y={170} lineTo={[240, 110]} text="Left atrium" />
      <Label x={5} y={220} lineTo={[160, 220]} text="Right ventricle" />
      <Label x={295} y={240} lineTo={[220, 220]} text="Left ventricle" sub="(thickest wall)" />
      <Label x={5} y={300} lineTo={[190, 200]} text="Septum" />
    </svg>
  );
}

// ─────────────────────────────────────────────────────────
// NEPHRON — kidney filtration unit
// ─────────────────────────────────────────────────────────
export function NephronDiagram({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 400 380" className={`w-full max-w-md ${className}`}>
      {/* Glomerulus (coiled capillary ball) */}
      <circle cx={90} cy={70} r={32} fill="#FCA5A5" stroke="#991B1B" strokeWidth={1.2} opacity={0.6} />
      {Array.from({ length: 8 }).map((_, i) => {
        const a = (i / 8) * 2 * Math.PI;
        return (
          <ellipse
            key={i}
            cx={90 + 18 * Math.cos(a)}
            cy={70 + 18 * Math.sin(a)}
            rx={9}
            ry={5}
            fill="none"
            stroke="#991B1B"
            strokeWidth={0.8}
            transform={`rotate(${(a * 180) / Math.PI} ${90 + 18 * Math.cos(a)} ${70 + 18 * Math.sin(a)})`}
          />
        );
      })}
      {/* Bowman's capsule */}
      <circle cx={90} cy={70} r={45} fill="none" stroke="#92400E" strokeWidth={2} />
      <path d="M 45 70 A 45 45 0 0 1 135 70 L 110 70 A 20 20 0 0 0 70 70 Z" fill="#FEF3C7" stroke="#92400E" strokeWidth={1.5} />

      {/* Proximal convoluted tubule (coiled) */}
      <path
        d="M 135 75 Q 160 80 155 100 Q 145 115 165 120 Q 180 125 170 140 Q 155 150 175 160 Q 195 168 185 185"
        fill="none"
        stroke="#F59E0B"
        strokeWidth={5}
        strokeLinecap="round"
      />
      {/* Loop of Henle (descending + ascending) */}
      <path
        d="M 185 185 L 200 280 L 240 280 L 240 185"
        fill="none"
        stroke="#F59E0B"
        strokeWidth={5}
        strokeLinecap="round"
      />
      {/* Distal convoluted tubule */}
      <path
        d="M 240 185 Q 260 175 250 160 Q 230 150 250 140 Q 270 130 260 115 Q 245 105 265 95"
        fill="none"
        stroke="#F59E0B"
        strokeWidth={5}
        strokeLinecap="round"
      />
      {/* Collecting duct */}
      <rect x={300} y={80} width={20} height={210} fill="#FDE68A" stroke="#92400E" strokeWidth={1.5} rx={3} />

      {/* Afferent/efferent arterioles */}
      <path d="M 30 70 L 50 70" stroke="#B91C1C" strokeWidth={4} strokeLinecap="round" />
      <path d="M 50 75 Q 60 90 30 95" stroke="#B91C1C" strokeWidth={3} fill="none" />

      {/* Labels */}
      <Label x={5} y={20} lineTo={[90, 65]} text="Glomerulus" sub="(capillary ball)" />
      <Label x={5} y={120} lineTo={[60, 90]} text="Bowman's" sub="capsule" />
      <Label x={5} y={170} lineTo={[160, 115]} text="Proximal" sub="convoluted tubule" />
      <Label x={5} y={240} lineTo={[195, 230]} text="Loop of Henle" sub="(concentrates urine)" />
      <Label x={5} y={310} lineTo={[240, 240]} text="Distal" sub="convoluted tubule" />
      <Label x={295} y={50} lineTo={[310, 90]} text="Collecting" sub="duct" />
      <Label x={295} y={140} lineTo={[265, 95]} text="Distal tubule" />
      <Label x={5} y={360} lineTo={[30, 70]} text="Afferent arteriole" />
      <Label x={295} y={320} lineTo={[310, 280]} text="To ureter" />
    </svg>
  );
}

// ─────────────────────────────────────────────────────────
// ELECTROLYSIS CELL
// ─────────────────────────────────────────────────────────
export function ElectrolysisCellDiagram({
  anodeLabel = "Anode (+)",
  cathodeLabel = "Cathode (−)",
  electrolyte = "Electrolyte solution",
  className = "",
}: {
  anodeLabel?: string;
  cathodeLabel?: string;
  electrolyte?: string;
  className?: string;
}) {
  return (
    <svg viewBox="0 0 380 320" className={`w-full max-w-md ${className}`}>
      {/* Battery */}
      <rect x={50} y={40} width={80} height={30} fill="#1E293B" rx={3} />
      <text x={70} y={60} className="fill-white text-[14px] font-bold">+</text>
      <text x={105} y={60} className="fill-white text-[14px] font-bold">−</text>
      <text x={90} y={32} textAnchor="middle" className="fill-slate-700 text-[10px]">Battery</text>

      {/* Wires */}
      <path d="M 70 70 L 70 130 L 140 130" stroke="#475569" strokeWidth={2.5} fill="none" />
      <path d="M 110 70 L 110 220 L 240 220" stroke="#475569" strokeWidth={2.5} fill="none" />

      {/* Beaker */}
      <path d="M 120 120 L 120 280 Q 120 295 135 295 L 245 295 Q 260 295 260 280 L 260 120 Z"
        fill="#E0F2FE" stroke="#0369A1" strokeWidth={2} />
      {/* Electrolyte fill */}
      <path d="M 122 160 L 122 278 Q 122 293 137 293 L 243 293 Q 258 293 258 278 L 258 160 Z"
        fill="#FEF3C7" opacity={0.7} />
      <text x={190} y={275} textAnchor="middle" className="fill-amber-900 text-[10px] italic">{electrolyte}</text>

      {/* Electrodes */}
      <rect x={135} y={120} width={10} height={130} fill="#475569" />
      <rect x={235} y={120} width={10} height={130} fill="#475569" />

      {/* Gas bubbles at anode */}
      {[[140, 150], [148, 165], [142, 180], [150, 195], [144, 210]].map(([x, y], i) => (
        <circle key={`a-${i}`} cx={x} cy={y} r={3} fill="none" stroke="#DC2626" strokeWidth={1} />
      ))}
      {/* Gas bubbles at cathode */}
      {[[240, 145], [232, 165], [244, 185], [236, 205]].map(([x, y], i) => (
        <circle key={`c-${i}`} cx={x} cy={y} r={3} fill="none" stroke="#2563EB" strokeWidth={1} />
      ))}

      {/* Direction of electron flow arrows */}
      <g stroke="#1E40AF" fill="#1E40AF">
        <path d="M 85 100 L 85 110 M 80 105 L 85 113 L 90 105" fill="none" strokeWidth={1.5} />
        <text x={45} y={105} className="fill-blue-900 text-[8px]">e⁻ flow</text>
      </g>

      {/* Labels */}
      <Label x={5} y={140} lineTo={[140, 140]} text={anodeLabel} sub="(oxidation)" />
      <Label x={295} y={140} lineTo={[240, 140]} text={cathodeLabel} sub="(reduction)" />
      <Label x={295} y={200} lineTo={[245, 170]} text="Gas bubbles" sub="(at cathode)" />
      <Label x={5} y={200} lineTo={[150, 170]} text="Gas bubbles" sub="(at anode)" />
    </svg>
  );
}

// ─────────────────────────────────────────────────────────
// BURNSEN BURNER FLAME
// ─────────────────────────────────────────────────────────
export function BunsenFlameDiagram({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 280 380" className={`w-full max-w-sm ${className}`}>
      {/* Barrel */}
      <rect x={120} y={200} width={40} height={120} fill="#94A3B8" stroke="#475569" strokeWidth={1.5} />
      {/* Collar (air hole) */}
      <rect x={108} y={300} width={64} height={15} fill="#64748B" stroke="#334155" strokeWidth={1.5} />
      <circle cx={113} cy={307} r={3} fill="#1E293B" />
      <text x={113} y={328} textAnchor="middle" className="fill-slate-600 text-[9px]">air hole</text>
      {/* Base */}
      <rect x={90} y={325} width={100} height={20} fill="#475569" stroke="#1E293B" strokeWidth={1.5} rx={3} />
      {/* Gas inlet */}
      <rect x={135} y={345} width={10} height={25} fill="#64748B" stroke="#334155" strokeWidth={1} />

      {/* Non-luminous (blue) flame */}
      <path
        d="M 130 200 Q 110 130 130 80 Q 140 60 140 50 Q 150 60 150 80 Q 170 130 150 200 Z"
        fill="#60A5FA"
        opacity={0.85}
      />
      <path
        d="M 135 200 Q 122 150 135 100 Q 140 85 140 75 Q 145 85 145 100 Q 158 150 145 200 Z"
        fill="#3B82F6"
        opacity={0.9}
      />
      {/* Inner dark zone */}
      <path d="M 136 200 L 144 200 L 142 160 L 138 160 Z" fill="#1E3A8A" opacity={0.7} />

      {/* Labels */}
      <Label x={5} y={50} lineTo={[130, 90]} text="Non-luminous" sub="(blue, hot)" />
      <Label x={5} y={110} lineTo={[140, 170]} text="Inner cone" sub="(unburnt gas)" />
      <Label x={5} y={180} lineTo={[120, 220]} text="Barrel" />
      <Label x={5} y={260} lineTo={[108, 305]} text="Collar /" sub="air hole" />
      <Label x={5} y={330} lineTo={[140, 335]} text="Base" />
      <Label x={165} y={330} lineTo={[145, 360]} text="Gas inlet" />
    </svg>
  );
}

// ─────────────────────────────────────────────────────────
// PHOTOSYNTHESIS / RESPIRATION CYCLE
// ─────────────────────────────────────────────────────────
export function PhotosynthesisRespirationDiagram({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 440 280" className={`w-full max-w-xl ${className}`}>
      {/* Plant (left) */}
      <g>
        <rect x={40} y={180} width={40} height={50} fill="#92400E" />
        <circle cx={60} cy={140} r={50} fill="#4ADE80" stroke="#166534" strokeWidth={1.5} />
        <text x={60} y={145} textAnchor="middle" className="fill-green-900 text-[12px] font-bold">Plant</text>
      </g>
      {/* Sun */}
      <circle cx={110} cy={50} r={20} fill="#FCD34D" stroke="#92400E" strokeWidth={1.5} />
      {Array.from({ length: 8 }).map((_, i) => {
        const a = (i / 8) * 2 * Math.PI;
        return (
          <line
            key={i}
            x1={110 + 25 * Math.cos(a)}
            y1={50 + 25 * Math.sin(a)}
            x2={110 + 35 * Math.cos(a)}
            y2={50 + 35 * Math.sin(a)}
            stroke="#F59E0B"
            strokeWidth={2}
          />
        );
      })}

      {/* Animal (right) */}
      <g>
        <ellipse cx={380} cy={170} rx={40} ry={25} fill="#FBBF24" stroke="#92400E" strokeWidth={1.5} />
        <circle cx={415} cy={160} r={12} fill="#FBBF24" stroke="#92400E" strokeWidth={1.5} />
        <circle cx={418} cy={158} r={2} fill="#1E293B" />
        <text x={385} y={220} textAnchor="middle" className="fill-amber-900 text-[12px] font-bold">Animal</text>
      </g>

      {/* Arrows: photosynthesis (sun → plant, CO2 → plant, plant → O2) */}
      <g stroke="#10B981" fill="#10B981" strokeWidth={2}>
        <path d="M 110 75 L 80 110 M 75 100 L 80 113 L 90 105" fill="none" />
        <text x={70} y={95} className="fill-emerald-700 text-[10px] font-semibold">sunlight</text>
      </g>
      <g stroke="#475569" fill="#475569" strokeWidth={1.5}>
        <path d="M 220 70 Q 150 50 90 110 M 95 100 L 90 113 L 102 108" fill="none" strokeDasharray="4 2" />
        <text x={150} y={50} textAnchor="middle" className="fill-slate-700 text-[10px] font-semibold">CO₂ in</text>
      </g>
      <g stroke="#0EA5E9" fill="#0EA5E9" strokeWidth={1.5}>
        <path d="M 90 130 Q 160 110 220 130 M 210 122 L 220 130 L 212 138" fill="none" />
        <text x={150} y={125} textAnchor="middle" className="fill-sky-700 text-[10px] font-semibold">O₂ out</text>
      </g>

      {/* Arrow: respiration (animal → CO2) */}
      <g stroke="#475569" fill="#475569" strokeWidth={1.5}>
        <path d="M 340 90 Q 280 60 230 90 M 240 84 L 230 90 L 240 96" fill="none" strokeDasharray="4 2" />
        <text x={280} y={75} textAnchor="middle" className="fill-slate-700 text-[10px] font-semibold">CO₂ out</text>
      </g>
      {/* Arrow: animal breathes O2 from plant */}
      <g stroke="#0EA5E9" fill="#0EA5E9" strokeWidth={1.5}>
        <path d="M 230 160 Q 290 180 340 160 M 330 154 L 340 160 L 330 168" fill="none" />
        <text x={285} y={195} textAnchor="middle" className="fill-sky-700 text-[10px] font-semibold">O₂ in</text>
      </g>

      {/* Bottom equation */}
      <text x={220} y={260} textAnchor="middle" className="fill-slate-700 text-[11px] font-mono">
        Photosynthesis: 6CO₂ + 6H₂O → C₆H₁₂O₆ + 6O₂
      </text>
    </svg>
  );
}

// ─────────────────────────────────────────────────────────
// FOOD CHAIN / WEB
// ─────────────────────────────────────────────────────────
export function FoodChainDiagram({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 460 200" className={`w-full max-w-xl ${className}`}>
      {/* Producer */}
      <g>
        <rect x={20} y={70} width={80} height={60} fill="#4ADE80" stroke="#166534" strokeWidth={1.5} rx={6} />
        <text x={60} y={95} textAnchor="middle" className="fill-green-900 text-[11px] font-bold">Grass</text>
        <text x={60} y={110} textAnchor="middle" className="fill-green-900 text-[9px]">producer</text>
        <text x={60} y={150} textAnchor="middle" className="fill-slate-600 text-[10px]">100% energy</text>
      </g>
      {/* Primary consumer */}
      <g>
        <rect x={140} y={70} width={80} height={60} fill="#FBBF24" stroke="#92400E" strokeWidth={1.5} rx={6} />
        <text x={180} y={95} textAnchor="middle" className="fill-amber-900 text-[11px] font-bold">Grasshopper</text>
        <text x={180} y={110} textAnchor="middle" className="fill-amber-900 text-[9px]">primary consumer</text>
        <text x={180} y={150} textAnchor="middle" className="fill-slate-600 text-[10px]">10% energy</text>
      </g>
      {/* Secondary consumer */}
      <g>
        <rect x={260} y={70} width={80} height={60} fill="#F87171" stroke="#991B1B" strokeWidth={1.5} rx={6} />
        <text x={300} y={95} textAnchor="middle" className="fill-red-900 text-[11px] font-bold">Frog</text>
        <text x={300} y={110} textAnchor="middle" className="fill-red-900 text-[9px]">secondary</text>
        <text x={300} y={150} textAnchor="middle" className="fill-slate-600 text-[10px]">1% energy</text>
      </g>
      {/* Tertiary consumer */}
      <g>
        <rect x={380} y={70} width={60} height={60} fill="#7C3AED" stroke="#5B21B6" strokeWidth={1.5} rx={6} />
        <text x={410} y={95} textAnchor="middle" className="fill-purple-50 text-[11px] font-bold">Hawk</text>
        <text x={410} y={110} textAnchor="middle" className="fill-purple-50 text-[9px]">tertiary</text>
        <text x={410} y={150} textAnchor="middle" className="fill-slate-600 text-[10px]">0.1%</text>
      </g>
      {/* Arrows */}
      {[100, 220, 340].map((x, i) => (
        <g key={i}>
          <path d={`M ${x} 100 L ${x + 38} 100 M ${x + 30} 95 L ${x + 40} 100 L ${x + 30} 105`} stroke="#1E293B" strokeWidth={2} fill="none" />
        </g>
      ))}
      <text x={230} y={180} textAnchor="middle" className="fill-slate-600 text-[10px] italic">
        Only ~10% of energy passes to the next trophic level (rest lost as heat)
      </text>
    </svg>
  );
}

// ─────────────────────────────────────────────────────────
// REFLEX ARC
// ─────────────────────────────────────────────────────────
export function ReflexArcDiagram({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 460 280" className={`w-full max-w-xl ${className}`}>
      {/* Hand (receptor) */}
      <g>
        <ellipse cx={50} cy={140} rx={25} ry={18} fill="#FBBF24" stroke="#92400E" strokeWidth={1.5} />
        <text x={50} y={145} textAnchor="middle" className="fill-amber-900 text-[10px] font-bold">Hand</text>
        <text x={50} y={175} textAnchor="middle" className="fill-slate-600 text-[9px]">receptor</text>
        <text x={50} y={105} textAnchor="middle" className="fill-red-600 text-[12px]">🔥</text>
      </g>
      {/* Sensory neuron */}
      <path d="M 75 140 Q 130 80 180 110" stroke="#3B82F6" strokeWidth={3} fill="none" />
      <text x={130} y={75} textAnchor="middle" className="fill-blue-700 text-[10px] font-semibold">Sensory neuron</text>
      {/* Spinal cord (relay) */}
      <rect x={180} y={90} width={50} height={60} fill="#A78BFA" stroke="#6D28D9" strokeWidth={1.5} rx={4} />
      <text x={205} y={120} textAnchor="middle" className="fill-purple-50 text-[10px] font-bold">Spinal</text>
      <text x={205} y={132} textAnchor="middle" className="fill-purple-50 text-[10px] font-bold">cord</text>
      <text x={205} y={168} textAnchor="middle" className="fill-slate-600 text-[9px]">relay neuron</text>
      {/* Motor neuron */}
      <path d="M 230 130 Q 290 170 340 140" stroke="#EF4444" strokeWidth={3} fill="none" />
      <text x={290} y={170} textAnchor="middle" className="fill-red-700 text-[10px] font-semibold">Motor neuron</text>
      {/* Arm muscle (effector) */}
      <g>
        <ellipse cx={370} cy={140} rx={30} ry={20} fill="#DC2626" stroke="#7F1D1D" strokeWidth={1.5} />
        <text x={370} y={145} textAnchor="middle" className="fill-red-50 text-[10px] font-bold">Bicep</text>
        <text x={370} y={178} textAnchor="middle" className="fill-slate-600 text-[9px]">effector (muscle)</text>
      </g>
      {/* Arrow showing direction */}
      <g fill="#1E40AF">
        <path d="M 110 100 L 115 92 L 120 100" stroke="#1E40AF" strokeWidth={1.5} />
      </g>
      {/* Direction labels */}
      <text x={120} y={220} textAnchor="middle" className="fill-blue-700 text-[10px]">→ impulse to cord</text>
      <text x={300} y={220} textAnchor="middle" className="fill-red-700 text-[10px]">→ impulse to muscle</text>
      <text x={230} y={250} textAnchor="middle" className="fill-slate-700 text-[10px] italic">
        Reflex bypasses the brain for speed — automatic protective response
      </text>
    </svg>
  );
}

// ─────────────────────────────────────────────────────────
// DISTILLATION APPARATUS
// ─────────────────────────────────────────────────────────
export function DistillationDiagram({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 460 360" className={`w-full max-w-xl ${className}`}>
      {/* Heat source */}
      <g>
        <path d="M 70 320 Q 80 290 90 320 Q 100 290 110 320" fill="#F59E0B" />
        <text x={90} y={345} textAnchor="middle" className="fill-slate-700 text-[9px]">heat</text>
      </g>
      {/* Round-bottom flask */}
      <circle cx={90} cy={250} r={45} fill="#E0F2FE" stroke="#0369A1" strokeWidth={2} />
      <rect x={85} y={180} width={10} height={35} fill="#E0F2FE" stroke="#0369A1" strokeWidth={1.5} />
      {/* Liquid inside */}
      <path d="M 50 260 Q 90 245 130 260 Q 130 290 90 295 Q 50 290 50 260 Z" fill="#FEF3C7" opacity={0.8} />
      <text x={90} y={280} textAnchor="middle" className="fill-amber-900 text-[9px]">solution</text>

      {/* Thermometer */}
      <rect x={87} y={150} width={6} height={40} fill="#DC2626" stroke="#7F1D1D" strokeWidth={0.5} />
      <text x={100} y={170} className="fill-slate-700 text-[8px]">thermometer</text>

      {/* Delivery tube */}
      <path d="M 95 180 L 95 130 L 200 130 L 200 180" stroke="#0369A1" strokeWidth={3} fill="none" />

      {/* Condenser (Liebig) — outer jacket */}
      <rect x={180} y={180} width={140} height={22} fill="#E0F2FE" stroke="#0369A1" strokeWidth={1.5} transform="rotate(20 250 191)" />
      {/* Inner tube */}
      <rect x={175} y={190} width={150} height={6} fill="#BAE6FD" stroke="#0369A1" strokeWidth={0.8} transform="rotate(20 250 191)" />
      {/* Water in/out */}
      <rect x={295} y={155} width={6} height={20} fill="#3B82F6" transform="rotate(20 295 165)" />
      <rect x={195} y={220} width={6} height={20} fill="#3B82F6" transform="rotate(20 195 230)" />
      <text x={320} y={155} className="fill-blue-700 text-[8px]">water out</text>
      <text x={140} y={245} className="fill-blue-700 text-[8px]">water in</text>

      {/* Receiving flask */}
      <circle cx={340} cy={260} r={35} fill="#E0F2FE" stroke="#0369A1" strokeWidth={2} />
      <rect x={335} y={210} width={10} height={25} fill="#E0F2FE" stroke="#0369A1" strokeWidth={1.5} />
      <path d="M 310 270 Q 340 260 370 270 Q 370 290 340 295 Q 310 290 310 270 Z" fill="#BAE6FD" />
      <text x={340} y={280} textAnchor="middle" className="fill-sky-900 text-[9px]">distillate</text>

      {/* Labels */}
      <Label x={5} y={20} lineTo={[90, 150]} text="Thermometer" />
      <Label x={5} y={80} lineTo={[90, 250]} text="Round-bottom" sub="flask (boils)" />
      <Label x={5} y={180} lineTo={[90, 320]} text="Heat source" />
      <Label x={295} y={20} lineTo={[250, 195]} text="Condenser" sub="(cold water jacket)" />
      <Label x={295} y={80} lineTo={[340, 250]} text="Distillate" sub="(pure liquid)" />
    </svg>
  );
}

// ─────────────────────────────────────────────────────────
// EUTROPHICATION PROCESS
// ─────────────────────────────────────────────────────────
export function EutrophicationDiagram({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 460 240" className={`w-full max-w-xl ${className}`}>
      {/* Stage 1: fertiliser runs in */}
      <g>
        <rect x={10} y={40} width={80} height={120} fill="#FEF3C7" stroke="#92400E" strokeWidth={1} rx={3} />
        <text x={50} y={60} textAnchor="middle" className="fill-amber-900 text-[10px] font-bold">Stage 1</text>
        <text x={50} y={80} textAnchor="middle" className="fill-amber-900 text-[9px]">Fertiliser</text>
        <text x={50} y={95} textAnchor="middle" className="fill-amber-900 text-[9px]">runs into</text>
        <text x={50} y={110} textAnchor="middle" className="fill-amber-900 text-[9px]">lake</text>
        {/* Arrows showing runoff */}
        <path d="M 80 100 L 95 100 M 88 95 L 95 100 L 88 105" stroke="#92400E" strokeWidth={1.5} fill="none" />
      </g>
      {/* Stage 2: algal bloom */}
      <g>
        <rect x={105} y={40} width={80} height={120} fill="#4ADE80" stroke="#166534" strokeWidth={1} rx={3} opacity={0.5} />
        <text x={145} y={60} textAnchor="middle" className="fill-green-900 text-[10px] font-bold">Stage 2</text>
        <text x={145} y={80} textAnchor="middle" className="fill-green-900 text-[9px]">Algal bloom</text>
        <text x={145} y={95} textAnchor="middle" className="fill-green-900 text-[9px]">(rapid growth</text>
        <text x={145} y={110} textAnchor="middle" className="fill-green-900 text-[9px]">on surface)</text>
        {/* Dots for algae */}
        {Array.from({ length: 12 }).map((_, i) => (
          <circle key={i} cx={115 + (i % 4) * 18} cy={130 + Math.floor(i / 4) * 8} r={2.5} fill="#16A34A" />
        ))}
        <path d="M 185 100 L 200 100 M 193 95 L 200 100 L 193 105" stroke="#166534" strokeWidth={1.5} fill="none" />
      </g>
      {/* Stage 3: algae die, bacteria use O2 */}
      <g>
        <rect x={210} y={40} width={80} height={120} fill="#FCA5A5" stroke="#991B1B" strokeWidth={1} rx={3} opacity={0.5} />
        <text x={250} y={60} textAnchor="middle" className="fill-red-900 text-[10px] font-bold">Stage 3</text>
        <text x={250} y={80} textAnchor="middle" className="fill-red-900 text-[9px]">Algae die.</text>
        <text x={250} y={95} textAnchor="middle" className="fill-red-900 text-[9px]">Bacteria</text>
        <text x={250} y={110} textAnchor="middle" className="fill-red-900 text-[9px]">decompose,</text>
        <text x={250} y={125} textAnchor="middle" className="fill-red-900 text-[9px]">use up O₂</text>
        <text x={250} y={150} textAnchor="middle" className="fill-red-900 text-[10px]">O₂ → 0</text>
        <path d="M 290 100 L 305 100 M 298 95 L 305 100 L 298 105" stroke="#991B1B" strokeWidth={1.5} fill="none" />
      </g>
      {/* Stage 4: fish die */}
      <g>
        <rect x={315} y={40} width={135} height={120} fill="#475569" stroke="#1E293B" strokeWidth={1} rx={3} opacity={0.4} />
        <text x={382} y={60} textAnchor="middle" className="fill-slate-900 text-[10px] font-bold">Stage 4</text>
        <text x={382} y={80} textAnchor="middle" className="fill-slate-900 text-[9px]">Fish and aquatic</text>
        <text x={382} y={95} textAnchor="middle" className="fill-slate-900 text-[9px]">life die from</text>
        <text x={382} y={110} textAnchor="middle" className="fill-slate-900 text-[9px]">lack of oxygen</text>
        <text x={382} y={140} textAnchor="middle" className="fill-slate-900 text-[14px]">💀🐟</text>
      </g>
      <text x={230} y={210} textAnchor="middle" className="fill-slate-700 text-[10px] italic">
        Process: fertiliser → algae → bacteria → O₂ depletion → dead fish
      </text>
    </svg>
  );
}

// ─────────────────────────────────────────────────────────
// Helper — label with leader line
// ─────────────────────────────────────────────────────────
function Label({
  x,
  y,
  lineTo,
  text,
  sub,
}: {
  x: number;
  y: number;
  lineTo: [number, number];
  text: string;
  sub?: string;
}) {
  const [lx, ly] = lineTo;
  // Label sits on left or right side depending on x
  const isRight = x > 200;
  const textAnchor = isRight ? "start" : "end";
  const labelX = isRight ? x : x;
  return (
    <g>
      <line
        x1={x}
        y1={y}
        x2={lx}
        y2={ly}
        stroke="#475569"
        strokeWidth={0.5}
        strokeDasharray="2 2"
      />
      <circle cx={lx} cy={ly} r={2} fill="#475569" />
      <text x={labelX} y={y - 2} textAnchor={textAnchor} className="fill-slate-700 text-[11px] font-medium">
        {text}
      </text>
      {sub && (
        <text x={labelX} y={y + 11} textAnchor={textAnchor} className="fill-slate-500 text-[9px] italic">
          {sub}
        </text>
      )}
    </g>
  );
}

// ─────────────────────────────────────────────────────────
// Registry — map diagram ID to component
// ─────────────────────────────────────────────────────────
export const DIAGRAMS: Record<string, React.FC<any>> = {
  "atom": AtomDiagram,
  "animal-cell": AnimalCellDiagram,
  "plant-cell": PlantCellDiagram,
  "leaf-cross-section": LeafCrossSectionDiagram,
  "heart": HeartDiagram,
  "nephron": NephronDiagram,
  "electrolysis-cell": ElectrolysisCellDiagram,
  "bunsen-flame": BunsenFlameDiagram,
  "photosynthesis-respiration": PhotosynthesisRespirationDiagram,
  "food-chain": FoodChainDiagram,
  "reflex-arc": ReflexArcDiagram,
  "distillation": DistillationDiagram,
  "eutrophication": EutrophicationDiagram,
};

export function getDiagram(id: string): React.FC<any> | null {
  return DIAGRAMS[id] ?? null;
}
