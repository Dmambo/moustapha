import type { Metadata } from "next";
import Link from "next/link";
import { ToneCard } from "@/components/Interactive";
import { SayButton } from "@/components/Speech";
import { PINYIN_RULES, SOUNDS, TONE_CURVES, TONE_RULES, TONES } from "@/lib/content";

export const metadata: Metadata = { title: "Les sons" };

const SOUND_COLORS = ["#ff4d3d", "#3d7bff", "#21b874", "#f5a300", "#e64980", "#12a8a0"];

function Rule({ r }: { r: [string, string, string, string] }) {
  const [title, text, hanzi, pinyin] = r;
  return (
    <div className="card rule">
      <h3>{title}</h3>
      <p className="mut" style={{ margin: 0 }}>
        {text}
      </p>
      <div className="ex">
        <SayButton text={hanzi.replace(/ · /g, "，")} />
        <div>
          <div className="zh">{hanzi}</div>
          <div className="py">{pinyin}</div>
        </div>
      </div>
    </div>
  );
}

export default function SoundsPage() {
  return (
    <>
      <div id="hero" style={{ background: "#3d7bff" }}>
        <div className="wrap" style={{ gridTemplateColumns: "1fr", paddingBlock: "40px" }}>
          <div>
            <h1>Les sons du chinois</h1>
            <p>
              Le <b>pinyin</b> écrit les sons avec notre alphabet. Le petit signe sur la voyelle, c&apos;est le <b>ton</b> : la mélodie de
              la voix. Même son, ton différent, sens différent ! Touche chaque carte pour écouter.
            </p>
            <div className="btns">
              <Link className="btn white" href="/jeux/tons">
                Jouer à la chasse aux tons
              </Link>
            </div>
          </div>
        </div>
      </div>
      <section className="wrap sec">
        <nav className="toc scroll">
          <a href="#s-tons">Les 4 tons</a>
          <a href="#s-sons">Sons difficiles</a>
          <a href="#s-chg">Changements de ton</a>
          <a href="#s-reg">Règles du pinyin</a>
        </nav>

        <h2 id="s-tons" style={{ marginTop: 24 }}>
          Les 4 tons (et le ton léger)
        </h2>
        <div className="tones">
          {TONES.map(([n, z, p, f, how], i) => (
            <ToneCard key={z} n={n} z={z} p={p} f={f} how={how} curve={TONE_CURVES[i]} />
          ))}
        </div>

        <h2 id="s-sons" style={{ marginTop: 48 }}>
          Les sons difficiles pour un francophone
        </h2>
        <div className="sgrid">
          {SOUNDS.map(([s, how, z, p], i) => (
            <div className="card sound" key={s} style={{ ["--c" as string]: SOUND_COLORS[i % SOUND_COLORS.length] }}>
              <span className="k">{s}</span>
              <div>
                <p>{how}</p>
                <div>
                  <span className="zh">{z}</span> <span style={{ color: "var(--blu)" }}>{p}</span>
                </div>
              </div>
              <SayButton text={z.replace(/ \/ /g, "，")} />
            </div>
          ))}
        </div>

        <h2 id="s-chg" style={{ marginTop: 48 }}>
          3 règles de changement de ton
        </h2>
        <div className="rules">
          {TONE_RULES.map((r) => (
            <Rule key={r[0]} r={r} />
          ))}
        </div>

        <h2 id="s-reg" style={{ marginTop: 48 }}>
          Les règles d&apos;écriture du pinyin
        </h2>
        <p className="mut">À Taïwan, on apprend aussi un autre alphabet de sons, le zhuyin (ㄅㄆㄇㄈ). Ici, on reste avec le pinyin.</p>
        <div className="rules">
          {PINYIN_RULES.map((r) => (
            <Rule key={r[0]} r={r} />
          ))}
        </div>
      </section>
    </>
  );
}
