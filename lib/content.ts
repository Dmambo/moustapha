// Contenu des pages « Les sons » et « L'écriture ».
import type { Word } from "./lessons";

export const GREETINGS: Word[] = [
  [
    "你好",
    "nǐ hǎo",
    "bonjour"
  ],
  [
    "謝謝",
    "xiè-xie",
    "merci"
  ],
  [
    "再見",
    "zài-jiàn",
    "au revoir"
  ],
  [
    "中文",
    "zhōng-wén",
    "la langue chinoise"
  ],
  [
    "朋友",
    "péng-you",
    "ami"
  ],
  [
    "好吃",
    "hǎo-chī",
    "délicieux"
  ],
  [
    "生日快樂",
    "shēng-rì kuài-lè",
    "joyeux anniversaire"
  ]
];

export const TONES: [tone: number, hanzi: string, pinyin: string, fr: string, how: string][] = [
  [
    1,
    "媽",
    "mā",
    "maman",
    "Haut et plat, comme une note qu'on tient : « laaaa »."
  ],
  [
    2,
    "麻",
    "má",
    "chanvre",
    "Monte, comme quand on dit « Hein ? » ou « Quoi ? »."
  ],
  [
    3,
    "馬",
    "mǎ",
    "cheval",
    "Descend tout en bas, puis remonte un peu. Voix grave et traînante."
  ],
  [
    4,
    "罵",
    "mà",
    "gronder",
    "Tombe d'un coup, fort et sec, comme « Stop ! » ou « Non ! »."
  ],
  [
    0,
    "嗎",
    "ma",
    "(question)",
    "Le ton léger : court et sans force. Pas de signe sur la voyelle."
  ]
];

export const TONE_CURVES: string[] = [
  "M10 15 H190",
  "M10 50 L190 10",
  "M10 25 Q100 70 190 12",
  "M10 8 L190 55",
  ""
];

export const SOUNDS: [sound: string, how: string, hanzi: string, pinyin: string][] = [
  [
    "b / p",
    "b ressemble à un « p » doux. p est un « p » avec un fort souffle d'air.",
    "爸 / 怕",
    "bà / pà"
  ],
  [
    "d / t",
    "d est un « t » doux, t est un « t » soufflé.",
    "大 / 他",
    "dà / tā"
  ],
  [
    "g / k",
    "g est un « k » doux, k est un « k » soufflé.",
    "哥 / 可",
    "gē / kě"
  ],
  [
    "h",
    "Comme un « r » raclé léger au fond de la gorge (la jota espagnole).",
    "好",
    "hǎo"
  ],
  [
    "j",
    "Comme « dj » très doux, langue contre les dents du bas.",
    "家",
    "jiā"
  ],
  [
    "q",
    "Comme « tch » doux avec un souffle, langue contre les dents du bas.",
    "去",
    "qù"
  ],
  [
    "x",
    "Entre « s » et « ch », en souriant.",
    "謝",
    "xiè"
  ],
  [
    "zh",
    "Comme « dj », avec la langue recourbée vers le haut.",
    "這",
    "zhè"
  ],
  [
    "ch",
    "Comme « tch » soufflé, langue recourbée vers le haut.",
    "吃",
    "chī"
  ],
  [
    "sh",
    "Comme le « ch » français, langue recourbée vers le haut.",
    "是",
    "shì"
  ],
  [
    "r",
    "Entre le « j » de « jour » et le « r » anglais.",
    "人",
    "rén"
  ],
  [
    "z",
    "Comme « dz ».",
    "再",
    "zài"
  ],
  [
    "c",
    "Comme « ts » dans « tsar », avec un souffle.",
    "菜",
    "cài"
  ],
  [
    "u",
    "Se dit « ou », comme dans « loup ».",
    "五",
    "wǔ"
  ],
  [
    "ü",
    "Comme le « u » français de « lune ».",
    "女",
    "nǚ"
  ],
  [
    "e",
    "Se dit « eu », un peu comme dans « le ».",
    "喝",
    "hē"
  ],
  [
    "i après zh ch sh r z c s",
    "Ce n'est pas un « i » : on garde la langue en place et on fait vibrer, comme un bourdonnement.",
    "是 / 字",
    "shì / zì"
  ],
  [
    "-n / -ng",
    "-n avec la langue en avant ; -ng au fond de la gorge, comme dans « parking ».",
    "山 / 上",
    "shān / shàng"
  ]
];

export const TONE_RULES: [title: string, text: string, hanzi: string, pinyin: string][] = [
  [
    "3e ton + 3e ton",
    "Quand deux 3e tons se suivent, le premier devient un 2e ton. On écrit nǐ hǎo, mais on dit « ní hǎo ».",
    "你好",
    "nǐ hǎo → ní hǎo"
  ],
  [
    "不 (bù)",
    "不 devient bú devant un 4e ton. Dans ce site, on écrit directement bú.",
    "不是",
    "bù shì → bú shì"
  ],
  [
    "一 (yī)",
    "一 devient yí devant un 4e ton, et yì devant les autres tons. Seul ou en comptant, il reste yī.",
    "一個 · 一起",
    "yí ge · yì qǐ"
  ]
];

export const PINYIN_RULES: [title: string, text: string, hanzi: string, pinyin: string][] = [
  [
    "y et w au début",
    "Quand un son commence par i, u ou ü sans consonne devant, on écrit y ou w : i → yi, ia → ya, u → wu, ua → wa, ü → yu.",
    "一 · 五 · 魚",
    "yī · wǔ · yú"
  ],
  [
    "Les points du ü",
    "Après j, q, x et y, on enlève les deux points du ü, mais on le prononce toujours « u » français. Après n et l, on les garde.",
    "去 · 女",
    "qù · nǚ"
  ],
  [
    "Les formes courtes",
    "Après une consonne, iou s'écrit iu, uei s'écrit ui et uen s'écrit un.",
    "六 · 貴 · 春",
    "liù · guì · chūn"
  ],
  [
    "Où mettre le signe du ton ?",
    "Sur a s'il y en a un, sinon sur o ou e. Dans iu et ui, sur la deuxième lettre.",
    "好 · 多 · 六 · 對",
    "hǎo · duō · liù · duì"
  ],
  [
    "L'apostrophe",
    "Quand une syllabe commence par a, o ou e au milieu d'un mot, on met une apostrophe pour bien séparer.",
    "十二",
    "shí'èr"
  ],
  [
    "Le ton léger",
    "Certaines syllabes n'ont pas de signe : elles sont courtes et légères, souvent à la fin des mots doubles.",
    "媽媽 · 什麼",
    "māma · shénme"
  ]
];

export const STROKES: [hanzi: string, pinyin: string, fr: string, path: string][] = [
  [
    "橫",
    "héng",
    "trait horizontal",
    "M12 32 H52"
  ],
  [
    "豎",
    "shù",
    "trait vertical",
    "M32 10 V54"
  ],
  [
    "撇",
    "piě",
    "vers le bas à gauche",
    "M44 10 Q36 38 14 54"
  ],
  [
    "捺",
    "nà",
    "vers le bas à droite",
    "M16 12 Q30 40 52 52"
  ],
  [
    "點",
    "diǎn",
    "point",
    "M28 24 L36 36"
  ],
  [
    "提",
    "tí",
    "vers le haut à droite",
    "M14 48 L50 26"
  ],
  [
    "折",
    "zhé",
    "trait qui tourne",
    "M14 16 H48 V52"
  ],
  [
    "鉤",
    "gōu",
    "crochet",
    "M32 10 V50 L22 42"
  ]
];

export const STROKE_ORDER: [hanzi: string, title: string, text: string][] = [
  [
    "十",
    "De haut en bas, de gauche à droite",
    "D'abord le trait horizontal, puis le vertical."
  ],
  [
    "三",
    "Du haut vers le bas",
    "Chaque trait horizontal, en commençant par celui du haut."
  ],
  [
    "人",
    "Le 撇 avant le 捺",
    "Le trait vers la gauche passe avant celui vers la droite."
  ],
  [
    "國",
    "L'extérieur, puis l'intérieur, puis on ferme",
    "On trace le cadre, on remplit, et on ferme le bas en dernier."
  ],
  [
    "小",
    "Le milieu d'abord",
    "Quand c'est symétrique, on trace d'abord le centre, puis les côtés."
  ]
];

export const STRUCTURES: [hanzi: string, title: string, text: string][] = [
  [
    "人",
    "Un seul bloc",
    "Le caractère n'a qu'une partie."
  ],
  [
    "好",
    "Gauche + droite",
    "女 (femme) + 子 (enfant)."
  ],
  [
    "字",
    "Haut + bas",
    "宀 (toit) + 子 (enfant)."
  ],
  [
    "國",
    "Entouré",
    "Un cadre 囗 avec quelque chose dedans."
  ],
  [
    "謝",
    "Gauche + milieu + droite",
    "言 + 身 + 寸."
  ]
];

export const RADICALS: [radical: string, meaning: string, examples: string][] = [
  [
    "亻",
    "personne",
    "你, 他, 住"
  ],
  [
    "氵",
    "eau",
    "湯, 海, 洗"
  ],
  [
    "口",
    "bouche",
    "吃, 喝, 叫"
  ],
  [
    "女",
    "femme",
    "她, 媽, 姐"
  ],
  [
    "扌",
    "main",
    "打, 找, 把"
  ],
  [
    "訁",
    "parole",
    "說, 請, 謝"
  ],
  [
    "木",
    "arbre, bois",
    "林, 椅, 桌"
  ],
  [
    "日",
    "soleil, jour",
    "明, 早, 時"
  ],
  [
    "艹",
    "herbe, plante",
    "茶, 菜, 花"
  ],
  [
    "忄",
    "cœur, sentiment",
    "快, 忙, 慢"
  ],
  [
    "辶",
    "marcher, avancer",
    "這, 還, 近"
  ],
  [
    "食",
    "nourriture",
    "飯, 餓, 館"
  ]
];

export const SIX_TYPES: [hanzi: string, title: string, text: string][] = [
  [
    "山 日 人",
    "1. Les dessins",
    "Le caractère dessine la chose : 山 a trois sommets, 日 était un soleil rond."
  ],
  [
    "上 下",
    "2. Les signes",
    "Un petit trait montre une idée : au-dessus (上) ou en dessous (下)."
  ],
  [
    "休 明",
    "3. Les idées ajoutées",
    "Deux sens ensemble : une personne 亻 contre un arbre 木 = se reposer (休). Soleil 日 + lune 月 = clair (明)."
  ],
  [
    "媽 問",
    "4. Sens + son",
    "Une partie donne le sens, l'autre le son : 女 (femme) + 馬 (mǎ) = 媽 (mā). C'est la famille la plus nombreuse, environ 8 caractères sur 10."
  ],
  [
    "來",
    "5. Les emprunts",
    "Un caractère « prêté » pour un autre mot qui se dit pareil. 來 dessinait du blé, et sert aujourd'hui pour « venir »."
  ],
  [
    "老 考",
    "6. Les cousins",
    "Deux caractères proches de forme et de sens, qui s'expliquent l'un par l'autre."
  ]
];

export const PUNCTUATION: [sign: string, name: string, use: string][] = [
  [
    "。",
    "point",
    "Fin de phrase. C'est un petit rond, pas un point."
  ],
  [
    "，",
    "virgule",
    "Une pause dans la phrase."
  ],
  [
    "、",
    "virgule d'énumération",
    "Entre les éléments d'une liste : 爸爸、媽媽、哥哥."
  ],
  [
    "？",
    "point d'interrogation",
    "Fin d'une question."
  ],
  [
    "！",
    "point d'exclamation",
    "Surprise, ordre, émotion."
  ],
  [
    "：",
    "deux-points",
    "Avant une explication ou une liste."
  ],
  [
    "「」",
    "guillemets",
    "Pour citer des paroles. À Taïwan, on utilise ces crochets."
  ],
  [
    "《》",
    "titre",
    "Autour d'un titre de livre ou de film."
  ],
  [
    "……",
    "points de suspension",
    "Six points, sur la largeur de deux caractères."
  ]
];

