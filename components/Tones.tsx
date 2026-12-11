import { Fragment } from "react";
import { syllables, tone } from "@/lib/pinyin";

/** Pinyin coloré selon le ton : les syllabes d'un mot sont collées, les mots séparés par une espace. */
export function Pinyin({ p }: { p: string }) {
  return (
    <>
      {p.split(" ").map((word, i) => (
        <Fragment key={i}>
          {i > 0 && " "}
          {word.split("-").map((s, j) => (
            <span key={j} className={`t${tone(s)}`}>
              {s}
            </span>
          ))}
        </Fragment>
      ))}
    </>
  );
}

/** Caractères colorés selon le ton, quand il y a autant de caractères que de syllabes. */
export function Hanzi({ z, p }: { z: string; p: string }) {
  const chars = [...z];
  const syl = syllables(p);
  if (chars.length !== syl.length) return <>{z}</>;
  return (
    <>
      {chars.map((c, i) => (
        <span key={i} className={`t${tone(syl[i])}`}>
          {c}
        </span>
      ))}
    </>
  );
}
