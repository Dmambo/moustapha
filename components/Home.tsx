"use client";

import Link from "next/link";
import { LESSONS } from "@/lib/lessons";
import { LESSON_COLORS } from "@/lib/pinyin";
import { level, levelPct, useProgress } from "@/lib/progress";
import { HeroArt, LessonArt } from "./Art";
import { useSpeech } from "./Speech";

const FLOAT = [
  { z: "茶", x: "47%", y: "44%", r: "-8deg", d: "0s" },
  { z: "愛", x: "44%", y: "8%", r: "6deg", d: "1s" },
  { z: "山", x: "92%", y: "78%", r: "10deg", d: "2s" },
  { z: "好", x: "52%", y: "84%", r: "-5deg", d: "1.5s" },
];

export function HomeHero() {
  const p = useProgress();
  const { say } = useSpeech();
  const next = LESSONS.findIndex((_, i) => !p.done.includes(i));
  const target = next === -1 ? 0 : next;
  return (
    <div id="hero">
      <div className="floaters" aria-hidden="true">
        {FLOAT.map((f) => (
          <button key={f.z} tabIndex={-1} style={{ left: f.x, top: f.y, ["--rot" as string]: f.r, animationDelay: f.d }} onClick={() => say(f.z)}>
            {f.z}
          </button>
        ))}
      </div>
      <div className="wrap">
        <div>
          <h1>
            Le chinois, <em>enfin fun</em> et en français
          </h1>
          <p>15 leçons illustrées, des dialogues à écouter, des cartes à retourner et 5 jeux pour retenir sans t&apos;ennuyer. Gagne des points, monte de niveau, garde ta série.</p>
          <div className="btns">
            <Link className="btn white" href={`/lecons/${target + 1}`}>
              {p.xp ? "Continuer" : "Commencer"} · Leçon {target + 1}
            </Link>
            <Link className="btn ghost" href="/jeux" style={{ background: "transparent", color: "#fff", borderColor: "#ffffff88", boxShadow: "none" }}>
              Jouer
            </Link>
          </div>
          <div id="lvl">
            <div className="ring" style={{ ["--p" as string]: `${levelPct(p.xp)}%` }}>
              <span>{level(p.xp)}</span>
            </div>
            <div>
              <b style={{ fontFamily: "Fredoka, sans-serif", fontSize: 18 }}>Niveau {level(p.xp)}</b>
              <div style={{ fontSize: 14, opacity: 0.9 }}>
                {100 - levelPct(p.xp)} XP avant le niveau suivant · {p.done.length}/15 leçons réussies
              </div>
            </div>
          </div>
        </div>
        <HeroArt />
      </div>
    </div>
  );
}

export function LessonPath() {
  const p = useProgress();
  return (
    <div className="path">
      {LESSONS.map((l, i) => (
        <Link key={i} href={`/lecons/${i + 1}`} className="stop" style={{ ["--c" as string]: LESSON_COLORS[i] }}>
          <LessonArt index={i} color={LESSON_COLORS[i]} />
          <div>
            <span className="num">
              Leçon {i + 1} · {l.theme}
            </span>
            <b>{l.t}</b>
            <span className="zh">{l.zh}</span>
          </div>
          {p.done.includes(i) && (
            <span className="badge" aria-label="Leçon réussie">
              ✓
            </span>
          )}
        </Link>
      ))}
    </div>
  );
}
