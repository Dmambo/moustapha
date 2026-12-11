"use client";

import { useMemo } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { LESSONS } from "@/lib/lessons";
import QuizGame from "./QuizGame";
import { BuilderGame, MemoryGame, ToneGame, TraceGame } from "./MiniGames";
import { wordsOf } from "@/lib/lessons";
import type { GameId } from "@/lib/games";


export function ScopePicker({ value, onChange, withClass = false }: { value: string; onChange: (v: string) => void; withClass?: boolean }) {
  return (
    <select className="pick" aria-label="Choisir les mots" value={value} onChange={(e) => onChange(e.target.value)}>
      <option value="all">Toutes les leçons</option>
      {LESSONS.map((l, i) => (
        <option key={i} value={String(i)}>
          Leçon {i + 1} · {l.t}
        </option>
      ))}
      {withClass && <option value="classe">Phrases de classe</option>}
    </select>
  );
}

export default function GameShell({ game }: { game: GameId }) {
  const params = useSearchParams();
  const router = useRouter();
  const scope = params.get("paquet") ?? "all";
  const words = useMemo(() => wordsOf(scope), [scope]);
  const setScope = (v: string) => router.replace(`/jeux/${game}?paquet=${v}`, { scroll: false });
  return (
    <>
      <div style={{ display: "flex", justifyContent: "center", marginBottom: 18 }}>
        <ScopePicker value={scope} onChange={setScope} />
      </div>
      <div key={scope}>
        {game === "quiz" && <QuizGame words={words} />}
        {game === "tons" && <ToneGame scope={scope} />}
        {game === "memoire" && <MemoryGame scope={scope} />}
        {game === "phrases" && <BuilderGame scope={scope} />}
        {game === "trace" && <TraceGame scope={scope} />}
      </div>
    </>
  );
}
