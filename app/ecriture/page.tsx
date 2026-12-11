import type { Metadata } from "next";
import Link from "next/link";
import { StrokeCard } from "@/components/Interactive";
import { SayButton } from "@/components/Speech";
import { PUNCTUATION, RADICALS, SIX_TYPES, STROKE_ORDER, STROKES, STRUCTURES } from "@/lib/content";
import { CLASSROOM } from "@/lib/lessons";
import { plainPinyin } from "@/lib/pinyin";

export const metadata: Metadata = { title: "L'écriture" };

function InfoCards({ items }: { items: [string, string, string][] }) {
  return (
    <div className="icards">
      {items.map(([z, title, text]) => (
        <div className="card" key={title}>
          <div className="zh">{z}</div>
          <b>{title}</b>
          <p>{text}</p>
        </div>
      ))}
    </div>
  );
}

export default function WritingPage() {
  return (
    <div style={{ ["--c" as string]: "#21b874" }}>
      <div id="hero" style={{ background: "#21b874" }}>
        <div className="wrap" style={{ gridTemplateColumns: "1fr", paddingBlock: "40px" }}>
          <div>
            <h1>L&apos;écriture des caractères</h1>
            <p>
              Un caractère, c&apos;est un petit dessin fait de traits, toujours tracés dans le même ordre. Beaucoup sont faits de morceaux qu&apos;on
              retrouve partout : connais les morceaux, et les nouveaux caractères deviennent faciles.
            </p>
            <div className="btns">
              <Link className="btn white" href="/jeux/trace">
                M&apos;entraîner à tracer
              </Link>
            </div>
          </div>
        </div>
      </div>
      <section className="wrap sec">
        <nav className="toc scroll">
          <a href="#e-traits">Les traits</a>
          <a href="#e-ordre">L&apos;ordre</a>
          <a href="#e-struct">Structures</a>
          <a href="#e-rad">Clés</a>
          <a href="#e-six">6 familles</a>
          <a href="#e-ponct">Ponctuation</a>
          <a href="#e-classe">En classe</a>
        </nav>

        <h2 id="e-traits" style={{ marginTop: 24 }}>
          Les traits de base
        </h2>
        <p className="mut">Touche un trait pour le voir se dessiner.</p>
        <div className="strokes">
          {STROKES.map(([z, p, f, d]) => (
            <StrokeCard key={z} z={z} p={p} f={f} d={d} />
          ))}
        </div>

        <h2 id="e-ordre" style={{ marginTop: 48 }}>
          L&apos;ordre des traits
        </h2>
        <InfoCards items={STROKE_ORDER} />

        <h2 id="e-struct" style={{ marginTop: 48 }}>
          Les structures d&apos;un caractère
        </h2>
        <p className="mut">Un caractère tient toujours dans un carré imaginaire, comme une case de cahier, qu&apos;on divise souvent en parties.</p>
        <InfoCards items={STRUCTURES} />

        <h2 id="e-rad" style={{ marginTop: 48 }}>
          Les clés les plus utiles
        </h2>
        <p className="mut">La clé (ou radical) donne une idée du sens. Presque tout ce qui a 氵 parle d&apos;eau : 湯 soupe, 海 mer, 洗 laver.</p>
        <div className="rad">
          {RADICALS.map(([r, meaning, ex]) => (
            <div className="card" key={r}>
              <span className="zh">{r}</span>
              <div>
                <b>{meaning}</b>
                <small className="zh">{ex}</small>
              </div>
            </div>
          ))}
        </div>

        <h2 id="e-six" style={{ marginTop: 48 }}>
          Les 6 familles de caractères
        </h2>
        <p className="mut">
          Les premiers caractères ont été gravés il y a plus de 3 000 ans sur des os et des carapaces de tortue. C&apos;étaient surtout des
          dessins. On les classe en 6 familles.
        </p>
        <InfoCards items={SIX_TYPES} />

        <h2 id="e-ponct" style={{ marginTop: 48 }}>
          La ponctuation chinoise
        </h2>
        <div className="punct">
          {PUNCTUATION.map(([s, n, d]) => (
            <div className="card" key={s}>
              <span className="s zh">{s}</span>
              <div>
                <b>{n}</b>
                <p>{d}</p>
              </div>
            </div>
          ))}
        </div>

        <h2 id="e-classe" style={{ marginTop: 48 }}>
          Les phrases de la classe
        </h2>
        <p className="mut">Ce que le professeur dit tout le temps. Elles sont aussi dans les cartes mémoire (paquet « Phrases de classe »).</p>
        <div className="phrases">
          {CLASSROOM.map(([z, p, f]) => (
            <div className="card" key={z}>
              <div>
                <div className="zh">{z}</div>
                <div className="py">{plainPinyin(p)}</div>
                <div className="fr">{f}</div>
              </div>
              <SayButton text={z} />
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
