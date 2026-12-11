import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { LessonArt } from "@/components/Art";
import LessonBody from "@/components/LessonBody";
import { LESSONS } from "@/lib/lessons";
import { LESSON_COLORS } from "@/lib/pinyin";

type Props = { params: Promise<{ id: string }> };

export function generateStaticParams() {
  return LESSONS.map((_, i) => ({ id: String(i + 1) }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  const l = LESSONS[Number(id) - 1];
  return { title: l ? `Leçon ${id} · ${l.t}` : "Leçon" };
}

export default async function LessonPage({ params }: Props) {
  const { id } = await params;
  const i = Number(id) - 1;
  const l = LESSONS[i];
  if (!l) notFound();
  const c = LESSON_COLORS[i];
  return (
    <div style={{ ["--c" as string]: c }}>
      <div className="lhero">
        <div className="wrap" style={{ paddingBlock: 0 }}>
          <nav className="lpick scroll" aria-label="Choisir une leçon" style={{ gridColumn: "1 / -1" }}>
            {LESSONS.map((_, j) => (
              <Link key={j} href={`/lecons/${j + 1}`} className={j === i ? "on" : ""} aria-label={`Leçon ${j + 1}`}>
                {j + 1}
              </Link>
            ))}
          </nav>
        </div>
        <div className="wrap">
          <div>
            <div style={{ fontWeight: 600, opacity: 0.9 }}>
              Leçon {i + 1} · {l.theme}
            </div>
            <div className="bigzh">{l.zh}</div>
            <h1 style={{ fontSize: "clamp(30px, 5vw, 46px)", margin: "8px 0 0" }}>{l.t}</h1>
            <ul className="obj">
              {l.obj.map((o) => (
                <li key={o}>{o}</li>
              ))}
            </ul>
          </div>
          <LessonArt index={i} color={c} />
        </div>
      </div>
      <nav className="steps">
        <div className="wrap scroll">
          <a href="#mots">Mots</a>
          <a href="#dialogue">Dialogue</a>
          <a href="#grammaire">Grammaire</a>
          <a href="#culture">Culture</a>
          <a href="#defi">Défi</a>
        </div>
      </nav>
      <LessonBody i={i} />
    </div>
  );
}
