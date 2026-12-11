"use client";

import { useState } from "react";
import { useSpeech } from "./Speech";

/** Carte d'un ton : on la touche, la courbe se redessine et on entend le mot. */
export function ToneCard({ n, z, p, f, how, curve }: { n: number; z: string; p: string; f: string; how: string; curve: string }) {
  const { say } = useSpeech();
  const [k, setK] = useState(0);
  return (
    <button
      className={`card tone t${n}`}
      onClick={() => {
        say(z);
        setK(k + 1);
      }}
      aria-label={`Écouter ${z}, ${p}`}
    >
      <span className="head">
        <span className="zh">{z}</span>
        <span className="chip" style={{ color: "inherit" }}>
          {n ? `${n}${n === 1 ? "er" : "e"} ton` : "ton léger"}
        </span>
      </span>
      <span className="py">
        {p} <span style={{ fontSize: 15, color: "var(--mut)", fontFamily: "Inter" }}>· {f}</span>
      </span>
      <svg viewBox="0 0 200 62" aria-hidden="true" key={k}>
        {curve ? <path d={curve} stroke="currentColor" strokeWidth="8" fill="none" strokeLinecap="round" /> : <circle cx="100" cy="36" r="8" fill="currentColor" />}
      </svg>
      <p>{how}</p>
    </button>
  );
}

/** Carte d'un trait de base : on la touche pour voir le trait se dessiner. */
export function StrokeCard({ z, p, f, d }: { z: string; p: string; f: string; d: string }) {
  const { say } = useSpeech();
  const [k, setK] = useState(0);
  return (
    <button
      className={`card stroke ${k ? "go" : ""}`}
      onClick={() => {
        setK(k + 1);
        say(z);
      }}
      aria-label={`${z} ${p} : ${f}`}
    >
      <svg viewBox="0 0 64 64" aria-hidden="true" key={k}>
        <path d={d} stroke="currentColor" strokeWidth="7" fill="none" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
      <b>
        <span className="zh">{z}</span> {p}
      </b>
      <span>{f}</span>
    </button>
  );
}
