// Découpage du texte chinois : partagé par le site (lecture au toucher)
// et par scripts/collect-zh.mjs (liste des sons à enregistrer).

/** Caractère chinois ou ponctuation chinoise (pleine chasse). */
export const ZH_CHAR = /[\u3400-\u9fff\uf900-\ufaff\u3000-\u303f\uff01-\uff5e\u2026\u2014]/;
const RUN = /[\u3400-\u9fff\uf900-\ufaff\u3000-\u303f\uff01-\uff5e\u2026\u2014]+/g;
const HAN = /[\u3400-\u9fff\uf900-\ufaff]/;
const LEAD = /^[\u3000-\u303f\uff01-\uff5e\u2026\u2014]+/;

/** Morceaux de chinois d'un texte mixte (« on dit 你呢？ ici » → ["你呢？"]). */
export function zhRuns(text: string): string[] {
  return (text.match(RUN) ?? []).map((r) => r.replace(LEAD, "")).filter((r) => HAN.test(r));
}

/** Texte à lire pour un élément : ses morceaux de chinois reliés par une pause. */
export function zhOf(text: string): string {
  return zhRuns(text).join("，");
}
