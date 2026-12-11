import Link from "next/link";
import { HomeHero, LessonPath } from "@/components/Home";

const TILES = [
  { href: "/sons", c: "#3d7bff", t: "Les sons", d: "Les 4 tons et les sons difficiles, à écouter.", big: "音" },
  { href: "/ecriture", c: "#21b874", t: "L'écriture", d: "Traits, clés et familles de caractères.", big: "字" },
  { href: "/cartes", c: "#f5a300", t: "Cartes", d: "Glisse à droite si tu sais, à gauche sinon.", big: "卡" },
  { href: "/jeux", c: "#e64980", t: "Jeux", d: "Quiz, tons, mémoire, phrases et tracé.", big: "玩" },
];

export default function HomePage() {
  return (
    <>
      <HomeHero />
      <section className="wrap sec">
        <h2>Ton parcours</h2>
        <p className="mut" style={{ maxWidth: "38em" }}>
          Chaque leçon a ses mots, un dialogue, sa grammaire expliquée simplement et un petit défi. Réussis le défi pour valider la
          leçon.
        </p>
        <LessonPath />
      </section>
      <section className="wrap sec" style={{ paddingTop: 0 }}>
        <h2>Pour aller plus loin</h2>
        <div className="tiles">
          {TILES.map((t) => (
            <Link key={t.href} href={t.href} className="tile" style={{ ["--c" as string]: t.c }}>
              <b>{t.t}</b>
              {t.d}
              <span className="big" aria-hidden="true">
                {t.big}
              </span>
            </Link>
          ))}
        </div>
        <p className="note">
          Les leçons suivent les 15 thèmes, objectifs et points de grammaire du niveau 1 de <i>A Course in Contemporary Chinese</i>,
          comme complément en français. Les dialogues, le vocabulaire choisi, les explications et les illustrations sont originaux : ce
          n&apos;est pas une traduction du manuel. Le son vient de la voix chinoise de ton appareil.
        </p>
      </section>
    </>
  );
}
