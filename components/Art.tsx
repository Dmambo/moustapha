/* Illustrations en SVG dessinées pour le site (aucune image externe). */
import type { ReactNode } from "react";

const INK = "#2a2438";
const SKIN_A = "#8d5a3b"; // Amina
const SKIN_L = "#f2c9a0"; // Li Ming

function Frame({ bg, children, label }: { bg: string; children: ReactNode; label: string }) {
  return (
    <svg viewBox="0 0 320 220" role="img" aria-label={label} className="art">
      <rect width="320" height="220" rx="28" fill={bg} />
      <circle cx="270" cy="40" r="70" fill="#fff" opacity=".18" />
      <circle cx="40" cy="200" r="60" fill="#fff" opacity=".12" />
      {children}
    </svg>
  );
}

const Steam = ({ x, y }: { x: number; y: number }) => (
  <g stroke="#fff" strokeWidth="5" strokeLinecap="round" fill="none" opacity=".9" className="steam">
    <path d={`M${x} ${y} q-8 -12 0 -24 q8 -12 0 -24`} />
    <path d={`M${x + 22} ${y + 4} q-8 -12 0 -24 q8 -12 0 -24`} />
    <path d={`M${x + 44} ${y} q-8 -12 0 -24 q8 -12 0 -24`} />
  </g>
);

const Note = ({ x, y, s = 1, c = "#fff" }: { x: number; y: number; s?: number; c?: string }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} fill={c}><g className="bob">
    <rect x="10" y="-30" width="4" height="30" />
    <path d="M14 -30 q14 4 14 16 q-6 -8 -14 -8z" />
    <ellipse cx="6" cy="0" rx="9" ry="7" />
  </g></g>
);

const scenes: ((c: string) => ReactNode)[] = [
  // 1 Bienvenue : Taipei 101 + avion
  (c) => (
    <Frame bg={c} label="La tour Taipei 101 et un avion">
      <g fill="#fff" opacity=".35">
        <rect x="30" y="140" width="40" height="80" rx="4" />
        <rect x="80" y="120" width="34" height="100" rx="4" />
        <rect x="210" y="130" width="44" height="90" rx="4" />
        <rect x="262" y="150" width="34" height="70" rx="4" />
      </g>
      <g fill={INK}>
        <path d="M152 220 L158 70 L162 70 L168 220z" />
        {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => (
          <path key={i} d={`M${142 + i * 0.5} ${200 - i * 16} L178 ${200 - i * 16} L172 ${186 - i * 16} L148 ${186 - i * 16}z`} />
        ))}
        <rect x="159" y="40" width="2" height="32" />
      </g>
      <g className="fly">
        <path d="M60 60 l50 -6 l10 -12 l6 0 l-4 14 l26 -3 l6 -8 l5 0 l-2 10 q6 4 -2 6 l-86 8 q-10 -2 -9 -9z" fill="#fff" />
      </g>
      <circle cx="262" cy="52" r="20" fill="#ffd43b" />
    </Frame>
  ),
  // 2 Famille : maison + 4 personnes
  (c) => (
    <Frame bg={c} label="Une famille devant sa maison">
      <path d="M90 110 L160 56 L230 110z" fill={INK} />
      <rect x="104" y="108" width="112" height="80" fill="#fff" />
      <rect x="148" y="140" width="24" height="48" rx="3" fill={c} />
      <rect x="116" y="122" width="22" height="20" rx="3" fill="#ffd43b" />
      <rect x="182" y="122" width="22" height="20" rx="3" fill="#ffd43b" />
      {[
        [56, 150, 22, SKIN_A],
        [264, 150, 22, SKIN_A],
        [86, 172, 15, SKIN_A],
        [240, 174, 13, SKIN_A],
      ].map(([x, y, r, s], i) => (
        <g key={i}>
          <rect x={+x - +r} y={+y + +r * 0.8} width={+r * 2} height={+r * 2} rx={+r} fill={["#3d7bff", "#ffc53d", "#21c07a", "#e64980"][i]} />
          <circle cx={x} cy={y} r={r} fill={s as string} />
          <circle cx={+x - +r / 3} cy={+y - 2} r="2.4" fill={INK} />
          <circle cx={+x + +r / 3} cy={+y - 2} r="2.4" fill={INK} />
          <path d={`M${+x - +r / 3} ${+y + +r / 3} q${+r / 3} ${+r / 4} ${(+r * 2) / 3} 0`} stroke={INK} strokeWidth="2" fill="none" />
        </g>
      ))}
      <path d="M150 40 c-6 -10 -20 -2 -10 8 l10 8 l10 -8 c10 -10 -4 -18 -10 -8z" fill="#fff" className="bob" />
    </Frame>
  ),
  // 3 Week-end : panier de basket + ballon + notes
  (c) => (
    <Frame bg={c} label="Un panier de basket, un ballon et de la musique">
      <rect x="60" y="40" width="90" height="64" rx="6" fill="#fff" />
      <rect x="86" y="62" width="38" height="28" fill="none" stroke={c} strokeWidth="5" />
      <rect x="100" y="104" width="8" height="116" fill={INK} />
      <path d="M78 104 h52 l-8 36 h-36z" fill="none" stroke="#fff" strokeWidth="3" strokeDasharray="6 4" />
      <rect x="76" y="100" width="56" height="6" rx="3" fill="#ff4d3d" />
      <g className="bounce">
        <circle cx="220" cy="140" r="34" fill="#f76707" />
        <path d="M186 140 h68 M220 106 v68 M196 116 q24 24 0 48 M244 116 q-24 24 0 48" stroke={INK} strokeWidth="3" fill="none" />
      </g>
      <Note x={250} y={70} />
      <Note x={190} y={60} s={0.7} />
    </Frame>
  ),
  // 4 Courses : sac + téléphone + étiquette prix
  (c) => (
    <Frame bg={c} label="Un sac de courses, un téléphone et une étiquette de prix">
      <path d="M70 90 h90 l10 110 h-110z" fill="#fff" />
      <path d="M95 90 v-14 a20 20 0 0 1 40 0 v14" stroke={INK} strokeWidth="6" fill="none" />
      <text x="115" y="160" textAnchor="middle" fontSize="44" fontWeight="900" fill={c} fontFamily="Noto Sans TC, sans-serif">買</text>
      <g transform="rotate(10 230 120)">
        <rect x="196" y="62" width="70" height="124" rx="14" fill={INK} />
        <rect x="204" y="74" width="54" height="94" rx="6" fill="#9ad8ff" />
        <circle cx="231" cy="177" r="4" fill="#fff" />
      </g>
      <g className="swing">
        <path d="M232 30 l44 0 l14 18 l-14 18 l-44 0z" fill="#ffd43b" />
        <circle cx="240" cy="48" r="4" fill={INK} />
        <text x="266" y="55" textAnchor="middle" fontSize="18" fontWeight="800" fill={INK}>$</text>
      </g>
    </Frame>
  ),
  // 5 Nourriture : bol de nouilles au bœuf
  (c) => (
    <Frame bg={c} label="Un bol fumant de nouilles au bœuf avec des baguettes">
      <Steam x={128} y={86} />
      <rect x="196" y="20" width="8" height="120" rx="4" fill="#c9a36b" transform="rotate(24 200 80)" />
      <rect x="214" y="22" width="8" height="120" rx="4" fill="#c9a36b" transform="rotate(30 218 82)" />
      <ellipse cx="160" cy="118" rx="96" ry="22" fill="#b4502b" />
      <path d="M72 116 q8 4 20 0 q12 -4 24 0 q12 4 24 0 q12 -4 24 0 q12 4 24 0 q12 -4 24 0 q10 4 16 0" stroke="#ffe8a3" strokeWidth="5" fill="none" />
      <ellipse cx="128" cy="112" rx="18" ry="8" fill="#7a3418" />
      <ellipse cx="180" cy="110" rx="16" ry="7" fill="#7a3418" />
      <circle cx="152" cy="106" r="4" fill="#40c057" />
      <circle cx="200" cy="118" r="4" fill="#40c057" />
      <path d="M64 118 a96 70 0 0 0 192 0z" fill="#fff" />
      <path d="M86 150 h148" stroke={c} strokeWidth="6" strokeDasharray="12 8" />
      <rect x="130" y="186" width="60" height="12" rx="6" fill="#fff" />
    </Frame>
  ),
  // 6 Lieux : école dans la montagne + lac
  (c) => (
    <Frame bg={c} label="Une école dans la montagne, près d'un lac">
      <path d="M0 160 L80 70 L150 150 L210 80 L320 170 V220 H0z" fill="#fff" opacity=".45" />
      <path d="M80 70 l-16 18 l10 -4 l6 8 l6 -8 l10 4z" fill="#fff" />
      <path d="M0 180 L60 120 L130 180z" fill={INK} opacity=".25" />
      <rect x="150" y="112" width="100" height="62" fill="#fff" />
      <path d="M142 114 L200 82 L258 114z" fill="#ff4d3d" />
      <rect x="190" y="140" width="20" height="34" fill={c} />
      {[160, 222].map((x) => (
        <rect key={x} x={x} y="124" width="18" height="14" rx="2" fill="#9ad8ff" />
      ))}
      <rect x="198" y="68" width="3" height="16" fill={INK} />
      <path d="M201 68 h16 l-4 5 l4 5 h-16z" fill="#ffd43b" />
      <ellipse cx="110" cy="200" rx="90" ry="16" fill="#9ad8ff" />
    </Frame>
  ),
  // 7 Heure : micro de karaoké + horloge
  (c) => (
    <Frame bg={c} label="Un micro de karaoké et une horloge qui indique 9 heures">
      <circle cx="96" cy="110" r="62" fill="#fff" />
      <circle cx="96" cy="110" r="54" fill="none" stroke={INK} strokeWidth="4" />
      {Array.from({ length: 12 }, (_, i) => (
        <rect key={i} x="94" y="60" width="4" height="10" fill={INK} transform={`rotate(${i * 30} 96 110)`} />
      ))}
      <rect x="93" y="76" width="6" height="36" rx="3" fill={INK} />
      <rect x="62" y="107" width="36" height="6" rx="3" fill={INK} />
      <circle cx="96" cy="110" r="6" fill="#ff4d3d" />
      <g transform="rotate(-20 230 120)"><g className="swing">
        <circle cx="230" cy="70" r="30" fill="#ced4da" />
        <path d="M206 60 h48 M204 72 h52 M210 84 h40" stroke="#868e96" strokeWidth="3" />
        <path d="M214 96 h32 l-6 100 h-20z" fill={INK} />
      </g></g>
      <Note x={270} y={140} />
    </Frame>
  ),
  // 8 Transports : train
  (c) => (
    <Frame bg={c} label="Un train qui roule dans la campagne">
      <path d="M0 150 q80 -50 160 -10 t160 -20 V220 H0z" fill="#fff" opacity=".4" />
      <rect x="0" y="186" width="320" height="6" fill={INK} />
      {Array.from({ length: 16 }, (_, i) => (
        <rect key={i} x={i * 22} y="192" width="10" height="10" fill={INK} opacity=".5" />
      ))}
      <g className="slide">
        <path d="M40 120 h190 q40 0 50 40 v20 h-240z" fill="#fff" />
        <path d="M230 120 q34 2 44 40 h-44z" fill="#9ad8ff" />
        {[56, 100, 144, 188].map((x) => (
          <rect key={x} x={x} y="134" width="32" height="22" rx="4" fill="#9ad8ff" />
        ))}
        <rect x="40" y="164" width="240" height="8" fill="#ff4d3d" />
        {[70, 130, 190, 250].map((x) => (
          <circle key={x} cx={x} cy="182" r="9" fill={INK} />
        ))}
      </g>
      <circle cx="60" cy="50" r="18" fill="#ffd43b" />
    </Frame>
  ),
  // 9 Vacances : plage, soleil, parasol, valise
  (c) => (
    <Frame bg={c} label="Une plage avec un parasol, la mer et une valise">
      <circle cx="80" cy="64" r="28" fill="#ffd43b" />
      <path d="M0 140 q40 -12 80 0 t80 0 t80 0 t80 0 V220 H0z" fill="#3db7ff" />
      <path d="M0 176 q60 -16 160 -4 t160 0 V220 H0z" fill="#ffe8a3" />
      <rect x="196" y="70" width="5" height="110" fill={INK} transform="rotate(8 198 125)" />
      <path d="M150 84 q50 -60 110 -6z" fill="#ff4d3d" />
      <path d="M170 82 q28 -40 30 -16 q14 -24 40 8" fill="none" stroke="#fff" strokeWidth="4" />
      <rect x="56" y="150" width="56" height="44" rx="8" fill={INK} />
      <rect x="72" y="140" width="24" height="12" rx="5" fill="none" stroke={INK} strokeWidth="5" />
      <rect x="56" y="166" width="56" height="6" fill="#ffc53d" />
    </Frame>
  ),
  // 10 Fruits
  (c) => (
    <Frame bg={c} label="Une mangue, une banane, une tranche de pastèque et un ananas">
      <g className="bob">
        <path d="M20 170 a64 64 0 0 0 128 0z" fill="#21c07a" />
        <path d="M28 170 a56 56 0 0 0 112 0z" fill="#ff6b6b" />
        {[50, 72, 96, 118].map((x, i) => (
          <ellipse key={x} cx={x} cy={186 + (i % 2) * 8} rx="3" ry="5" fill={INK} />
        ))}
      </g>
      <ellipse cx="200" cy="120" rx="44" ry="36" fill="#ffb703" transform="rotate(-20 200 120)" />
      <path d="M200 86 q10 -20 30 -18 q-6 18 -30 18z" fill="#2f9e44" />
      <path d="M110 70 q40 70 120 -10 q-70 50 -120 10z" fill="#ffe066" />
      <g transform="translate(250 120)">
        <ellipse cx="18" cy="44" rx="26" ry="36" fill="#f59f00" />
        <path d="M0 30 l36 30 M36 30 l-36 30 M2 50 l32 26 M34 50 l-32 26" stroke="#b36b00" strokeWidth="2" />
        <path d="M18 10 l-12 -26 l12 12 l2 -22 l6 22 l12 -12 l-10 26z" fill="#2f9e44" />
      </g>
    </Frame>
  ),
  // 11 Logement : immeuble + clé
  (c) => (
    <Frame bg={c} label="Un immeuble d'appartements et une clé">
      <rect x="80" y="40" width="110" height="180" rx="6" fill="#fff" />
      {Array.from({ length: 5 }, (_, r) =>
        [0, 1, 2].map((k) => <rect key={`${r}${k}`} x={94 + k * 32} y={54 + r * 30} width="22" height="18" rx="3" fill={(r + k) % 3 ? "#9ad8ff" : "#ffd43b"} />)
      )}
      <rect x="122" y="196" width="26" height="24" fill={c} />
      <g transform="rotate(-30 250 110)"><g className="swing">
        <circle cx="250" cy="80" r="24" fill="#ffc53d" />
        <circle cx="250" cy="80" r="9" fill={c} />
        <rect x="244" y="100" width="12" height="70" fill="#ffc53d" />
        <rect x="256" y="140" width="14" height="8" fill="#ffc53d" />
        <rect x="256" y="156" width="10" height="8" fill="#ffc53d" />
      </g></g>
    </Frame>
  ),
  // 12 Études : pile de livres + crayon + toque
  (c) => (
    <Frame bg={c} label="Une pile de livres, une toque de diplômé et un crayon">
      {[
        ["#ff4d3d", 70, 170, 160],
        ["#3d7bff", 82, 144, 140],
        ["#ffc53d", 66, 118, 150],
      ].map(([col, x, y, w]) => (
        <g key={col as string}>
          <rect x={x} y={y} width={w} height="24" rx="4" fill={col as string} />
          <rect x={+x + +w - 18} y={+y + 4} width="12" height="16" fill="#fff" />
        </g>
      ))}
      <path d="M100 86 l60 -26 l60 26 l-60 26z" fill={INK} />
      <path d="M124 96 v18 q36 18 72 0 v-18 l-36 16z" fill={INK} />
      <path d="M220 86 v30" stroke="#ffc53d" strokeWidth="4" />
      <circle cx="220" cy="118" r="5" fill="#ffc53d" />
      <g transform="rotate(35 270 120)"><g className="bob">
        <rect x="262" y="60" width="16" height="96" fill="#ffd43b" />
        <path d="M262 156 l8 20 l8 -20z" fill="#f2c9a0" />
        <rect x="262" y="52" width="16" height="10" fill="#ff8fa3" />
      </g></g>
      <text x="40" y="70" fontSize="40" fontWeight="900" fill="#fff" fontFamily="Noto Sans TC, sans-serif" opacity=".9">學</text>
    </Frame>
  ),
  // 13 Anniversaire : gâteau + ballons + cadeau
  (c) => (
    <Frame bg={c} label="Un gâteau d'anniversaire, des ballons et un cadeau">
      {[
        [60, 60, "#ffc53d"],
        [96, 44, "#3d7bff"],
        [270, 56, "#21c07a"],
      ].map(([x, y, col], i) => (
        <g key={i} className="bob">
          <ellipse cx={x} cy={y} rx="20" ry="25" fill={col as string} />
          <path d={`M${x} ${+y + 25} q-6 30 4 60`} stroke="#fff" strokeWidth="2" fill="none" />
        </g>
      ))}
      <rect x="110" y="130" width="110" height="60" rx="8" fill="#fff" />
      <path d="M110 146 q14 14 27 0 t27 0 t28 0 t28 0" stroke="#ff8fa3" strokeWidth="8" fill="none" />
      <rect x="128" y="96" width="74" height="36" rx="6" fill="#ff8fa3" />
      {[146, 165, 184].map((x) => (
        <g key={x}>
          <rect x={x - 3} y="78" width="6" height="20" fill="#fff" />
          <path d={`M${x} 64 q6 8 0 14 q-6 -6 0 -14z`} fill="#ffd43b" className="flicker" />
        </g>
      ))}
      <rect x="236" y="150" width="50" height="44" rx="4" fill="#ffc53d" />
      <rect x="256" y="150" width="10" height="44" fill="#ff4d3d" />
      <path d="M261 150 q-20 -20 -10 -24 q8 0 10 24 q2 -24 10 -24 q10 4 -10 24" fill="#ff4d3d" />
    </Frame>
  ),
  // 14 Météo : nuage, pluie, typhon
  (c) => (
    <Frame bg={c} label="Un nuage de pluie, un tourbillon de typhon et un thermomètre">
      <g className="spin" style={{ transformOrigin: "80px 90px" }}>
        <path d="M80 90 m-40 0 a40 40 0 0 1 60 -34 M80 90 m40 0 a40 40 0 0 1 -60 34 M80 90 m0 -26 a26 26 0 0 1 22 30 M80 90 m0 26 a26 26 0 0 1 -22 -30" stroke="#fff" strokeWidth="7" fill="none" strokeLinecap="round" />
      </g>
      <g>
        <circle cx="190" cy="82" r="30" fill="#fff" />
        <circle cx="224" cy="70" r="36" fill="#fff" />
        <circle cx="258" cy="88" r="26" fill="#fff" />
        <rect x="170" y="84" width="110" height="30" rx="15" fill="#fff" />
        {[186, 210, 234, 258].map((x, i) => (
          <path key={x} d={`M${x} ${128 + (i % 2) * 8} l-8 18`} stroke="#3db7ff" strokeWidth="6" strokeLinecap="round" className="rain" style={{ animationDelay: `${i * 0.2}s` }} />
        ))}
      </g>
      <g transform="translate(120 140)">
        <rect x="0" y="0" width="18" height="56" rx="9" fill="#fff" />
        <circle cx="9" cy="60" r="14" fill="#fff" />
        <rect x="5" y="24" width="8" height="34" fill="#ff4d3d" />
        <circle cx="9" cy="60" r="9" fill="#ff4d3d" />
      </g>
      <path d="M40 180 l8 -8 l8 8 l-8 8z M260 180 l6 -6 l6 6 l-6 6z" fill="#fff" />
    </Frame>
  ),
  // 15 Malade : tasse de thé chaud + masque + couverture
  (c) => (
    <Frame bg={c} label="Une tasse de thé chaud, un masque et un thermomètre">
      <Steam x={88} y={98} />
      <path d="M70 110 h96 v42 a48 40 0 0 1 -96 0z" fill="#fff" />
      <path d="M166 120 a18 18 0 0 1 0 34" stroke="#fff" strokeWidth="8" fill="none" />
      <ellipse cx="118" cy="194" rx="70" ry="10" fill="#fff" opacity=".5" />
      <text x="118" y="156" textAnchor="middle" fontSize="28" fontWeight="900" fill={c} fontFamily="Noto Sans TC, sans-serif">茶</text>
      <g transform="translate(200 70)"><g className="bob">
        <rect x="0" y="0" width="90" height="56" rx="16" fill="#fff" />
        <path d="M10 18 h70 M10 30 h70 M10 42 h70" stroke="#a5d8ff" strokeWidth="4" />
        <path d="M0 14 q-20 6 -12 30 M90 14 q20 6 12 30" stroke="#fff" strokeWidth="4" fill="none" />
      </g></g>
      <g transform="rotate(-30 250 170)">
        <rect x="210" y="164" width="80" height="12" rx="6" fill="#fff" />
        <rect x="214" y="167" width="44" height="6" rx="3" fill="#ff4d3d" />
      </g>
    </Frame>
  ),
];

export function LessonArt({ index, color }: { index: number; color: string }) {
  return <>{scenes[index]?.(color)}</>;
}

/** Avatars des personnages des dialogues. */
export function Avatar({ who, size = 44 }: { who: string; size?: number }) {
  if (who === "Amina")
    return (
      <svg viewBox="0 0 60 60" width={size} height={size} aria-hidden="true" className="avatar">
        <circle cx="30" cy="30" r="30" fill="#ffd6a5" />
        <circle cx="30" cy="22" r="17" fill={INK} />
        <circle cx="16" cy="28" r="8" fill={INK} />
        <circle cx="44" cy="28" r="8" fill={INK} />
        <path d="M8 60 q22 -26 44 0z" fill="#ff4d3d" />
        <ellipse cx="30" cy="32" rx="12" ry="14" fill={SKIN_A} />
        <circle cx="25" cy="31" r="1.8" fill={INK} />
        <circle cx="35" cy="31" r="1.8" fill={INK} />
        <path d="M25 38 q5 4 10 0" stroke={INK} strokeWidth="1.8" fill="none" />
        <circle cx="18" cy="38" r="2" fill="#ffc53d" />
        <circle cx="42" cy="38" r="2" fill="#ffc53d" />
      </svg>
    );
  if (who === "Li Ming")
    return (
      <svg viewBox="0 0 60 60" width={size} height={size} aria-hidden="true" className="avatar">
        <circle cx="30" cy="30" r="30" fill="#b2f2bb" />
        <path d="M8 60 q22 -26 44 0z" fill="#3d7bff" />
        <ellipse cx="30" cy="32" rx="12" ry="14" fill={SKIN_L} />
        <path d="M17 28 q0 -16 13 -16 q14 0 13 16 q-6 -8 -13 -8 q-8 0 -13 8z" fill={INK} />
        <circle cx="25" cy="32" r="4" fill="none" stroke={INK} strokeWidth="1.6" />
        <circle cx="35" cy="32" r="4" fill="none" stroke={INK} strokeWidth="1.6" />
        <path d="M29 32 h2" stroke={INK} strokeWidth="1.6" />
        <path d="M26 39 q4 3 8 0" stroke={INK} strokeWidth="1.8" fill="none" />
      </svg>
    );
  return (
    <svg viewBox="0 0 60 60" width={size} height={size} aria-hidden="true" className="avatar">
      <circle cx="30" cy="30" r="30" fill="#e5dbff" />
      <path d="M8 60 q22 -26 44 0z" fill="#868e96" />
      <ellipse cx="30" cy="32" rx="12" ry="14" fill="#e8b48a" />
      <path d="M18 26 q12 -14 24 0 v-6 q-12 -10 -24 0z" fill="#495057" />
      <circle cx="25" cy="32" r="1.8" fill={INK} />
      <circle cx="35" cy="32" r="1.8" fill={INK} />
      <path d="M26 39 q4 3 8 0" stroke={INK} strokeWidth="1.8" fill="none" />
    </svg>
  );
}

/** Illustration de l'accueil : lanternes, Amina et Li Ming qui se disent bonjour. */
export function HeroArt() {
  return (
    <svg viewBox="0 0 420 360" role="img" aria-label="Amina et Li Ming se disent bonjour sous des lanternes" className="hero-art">
      <circle cx="210" cy="200" r="150" fill="#fff" opacity=".15" />
      {[
        [70, 40, 1],
        [350, 30, 0.8],
        [300, 90, 0.6],
      ].map(([x, y, s], i) => (
        <g key={i} transform={`translate(${x} ${y}) scale(${s})`}><g className="swing">
          <rect x="-2" y="-40" width="4" height="40" fill="#2a2438" />
          <rect x="-22" y="-2" width="44" height="8" rx="3" fill="#ffc53d" />
          <ellipse cx="0" cy="34" rx="34" ry="30" fill="#ff4d3d" />
          <path d="M-14 8 q-8 26 0 52 M14 8 q8 26 0 52 M0 4 v60" stroke="#c22c1f" strokeWidth="3" fill="none" />
          <rect x="-22" y="62" width="44" height="8" rx="3" fill="#ffc53d" />
          <path d="M-6 70 v22 M0 70 v26 M6 70 v22" stroke="#ffc53d" strokeWidth="3" />
        </g></g>
      ))}
      <g transform="translate(60 150)">
        <rect x="0" y="0" width="150" height="70" rx="22" fill="#fff" />
        <path d="M40 66 l-10 26 l30 -24z" fill="#fff" />
        <text x="75" y="50" textAnchor="middle" fontSize="40" fontWeight="900" fontFamily="Noto Sans TC, sans-serif">
          <tspan fill="#f03e3e">你</tspan>
          <tspan fill="#12b886">好</tspan>
          <tspan fill="#2a2438">！</tspan>
        </text>
      </g>
      <g transform="translate(250 128)">
        <rect x="0" y="0" width="120" height="56" rx="20" fill="#2a2438" />
        <path d="M84 52 l14 22 l-28 -18z" fill="#2a2438" />
        <text x="60" y="38" textAnchor="middle" fontSize="20" fontWeight="700" fill="#fff" fontFamily="Fredoka, sans-serif">nǐ hǎo !</text>
      </g>
      <g transform="translate(36 226) scale(1.9)">
        <Avatar who="Amina" size={60} />
      </g>
      <g transform="translate(262 218) scale(2.1)">
        <Avatar who="Li Ming" size={60} />
      </g>
    </svg>
  );
}
