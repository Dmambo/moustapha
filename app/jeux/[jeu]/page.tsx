import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import GameShell from "@/components/games/GameShell";
import { GAMES, type GameId } from "@/lib/games";

type Props = { params: Promise<{ jeu: string }> };

export function generateStaticParams() {
  return Object.keys(GAMES).map((jeu) => ({ jeu }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { jeu } = await params;
  return { title: GAMES[jeu as GameId]?.t ?? "Jeu" };
}

export default async function GamePage({ params }: Props) {
  const { jeu } = await params;
  const g = GAMES[jeu as GameId];
  if (!g) notFound();
  return (
    <section className="wrap sec" style={{ ["--c" as string]: g.c }}>
      <Link href="/jeux" className="mut" style={{ textDecoration: "none", fontWeight: 600 }}>
        ← Tous les jeux
      </Link>
      <h2 style={{ textAlign: "center", marginTop: 10 }}>{g.t}</h2>
      <p className="mut" style={{ textAlign: "center" }}>
        {g.d}
      </p>
      <Suspense>
        <GameShell game={jeu as GameId} />
      </Suspense>
    </section>
  );
}
