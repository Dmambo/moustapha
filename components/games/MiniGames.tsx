"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import type { Word } from "@/lib/lessons";
import { sentencesOf, wordsOf } from "@/lib/lessons";
import { TONE_CURVES } from "@/lib/content";
import { confetti } from "@/lib/confetti";
import { shuffle, stripTones, tone } from "@/lib/pinyin";
import { addXp } from "@/lib/progress";
import { SayButton, useSpeech } from "../Speech";
import { Pinyin } from "../Tones";

function Result({ score, total, onAgain, extra }: { score: number; total: number; onAgain: () => void; extra?: string }) {
  return (
    <div className="result pop">
      <div className="score">
        {score}/{total}
      </div>
      <h3>{score / total >= 0.8 ? "Superbe !" : score / total >= 0.5 ? "Bien joué !" : "On s'entraîne encore ?"}</h3>
      {extra && <p className="mut">{extra}</p>}
      <button className="btn" onClick={onAgain}>
        Rejouer
      </button>
    </div>
  );
}

/* ---------------- Chasse aux tons ---------------- */
const TONE_NAMES = ["", "1er ton", "2e ton", "3e ton", "4e ton"];

export function ToneGame({ scope }: { scope: string }) {
  const { say } = useSpeech();
  const [list, setList] = useState<Word[]>([]);
  const [i, setI] = useState(0);
  const [score, setScore] = useState(0);
  const [picked, setPicked] = useState<number | null>(null);

  const start = useCallback(() => {
    let one = wordsOf(scope).filter(([z, p]) => [...z].length === 1 && tone(p) > 0);
    if (one.length < 10) one = wordsOf("all").filter(([z, p]) => [...z].length === 1 && tone(p) > 0);
    setList(shuffle(one).slice(0, 10));
    setI(0);
    setScore(0);
    setPicked(null);
  }, [scope]);
  useEffect(start, [start]);

  const w = list[i];
  useEffect(() => {
    if (w) say(w[0]);
  }, [w, say]);
  if (!list.length) return null;
  if (i >= list.length) return <Result score={score} total={list.length} onAgain={start} extra={`+${score * 10} XP`} />;

  const [z, p, f] = w;
  const t = tone(p);
  const choose = (k: number) => {
    if (picked !== null) return;
    setPicked(k);
    if (k === t) {
      setScore((s) => s + 1);
      addXp(10);
      confetti(0.5, 0.5, 30);
    }
  };
  return (
    <div className="gamebox">
      <div className="gtop">
        <div className="bar">
          <i style={{ width: `${(i / list.length) * 100}%` }} />
        </div>
      </div>
      <div className="prompt" key={i}>
        <div className="ask">Écoute : quel est le ton ?</div>
        <div className="zh pop">{z}</div>
        <div style={{ font: "600 26px Fredoka, sans-serif" }}>{picked === null ? stripTones(p) : <Pinyin p={p} />}</div>
        <div className="mut">{f}</div>
        <button className="btn small" style={{ marginTop: 10 }} onClick={() => say(z)}>
          Réécouter
        </button>
      </div>
      <div className="tonebtns">
        {[1, 2, 3, 4].map((k) => (
          <button key={k} className={`t${k} ${picked !== null && k === t ? "pop" : ""} ${picked === k && k !== t ? "shake" : ""}`} style={picked !== null && k === t ? { borderColor: "currentColor" } : undefined} onClick={() => choose(k)}>
            <svg viewBox="0 0 200 62" aria-hidden="true">
              <path d={TONE_CURVES[k - 1]} stroke="currentColor" strokeWidth="9" fill="none" strokeLinecap="round" />
            </svg>
            {TONE_NAMES[k]}
          </button>
        ))}
      </div>
      {picked !== null && (
        <div className={`feedback pop ${picked === t ? "ok" : "ko"}`}>
          {picked === t ? "Exact ! +10 XP" : `C'était le ${TONE_NAMES[t]}.`}
          <button className="btn small" onClick={() => { setPicked(null); setI(i + 1); }} autoFocus>
            Continuer
          </button>
        </div>
      )}
    </div>
  );
}

/* ---------------- Mémoire ---------------- */
type MCard = { id: number; key: string; face: "zh" | "fr"; w: Word };

export function MemoryGame({ scope }: { scope: string }) {
  const { say } = useSpeech();
  const [cards, setCards] = useState<MCard[]>([]);
  const [up, setUp] = useState<number[]>([]);
  const [found, setFound] = useState<Set<string>>(new Set());
  const [moves, setMoves] = useState(0);

  const start = useCallback(() => {
    const ws = shuffle(wordsOf(scope)).slice(0, 6);
    const cs: MCard[] = shuffle(ws.flatMap((w) => [{ key: w[0], face: "zh" as const, w }, { key: w[0], face: "fr" as const, w }])).map((c, id) => ({ ...c, id }));
    setCards(cs);
    setUp([]);
    setFound(new Set());
    setMoves(0);
  }, [scope]);
  useEffect(start, [start]);

  const tap = (c: MCard) => {
    if (found.has(c.key) || up.includes(c.id) || up.length === 2) return;
    if (c.face === "zh") say(c.w[0]);
    const nu = [...up, c.id];
    setUp(nu);
    if (nu.length === 2) {
      setMoves((m) => m + 1);
      const [a, b] = nu.map((id) => cards[id]);
      if (a.key === b.key) {
        const nf = new Set(found).add(a.key);
        setTimeout(() => {
          setFound(nf);
          setUp([]);
          addXp(5);
          if (nf.size === cards.length / 2) confetti(0.5, 0.4, 150);
        }, 350);
      } else setTimeout(() => setUp([]), 900);
    }
  };

  if (!cards.length) return null;
  if (found.size === cards.length / 2)
    return <Result score={found.size} total={found.size} onAgain={start} extra={`Toutes les paires trouvées en ${moves} coups · +${found.size * 5} XP`} />;
  return (
    <div className="gamebox">
      <div className="gtop">
        <span className="chip">Paires : {found.size}/6</span>
        <span className="chip">Coups : {moves}</span>
      </div>
      <div className="memory">
        {cards.map((c) => {
          const isUp = up.includes(c.id);
          const isDone = found.has(c.key);
          return (
            <button key={c.id} className={`mcard ${isUp ? "up" : ""} ${isDone ? "done" : ""}`} onClick={() => tap(c)} aria-label={isUp || isDone ? (c.face === "zh" ? c.w[0] : c.w[2]) : "Carte cachée"}>
              {isUp || isDone ? c.face === "zh" ? <span className="zh">{c.w[0]}</span> : <span>{c.w[2]}</span> : <span className="q">?</span>}
            </button>
          );
        })}
      </div>
      <p className="mut" style={{ textAlign: "center", marginTop: 14 }}>
        Retrouve chaque mot chinois et son sens en français.
      </p>
    </div>
  );
}

/* ---------------- Construis la phrase ---------------- */
export function BuilderGame({ scope }: { scope: string }) {
  const { say } = useSpeech();
  const [list, setList] = useState<Word[]>([]);
  const [i, setI] = useState(0);
  const [score, setScore] = useState(0);
  const [chosen, setChosen] = useState<number[]>([]);
  const [state, setState] = useState<null | "ok" | "ko">(null);

  const start = useCallback(() => {
    let s = sentencesOf(scope);
    if (s.length < 5) s = sentencesOf("all");
    setList(shuffle(s).slice(0, 6));
    setI(0);
    setScore(0);
    setChosen([]);
    setState(null);
  }, [scope]);
  useEffect(start, [start]);

  const w = list[i];
  const chars = w ? [...w[0]].filter((c) => /\p{Script=Han}/u.test(c)) : [];
  const [pool, setPool] = useState<{ c: string; k: number }[]>([]);
  useEffect(() => {
    if (w) setPool(shuffle([...w[0]].filter((c) => /\p{Script=Han}/u.test(c)).map((c, k) => ({ c, k }))));
  }, [w]);

  if (!list.length) return null;
  if (i >= list.length) return <Result score={score} total={list.length} onAgain={start} extra={`+${score * 15} XP`} />;

  const built = chosen.map((k) => chars[k]).join("");
  const check = () => {
    const ok = built === chars.join("");
    setState(ok ? "ok" : "ko");
    say(w[0]);
    if (ok) {
      setScore((s) => s + 1);
      addXp(15);
      confetti(0.5, 0.5, 50);
    }
  };
  return (
    <div className="gamebox">
      <div className="gtop">
        <div className="bar">
          <i style={{ width: `${(i / list.length) * 100}%` }} />
        </div>
      </div>
      <div className="prompt" key={i}>
        <div className="ask">Écris en chinois :</div>
        <div className="fr pop">{w[2]}</div>
      </div>
      <div className={`answer ${state === "ko" ? "shake" : ""}`}>
        {chosen.length === 0 && <span className="mut">Touche les caractères dans le bon ordre</span>}
        {chosen.map((k, n) => (
          <button key={n} className="hz pop" disabled={state !== null} onClick={() => setChosen(chosen.filter((_, m) => m !== n))}>
            {chars[k]}
          </button>
        ))}
      </div>
      <div className="pool">
        {pool.map(({ c, k }) => (
          <button key={k} className={`hz ${chosen.includes(k) ? "used" : ""}`} disabled={state !== null} onClick={() => setChosen([...chosen, k])}>
            {c}
          </button>
        ))}
      </div>
      {state === null ? (
        <div style={{ display: "flex", justifyContent: "center", gap: 10, marginTop: 18 }}>
          <button className="btn ghost small" onClick={() => setChosen([])}>
            Effacer
          </button>
          <button className="btn small" disabled={chosen.length !== chars.length} onClick={check}>
            Vérifier
          </button>
        </div>
      ) : (
        <div className={`feedback pop ${state}`}>
          <div>
            {state === "ok" ? "Parfait ! +15 XP" : "Pas tout à fait. La bonne phrase :"}
            <div className="zh" style={{ fontSize: 22, color: "var(--ink)" }}>
              {w[0]}
            </div>
            <div style={{ fontWeight: 400, color: "var(--ink)" }}>{w[1]}</div>
          </div>
          <div style={{ display: "flex", gap: 8 }}>
            <SayButton text={w[0]} />
            <button className="btn small" onClick={() => { setChosen([]); setState(null); setI(i + 1); }} autoFocus>
              Continuer
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

/* ---------------- Trace le caractère ---------------- */
export function TraceGame({ scope }: { scope: string }) {
  const { say } = useSpeech();
  const [list, setList] = useState<Word[]>([]);
  const [i, setI] = useState(0);
  const canvas = useRef<HTMLCanvasElement>(null);
  const drawing = useRef(false);
  const [strokes, setStrokes] = useState(0);

  const start = useCallback(() => {
    let one = wordsOf(scope).filter(([z]) => [...z].length === 1);
    if (one.length < 5) one = wordsOf("all").filter(([z]) => [...z].length === 1);
    setList(shuffle(one));
    setI(0);
  }, [scope]);
  useEffect(start, [start]);

  const clear = useCallback(() => {
    const c = canvas.current;
    if (!c) return;
    const r = c.getBoundingClientRect();
    const dpr = window.devicePixelRatio || 1;
    c.width = r.width * dpr;
    c.height = r.height * dpr;
    const ctx = c.getContext("2d")!;
    ctx.scale(dpr, dpr);
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    ctx.lineWidth = Math.max(10, r.width / 28);
    ctx.strokeStyle = "#ff4d3d";
    setStrokes(0);
  }, []);
  useEffect(clear, [clear, i, list]);

  const pos = (e: React.PointerEvent) => {
    const r = canvas.current!.getBoundingClientRect();
    return [e.clientX - r.left, e.clientY - r.top] as const;
  };
  const w = list[i % (list.length || 1)];
  if (!w) return null;
  const [z, p, f] = w;
  return (
    <div className="gamebox" style={{ textAlign: "center" }}>
      <div className="gtop" style={{ justifyContent: "center" }}>
        <span className="chip">
          <span className="zh" style={{ fontWeight: 700 }}>{z}</span> · <Pinyin p={p} /> · {f}
        </span>
        <SayButton text={z} />
      </div>
      <div className="trace">
        <div className="ghost zh" aria-hidden="true">
          {z}
        </div>
        <canvas
          ref={canvas}
          aria-label={`Zone pour tracer le caractère ${z}`}
          onPointerDown={(e) => {
            drawing.current = true;
            (e.target as HTMLCanvasElement).setPointerCapture(e.pointerId);
            const ctx = canvas.current!.getContext("2d")!;
            const [x, y] = pos(e);
            ctx.beginPath();
            ctx.moveTo(x, y);
            ctx.lineTo(x + 0.1, y + 0.1);
            ctx.stroke();
          }}
          onPointerMove={(e) => {
            if (!drawing.current) return;
            const ctx = canvas.current!.getContext("2d")!;
            const [x, y] = pos(e);
            ctx.lineTo(x, y);
            ctx.stroke();
          }}
          onPointerUp={() => {
            if (drawing.current) setStrokes((s) => s + 1);
            drawing.current = false;
          }}
        />
      </div>
      <p className="mut" style={{ marginTop: 12 }}>
        Trace par-dessus le modèle avec ton doigt ou ta souris. Traits tracés : {strokes}
      </p>
      <div style={{ display: "flex", justifyContent: "center", gap: 10, flexWrap: "wrap" }}>
        <button className="btn ghost small" onClick={clear}>
          Effacer
        </button>
        <button
          className="btn small"
          onClick={() => {
            if (strokes > 0) addXp(5);
            setI(i + 1);
            say(list[(i + 1) % list.length][0]);
          }}
        >
          Caractère suivant {strokes > 0 ? "· +5 XP" : ""}
        </button>
      </div>
      <p className="mut" style={{ fontSize: 13, marginTop: 10 }}>
        Rappel de l&apos;ordre des traits : de haut en bas, de gauche à droite, l&apos;extérieur avant l&apos;intérieur.
      </p>
    </div>
  );
}
