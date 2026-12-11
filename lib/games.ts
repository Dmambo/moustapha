/** Liste des jeux (lisible côté serveur et côté navigateur). */
export const GAMES = {
  quiz: { t: "Quiz éclair", d: "Sens, caractères et écoute : 10 questions, enchaîne les bonnes réponses.", c: "#ff4d3d", big: "問" },
  tons: { t: "Chasse aux tons", d: "Écoute un mot et trouve son ton parmi les quatre.", c: "#3d7bff", big: "音" },
  memoire: { t: "Mémoire", d: "Retourne les cartes et retrouve les paires chinois ↔ français.", c: "#21b874", big: "記" },
  phrases: { t: "Construis la phrase", d: "Remets les caractères dans le bon ordre.", c: "#f5a300", big: "句" },
  trace: { t: "Trace le caractère", d: "Dessine les caractères avec ton doigt, par-dessus le modèle.", c: "#e64980", big: "寫" },
} as const;
export type GameId = keyof typeof GAMES;
