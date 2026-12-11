import type { Metadata } from "next";
import Link from "next/link";
import { GAMES } from "@/lib/games";

export const metadata: Metadata = { title: "Jeux" };

export default function GamesPage() {
  return (
    <section className="wrap sec">
      <h2>Les jeux</h2>
      <p className="mut" style={{ maxWidth: "36em" }}>
        Choisis un jeu, puis une leçon (ou toutes). Chaque bonne réponse te rapporte des XP.
      </p>
      <div className="tiles">
        {Object.entries(GAMES).map(([id, g]) => (
          <Link key={id} href={`/jeux/${id}`} className="tile" style={{ ["--c" as string]: g.c }}>
            <b>{g.t}</b>
            {g.d}
            <span className="big" aria-hidden="true">
              {g.big}
            </span>
          </Link>
        ))}
      </div>
    </section>
  );
}
