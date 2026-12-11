"use client";

import { useCallback, useEffect, useState } from "react";
import type { Word } from "@/lib/lessons";
import { wordsOf } from "@/lib/lessons";
import { confetti } from "@/lib/confetti";
import { shuffle } from "@/lib/pinyin";
import { addXp } from "@/lib/progress";
import { SayButton, useSpeech } from "../Speech";
import { Hanzi, Pinyin } from "../Tones";

type Q = { w: Word; kind: "zh" | "fr" | "ear"; opts: Word[] };

function build(words: Word[], count: number): Q[] {
  const pool = wordsOf("all");
  const kinds: Q["kind"][] = ["zh", "fr", "ear"];
  return shuffle(words)
    .slice(0, count)
    .map((w, i) => {
      const others = shuffle(pool.filter((x) => x[0] !== w[0] && x[2] !== w[2])).slice(0, 3);
      return { w, kind: kinds[i % kinds.length], opts: shuffle([w, ...others]) };
    });
}

export default function QuizGame({ words, count = 10, onDone }: { words: Word[]; count?: number; onDone?: (score: number, total: number) => void }) {
  const { say, hasVoice } = useSpeech();
  const [qs, setQs] = useState<Q[]>([]);
  const [i, setI] = useState(0);
  const [score, setScore] = useState(0);
  const [combo, setCombo] = useState(0);
  const [picked, setPicked] = useState<number | null>(null);

  const start = useCallback(() => {
    setQs(build(words, count));
    setI(0);
    setScore(0);
    setCombo(0);
    setPicked(null);
  }, [words, count]);

  useEffect(() => {
    start();
  }, [start]);

  const raw = qs[i];
  // sans voix chinoise, les questions d'écoute deviennent des questions de sens
  const q = raw && raw.kind === "ear" && hasVoice !== true ? { ...raw, kind: "zh" as const } : raw;
  useEffect(() => {
    if (raw?.kind === "ear" && hasVoice) say(raw.w[0]);
  }, [raw, hasVoice, say]);

  if (!qs.length) return null;

  if (i >= qs.length) {
    const good = score / qs.length >= 0.8;
    return (
      <div className="result pop">
        <div className="score">
          {score}/{qs.length}
        </div>
        <h3>{good ? "Excellent, bravo !" : score / qs.length >= 0.5 ? "Pas mal du tout !" : "Courage, on recommence ?"}</h3>
        <p className="mut">+{score * 10} XP gagnés</p>
        <button className="btn" onClick={start}>
          Rejouer
        </button>
      </div>
    );
  }

  const [z, p, f] = q.w;
  const answered = picked !== null;
  const right = answered && q.opts[picked][0] === z;

  const choose = (k: number) => {
    if (answered) return;
    setPicked(k);
    say(z);
    if (q.opts[k][0] === z) {
      setScore((s) => s + 1);
      setCombo((c) => {
        if (c + 1 >= 3) confetti(0.5, 0.55, 40);
        return c + 1;
      });
      addXp(10);
    } else setCombo(0);
  };

  const next = () => {
    const n = i + 1;
    setPicked(null);
    setI(n);
    if (n >= qs.length) {
      const final = score;
      if (final / qs.length >= 0.8) confetti(0.5, 0.35, 140);
      onDone?.(final, qs.length);
    }
  };

  return (
    <div className="gamebox">
      <div className="gtop">
        <div className="bar" aria-label={`Question ${i + 1} sur ${qs.length}`}>
          <i style={{ width: `${(i / qs.length) * 100}%` }} />
        </div>
        {combo >= 2 && <span className="combo pop">Série ×{combo}</span>}
      </div>
      <div className="prompt" key={i}>
        {q.kind === "zh" && (
          <>
            <div className="ask">Que veut dire ceci ?</div>
            <div className="zh pop">{z}</div>
          </>
        )}
        {q.kind === "fr" && (
          <>
            <div className="ask">Comment dit-on en chinois…</div>
            <div className="fr pop">{f}</div>
          </>
        )}
        {q.kind === "ear" && (
          <>
            <div className="ask">Écoute et choisis le bon mot</div>
            <button className="btn" onClick={() => say(z)} style={{ marginTop: 8 }}>
              Réécouter
            </button>
          </>
        )}
      </div>
      <div className="opts">
        {q.opts.map((o, k) => (
          <button
            key={k}
            className={`opt ${answered && o[0] === z ? "ok" : ""} ${picked === k && o[0] !== z ? "ko shake" : ""}`}
            onClick={() => choose(k)}
            disabled={answered && picked !== k && o[0] !== z}
          >
            {q.kind === "zh" ? o[2] : <span className="zh">{o[0]}</span>}
          </button>
        ))}
      </div>
      {answered && (
        <div className={`feedback pop ${right ? "ok" : "ko"}`}>
          <div>
            {right ? "Bravo ! +10 XP" : "Presque !"}
            <div style={{ fontWeight: 400, color: "var(--ink)" }}>
              <span className="zh" style={{ fontSize: 22, fontWeight: 700 }}>
                <Hanzi z={z} p={p} />
              </span>{" "}
              · <Pinyin p={p} /> · {f}
            </div>
          </div>
          <div style={{ display: "flex", gap: 8 }}>
            <SayButton text={z} />
            <button className="btn" style={{ ["--c" as string]: right ? "var(--grn)" : "var(--red)" }} onClick={next} autoFocus>
              Continuer
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
