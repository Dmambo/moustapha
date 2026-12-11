/** Numéro du ton d'une syllabe pinyin (0 = ton léger). */
export function tone(syllable: string): 0 | 1 | 2 | 3 | 4 {
  if (/[āēīōūǖĀĒĪŌŪ]/.test(syllable)) return 1;
  if (/[áéíóúǘÁÉÍÓÚ]/.test(syllable)) return 2;
  if (/[ǎěǐǒǔǚǍĚǏǑǓ]/.test(syllable)) return 3;
  if (/[àèìòùǜÀÈÌÒÙ]/.test(syllable)) return 4;
  return 0;
}

/** Découpe un pinyin du site (« míng-zi », « nǐ hǎo ») en syllabes. */
export function syllables(pinyin: string): string[] {
  return pinyin.replace(/[!?…,]/g, "").split(/[ -]/).filter(Boolean);
}

/** Retire les tirets internes pour l'affichage simple (« míng-zi » → « míngzi »). */
export function plainPinyin(pinyin: string): string {
  return pinyin.replace(/-/g, "");
}

/** Texte prêt à être lu par la voix (les « … » deviennent une pause). */
export function speakable(text: string): string {
  return text.replace(/…/g, "，");
}

/** Enlève les signes de ton (« mǎ » → « ma »). */
export function stripTones(pinyin: string): string {
  return pinyin.normalize("NFD").replace(/[̀-ͯ]/g, "").normalize("NFC").replace(/ü/g, "ü");
}

/** Mélange un tableau (copie). */
export function shuffle<T>(arr: readonly T[]): T[] {
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

/** Couleur propre à chaque leçon. */
export const LESSON_COLORS = [
  "#ff4d3d", "#ff8a3d", "#f5a300", "#21b874", "#ff4d6d",
  "#12a8a0", "#3d7bff", "#f76707", "#0095d9", "#e8a400",
  "#e8590c", "#2f9e44", "#e64980", "#1c7ed6", "#0ca678",
];
