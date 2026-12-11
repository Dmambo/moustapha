"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import type { Word } from "@/lib/lessons";
import { wordsOf } from "@/lib/lessons";
import { confetti } from "@/lib/confetti";
import { shuffle } from "@/lib/pinyin";
import { addXp, setKnown, useProgress } from "@/lib/progress";
import { ScopePicker } from "./games/GameShell";
import { SayButton, useSpeech } from "./Speech";
import { Hanzi, Pinyin } from "./Tones";

/** Cartes mémoire : touche pour retourner, glisse à droite (je savais) ou à gauche (à revoir). */
export default function Flashcards() {
  const params = useSearchParams();
  const router = useRouter();
  const scope = params.get("paquet") ?? "all";
  const { say } = useSpeech();
  const prog = useProgress();
  const [mode, setMode] = useState<"zh" | "fr">("zh");
  const [onlyNew, setOnlyNew] = useState(false);
  const [deck, setDeck] = useState<Word[]>([]);
  const [pos, setPos] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [dx, setDx] = useState(0);
  const start = useRef<number | null>(null);
  const moved = useRef(false);

  const all = useMemo(() => wordsOf(scope), [scope]);
  const knownCount = all.filter((w) => prog.known.includes(w[0])).length;

  const newDeck = useCallback(() => {
    const known = new Set(prog.known);
    setDeck(shuffle(onlyNew ? all.filter((w) => !known.has(w[0])) : all));
    setPos(0);
    setFlipped(false);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [all, onlyNew]);
  useEffect(newDeck, [newDeck]);

  const card = deck[pos];
  const mark = (ok: boolean) => {
    if (!card) return;
    setKnown(card[0], ok);
    if (ok) addXp(2);
    else setDeck((d) => [...d.slice(0, pos + 4), card, ...d.slice(pos + 4)]);
    setDx(0);
    setFlipped(false);
    const n = pos + 1;
    setPos(n);
    if (ok && n >= deck.length) confetti(0.5, 0.4, 120);
  };

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.target as HTMLElement).tagName === "SELECT") return;
      if (e.key === "ArrowRight") mark(true);
      if (e.key === "ArrowLeft") mark(false);
    };
    addEventListener("keydown", onKey);
    return () => removeEventListener("keydown", onKey);
  });

  return (
    <>
      <div style={{ display: "flex", gap: 10, flexWrap: "wrap", justifyContent: "center" }}>
        <ScopePicker value={scope} onChange={(v) => router.replace(`/cartes?paquet=${v}`, { scroll: false })} withClass />
        <select className="pick" aria-label="Sens" value={mode} onChange={(e) => setMode(e.target.value as "zh" | "fr")}>
          <option value="zh">Chinois → français</option>
          <option value="fr">Français → chinois</option>
        </select>
        <label className="chip" style={{ minHeight: 46, cursor: "pointer" }}>
          <input type="checkbox" checked={onlyNew} onChange={(e) => setOnlyNew(e.target.checked)} style={{ width: 18, height: 18 }} />
          Seulement à revoir
        </label>
      </div>
      <div style={{ maxWidth: 420, margin: "18px auto 0" }}>
        <div className="gtop" style={{ marginBottom: 0 }}>
          <div className="bar">
            <i style={{ width: `${all.length ? (knownCount / all.length) * 100 : 0}%` }} />
          </div>
          <span className="chip">
            {knownCount}/{all.length} connus
          </span>
        </div>
      </div>
      <div className="deck">
        {!card ? (
          <div className="fc pop" style={{ cursor: "default" }}>
            <h3>{deck.length ? "Paquet terminé, bravo !" : "Rien à revoir ici, bravo !"}</h3>
            <button className="btn" onClick={newDeck}>
              Recommencer
            </button>
          </div>
        ) : (
          <>
            {deck[pos + 1] && <div className="fc behind" aria-hidden="true" />}
            <div
              key={pos}
              className="fc pop"
              role="button"
              tabIndex={0}
              aria-label="Retourner la carte"
              style={{ transform: `translateX(${dx}px) rotate(${dx / 18}deg)`, transition: start.current === null ? "transform .25s" : "none" }}
              onPointerDown={(e) => {
                start.current = e.clientX;
                moved.current = false;
                (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
              }}
              onPointerMove={(e) => {
                if (start.current === null) return;
                const d = e.clientX - start.current;
                if (Math.abs(d) > 6) moved.current = true;
                setDx(d);
              }}
              onPointerUp={() => {
                const d = dx;
                start.current = null;
                if (d > 110) mark(true);
                else if (d < -110) mark(false);
                else {
                  setDx(0);
                  if (!moved.current) {
                    setFlipped((f) => !f);
                    if (!flipped || mode === "zh") say(card[0]);
                  }
                }
              }}
              onKeyDown={(e) => {
                if (e.key === " " || e.key === "Enter") {
                  e.preventDefault();
                  setFlipped((f) => !f);
                  say(card[0]);
                }
              }}
            >
              {dx > 40 && <span className="stamp yes">JE SAIS</span>}
              {dx < -40 && <span className="stamp no">À REVOIR</span>}
              {!flipped ? (
                mode === "zh" ? (
                  <>
                    <div className="zh">{card[0]}</div>
                    <div className="hint">Touche pour voir la réponse</div>
                  </>
                ) : (
                  <>
                    <div className="fr" style={{ font: "600 30px Fredoka, sans-serif" }}>
                      {card[2]}
                    </div>
                    <div className="hint">Comment dit-on ça en chinois ?</div>
                  </>
                )
              ) : (
                <>
                  <div className="zh">
                    <Hanzi z={card[0]} p={card[1]} />
                  </div>
                  <div className="py">
                    <Pinyin p={card[1]} />
                  </div>
                  <div className="fr">{card[2]}</div>
                </>
              )}
            </div>
          </>
        )}
      </div>
      {card && (
        <div className="fcbar">
          <button className="btn" style={{ ["--c" as string]: "var(--red)" }} onClick={() => mark(false)}>
            ← À revoir
          </button>
          <SayButton text={card[0]} />
          <button className="btn" style={{ ["--c" as string]: "var(--grn)" }} onClick={() => mark(true)}>
            Je savais →
          </button>
        </div>
      )}
      <p className="mut" style={{ textAlign: "center", fontSize: 14, marginTop: 14 }}>
        Carte {Math.min(pos + 1, deck.length)} sur {deck.length} · Glisse la carte à droite si tu savais, à gauche sinon.
      </p>
    </>
  );
}
