"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { level, useProgress } from "@/lib/progress";
import { useSpeech } from "./Speech";

const I = {
  home: <path d="M3 11 12 4l9 7v9a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z" />,
  sound: <path d="M4 9v6h4l5 4V5L8 9zm12-1a5 5 0 0 1 0 8m3-11a9 9 0 0 1 0 14" />,
  brush: <path d="M14 4l6 6-9 9H5v-6zM4 21h16" />,
  cards: <path d="M7 3h10a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2zm3 7h4m-4 4h4" />,
  game: <path d="M6 8h12a4 4 0 0 1 4 4v1a4 4 0 0 1-7 2.6L14 14h-4l-1 1.6A4 4 0 0 1 2 13v-1a4 4 0 0 1 4-4zm1 2v4m-2-2h4m7-1h.01M18 13h.01" />,
};
const Icon = ({ d }: { d: React.ReactNode }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    {d}
  </svg>
);

const TABS = [
  { href: "/", label: "Accueil", icon: I.home, match: (p: string) => p === "/" || p.startsWith("/lecons") },
  { href: "/sons", label: "Les sons", icon: I.sound, match: (p: string) => p.startsWith("/sons") },
  { href: "/ecriture", label: "Écriture", icon: I.brush, match: (p: string) => p.startsWith("/ecriture") },
  { href: "/cartes", label: "Cartes", icon: I.cards, match: (p: string) => p.startsWith("/cartes") },
  { href: "/jeux", label: "Jeux", icon: I.game, match: (p: string) => p.startsWith("/jeux") },
];

export function Flame() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M12 2c1 4 6 6 6 12a6 6 0 0 1-12 0c0-3 2-5 3-6 0 2 1 3 2 3 0-4-1-6 1-9z" fill="#ff8a3d" />
      <path d="M12 12c1 2 3 3 3 5a3 3 0 0 1-6 0c0-1 1-2 1-3 1 1 2 0 2-2z" fill="#ffc53d" />
    </svg>
  );
}
export function Star() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M12 2l3 6.5 7 .8-5.2 4.8 1.4 7L12 17.6 5.8 21l1.4-7L2 9.3l7-.8z" fill="#ffc53d" />
    </svg>
  );
}

export default function Header() {
  const pathname = usePathname() || "/";
  const { rate, setRate } = useSpeech();
  const p = useProgress();
  return (
    <>
      <header id="top">
        <div className="wrap">
          <Link id="logo" href="/">
            <b>中</b>
            <span>Le chinois pas à pas</span>
          </Link>
          <nav id="links">
            {TABS.map((t) => (
              <Link key={t.href} href={t.href} className={t.match(pathname) ? "on" : ""}>
                {t.label}
              </Link>
            ))}
          </nav>
          <div id="stats">
            <span className="stat" title="Jours d'affilée">
              <Flame />
              {p.streak}
            </span>
            <span className="stat" title="Points d'expérience">
              <Star />
              {p.xp} XP · niv. {level(p.xp)}
            </span>
            <select id="rate" aria-label="Vitesse de la voix" value={String(rate)} onChange={(e) => setRate(Number(e.target.value))}>
              <option value="0.55">Lente</option>
              <option value="0.8">Normale</option>
              <option value="1">Rapide</option>
            </select>
          </div>
        </div>
      </header>
      <nav id="tabbar" aria-label="Navigation">
        {TABS.map((t) => (
          <Link key={t.href} href={t.href} className={t.match(pathname) ? "on" : ""}>
            <Icon d={t.icon} />
            {t.label}
          </Link>
        ))}
      </nav>
    </>
  );
}
