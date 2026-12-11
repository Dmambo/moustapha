"use client";

import { useState } from "react";
import Link from "next/link";
import { LESSONS } from "@/lib/lessons";
import { confetti } from "@/lib/confetti";
import { completeLesson, addXp, useProgress } from "@/lib/progress";
import { Avatar } from "./Art";
import QuizGame from "./games/QuizGame";
import { SayButton, useSpeech } from "./Speech";
import { Hanzi, Pinyin } from "./Tones";

function VocabGrid({ i }: { i: number }) {
  const { say } = useSpeech();
  const [open, setOpen] = useState<Set<number>>(new Set());
  const l = LESSONS[i];
  return (
    <div className="vgrid">
      {l.v.map(([z, p, f], k) => (
        <button
          key={k}
          className={`flip ${open.has(k) ? "on" : ""}`}
          aria-label={`${z} : ${f}`}
          onClick={() => {
            const n = new Set(open);
            if (n.has(k)) n.delete(k);
            else {
              n.add(k);
              say(z);
            }
            setOpen(n);
          }}
        >
          <span className="in">
            <span className="f">
              <span className="zh">
                <Hanzi z={z} p={p} />
              </span>
              <small>Touche pour retourner</small>
            </span>
            <span className="b">
              <span className="py">
                <Pinyin p={p} />
              </span>
              <span className="fr">{f}</span>
            </span>
          </span>
        </button>
      ))}
    </div>
  );
}

function Dialogue({ i }: { i: number }) {
  const { sayAll } = useSpeech();
  const [py, setPy] = useState(true);
  const [fr, setFr] = useState(true);
  const [now, setNow] = useState(-1);
  const l = LESSONS[i];
  const first = l.d[0][0];
  return (
    <>
      <div className="tools">
        <button
          className="btn"
          onClick={() =>
            sayAll(
              l.d.map((d) => d[1]),
              setNow,
              () => setNow(-1)
            )
          }
        >
          ▶ Écouter tout le dialogue
        </button>
        <button className="toggle" aria-pressed={py} onClick={() => setPy(!py)}>
          Pinyin
        </button>
        <button className="toggle" aria-pressed={fr} onClick={() => setFr(!fr)}>
          Français
        </button>
      </div>
      <div className="chat">
        {l.d.map(([who, z, p, f], k) => (
          <div key={k} className={`msg ${who === first ? "" : "me"} ${now === k ? "now" : ""}`}>
            <Avatar who={who} />
            <div className="bubble">
              <div className="who">{who}</div>
              <div className="zh">{z}</div>
              {py && <div className="py">{p}</div>}
              {fr && <div className="fr">{f}</div>}
              <SayButton text={z} />
            </div>
          </div>
        ))}
      </div>
    </>
  );
}

function Grammar({ i }: { i: number }) {
  const l = LESSONS[i];
  return (
    <div className="ggrid">
      {l.g.map((g, k) => (
        <div className="card gcard" key={k}>
          <span className="n">{k + 1}</span>
          <h4>{g.t}</h4>
          <p>{g.p}</p>
          {(g.ex ?? []).map(([z, p, f]) => (
            <div className="ex" key={z}>
              <SayButton text={z} />
              <div>
                <div className="zh">{z}</div>
                <div>
                  <span className="py">{p}</span> · <span className="fr">{f}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      ))}
    </div>
  );
}

export default function LessonBody({ i }: { i: number }) {
  const l = LESSONS[i];
  const p = useProgress();
  const [done, setDone] = useState<null | boolean>(null);
  return (
    <div className="wrap" style={{ paddingBottom: 60 }}>
      <section id="mots" className="block">
        <h2>
          Les mots <span className="chip">{l.v.length} mots</span>
        </h2>
        <p className="mut">Touche une carte pour l&apos;entendre et voir le sens. Les couleurs montrent le ton de chaque syllabe.</p>
        <VocabGrid i={i} />
      </section>
      <section id="dialogue" className="block">
        <h2>Le dialogue</h2>
        <Dialogue i={i} />
      </section>
      <section id="grammaire" className="block">
        <h2>
          La grammaire, simplement <span className="chip">{l.g.length} points</span>
        </h2>
        <Grammar i={i} />
      </section>
      <section id="culture" className="block">
        <h2>Le coin culture</h2>
        <div className="culture">
          {l.c.map(([t, c]) => (
            <div key={t}>
              <h3>{t}</h3>
              <p style={{ margin: 0 }}>{c}</p>
            </div>
          ))}
        </div>
      </section>
      <section id="defi" className="block">
        <h2>
          Le défi {p.done.includes(i) && <span className="chip" style={{ color: "var(--grn)" }}>✓ Leçon réussie</span>}
        </h2>
        <p className="mut">5 questions. Fais au moins 4 bonnes réponses pour valider la leçon et gagner un bonus de 50 XP.</p>
        <QuizGame
          words={l.v}
          count={5}
          onDone={(s, t) => {
            const ok = s >= t - 1;
            setDone(ok);
            if (ok) {
              if (!p.done.includes(i)) addXp(50);
              completeLesson(i);
              confetti(0.5, 0.3, 160);
            }
          }}
        />
        {done !== null && (
          <div className={`feedback pop ${done ? "ok" : "ko"}`} style={{ maxWidth: 680, margin: "16px auto 0" }}>
            {done ? "Leçon validée ! +50 XP de bonus." : "Pas encore validée : relis les mots et retente le défi."}
            {done && i < LESSONS.length - 1 && (
              <Link className="btn small" style={{ ["--c" as string]: "var(--grn)" }} href={`/lecons/${i + 2}`}>
                Leçon suivante →
              </Link>
            )}
          </div>
        )}
      </section>
      <div style={{ display: "flex", gap: 10, flexWrap: "wrap", justifyContent: "space-between", marginTop: 40 }}>
        {i > 0 ? (
          <Link className="btn ghost" href={`/lecons/${i}`}>
            ← Leçon {i}
          </Link>
        ) : (
          <span />
        )}
        <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
          <Link className="btn ghost" href={`/cartes?paquet=${i}`}>
            Réviser en cartes
          </Link>
          {i < LESSONS.length - 1 && (
            <Link className="btn" href={`/lecons/${i + 2}`}>
              Leçon {i + 2} →
            </Link>
          )}
        </div>
      </div>
    </div>
  );
}
