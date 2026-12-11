import type { Metadata } from "next";
import { Suspense } from "react";
import Flashcards from "@/components/Flashcards";

export const metadata: Metadata = { title: "Cartes mémoire" };

export default function CardsPage() {
  return (
    <section className="wrap sec" style={{ ["--c" as string]: "#f5a300" }}>
      <h2 style={{ textAlign: "center" }}>Cartes mémoire</h2>
      <p className="mut" style={{ textAlign: "center", maxWidth: "34em", margin: "0 auto 18px" }}>
        Regarde la carte, essaie de te souvenir, puis touche-la pour la retourner. Les mots « à revoir » reviennent un peu plus tard.
      </p>
      <Suspense>
        <Flashcards />
      </Suspense>
    </section>
  );
}
