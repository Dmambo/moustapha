// Contenu des 15 leçons (dialogues, vocabulaire et explications originaux).
// v : [caractères, pinyin (syllabes d'un mot reliées par -), français]
// d : [qui parle, chinois, pinyin, français]
export type Word = [hanzi: string, pinyin: string, fr: string];
export type Line = [who: string, zh: string, pinyin: string, fr: string];
export type Grammar = { t: string; p: string; ex?: Word[] };
export type Lesson = { t: string; zh: string; theme: string; obj: string[]; v: Word[]; d: Line[]; g: Grammar[]; c: [title: string, text: string][] };

export const LESSONS: Lesson[] = [
  {
    "t": "Bienvenue à Taïwan !",
    "zh": "歡迎",
    "theme": "Se présenter",
    "obj": [
      "Saluer quelqu'un simplement",
      "Présenter quelqu'un, dire son nom",
      "Dire ce qu'on aime et ce qu'on n'aime pas",
      "Remercier"
    ],
    "v": [
      [
        "你好",
        "nǐ hǎo",
        "bonjour"
      ],
      [
        "您",
        "nín",
        "vous (poli)"
      ],
      [
        "我",
        "wǒ",
        "je, moi"
      ],
      [
        "你",
        "nǐ",
        "tu, toi"
      ],
      [
        "他",
        "tā",
        "il, lui"
      ],
      [
        "她",
        "tā",
        "elle"
      ],
      [
        "我們",
        "wǒ-men",
        "nous"
      ],
      [
        "你們",
        "nǐ-men",
        "vous (plusieurs)"
      ],
      [
        "是",
        "shì",
        "être"
      ],
      [
        "姓",
        "xìng",
        "avoir pour nom de famille"
      ],
      [
        "叫",
        "jiào",
        "s'appeler (prénom)"
      ],
      [
        "什麼",
        "shén-me",
        "quoi ? quel ?"
      ],
      [
        "名字",
        "míng-zi",
        "nom, prénom"
      ],
      [
        "哪國人",
        "nǎ guó rén",
        "de quel pays ?"
      ],
      [
        "人",
        "rén",
        "personne"
      ],
      [
        "來",
        "lái",
        "venir"
      ],
      [
        "先生",
        "xiān-sheng",
        "monsieur"
      ],
      [
        "小姐",
        "xiǎo-jiě",
        "mademoiselle, madame"
      ],
      [
        "同學",
        "tóng-xué",
        "camarade de classe"
      ],
      [
        "新",
        "xīn",
        "nouveau"
      ],
      [
        "臺灣",
        "Tái-wān",
        "Taïwan"
      ],
      [
        "幾內亞",
        "Jī-nèi-yà",
        "Guinée"
      ],
      [
        "法國",
        "Fǎ-guó",
        "France"
      ],
      [
        "喝",
        "hē",
        "boire"
      ],
      [
        "茶",
        "chá",
        "thé"
      ],
      [
        "咖啡",
        "kā-fēi",
        "café"
      ],
      [
        "好喝",
        "hǎo-hē",
        "bon (à boire)"
      ],
      [
        "喜歡",
        "xǐ-huān",
        "aimer"
      ],
      [
        "很",
        "hěn",
        "très (devant un adjectif)"
      ],
      [
        "好",
        "hǎo",
        "bien, bon"
      ],
      [
        "嗎",
        "ma",
        "petit mot de question"
      ],
      [
        "呢",
        "ne",
        "et… ? (renvoyer la question)"
      ],
      [
        "不",
        "bù",
        "ne… pas"
      ],
      [
        "歡迎",
        "huān-yíng",
        "bienvenue"
      ],
      [
        "請問",
        "qǐng-wèn",
        "excusez-moi (pour demander)"
      ],
      [
        "謝謝",
        "xiè-xie",
        "merci"
      ],
      [
        "不客氣",
        "bú kè-qi",
        "de rien"
      ],
      [
        "再見",
        "zài-jiàn",
        "au revoir"
      ]
    ],
    "d": [
      [
        "Li Ming",
        "請問，你是新同學嗎？",
        "Qǐngwèn, nǐ shì xīn tóngxué ma?",
        "Excuse-moi, tu es une nouvelle élève ?"
      ],
      [
        "Amina",
        "是，我是新同學。我姓迪亞洛，叫阿米娜。",
        "Shì, wǒ shì xīn tóngxué. Wǒ xìng Díyàluò, jiào Āmǐnà.",
        "Oui, je suis nouvelle. Mon nom de famille est Diallo, mon prénom Amina."
      ],
      [
        "Li Ming",
        "你好！我叫李明。歡迎你來臺灣！你是哪國人？",
        "Nǐ hǎo! Wǒ jiào Lǐ Míng. Huānyíng nǐ lái Táiwān! Nǐ shì nǎ guó rén?",
        "Bonjour ! Je m'appelle Li Ming. Bienvenue à Taïwan ! Tu viens de quel pays ?"
      ],
      [
        "Amina",
        "我是幾內亞人。謝謝！",
        "Wǒ shì Jīnèiyà rén. Xièxie!",
        "Je suis guinéenne. Merci !"
      ],
      [
        "Li Ming",
        "不客氣。你喝茶嗎？臺灣茶很好喝。",
        "Bú kèqi. Nǐ hē chá ma? Táiwān chá hěn hǎohē.",
        "De rien. Tu bois du thé ? Le thé de Taïwan est très bon."
      ],
      [
        "Amina",
        "我很喜歡喝茶。你呢？你喜歡不喜歡喝咖啡？",
        "Wǒ hěn xǐhuān hē chá. Nǐ ne? Nǐ xǐhuān bù xǐhuān hē kāfēi?",
        "J'aime beaucoup le thé. Et toi ? Tu aimes le café ?"
      ],
      [
        "Li Ming",
        "我不喜歡喝咖啡，我喜歡喝茶。",
        "Wǒ bù xǐhuān hē kāfēi, wǒ xǐhuān hē chá.",
        "Je n'aime pas le café, j'aime le thé."
      ]
    ],
    "g": [
      {
        "t": "Poser une question avec 嗎",
        "p": "On prend une phrase normale et on ajoute 嗎 à la fin. L'ordre des mots ne change pas.",
        "ex": [
          [
            "你是臺灣人嗎？",
            "Nǐ shì Táiwān rén ma?",
            "Tu es taïwanais ?"
          ]
        ]
      },
      {
        "t": "Poser une question « oui-non-oui » (A-不-A)",
        "p": "Autre façon de demander : on dit le verbe, puis 不, puis encore le verbe. Pas besoin de 嗎.",
        "ex": [
          [
            "你喜歡不喜歡喝茶？",
            "Nǐ xǐhuān bù xǐhuān hē chá?",
            "Tu aimes le thé ?"
          ],
          [
            "你是不是老師？",
            "Nǐ shì bú shì lǎoshī?",
            "Tu es professeur ?"
          ]
        ]
      },
      {
        "t": "Répondre « oui »",
        "p": "Il n'y a pas vraiment de mot pour « oui ». On répète le verbe de la question.",
        "ex": [
          [
            "你喝咖啡嗎？—喝。",
            "Nǐ hē kāfēi ma? — Hē.",
            "Tu bois du café ? — Oui (je bois)."
          ]
        ]
      },
      {
        "t": "Répondre « non » avec 不",
        "p": "On met 不 juste devant le verbe. Attention : 不 se dit bú devant un 4e ton.",
        "ex": [
          [
            "我不喝咖啡。",
            "Wǒ bù hē kāfēi.",
            "Je ne bois pas de café."
          ],
          [
            "我不是法國人。",
            "Wǒ bú shì Fǎguó rén.",
            "Je ne suis pas français."
          ]
        ]
      },
      {
        "t": "很 devant un adjectif",
        "p": "Pour dire « le thé est bon », on ne met pas 是. On met 很 devant l'adjectif. Souvent, 很 ne veut pas vraiment dire « très », il sert juste à lier.",
        "ex": [
          [
            "臺灣茶很好喝。",
            "Táiwān chá hěn hǎohē.",
            "Le thé de Taïwan est bon."
          ]
        ]
      },
      {
        "t": "呢 pour renvoyer la question",
        "p": "Après avoir répondu, on dit 你呢？ (« et toi ? ») au lieu de répéter toute la question.",
        "ex": [
          [
            "我叫阿米娜，你呢？",
            "Wǒ jiào Āmǐnà, nǐ ne?",
            "Je m'appelle Amina, et toi ?"
          ]
        ]
      },
      {
        "t": "姓 et 叫",
        "p": "姓 donne le nom de famille, 叫 donne le prénom ou le nom complet. En chinois, le nom de famille vient en premier : dans 李明, 李 est le nom de famille.",
        "ex": [
          [
            "我姓李，叫李明。",
            "Wǒ xìng Lǐ, jiào Lǐ Míng.",
            "Mon nom de famille est Li, je m'appelle Li Ming."
          ]
        ]
      }
    ],
    "c": [
      [
        "Le thé",
        "Taïwan est célèbre pour son thé, surtout le thé oolong (烏龍茶). C'est aussi le pays d'origine du thé aux perles (珍珠奶茶)."
      ],
      [
        "Les surnoms",
        "Entre amis, on appelle souvent quelqu'un avec 小 (petit) ou 老 (vieux) devant le nom de famille : 小李, 老王. C'est affectueux, pas impoli."
      ]
    ]
  },
  {
    "t": "Ma famille",
    "zh": "家人",
    "theme": "La famille",
    "obj": [
      "Parler des membres de sa famille et de leurs noms",
      "Décrire des personnes, des lieux et des objets",
      "Dire combien de personnes il y a dans sa famille"
    ],
    "v": [
      [
        "家",
        "jiā",
        "famille, maison"
      ],
      [
        "家人",
        "jiā-rén",
        "membres de la famille"
      ],
      [
        "爸爸",
        "bà-ba",
        "papa"
      ],
      [
        "媽媽",
        "mā-ma",
        "maman"
      ],
      [
        "哥哥",
        "gē-ge",
        "grand frère"
      ],
      [
        "姐姐",
        "jiě-jie",
        "grande sœur"
      ],
      [
        "弟弟",
        "dì-di",
        "petit frère"
      ],
      [
        "妹妹",
        "mèi-mei",
        "petite sœur"
      ],
      [
        "和",
        "hé",
        "et (entre deux noms)"
      ],
      [
        "有",
        "yǒu",
        "avoir, il y a"
      ],
      [
        "沒有",
        "méi-yǒu",
        "ne pas avoir"
      ],
      [
        "幾",
        "jǐ",
        "combien (petit nombre)"
      ],
      [
        "個",
        "ge",
        "mot pour compter (général)"
      ],
      [
        "張",
        "zhāng",
        "mot pour compter les choses plates"
      ],
      [
        "照片",
        "zhào-piàn",
        "photo"
      ],
      [
        "的",
        "de",
        "de (à qui c'est)"
      ],
      [
        "這",
        "zhè",
        "ce, ceci"
      ],
      [
        "那",
        "nà",
        "ce…là, cela"
      ],
      [
        "誰",
        "shéi",
        "qui"
      ],
      [
        "都",
        "dōu",
        "tous, tout"
      ],
      [
        "漂亮",
        "piào-liang",
        "joli, beau"
      ],
      [
        "房子",
        "fáng-zi",
        "maison"
      ],
      [
        "大",
        "dà",
        "grand"
      ],
      [
        "老師",
        "lǎo-shī",
        "professeur"
      ],
      [
        "住",
        "zhù",
        "habiter"
      ],
      [
        "看",
        "kàn",
        "regarder"
      ],
      [
        "可以",
        "kě-yǐ",
        "pouvoir (avoir le droit)"
      ],
      [
        "多",
        "duō",
        "beaucoup"
      ],
      [
        "對",
        "duì",
        "oui, c'est ça"
      ]
    ],
    "d": [
      [
        "Amina",
        "這是我家人的照片。",
        "Zhè shì wǒ jiārén de zhàopiàn.",
        "Voici une photo de ma famille."
      ],
      [
        "Li Ming",
        "你家有幾個人？",
        "Nǐ jiā yǒu jǐ ge rén?",
        "Vous êtes combien dans ta famille ?"
      ],
      [
        "Amina",
        "我家有六個人：爸爸、媽媽、兩個哥哥、一個妹妹和我。",
        "Wǒ jiā yǒu liù ge rén: bàba, māma, liǎng ge gēge, yí ge mèimei hé wǒ.",
        "Nous sommes six : papa, maman, deux grands frères, une petite sœur et moi."
      ],
      [
        "Li Ming",
        "這個漂亮的房子是你們的家嗎？",
        "Zhè ge piàoliang de fángzi shì nǐmen de jiā ma?",
        "Cette jolie maison, c'est chez vous ?"
      ],
      [
        "Amina",
        "對，我們都住在科納克里。我媽媽是老師。",
        "Duì, wǒmen dōu zhù zài Kēnàkèlǐ. Wǒ māma shì lǎoshī.",
        "Oui, nous habitons tous à Conakry. Ma maman est professeure."
      ],
      [
        "Li Ming",
        "你有很多照片！我可以看那張嗎？",
        "Nǐ yǒu hěn duō zhàopiàn! Wǒ kěyǐ kàn nà zhāng ma?",
        "Tu as beaucoup de photos ! Je peux voir celle-là ?"
      ]
    ],
    "g": [
      {
        "t": "的 = « de » (à qui c'est)",
        "p": "Le propriétaire vient d'abord, puis 的, puis la chose. Avec la famille proche, on enlève souvent 的.",
        "ex": [
          [
            "我的照片",
            "wǒ de zhàopiàn",
            "ma photo"
          ],
          [
            "李明的家",
            "Lǐ Míng de jiā",
            "la maison de Li Ming"
          ],
          [
            "我媽媽",
            "wǒ māma",
            "ma maman (sans 的)"
          ]
        ]
      },
      {
        "t": "的 pour décrire",
        "p": "Pour décrire une chose, la description vient avant, puis 的, puis la chose. C'est l'inverse du français.",
        "ex": [
          [
            "漂亮的房子",
            "piàoliang de fángzi",
            "une jolie maison"
          ],
          [
            "很大的家",
            "hěn dà de jiā",
            "une très grande maison"
          ]
        ]
      },
      {
        "t": "有 et 沒有",
        "p": "有 veut dire « avoir ». Son contraire est toujours 沒有, jamais 不有.",
        "ex": [
          [
            "我有一個哥哥。",
            "Wǒ yǒu yí ge gēge.",
            "J'ai un grand frère."
          ],
          [
            "我沒有妹妹。",
            "Wǒ méiyǒu mèimei.",
            "Je n'ai pas de petite sœur."
          ]
        ]
      },
      {
        "t": "都 = tous",
        "p": "都 se met après le groupe de personnes et juste avant le verbe.",
        "ex": [
          [
            "我們都是學生。",
            "Wǒmen dōu shì xuéshēng.",
            "Nous sommes tous étudiants."
          ]
        ]
      },
      {
        "t": "Compter avec 個 et 張",
        "p": "En chinois, entre le nombre et la chose, il faut un petit mot pour compter. 個 marche pour presque tout (personnes aussi). 張 sert pour les choses plates : photo, table, papier, billet.",
        "ex": [
          [
            "三個人",
            "sān ge rén",
            "trois personnes"
          ],
          [
            "一張照片",
            "yì zhāng zhàopiàn",
            "une photo"
          ]
        ]
      }
    ],
    "c": [
      [
        "La famille avant tout",
        "Dans la culture chinoise, la famille est au centre de la vie. On garde des liens forts avec ses parents et ses grands-parents, et on vit souvent avec eux jusqu'au mariage."
      ],
      [
        "Grand ou petit ?",
        "Il y a un mot différent pour le frère ou la sœur plus âgé(e) et plus jeune. Entre amis, on s'appelle même parfois 哥 ou 姐 pour montrer de l'affection."
      ]
    ]
  },
  {
    "t": "Que fais-tu le week-end ?",
    "zh": "週末",
    "theme": "Les loisirs",
    "obj": [
      "Dire ce qu'on aime faire (sports, films)",
      "Dire ce que deux personnes ont en commun",
      "Demander poliment l'avis de quelqu'un, faire une suggestion",
      "Poser une question à choix (ceci ou cela ?)"
    ],
    "v": [
      [
        "週末",
        "zhōu-mò",
        "week-end"
      ],
      [
        "做",
        "zuò",
        "faire"
      ],
      [
        "常",
        "cháng",
        "souvent"
      ],
      [
        "去",
        "qù",
        "aller"
      ],
      [
        "打",
        "dǎ",
        "jouer (ballon avec les mains)"
      ],
      [
        "籃球",
        "lán-qiú",
        "basket"
      ],
      [
        "打籃球",
        "dǎ lán-qiú",
        "jouer au basket"
      ],
      [
        "踢",
        "tī",
        "taper du pied"
      ],
      [
        "足球",
        "zú-qiú",
        "football"
      ],
      [
        "看",
        "kàn",
        "regarder, voir"
      ],
      [
        "電影",
        "diàn-yǐng",
        "film"
      ],
      [
        "聽",
        "tīng",
        "écouter"
      ],
      [
        "音樂",
        "yīn-yuè",
        "musique"
      ],
      [
        "唱歌",
        "chàng gē",
        "chanter"
      ],
      [
        "游泳",
        "yóu-yǒng",
        "nager"
      ],
      [
        "運動",
        "yùn-dòng",
        "sport, faire du sport"
      ],
      [
        "也",
        "yě",
        "aussi"
      ],
      [
        "一起",
        "yì-qǐ",
        "ensemble"
      ],
      [
        "吧",
        "ba",
        "…, non ? (suggestion)"
      ],
      [
        "還是",
        "hái-shi",
        "ou (dans une question)"
      ],
      [
        "想",
        "xiǎng",
        "avoir envie de"
      ],
      [
        "今天",
        "jīn-tiān",
        "aujourd'hui"
      ],
      [
        "晚上",
        "wǎn-shang",
        "soir"
      ],
      [
        "日本",
        "Rì-běn",
        "Japon"
      ],
      [
        "美國",
        "Měi-guó",
        "États-Unis"
      ],
      [
        "好啊",
        "hǎo a",
        "d'accord !"
      ],
      [
        "覺得",
        "jué-de",
        "trouver, penser"
      ],
      [
        "怎麼樣",
        "zěn-me-yàng",
        "comment ? ça te va ?"
      ]
    ],
    "d": [
      [
        "Li Ming",
        "你週末常做什麼？",
        "Nǐ zhōumò cháng zuò shénme?",
        "Qu'est-ce que tu fais souvent le week-end ?"
      ],
      [
        "Amina",
        "我常去打籃球。你呢？",
        "Wǒ cháng qù dǎ lánqiú. Nǐ ne?",
        "Je vais souvent jouer au basket. Et toi ?"
      ],
      [
        "Li Ming",
        "我喜歡看電影。日本電影，我很喜歡。",
        "Wǒ xǐhuān kàn diànyǐng. Rìběn diànyǐng, wǒ hěn xǐhuān.",
        "J'aime voir des films. Les films japonais, je les adore."
      ],
      [
        "Amina",
        "我們都喜歡看電影！今天晚上一起去看，你覺得怎麼樣？",
        "Wǒmen dōu xǐhuān kàn diànyǐng! Jīntiān wǎnshang yìqǐ qù kàn, nǐ juéde zěnmeyàng?",
        "On aime tous les deux les films ! On va en voir un ce soir, qu'en penses-tu ?"
      ],
      [
        "Li Ming",
        "好啊。你想看美國電影還是日本電影？",
        "Hǎo a. Nǐ xiǎng kàn Měiguó diànyǐng háishi Rìběn diànyǐng?",
        "D'accord. Tu veux voir un film américain ou japonais ?"
      ],
      [
        "Amina",
        "看日本電影吧！",
        "Kàn Rìběn diànyǐng ba!",
        "Allons voir un film japonais !"
      ]
    ],
    "g": [
      {
        "t": "La place des mots de temps",
        "p": "« Quand » se met juste après le sujet, ou tout au début de la phrase. Jamais à la fin comme en français.",
        "ex": [
          [
            "我週末打籃球。",
            "Wǒ zhōumò dǎ lánqiú.",
            "Je joue au basket le week-end."
          ],
          [
            "今天晚上我去看電影。",
            "Jīntiān wǎnshang wǒ qù kàn diànyǐng.",
            "Ce soir, je vais voir un film."
          ]
        ]
      },
      {
        "t": "去 + action = aller faire",
        "p": "Pour « aller faire quelque chose », on met 去 juste avant l'action.",
        "ex": [
          [
            "我去游泳。",
            "Wǒ qù yóuyǒng.",
            "Je vais nager."
          ]
        ]
      },
      {
        "t": "Mettre le sujet de conversation en tête",
        "p": "On peut mettre d'abord la chose dont on parle, puis faire une petite pause, puis dire ce qu'on en pense.",
        "ex": [
          [
            "日本電影，我很喜歡。",
            "Rìběn diànyǐng, wǒ hěn xǐhuān.",
            "Les films japonais, je les adore."
          ]
        ]
      },
      {
        "t": "L'ordre de 也, 都 et 常",
        "p": "Ces trois petits mots se mettent tous avant le verbe. S'il y en a plusieurs, l'ordre est : 也 puis 都 puis 常.",
        "ex": [
          [
            "我們也都常運動。",
            "Wǒmen yě dōu cháng yùndòng.",
            "Nous aussi, nous faisons tous souvent du sport."
          ]
        ]
      },
      {
        "t": "吧 pour proposer",
        "p": "吧 à la fin rend la phrase plus douce. C'est une suggestion : « allons… », « …, d'accord ? ».",
        "ex": [
          [
            "我們去吃飯吧！",
            "Wǒmen qù chī fàn ba!",
            "Allons manger !"
          ]
        ]
      },
      {
        "t": "還是 = « ou » dans une question",
        "p": "Pour proposer un choix dans une question, on met 還是 entre les deux options. Pas de 嗎 à la fin.",
        "ex": [
          [
            "你喝茶還是咖啡？",
            "Nǐ hē chá háishi kāfēi?",
            "Tu bois du thé ou du café ?"
          ]
        ]
      }
    ],
    "c": [
      [
        "Pêcher la crevette",
        "Un loisir typique de Taïwan : la pêche à la crevette (釣蝦) dans des bassins couverts, souvent tard le soir entre amis. On grille ensuite ses crevettes sur place."
      ],
      [
        "打 ou 踢 ?",
        "On « frappe » (打) les ballons qu'on touche avec les mains, comme le basket, et on « donne un coup de pied » (踢) au football."
      ]
    ]
  },
  {
    "t": "Combien ça coûte en tout ?",
    "zh": "多少錢",
    "theme": "Les courses",
    "obj": [
      "Demander un prix et en parler",
      "Demander pourquoi",
      "Décrire la taille et l'utilité d'objets courants"
    ],
    "v": [
      [
        "一",
        "yī",
        "un (1)"
      ],
      [
        "二",
        "èr",
        "deux (2)"
      ],
      [
        "三",
        "sān",
        "trois (3)"
      ],
      [
        "四",
        "sì",
        "quatre (4)"
      ],
      [
        "五",
        "wǔ",
        "cinq (5)"
      ],
      [
        "六",
        "liù",
        "six (6)"
      ],
      [
        "七",
        "qī",
        "sept (7)"
      ],
      [
        "八",
        "bā",
        "huit (8)"
      ],
      [
        "九",
        "jiǔ",
        "neuf (9)"
      ],
      [
        "十",
        "shí",
        "dix (10)"
      ],
      [
        "百",
        "bǎi",
        "cent"
      ],
      [
        "千",
        "qiān",
        "mille"
      ],
      [
        "兩",
        "liǎng",
        "deux (devant un mot pour compter)"
      ],
      [
        "多少",
        "duō-shǎo",
        "combien"
      ],
      [
        "錢",
        "qián",
        "argent"
      ],
      [
        "塊",
        "kuài",
        "unité d'argent (à l'oral)"
      ],
      [
        "一共",
        "yí-gòng",
        "au total"
      ],
      [
        "買",
        "mǎi",
        "acheter"
      ],
      [
        "賣",
        "mài",
        "vendre"
      ],
      [
        "杯",
        "bēi",
        "tasse, verre (pour compter)"
      ],
      [
        "支",
        "zhī",
        "pour compter stylos, téléphones"
      ],
      [
        "種",
        "zhǒng",
        "sorte, modèle"
      ],
      [
        "手機",
        "shǒu-jī",
        "téléphone portable"
      ],
      [
        "筆",
        "bǐ",
        "stylo"
      ],
      [
        "貴",
        "guì",
        "cher"
      ],
      [
        "便宜",
        "pián-yi",
        "pas cher"
      ],
      [
        "太貴了",
        "tài guì le",
        "trop cher !"
      ],
      [
        "能",
        "néng",
        "pouvoir (être capable)"
      ],
      [
        "幫",
        "bāng",
        "aider ; pour (qqn)"
      ],
      [
        "為什麼",
        "wèi-shén-me",
        "pourquoi"
      ],
      [
        "這麼",
        "zhè-me",
        "si, tellement"
      ],
      [
        "小",
        "xiǎo",
        "petit"
      ],
      [
        "照相",
        "zhào-xiàng",
        "prendre des photos"
      ],
      [
        "上網",
        "shàng wǎng",
        "aller sur internet"
      ],
      [
        "要",
        "yào",
        "vouloir, prendre"
      ]
    ],
    "d": [
      [
        "Amina",
        "請問，這支手機多少錢？",
        "Qǐngwèn, zhè zhī shǒujī duōshǎo qián?",
        "Excusez-moi, combien coûte ce téléphone ?"
      ],
      [
        "Vendeur",
        "這支九千多塊。",
        "Zhè zhī jiǔqiān duō kuài.",
        "Celui-ci, un peu plus de neuf mille."
      ],
      [
        "Amina",
        "太貴了！為什麼這麼貴？",
        "Tài guì le! Wèishénme zhème guì?",
        "C'est trop cher ! Pourquoi si cher ?"
      ],
      [
        "Vendeur",
        "這種手機很新，能照相，也能上網。那支小的便宜，三千塊。",
        "Zhè zhǒng shǒujī hěn xīn, néng zhàoxiàng, yě néng shàngwǎng. Nà zhī xiǎo de piányi, sānqiān kuài.",
        "Ce modèle est récent, il prend des photos et va sur internet. Le petit, là, est moins cher : trois mille."
      ],
      [
        "Amina",
        "好，我要小的。我也想幫我妹妹買一支。一共多少錢？",
        "Hǎo, wǒ yào xiǎo de. Wǒ yě xiǎng bāng wǒ mèimei mǎi yì zhī. Yígòng duōshǎo qián?",
        "D'accord, je prends le petit. J'en veux aussi un pour ma sœur. Ça fait combien en tout ?"
      ],
      [
        "Vendeur",
        "兩支一共六千塊。",
        "Liǎng zhī yígòng liùqiān kuài.",
        "Les deux, six mille au total."
      ]
    ],
    "g": [
      {
        "t": "Les nombres, c'est logique",
        "p": "On assemble les chiffres comme des blocs : 十一 = 10 + 1 = 11. 二十 = 2 × 10 = 20. 三百五十 = 350. 九千 = 9 000.",
        "ex": [
          [
            "十一",
            "shíyī",
            "11"
          ],
          [
            "九十九",
            "jiǔshíjiǔ",
            "99"
          ],
          [
            "三百五十",
            "sānbǎi wǔshí",
            "350"
          ]
        ]
      },
      {
        "t": "二 ou 兩 ?",
        "p": "Pour compter ou dire un chiffre, on dit 二. Devant un mot pour compter (個, 支, 杯…), on dit 兩.",
        "ex": [
          [
            "兩支手機",
            "liǎng zhī shǒujī",
            "deux téléphones"
          ]
        ]
      },
      {
        "t": "Mots pour compter : 塊, 杯, 支, 種",
        "p": "塊 pour l'argent, 杯 pour une tasse ou un verre, 支 pour les objets longs (stylo, téléphone), 種 pour une sorte de chose.",
        "ex": [
          [
            "一杯茶",
            "yì bēi chá",
            "une tasse de thé"
          ],
          [
            "這種筆",
            "zhè zhǒng bǐ",
            "ce genre de stylo"
          ]
        ]
      },
      {
        "t": "幫 = pour quelqu'un",
        "p": "幫 + personne + action : faire quelque chose à la place de quelqu'un, pour l'aider.",
        "ex": [
          [
            "我幫你買。",
            "Wǒ bāng nǐ mǎi.",
            "Je l'achète pour toi."
          ]
        ]
      },
      {
        "t": "的 sans le nom",
        "p": "Quand on sait déjà de quoi on parle, on peut enlever le nom après 的.",
        "ex": [
          [
            "我要小的。",
            "Wǒ yào xiǎo de.",
            "Je prends le petit."
          ],
          [
            "這是我的。",
            "Zhè shì wǒ de.",
            "C'est le mien."
          ]
        ]
      },
      {
        "t": "太…了 = trop…",
        "p": "On met l'adjectif entre 太 et 了.",
        "ex": [
          [
            "太貴了！",
            "Tài guì le!",
            "C'est trop cher !"
          ]
        ]
      },
      {
        "t": "能 = être capable",
        "p": "能 + action : la chose ou la personne a la capacité de le faire.",
        "ex": [
          [
            "這支手機能上網。",
            "Zhè zhī shǒujī néng shàngwǎng.",
            "Ce téléphone peut aller sur internet."
          ]
        ]
      },
      {
        "t": "多 = et quelques",
        "p": "Après un nombre rond, 多 veut dire « un peu plus que ».",
        "ex": [
          [
            "三百多塊",
            "sānbǎi duō kuài",
            "trois cents et quelques"
          ],
          [
            "十多個人",
            "shí duō ge rén",
            "une dizaine de personnes et plus"
          ]
        ]
      }
    ],
    "c": [
      [
        "Les supérettes ouvertes jour et nuit",
        "À Taïwan, il y a une supérette (便利商店) presque à chaque coin de rue, ouverte 24 h/24. On y paie ses factures, on y envoie des colis, on y achète des billets et on y mange."
      ],
      [
        "La monnaie",
        "On paie en dollars taïwanais (NT$). À l'oral, on dit 塊, à l'écrit 元."
      ]
    ]
  },
  {
    "t": "Les nouilles au bœuf, c'est délicieux",
    "zh": "好吃",
    "theme": "La nourriture",
    "obj": [
      "Nommer des aliments courants et décrire leur goût",
      "Dire ce qu'on aime manger et faire un petit commentaire",
      "Dire ce qu'on sait faire et si on le fait bien",
      "Demander de l'aide"
    ],
    "v": [
      [
        "吃",
        "chī",
        "manger"
      ],
      [
        "飯",
        "fàn",
        "riz, repas"
      ],
      [
        "麵",
        "miàn",
        "nouilles"
      ],
      [
        "牛肉麵",
        "niú-ròu miàn",
        "nouilles au bœuf"
      ],
      [
        "菜",
        "cài",
        "plat"
      ],
      [
        "碗",
        "wǎn",
        "bol (pour compter)"
      ],
      [
        "好吃",
        "hǎo-chī",
        "bon, délicieux"
      ],
      [
        "真",
        "zhēn",
        "vraiment"
      ],
      [
        "辣",
        "là",
        "épicé, piquant"
      ],
      [
        "甜",
        "tián",
        "sucré"
      ],
      [
        "鹹",
        "xián",
        "salé"
      ],
      [
        "有一點",
        "yǒu yì-diǎn",
        "un peu (pas agréable)"
      ],
      [
        "會",
        "huì",
        "savoir faire"
      ],
      [
        "做飯",
        "zuò fàn",
        "cuisiner"
      ],
      [
        "得",
        "de",
        "(montre comment on fait)"
      ],
      [
        "說",
        "shuō",
        "dire, parler"
      ],
      [
        "中文",
        "zhōng-wén",
        "le chinois"
      ],
      [
        "到",
        "dào",
        "aller à"
      ],
      [
        "夜市",
        "yè-shì",
        "marché de nuit"
      ],
      [
        "小吃",
        "xiǎo-chī",
        "snacks, petits plats"
      ],
      [
        "餐廳",
        "cān-tīng",
        "restaurant"
      ],
      [
        "點菜",
        "diǎn cài",
        "commander (au resto)"
      ],
      [
        "排隊",
        "pái duì",
        "faire la queue"
      ],
      [
        "可是",
        "kě-shì",
        "mais"
      ],
      [
        "餓",
        "è",
        "avoir faim"
      ]
    ],
    "d": [
      [
        "Li Ming",
        "這碗牛肉麵怎麼樣？",
        "Zhè wǎn niúròu miàn zěnmeyàng?",
        "Comment sont ces nouilles au bœuf ?"
      ],
      [
        "Amina",
        "真好吃！可是有一點辣。",
        "Zhēn hǎochī! Kěshì yǒu yìdiǎn là.",
        "Vraiment délicieuses ! Mais un peu piquantes."
      ],
      [
        "Li Ming",
        "你會做飯嗎？",
        "Nǐ huì zuò fàn ma?",
        "Tu sais cuisiner ?"
      ],
      [
        "Amina",
        "會，我做幾內亞菜做得很好。你呢？",
        "Huì, wǒ zuò Jīnèiyà cài zuò de hěn hǎo. Nǐ ne?",
        "Oui, je cuisine très bien les plats guinéens. Et toi ?"
      ],
      [
        "Li Ming",
        "我不會做飯，我常到夜市去吃小吃。",
        "Wǒ bú huì zuò fàn, wǒ cháng dào yèshì qù chī xiǎochī.",
        "Je ne sais pas cuisiner, je vais souvent manger au marché de nuit."
      ],
      [
        "Amina",
        "你可以幫我點菜嗎？我的中文說得不好。",
        "Nǐ kěyǐ bāng wǒ diǎn cài ma? Wǒ de Zhōngwén shuō de bù hǎo.",
        "Tu peux m'aider à commander ? Je ne parle pas bien chinois."
      ]
    ],
    "g": [
      {
        "t": "有一點 = un peu (et c'est gênant)",
        "p": "有一點 se met devant un adjectif pour dire « un peu trop », avec une nuance négative.",
        "ex": [
          [
            "這個菜有一點鹹。",
            "Zhè ge cài yǒu yìdiǎn xián.",
            "Ce plat est un peu salé."
          ]
        ]
      },
      {
        "t": "得 : dire comment on fait quelque chose",
        "p": "Action + 得 + appréciation. Si l'action a un complément, on répète le verbe.",
        "ex": [
          [
            "他說得很好。",
            "Tā shuō de hěn hǎo.",
            "Il parle bien."
          ],
          [
            "她做菜做得很好。",
            "Tā zuò cài zuò de hěn hǎo.",
            "Elle cuisine très bien."
          ]
        ]
      },
      {
        "t": "會 = savoir faire (appris)",
        "p": "會 + action : une chose qu'on a apprise. Le contraire est 不會.",
        "ex": [
          [
            "我會說中文。",
            "Wǒ huì shuō Zhōngwén.",
            "Je sais parler chinois."
          ],
          [
            "我不會游泳。",
            "Wǒ bú huì yóuyǒng.",
            "Je ne sais pas nager."
          ]
        ]
      },
      {
        "t": "到 + lieu + 去 + action",
        "p": "Pour dire où on va faire quelque chose : 到, le lieu, 去 (ou 來), puis l'action.",
        "ex": [
          [
            "我到夜市去吃飯。",
            "Wǒ dào yèshì qù chī fàn.",
            "Je vais manger au marché de nuit."
          ]
        ]
      }
    ],
    "c": [
      [
        "Faire la queue",
        "À Taïwan, une longue file d'attente devant un stand (排隊) veut dire que c'est bon. Les gens n'hésitent pas à attendre longtemps pour un plat célèbre."
      ],
      [
        "Les vendeurs de rue",
        "Les marchés de nuit (夜市) sont pleins de petits stands : poulet frit, crêpes à l'oignon, tofu puant, thé aux perles… c'est le meilleur endroit pour goûter la cuisine locale."
      ]
    ]
  },
  {
    "t": "Leur école est dans la montagne",
    "zh": "在山上",
    "theme": "Les lieux",
    "obj": [
      "Dire où se trouve un lieu (près, loin)",
      "Dire ce qu'il y a autour d'un lieu",
      "Faire un petit commentaire sur l'apparence d'un lieu"
    ],
    "v": [
      [
        "學校",
        "xué-xiào",
        "école"
      ],
      [
        "大學",
        "dà-xué",
        "université"
      ],
      [
        "在",
        "zài",
        "être (à un endroit) ; à"
      ],
      [
        "哪裡",
        "nǎ-lǐ",
        "où"
      ],
      [
        "那裡",
        "nà-lǐ",
        "là-bas"
      ],
      [
        "山",
        "shān",
        "montagne"
      ],
      [
        "海",
        "hǎi",
        "mer"
      ],
      [
        "上",
        "shàng",
        "sur, en haut"
      ],
      [
        "下",
        "xià",
        "sous, en bas"
      ],
      [
        "前面",
        "qián-miàn",
        "devant"
      ],
      [
        "後面",
        "hòu-miàn",
        "derrière"
      ],
      [
        "裡面",
        "lǐ-miàn",
        "dedans"
      ],
      [
        "外面",
        "wài-miàn",
        "dehors"
      ],
      [
        "旁邊",
        "páng-biān",
        "à côté"
      ],
      [
        "附近",
        "fù-jìn",
        "près de, autour"
      ],
      [
        "湖",
        "hú",
        "lac"
      ],
      [
        "遠",
        "yuǎn",
        "loin"
      ],
      [
        "近",
        "jìn",
        "près"
      ],
      [
        "宿舍",
        "sù-shè",
        "dortoir, résidence"
      ],
      [
        "圖書館",
        "tú-shū-guǎn",
        "bibliothèque"
      ],
      [
        "咖啡店",
        "kā-fēi diàn",
        "café (lieu)"
      ],
      [
        "家",
        "jiā",
        "pour compter magasins"
      ],
      [
        "風景",
        "fēng-jǐng",
        "paysage"
      ],
      [
        "美",
        "měi",
        "beau"
      ],
      [
        "一定",
        "yí-dìng",
        "sûrement"
      ],
      [
        "看書",
        "kàn shū",
        "lire"
      ],
      [
        "臺中",
        "Tái-zhōng",
        "Taichung"
      ]
    ],
    "d": [
      [
        "Amina",
        "你的大學在哪裡？",
        "Nǐ de dàxué zài nǎlǐ?",
        "Où est ton université ?"
      ],
      [
        "Li Ming",
        "在臺中，在山上。學校前面有一個湖，後面有山。",
        "Zài Táizhōng, zài shān shàng. Xuéxiào qiánmiàn yǒu yí ge hú, hòumiàn yǒu shān.",
        "À Taichung, dans la montagne. Devant l'école il y a un lac, derrière la montagne."
      ],
      [
        "Amina",
        "風景一定很美！學校附近有咖啡店嗎？",
        "Fēngjǐng yídìng hěn měi! Xuéxiào fùjìn yǒu kāfēi diàn ma?",
        "Le paysage doit être magnifique ! Il y a un café près de l'école ?"
      ],
      [
        "Li Ming",
        "有，宿舍旁邊有一家。我常在那裡看書。",
        "Yǒu, sùshè pángbiān yǒu yì jiā. Wǒ cháng zài nàlǐ kàn shū.",
        "Oui, il y en a un à côté de la résidence. J'y lis souvent."
      ],
      [
        "Amina",
        "你們學校很大嗎？",
        "Nǐmen xuéxiào hěn dà ma?",
        "Ton école est grande ?"
      ],
      [
        "Li Ming",
        "不是很大，是很漂亮。你週末來看看吧！",
        "Bú shì hěn dà, shì hěn piàoliang. Nǐ zhōumò lái kànkan ba!",
        "Pas très grande, mais très jolie. Viens jeter un œil ce week-end !"
      ]
    ],
    "g": [
      {
        "t": "在 = se trouver à",
        "p": "Chose + 在 + lieu : pour dire où est quelque chose.",
        "ex": [
          [
            "學校在山上。",
            "Xuéxiào zài shān shàng.",
            "L'école est dans la montagne."
          ]
        ]
      },
      {
        "t": "有 = il y a (à un endroit)",
        "p": "Lieu + 有 + chose : pour dire ce qui existe à un endroit.",
        "ex": [
          [
            "學校前面有一個湖。",
            "Xuéxiào qiánmiàn yǒu yí ge hú.",
            "Devant l'école, il y a un lac."
          ]
        ]
      },
      {
        "t": "Doubler le verbe = « un petit peu »",
        "p": "Répéter le verbe (avec ou sans 一 au milieu) rend l'action courte et légère. C'est plus doux et plus poli.",
        "ex": [
          [
            "你來看看吧！",
            "Nǐ lái kànkan ba!",
            "Viens jeter un œil !"
          ],
          [
            "我想一想。",
            "Wǒ xiǎng yi xiǎng.",
            "Laisse-moi réfléchir un peu."
          ]
        ]
      },
      {
        "t": "不是 A，是 B",
        "p": "Pour corriger ou préciser : « ce n'est pas A, c'est B ».",
        "ex": [
          [
            "不是很大，是很漂亮。",
            "Bú shì hěn dà, shì hěn piàoliang.",
            "Pas très grand, mais très joli."
          ]
        ]
      },
      {
        "t": "Le lieu de l'action : 在 + lieu + verbe",
        "p": "Le lieu où on fait quelque chose se met avant le verbe, avec 在.",
        "ex": [
          [
            "我在圖書館看書。",
            "Wǒ zài túshūguǎn kàn shū.",
            "Je lis à la bibliothèque."
          ]
        ]
      }
    ],
    "c": [
      [
        "Les nombres porte-bonheur",
        "四 (sì, 4) se prononce presque comme 死 (sǐ, mourir) : beaucoup d'immeubles n'ont pas de 4e étage. 六 (6) veut dire « que tout aille bien » et 八 (8) rime avec « devenir riche » : on les adore."
      ],
      [
        "Moins d'enfants, moins d'écoles",
        "Taïwan a très peu de naissances. Certaines écoles privées, souvent loin dans la montagne, ont du mal à trouver assez d'élèves."
      ]
    ]
  },
  {
    "t": "Au karaoké à 9 h du matin",
    "zh": "幾點",
    "theme": "L'heure et la durée",
    "obj": [
      "Dire et demander l'heure",
      "Dire quand une action se passe, et pendant combien de temps",
      "Prendre rendez-vous avec des amis",
      "Parler de ses habitudes"
    ],
    "v": [
      [
        "現在",
        "xiàn-zài",
        "maintenant"
      ],
      [
        "點",
        "diǎn",
        "heure (sur l'horloge)"
      ],
      [
        "分",
        "fēn",
        "minute"
      ],
      [
        "半",
        "bàn",
        "demi"
      ],
      [
        "早上",
        "zǎo-shang",
        "matin"
      ],
      [
        "中午",
        "zhōng-wǔ",
        "midi"
      ],
      [
        "下午",
        "xià-wǔ",
        "après-midi"
      ],
      [
        "晚上",
        "wǎn-shang",
        "soir"
      ],
      [
        "星期",
        "xīng-qí",
        "semaine"
      ],
      [
        "星期一",
        "xīng-qí-yī",
        "lundi"
      ],
      [
        "星期六",
        "xīng-qí-liù",
        "samedi"
      ],
      [
        "星期天",
        "xīng-qí-tiān",
        "dimanche"
      ],
      [
        "明天",
        "míng-tiān",
        "demain"
      ],
      [
        "從",
        "cóng",
        "depuis, de"
      ],
      [
        "到",
        "dào",
        "jusqu'à"
      ],
      [
        "在",
        "zài",
        "en train de"
      ],
      [
        "每",
        "měi",
        "chaque"
      ],
      [
        "每天",
        "měi-tiān",
        "chaque jour"
      ],
      [
        "可以",
        "kě-yǐ",
        "pouvoir (permission)"
      ],
      [
        "上課",
        "shàng kè",
        "aller en cours"
      ],
      [
        "下課",
        "xià kè",
        "finir les cours"
      ],
      [
        "睡覺",
        "shuì jiào",
        "dormir"
      ],
      [
        "起床",
        "qǐ chuáng",
        "se lever"
      ],
      [
        "有空",
        "yǒu kòng",
        "être libre"
      ],
      [
        "見面",
        "jiàn miàn",
        "se voir, se rencontrer"
      ],
      [
        "考試",
        "kǎo-shì",
        "examen"
      ],
      [
        "喂",
        "wéi",
        "allô"
      ],
      [
        "那",
        "nà",
        "alors"
      ]
    ],
    "d": [
      [
        "Amina",
        "喂，李明，你在做什麼？",
        "Wéi, Lǐ Míng, nǐ zài zuò shénme?",
        "Allô, Li Ming, tu fais quoi ?"
      ],
      [
        "Li Ming",
        "我在看書，明天有考試。",
        "Wǒ zài kàn shū, míngtiān yǒu kǎoshì.",
        "Je suis en train de réviser, j'ai un examen demain."
      ],
      [
        "Amina",
        "星期六你有空嗎？我們去唱KTV吧！早上九點去，很便宜。",
        "Xīngqíliù nǐ yǒu kòng ma? Wǒmen qù chàng KTV ba! Zǎoshang jiǔ diǎn qù, hěn piányi.",
        "Tu es libre samedi ? Allons au karaoké ! À 9 h du matin, c'est pas cher."
      ],
      [
        "Li Ming",
        "早上九點？我每個星期六都睡到十點！",
        "Zǎoshang jiǔ diǎn? Wǒ měi ge xīngqíliù dōu shuì dào shí diǎn!",
        "9 h du matin ? Tous les samedis, je dors jusqu'à 10 h !"
      ],
      [
        "Amina",
        "那我們十點半見面，可以嗎？從十一點唱到兩點。",
        "Nà wǒmen shí diǎn bàn jiànmiàn, kěyǐ ma? Cóng shíyī diǎn chàng dào liǎng diǎn.",
        "Alors on se voit à 10 h 30, ça va ? On chante de 11 h à 14 h."
      ],
      [
        "Li Ming",
        "可以，星期六見！",
        "Kěyǐ, xīngqíliù jiàn!",
        "D'accord, à samedi !"
      ]
    ],
    "g": [
      {
        "t": "Dire l'heure",
        "p": "Nombre + 點 pour l'heure, nombre + 分 pour les minutes. 半 = et demie. Pour 2 h, on dit 兩點.",
        "ex": [
          [
            "兩點",
            "liǎng diǎn",
            "2 h"
          ],
          [
            "八點半",
            "bā diǎn bàn",
            "8 h 30"
          ],
          [
            "三點十五分",
            "sān diǎn shíwǔ fēn",
            "3 h 15"
          ]
        ]
      },
      {
        "t": "Qui, quand, où, quoi",
        "p": "L'ordre de la phrase est fixe : qui, puis quand, puis où, puis l'action.",
        "ex": [
          [
            "我明天早上在學校上課。",
            "Wǒ míngtiān zǎoshang zài xuéxiào shàngkè.",
            "Demain matin, j'ai cours à l'école."
          ]
        ]
      },
      {
        "t": "從…到… = de… à…",
        "p": "Pour les heures comme pour les lieux.",
        "ex": [
          [
            "從九點到十二點",
            "cóng jiǔ diǎn dào shí'èr diǎn",
            "de 9 h à 12 h"
          ]
        ]
      },
      {
        "t": "在 + verbe = être en train de",
        "p": "在 devant l'action montre qu'elle se passe maintenant.",
        "ex": [
          [
            "我在吃飯。",
            "Wǒ zài chī fàn.",
            "Je suis en train de manger."
          ]
        ]
      },
      {
        "t": "每 = chaque",
        "p": "每 + (mot pour compter) + chose, souvent avec 都 avant le verbe.",
        "ex": [
          [
            "我每天都喝茶。",
            "Wǒ měitiān dōu hē chá.",
            "Je bois du thé tous les jours."
          ]
        ]
      },
      {
        "t": "可以 = avoir le droit, pouvoir",
        "p": "可以 demande ou donne une permission.",
        "ex": [
          [
            "我可以坐這裡嗎？",
            "Wǒ kěyǐ zuò zhèlǐ ma?",
            "Je peux m'asseoir ici ?"
          ]
        ]
      },
      {
        "t": "Les jours de la semaine",
        "p": "Lundi est le jour 1 (星期一)… samedi le jour 6 (星期六). Dimanche, c'est 星期天 ou 星期日.",
        "ex": [
          [
            "星期三",
            "xīngqísān",
            "mercredi"
          ]
        ]
      }
    ],
    "c": [
      [
        "Le KTV",
        "Le karaoké (KTV) est une sortie très populaire à Taïwan. On loue une petite salle privée entre amis. Le matin, c'est bien moins cher, alors certains y vont dès 9 h !"
      ]
    ]
  },
  {
    "t": "En train pour Tainan",
    "zh": "坐火車",
    "theme": "Les transports",
    "obj": [
      "Nommer les moyens de transport, dire comment on va quelque part",
      "Parler de ses projets pour le temps libre",
      "Comparer des moyens de transport",
      "Expliquer ce qu'on aime ou pas"
    ],
    "v": [
      [
        "坐",
        "zuò",
        "prendre (un transport), s'asseoir"
      ],
      [
        "火車",
        "huǒ-chē",
        "train"
      ],
      [
        "高鐵",
        "gāo-tiě",
        "train à grande vitesse"
      ],
      [
        "公車",
        "gōng-chē",
        "bus"
      ],
      [
        "捷運",
        "jié-yùn",
        "métro"
      ],
      [
        "計程車",
        "jì-chéng-chē",
        "taxi"
      ],
      [
        "騎",
        "qí",
        "monter (vélo, moto)"
      ],
      [
        "機車",
        "jī-chē",
        "scooter"
      ],
      [
        "腳踏車",
        "jiǎo-tà-chē",
        "vélo"
      ],
      [
        "走路",
        "zǒu-lù",
        "marcher, à pied"
      ],
      [
        "跟",
        "gēn",
        "avec"
      ],
      [
        "朋友",
        "péng-you",
        "ami"
      ],
      [
        "怎麼",
        "zěn-me",
        "comment"
      ],
      [
        "比",
        "bǐ",
        "plus… que"
      ],
      [
        "比較",
        "bǐ-jiào",
        "plutôt, plus"
      ],
      [
        "又",
        "yòu",
        "à la fois"
      ],
      [
        "快",
        "kuài",
        "rapide"
      ],
      [
        "慢",
        "màn",
        "lent"
      ],
      [
        "方便",
        "fāng-biàn",
        "pratique"
      ],
      [
        "舒服",
        "shū-fu",
        "confortable"
      ],
      [
        "票",
        "piào",
        "billet"
      ],
      [
        "小時",
        "xiǎo-shí",
        "heure (durée)"
      ],
      [
        "多久",
        "duō jiǔ",
        "combien de temps"
      ],
      [
        "玩",
        "wán",
        "s'amuser, visiter"
      ],
      [
        "臺南",
        "Tái-nán",
        "Tainan"
      ]
    ],
    "d": [
      [
        "Li Ming",
        "這個週末我要跟朋友去臺南玩。",
        "Zhè ge zhōumò wǒ yào gēn péngyou qù Táinán wán.",
        "Ce week-end, je vais à Tainan avec des amis."
      ],
      [
        "Amina",
        "你們怎麼去？坐高鐵嗎？",
        "Nǐmen zěnme qù? Zuò gāotiě ma?",
        "Comment vous y allez ? En train rapide ?"
      ],
      [
        "Li Ming",
        "高鐵比火車快，可是也比火車貴。我們坐火車去。",
        "Gāotiě bǐ huǒchē kuài, kěshì yě bǐ huǒchē guì. Wǒmen zuò huǒchē qù.",
        "Le train rapide est plus rapide que le train, mais aussi plus cher. On prend le train."
      ],
      [
        "Amina",
        "坐火車要多久？",
        "Zuò huǒchē yào duō jiǔ?",
        "Combien de temps en train ?"
      ],
      [
        "Li Ming",
        "四個多小時。火車比較慢，可是又便宜又舒服。",
        "Sì ge duō xiǎoshí. Huǒchē bǐjiào màn, kěshì yòu piányi yòu shūfu.",
        "Un peu plus de quatre heures. Le train est plus lent, mais pas cher et confortable."
      ],
      [
        "Amina",
        "在臺南，你們騎腳踏車還是坐公車？",
        "Zài Táinán, nǐmen qí jiǎotàchē háishi zuò gōngchē?",
        "À Tainan, vous ferez du vélo ou vous prendrez le bus ?"
      ],
      [
        "Li Ming",
        "騎腳踏車，比較方便！",
        "Qí jiǎotàchē, bǐjiào fāngbiàn!",
        "Du vélo, c'est plus pratique !"
      ]
    ],
    "g": [
      {
        "t": "跟 = avec",
        "p": "跟 + personne se met avant l'action.",
        "ex": [
          [
            "我跟朋友去看電影。",
            "Wǒ gēn péngyou qù kàn diànyǐng.",
            "Je vais voir un film avec des amis."
          ]
        ]
      },
      {
        "t": "怎麼 + verbe = comment",
        "p": "Pour demander de quelle façon on fait quelque chose.",
        "ex": [
          [
            "你怎麼去學校？",
            "Nǐ zěnme qù xuéxiào?",
            "Comment vas-tu à l'école ?"
          ]
        ]
      },
      {
        "t": "Le moyen de transport avant 去",
        "p": "On dit d'abord comment on y va, puis 去 et le lieu.",
        "ex": [
          [
            "我坐公車去學校。",
            "Wǒ zuò gōngchē qù xuéxiào.",
            "Je vais à l'école en bus."
          ]
        ]
      },
      {
        "t": "比較 = plutôt, plus",
        "p": "比較 + adjectif : on compare sans dire avec quoi, parce que c'est évident.",
        "ex": [
          [
            "騎機車比較快。",
            "Qí jīchē bǐjiào kuài.",
            "En scooter, c'est plus rapide."
          ]
        ]
      },
      {
        "t": "又 A 又 B = à la fois A et B",
        "p": "Pour donner deux qualités en même temps.",
        "ex": [
          [
            "火車又便宜又舒服。",
            "Huǒchē yòu piányi yòu shūfu.",
            "Le train est à la fois pas cher et confortable."
          ]
        ]
      },
      {
        "t": "A 比 B + adjectif",
        "p": "A, 比, B, puis l'adjectif. Attention : jamais 很 devant l'adjectif ici.",
        "ex": [
          [
            "高鐵比火車快。",
            "Gāotiě bǐ huǒchē kuài.",
            "Le train rapide est plus rapide que le train."
          ]
        ]
      }
    ],
    "c": [
      [
        "Les souvenirs (伴手禮)",
        "Quand on part en voyage, on rapporte toujours un petit cadeau, souvent une spécialité à manger, pour la famille et les collègues."
      ],
      [
        "Les vélos en libre-service",
        "À Taipei, les vélos jaunes YouBike sont partout. On les prend avec la même carte que pour le métro."
      ]
    ]
  },
  {
    "t": "Où partir en vacances ?",
    "zh": "放假",
    "theme": "Le temps libre",
    "obj": [
      "Utiliser les expressions de temps pour raconter",
      "Discuter de projets de voyage avec des amis",
      "Parler de situations imaginaires (« si… »)",
      "Proposer des activités de loisirs"
    ],
    "v": [
      [
        "放假",
        "fàng jià",
        "être en vacances"
      ],
      [
        "寒假",
        "hán-jià",
        "vacances d'hiver"
      ],
      [
        "暑假",
        "shǔ-jià",
        "vacances d'été"
      ],
      [
        "打算",
        "dǎ-suàn",
        "prévoir de, compter"
      ],
      [
        "旅行",
        "lǚ-xíng",
        "voyager"
      ],
      [
        "好玩",
        "hǎo-wán",
        "amusant, sympa"
      ],
      [
        "天",
        "tiān",
        "jour"
      ],
      [
        "月",
        "yuè",
        "mois"
      ],
      [
        "年",
        "nián",
        "an"
      ],
      [
        "時候",
        "shí-hou",
        "moment"
      ],
      [
        "…的時候",
        "de shí-hou",
        "quand…"
      ],
      [
        "有時候",
        "yǒu shí-hou",
        "parfois"
      ],
      [
        "要是",
        "yào-shi",
        "si"
      ],
      [
        "就",
        "jiù",
        "alors"
      ],
      [
        "下雨",
        "xià yǔ",
        "pleuvoir"
      ],
      [
        "怎麼辦",
        "zěn-me bàn",
        "comment faire ?"
      ],
      [
        "爬山",
        "pá shān",
        "faire de la randonnée"
      ],
      [
        "海邊",
        "hǎi-biān",
        "bord de mer, plage"
      ],
      [
        "飯店",
        "fàn-diàn",
        "hôtel"
      ],
      [
        "電視",
        "diàn-shì",
        "télévision"
      ],
      [
        "花蓮",
        "Huā-lián",
        "Hualien"
      ]
    ],
    "d": [
      [
        "Amina",
        "寒假你打算去哪裡玩？",
        "Hánjià nǐ dǎsuàn qù nǎlǐ wán?",
        "Pendant les vacances d'hiver, tu comptes aller où ?"
      ],
      [
        "Li Ming",
        "我想去花蓮玩三天。",
        "Wǒ xiǎng qù Huālián wán sān tiān.",
        "J'aimerais aller trois jours à Hualien."
      ],
      [
        "Amina",
        "花蓮有什麼好玩的？",
        "Huālián yǒu shénme hǎowán de?",
        "Qu'est-ce qu'il y a de sympa à Hualien ?"
      ],
      [
        "Li Ming",
        "有山也有海。我有時候去爬山，有時候去海邊。",
        "Yǒu shān yě yǒu hǎi. Wǒ yǒu shíhou qù pá shān, yǒu shíhou qù hǎibiān.",
        "Il y a la montagne et la mer. Parfois je fais de la randonnée, parfois je vais à la plage."
      ],
      [
        "Amina",
        "要是下雨，怎麼辦？",
        "Yàoshi xià yǔ, zěnme bàn?",
        "Et s'il pleut, on fait comment ?"
      ],
      [
        "Li Ming",
        "要是下雨，我們就在飯店看電視。你放假的時候也一起來吧！",
        "Yàoshi xià yǔ, wǒmen jiù zài fàndiàn kàn diànshì. Nǐ fàngjià de shíhou yě yìqǐ lái ba!",
        "S'il pleut, on regarde la télé à l'hôtel. Viens aussi pendant tes vacances !"
      ]
    ],
    "g": [
      {
        "t": "« Quand » ou « combien de temps » ?",
        "p": "Le moment (quand) se met avant le verbe. La durée (combien de temps) se met après le verbe.",
        "ex": [
          [
            "我明天去花蓮。",
            "Wǒ míngtiān qù Huālián.",
            "Je vais à Hualien demain."
          ],
          [
            "我去花蓮玩三天。",
            "Wǒ qù Huālián wán sān tiān.",
            "Je vais à Hualien pour trois jours."
          ]
        ]
      },
      {
        "t": "La durée : verbe + durée",
        "p": "Pour dire pendant combien de temps on fait quelque chose, la durée suit le verbe.",
        "ex": [
          [
            "我想學兩個月。",
            "Wǒ xiǎng xué liǎng ge yuè.",
            "Je voudrais étudier deux mois."
          ]
        ]
      },
      {
        "t": "…的時候 = quand…",
        "p": "Action ou situation + 的時候, puis la suite.",
        "ex": [
          [
            "放假的時候，我常去旅行。",
            "Fàngjià de shíhou, wǒ cháng qù lǚxíng.",
            "Quand je suis en vacances, je voyage souvent."
          ]
        ]
      },
      {
        "t": "有時候…有時候… = parfois… parfois…",
        "p": "Pour dire qu'on fait tantôt une chose, tantôt une autre.",
        "ex": [
          [
            "我有時候喝茶，有時候喝咖啡。",
            "Wǒ yǒu shíhou hē chá, yǒu shíhou hē kāfēi.",
            "Parfois je bois du thé, parfois du café."
          ]
        ]
      },
      {
        "t": "要是…就… = si… alors…",
        "p": "要是 introduit la condition, 就 (avant le verbe) la conséquence.",
        "ex": [
          [
            "要是你有空，我們就去爬山。",
            "Yàoshi nǐ yǒu kòng, wǒmen jiù qù pá shān.",
            "Si tu es libre, on va faire de la randonnée."
          ]
        ]
      }
    ],
    "c": [
      [
        "Tout est sous-titré",
        "À la télévision taïwanaise, presque tous les programmes ont des sous-titres en caractères chinois. C'est un excellent moyen d'apprendre à lire en écoutant."
      ]
    ]
  },
  {
    "t": "Les fruits de Taïwan sont délicieux",
    "zh": "水果",
    "theme": "L'apparence des gens et des choses",
    "obj": [
      "Décrire simplement l'apparence de quelqu'un",
      "Décrire la couleur, l'odeur et le goût d'un aliment",
      "Expliquer une raison",
      "Dire qu'on essaie, dire qu'une chose a changé"
    ],
    "v": [
      [
        "水果",
        "shuǐ-guǒ",
        "fruit"
      ],
      [
        "芒果",
        "máng-guǒ",
        "mangue"
      ],
      [
        "香蕉",
        "xiāng-jiāo",
        "banane"
      ],
      [
        "西瓜",
        "xī-guā",
        "pastèque"
      ],
      [
        "鳳梨",
        "fèng-lí",
        "ananas"
      ],
      [
        "顏色",
        "yán-sè",
        "couleur"
      ],
      [
        "紅",
        "hóng",
        "rouge"
      ],
      [
        "黃",
        "huáng",
        "jaune"
      ],
      [
        "綠",
        "lǜ",
        "vert"
      ],
      [
        "白",
        "bái",
        "blanc"
      ],
      [
        "香",
        "xiāng",
        "qui sent bon"
      ],
      [
        "甜",
        "tián",
        "sucré"
      ],
      [
        "酸",
        "suān",
        "acide"
      ],
      [
        "新鮮",
        "xīn-xiān",
        "frais"
      ],
      [
        "高",
        "gāo",
        "grand (taille)"
      ],
      [
        "長",
        "cháng",
        "long"
      ],
      [
        "頭髮",
        "tóu-fǎ",
        "cheveux"
      ],
      [
        "眼睛",
        "yǎn-jīng",
        "yeux"
      ],
      [
        "因為",
        "yīn-wèi",
        "parce que"
      ],
      [
        "所以",
        "suǒ-yǐ",
        "donc"
      ],
      [
        "了",
        "le",
        "(montre un changement)"
      ],
      [
        "試",
        "shì",
        "essayer"
      ],
      [
        "熱",
        "rè",
        "chaud"
      ],
      [
        "好",
        "hǎo",
        "que… ! (très)"
      ]
    ],
    "d": [
      [
        "Li Ming",
        "這是臺灣的芒果，你吃吃看。",
        "Zhè shì Táiwān de mángguǒ, nǐ chīchi kàn.",
        "C'est une mangue de Taïwan, goûte-la."
      ],
      [
        "Amina",
        "好香！黃黃的，甜甜的，真好吃！",
        "Hǎo xiāng! Huánghuáng de, tiántián de, zhēn hǎochī!",
        "Qu'elle sent bon ! Bien jaune, bien sucrée, délicieuse !"
      ],
      [
        "Li Ming",
        "你在幾內亞常吃芒果嗎？",
        "Nǐ zài Jīnèiyà cháng chī mángguǒ ma?",
        "Tu manges souvent des mangues en Guinée ?"
      ],
      [
        "Amina",
        "常吃！因為幾內亞很熱，所以水果很多。",
        "Cháng chī! Yīnwèi Jīnèiyà hěn rè, suǒyǐ shuǐguǒ hěn duō.",
        "Souvent ! Comme il fait chaud en Guinée, il y a beaucoup de fruits."
      ],
      [
        "Li Ming",
        "那個賣水果的小姐說，現在芒果便宜了。",
        "Nà ge mài shuǐguǒ de xiǎojiě shuō, xiànzài mángguǒ piányi le.",
        "La dame qui vend des fruits dit que les mangues sont moins chères maintenant."
      ],
      [
        "Amina",
        "太好了！我要買很多！",
        "Tài hǎo le! Wǒ yào mǎi hěn duō!",
        "Super ! Je vais en acheter plein !"
      ]
    ],
    "g": [
      {
        "t": "Verbe doublé + 看 = essayer pour voir",
        "p": "On répète le verbe et on ajoute 看 : « essaie de… et tu verras ».",
        "ex": [
          [
            "你吃吃看。",
            "Nǐ chīchi kàn.",
            "Goûte, tu verras."
          ],
          [
            "我試試看。",
            "Wǒ shìshi kàn.",
            "Je vais essayer."
          ]
        ]
      },
      {
        "t": "Adjectif doublé = plus vivant, plus fort",
        "p": "On répète l'adjectif et on ajoute 的. Ça rend la description plus imagée.",
        "ex": [
          [
            "黃黃的芒果",
            "huánghuáng de mángguǒ",
            "une mangue bien jaune"
          ],
          [
            "她高高的，頭髮長長的。",
            "Tā gāogāo de, tóufǎ chángcháng de.",
            "Elle est grande, avec de longs cheveux."
          ]
        ]
      },
      {
        "t": "Une phrase pour décrire un nom",
        "p": "Toute une petite phrase peut décrire un nom : elle se met avant, avec 的.",
        "ex": [
          [
            "賣水果的小姐",
            "mài shuǐguǒ de xiǎojiě",
            "la dame qui vend des fruits"
          ],
          [
            "我買的芒果",
            "wǒ mǎi de mángguǒ",
            "la mangue que j'ai achetée"
          ]
        ]
      },
      {
        "t": "了 à la fin = ça a changé",
        "p": "了 en fin de phrase montre une nouvelle situation.",
        "ex": [
          [
            "芒果便宜了。",
            "Mángguǒ piányi le.",
            "Les mangues sont devenues moins chères."
          ],
          [
            "我餓了。",
            "Wǒ è le.",
            "J'ai faim (maintenant)."
          ]
        ]
      },
      {
        "t": "因為…所以… = parce que… donc…",
        "p": "En chinois, on dit souvent les deux : la cause avec 因為, la conséquence avec 所以.",
        "ex": [
          [
            "因為下雨，所以我不去。",
            "Yīnwèi xià yǔ, suǒyǐ wǒ bú qù.",
            "Comme il pleut, je n'y vais pas."
          ]
        ]
      }
    ],
    "c": [
      [
        "Le sens des couleurs",
        "Le rouge (紅) porte chance : on l'utilise pour les fêtes, les mariages et les enveloppes d'argent. Le blanc (白) est la couleur du deuil. Évite d'offrir quelque chose de tout blanc."
      ]
    ]
  },
  {
    "t": "Je veux louer un logement",
    "zh": "租房子",
    "theme": "Le logement",
    "obj": [
      "Parler de la location d'un logement",
      "Décrire l'environnement d'une chambre ou d'une maison",
      "Faire une demande, par exemple au propriétaire"
    ],
    "v": [
      [
        "租",
        "zū",
        "louer"
      ],
      [
        "房間",
        "fáng-jiān",
        "chambre, pièce"
      ],
      [
        "房租",
        "fáng-zū",
        "loyer"
      ],
      [
        "房東",
        "fáng-dōng",
        "propriétaire"
      ],
      [
        "公寓",
        "gōng-yù",
        "appartement"
      ],
      [
        "客廳",
        "kè-tīng",
        "salon"
      ],
      [
        "廚房",
        "chú-fáng",
        "cuisine"
      ],
      [
        "浴室",
        "yù-shì",
        "salle de bain"
      ],
      [
        "冷氣",
        "lěng-qì",
        "climatisation"
      ],
      [
        "洗衣機",
        "xǐ-yī-jī",
        "machine à laver"
      ],
      [
        "家具",
        "jiā-jù",
        "meubles"
      ],
      [
        "安靜",
        "ān-jìng",
        "calme"
      ],
      [
        "乾淨",
        "gān-jìng",
        "propre"
      ],
      [
        "吵",
        "chǎo",
        "bruyant"
      ],
      [
        "壞",
        "huài",
        "cassé, en panne"
      ],
      [
        "修",
        "xiū",
        "réparer"
      ],
      [
        "找",
        "zhǎo",
        "chercher, trouver"
      ],
      [
        "搬家",
        "bān jiā",
        "déménager"
      ],
      [
        "站",
        "zhàn",
        "station, arrêt"
      ],
      [
        "就",
        "jiù",
        "déjà, dès"
      ],
      [
        "來",
        "lái",
        "venir (pour faire)"
      ],
      [
        "會",
        "huì",
        "va (sûrement), promettre"
      ],
      [
        "有人",
        "yǒu rén",
        "quelqu'un, des gens"
      ],
      [
        "下個星期",
        "xià ge xīng-qí",
        "la semaine prochaine"
      ]
    ],
    "d": [
      [
        "Amina",
        "您好，我來看房子。",
        "Nín hǎo, wǒ lái kàn fángzi.",
        "Bonjour, je viens visiter le logement."
      ],
      [
        "Propriétaire",
        "歡迎！這個房間很安靜，有冷氣，也有洗衣機。",
        "Huānyíng! Zhè ge fángjiān hěn ānjìng, yǒu lěngqì, yě yǒu xǐyījī.",
        "Bienvenue ! Cette chambre est calme, il y a la clim et une machine à laver."
      ],
      [
        "Amina",
        "房租一個月多少錢？",
        "Fángzū yí ge yuè duōshǎo qián?",
        "Combien coûte le loyer par mois ?"
      ],
      [
        "Propriétaire",
        "八千塊。有人說這裡很方便，走路五分鐘就到捷運站。",
        "Bāqiān kuài. Yǒu rén shuō zhèlǐ hěn fāngbiàn, zǒulù wǔ fēnzhōng jiù dào jiéyùn zhàn.",
        "Huit mille. Les gens disent que c'est pratique : en cinq minutes à pied, on est déjà au métro."
      ],
      [
        "Amina",
        "可是冷氣壞了，您會來修嗎？",
        "Kěshì lěngqì huài le, nín huì lái xiū ma?",
        "Mais la clim est en panne, vous allez venir la réparer ?"
      ],
      [
        "Propriétaire",
        "會，我明天就找人來修。",
        "Huì, wǒ míngtiān jiù zhǎo rén lái xiū.",
        "Oui, dès demain je fais venir quelqu'un pour la réparer."
      ],
      [
        "Amina",
        "太好了，我要租！下個星期搬家。",
        "Tài hǎo le, wǒ yào zū! Xià ge xīngqí bānjiā.",
        "Super, je la prends ! Je déménage la semaine prochaine."
      ]
    ],
    "g": [
      {
        "t": "來 + action = venir pour faire",
        "p": "來 juste avant l'action : on vient ici pour la faire.",
        "ex": [
          [
            "我來看房子。",
            "Wǒ lái kàn fángzi.",
            "Je viens voir le logement."
          ]
        ]
      },
      {
        "t": "就 = plus tôt ou plus vite que prévu",
        "p": "就 avant le verbe montre que c'est rapide ou tôt.",
        "ex": [
          [
            "五分鐘就到。",
            "Wǔ fēnzhōng jiù dào.",
            "On y est en cinq minutes seulement."
          ],
          [
            "我明天就修。",
            "Wǒ míngtiān jiù xiū.",
            "Je répare dès demain."
          ]
        ]
      },
      {
        "t": "有人… = quelqu'un…, des gens…",
        "p": "Quand on ne sait pas exactement qui, on commence avec 有人.",
        "ex": [
          [
            "有人說這裡很吵。",
            "Yǒu rén shuō zhèlǐ hěn chǎo.",
            "Il y a des gens qui disent que c'est bruyant ici."
          ]
        ]
      },
      {
        "t": "Les différents sens de 會",
        "p": "1) savoir faire (appris) : 我會游泳. 2) ça va probablement arriver : 明天會下雨. 3) promettre : 我會來.",
        "ex": [
          [
            "明天會下雨。",
            "Míngtiān huì xià yǔ.",
            "Il va pleuvoir demain."
          ],
          [
            "我會來修。",
            "Wǒ huì lái xiū.",
            "Je viendrai réparer."
          ]
        ]
      },
      {
        "t": "Ne pas répéter le nom",
        "p": "Quand on a déjà parlé d'une chose, on peut l'enlever la deuxième fois.",
        "ex": [
          [
            "這個房間很大，那個很小。",
            "Zhè ge fángjiān hěn dà, nà ge hěn xiǎo.",
            "Cette chambre est grande, celle-là est petite."
          ]
        ]
      }
    ],
    "c": [
      [
        "Louer à Taïwan",
        "On paie souvent une caution de deux mois de loyer. Beaucoup d'étudiants louent un petit studio avec salle de bain (套房). Lis bien le contrat : électricité et eau sont souvent en plus."
      ]
    ]
  },
  {
    "t": "Tu étudies le chinois combien de temps ?",
    "zh": "學中文",
    "theme": "Les études et le travail",
    "obj": [
      "Parler de ses projets d'études et d'avenir",
      "Raconter des actions dans l'ordre",
      "Parler d'actions passées"
    ],
    "v": [
      [
        "學",
        "xué",
        "apprendre, étudier"
      ],
      [
        "念書",
        "niàn shū",
        "étudier"
      ],
      [
        "先",
        "xiān",
        "d'abord"
      ],
      [
        "再",
        "zài",
        "ensuite"
      ],
      [
        "以後",
        "yǐ-hòu",
        "après"
      ],
      [
        "以前",
        "yǐ-qián",
        "avant"
      ],
      [
        "什麼時候",
        "shén-me shí-hou",
        "quand"
      ],
      [
        "是…的",
        "shì…de",
        "(insiste sur une info passée)"
      ],
      [
        "難",
        "nán",
        "difficile"
      ],
      [
        "好學",
        "hǎo-xué",
        "facile à apprendre"
      ],
      [
        "好看",
        "hǎo-kàn",
        "beau, bien (à voir)"
      ],
      [
        "寫",
        "xiě",
        "écrire"
      ],
      [
        "字",
        "zì",
        "caractère"
      ],
      [
        "說話",
        "shuō huà",
        "parler"
      ],
      [
        "飛機",
        "fēi-jī",
        "avion"
      ],
      [
        "畢業",
        "bì yè",
        "finir ses études"
      ],
      [
        "回",
        "huí",
        "rentrer"
      ],
      [
        "工作",
        "gōng-zuò",
        "travailler, travail"
      ],
      [
        "公司",
        "gōng-sī",
        "entreprise"
      ],
      [
        "中國",
        "Zhōng-guó",
        "Chine"
      ],
      [
        "經理",
        "jīng-lǐ",
        "manager, directeur"
      ],
      [
        "九月",
        "jiǔ-yuè",
        "septembre"
      ]
    ],
    "d": [
      [
        "Li Ming",
        "你是什麼時候來臺灣的？",
        "Nǐ shì shénme shíhou lái Táiwān de?",
        "Quand est-ce que tu es arrivée à Taïwan ?"
      ],
      [
        "Amina",
        "我是九月來的，是坐飛機來的。",
        "Wǒ shì jiǔyuè lái de, shì zuò fēijī lái de.",
        "Je suis arrivée en septembre, en avion."
      ],
      [
        "Li Ming",
        "你要在臺灣學多久的中文？",
        "Nǐ yào zài Táiwān xué duō jiǔ de Zhōngwén?",
        "Tu vas étudier le chinois combien de temps à Taïwan ?"
      ],
      [
        "Amina",
        "一年。我打算先學中文，再去大學念書。",
        "Yì nián. Wǒ dǎsuàn xiān xué Zhōngwén, zài qù dàxué niàn shū.",
        "Un an. Je compte d'abord apprendre le chinois, puis aller à l'université."
      ],
      [
        "Li Ming",
        "中文難學嗎？",
        "Zhōngwén nán xué ma?",
        "Le chinois, c'est difficile à apprendre ?"
      ],
      [
        "Amina",
        "說話很好學，可是寫字很難！畢業以後，我想回幾內亞，在中國公司工作。",
        "Shuōhuà hěn hǎo xué, kěshì xiě zì hěn nán! Bìyè yǐhòu, wǒ xiǎng huí Jīnèiyà, zài Zhōngguó gōngsī gōngzuò.",
        "Parler, c'est facile, mais écrire les caractères, c'est dur ! Après mes études, je veux rentrer en Guinée et travailler dans une entreprise chinoise."
      ]
    ],
    "g": [
      {
        "t": "先…再… = d'abord… ensuite…",
        "p": "Pour donner l'ordre de deux actions à venir.",
        "ex": [
          [
            "我先吃飯，再去上課。",
            "Wǒ xiān chī fàn, zài qù shàngkè.",
            "D'abord je mange, ensuite je vais en cours."
          ]
        ]
      },
      {
        "t": "是…的 : insister sur un détail du passé",
        "p": "Pour une chose déjà faite, on met 是…的 autour du détail important : quand, comment, où, avec qui.",
        "ex": [
          [
            "我是九月來的。",
            "Wǒ shì jiǔyuè lái de.",
            "C'est en septembre que je suis arrivée."
          ],
          [
            "我是坐飛機來的。",
            "Wǒ shì zuò fēijī lái de.",
            "Je suis venue en avion."
          ]
        ]
      },
      {
        "t": "…以後 = après…",
        "p": "Action ou moment + 以後. Le contraire est …以前 (avant).",
        "ex": [
          [
            "下課以後，我去打球。",
            "Xiàkè yǐhòu, wǒ qù dǎ qiú.",
            "Après les cours, je vais jouer au ballon."
          ]
        ]
      },
      {
        "t": "好 / 難 + verbe = facile / difficile à…",
        "p": "好 + verbe : facile ou agréable à faire. 難 + verbe : difficile à faire.",
        "ex": [
          [
            "中文字很難寫。",
            "Zhōngwén zì hěn nán xiě.",
            "Les caractères chinois sont difficiles à écrire."
          ],
          [
            "這個電影很好看。",
            "Zhè ge diànyǐng hěn hǎokàn.",
            "Ce film est bien."
          ]
        ]
      },
      {
        "t": "Durée avec un complément",
        "p": "Verbe + durée + (的) + complément.",
        "ex": [
          [
            "我學一年(的)中文。",
            "Wǒ xué yì nián (de) Zhōngwén.",
            "J'étudie le chinois pendant un an."
          ]
        ]
      }
    ],
    "c": [
      [
        "Appeler ses collègues",
        "Au travail, on appelle les gens par leur nom de famille et leur titre : 王經理 (le directeur Wang), 李老師 (le professeur Li). Utiliser seulement le prénom peut sembler trop familier."
      ],
      [
        "La vie privée",
        "À Taïwan, les gens posent parfois des questions qui semblent très personnelles (âge, salaire, mariage). Ce n'est pas impoli : c'est une façon de montrer de l'intérêt."
      ]
    ]
  },
  {
    "t": "Joyeux anniversaire",
    "zh": "生日快樂",
    "theme": "La vie sociale",
    "obj": [
      "Fixer un rendez-vous par téléphone",
      "Demander à ses amis ce qu'ils mangent ou pas",
      "Comparer deux cultures",
      "Faire des vœux et y répondre"
    ],
    "v": [
      [
        "生日",
        "shēng-rì",
        "anniversaire"
      ],
      [
        "快樂",
        "kuài-lè",
        "joyeux, heureux"
      ],
      [
        "生日快樂",
        "shēng-rì kuài-lè",
        "joyeux anniversaire"
      ],
      [
        "蛋糕",
        "dàn-gāo",
        "gâteau"
      ],
      [
        "禮物",
        "lǐ-wù",
        "cadeau"
      ],
      [
        "送",
        "sòng",
        "offrir"
      ],
      [
        "請",
        "qǐng",
        "inviter"
      ],
      [
        "派對",
        "pài-duì",
        "fête"
      ],
      [
        "打電話",
        "dǎ diàn-huà",
        "téléphoner"
      ],
      [
        "當然",
        "dāng-rán",
        "bien sûr"
      ],
      [
        "一…就…",
        "yī…jiù…",
        "dès que"
      ],
      [
        "了",
        "le",
        "(action terminée)"
      ],
      [
        "沒",
        "méi",
        "ne… pas (passé)"
      ],
      [
        "肉",
        "ròu",
        "viande"
      ],
      [
        "吃素",
        "chī sù",
        "être végétarien"
      ],
      [
        "一樣",
        "yí-yàng",
        "pareil"
      ],
      [
        "跟…一樣",
        "gēn…yí-yàng",
        "comme…, pareil que…"
      ],
      [
        "是不是",
        "shì bú shì",
        "est-ce vrai que…"
      ],
      [
        "少",
        "shǎo",
        "peu, moins"
      ],
      [
        "客氣",
        "kè-qi",
        "poli, faire des manières"
      ],
      [
        "祝",
        "zhù",
        "souhaiter"
      ],
      [
        "恭喜",
        "gōng-xǐ",
        "félicitations"
      ],
      [
        "麵線",
        "miàn-xiàn",
        "vermicelles"
      ],
      [
        "下個",
        "xià ge",
        "prochain"
      ]
    ],
    "d": [
      [
        "Li Ming",
        "喂，阿米娜，下個星期五是我的生日，你能來嗎？",
        "Wéi, Āmǐnà, xià ge xīngqíwǔ shì wǒ de shēngrì, nǐ néng lái ma?",
        "Allô Amina, vendredi prochain c'est mon anniversaire, tu peux venir ?"
      ],
      [
        "Amina",
        "當然！我一下課就去。你是不是要請很多朋友？",
        "Dāngrán! Wǒ yí xiàkè jiù qù. Nǐ shì bú shì yào qǐng hěn duō péngyou?",
        "Bien sûr ! J'y vais dès la fin des cours. C'est vrai que tu invites beaucoup d'amis ?"
      ],
      [
        "Li Ming",
        "對，我請了十個朋友。你吃肉嗎？有人吃素。",
        "Duì, wǒ qǐng le shí ge péngyou. Nǐ chī ròu ma? Yǒu rén chī sù.",
        "Oui, j'ai invité dix amis. Tu manges de la viande ? Certains sont végétariens."
      ],
      [
        "Amina",
        "我什麼都吃！在幾內亞，生日跟臺灣不一樣，我們不吃麵線。",
        "Wǒ shénme dōu chī! Zài Jīnèiyà, shēngrì gēn Táiwān bù yíyàng, wǒmen bù chī miànxiàn.",
        "Je mange de tout ! En Guinée, les anniversaires ne sont pas comme à Taïwan : on ne mange pas de vermicelles."
      ],
      [
        "Amina",
        "生日快樂！這是送你的禮物。",
        "Shēngrì kuàilè! Zhè shì sòng nǐ de lǐwù.",
        "(Le jour de la fête) Joyeux anniversaire ! Voici ton cadeau."
      ],
      [
        "Li Ming",
        "謝謝！你太客氣了。來，多吃一點蛋糕！",
        "Xièxie! Nǐ tài kèqi le. Lái, duō chī yìdiǎn dàngāo!",
        "Merci ! Il ne fallait pas. Tiens, reprends du gâteau !"
      ]
    ],
    "g": [
      {
        "t": "一…就… = dès que…",
        "p": "Dès que la première action est faite, la deuxième suit.",
        "ex": [
          [
            "我一下課就去。",
            "Wǒ yí xiàkè jiù qù.",
            "J'y vais dès la fin des cours."
          ]
        ]
      },
      {
        "t": "Verbe + 了 = action terminée",
        "p": "了 juste après le verbe montre que l'action est faite.",
        "ex": [
          [
            "我買了蛋糕。",
            "Wǒ mǎi le dàngāo.",
            "J'ai acheté un gâteau."
          ]
        ]
      },
      {
        "t": "不 ou 沒 ?",
        "p": "不 : habitude, volonté ou futur (« je ne veux pas, je ne fais jamais »). 沒(有) : ça ne s'est pas passé. Et 有 se nie toujours avec 沒.",
        "ex": [
          [
            "我不喝咖啡。",
            "Wǒ bù hē kāfēi.",
            "Je ne bois pas de café (jamais)."
          ],
          [
            "我昨天沒喝咖啡。",
            "Wǒ zuótiān méi hē kāfēi.",
            "Hier, je n'ai pas bu de café."
          ]
        ]
      },
      {
        "t": "Mot interrogatif + 都 = tout, tout le monde",
        "p": "什麼都 = tout, 誰都 = tout le monde, 哪裡都 = partout. Avec 不, ça devient « rien, personne, nulle part ».",
        "ex": [
          [
            "我什麼都吃。",
            "Wǒ shénme dōu chī.",
            "Je mange de tout."
          ],
          [
            "他哪裡都不想去。",
            "Tā nǎlǐ dōu bù xiǎng qù.",
            "Il ne veut aller nulle part."
          ]
        ]
      },
      {
        "t": "多 / 少 + verbe = plus / moins que prévu",
        "p": "多 ou 少 se met avant le verbe.",
        "ex": [
          [
            "多吃一點！",
            "Duō chī yìdiǎn!",
            "Mange un peu plus !"
          ],
          [
            "少喝一點咖啡。",
            "Shǎo hē yìdiǎn kāfēi.",
            "Bois un peu moins de café."
          ]
        ]
      },
      {
        "t": "是不是 = est-ce vrai que… ?",
        "p": "Pour vérifier une chose qu'on pense déjà.",
        "ex": [
          [
            "你是不是生病了？",
            "Nǐ shì bú shì shēngbìng le?",
            "Tu ne serais pas malade ?"
          ]
        ]
      },
      {
        "t": "A 跟 B 一樣 = A est comme B",
        "p": "On peut ajouter un adjectif après. Le contraire est 不一樣.",
        "ex": [
          [
            "我跟你一樣高。",
            "Wǒ gēn nǐ yíyàng gāo.",
            "Je suis aussi grand que toi."
          ]
        ]
      }
    ],
    "c": [
      [
        "Les vœux",
        "On dit 生日快樂 (joyeux anniversaire), 新年快樂 (bonne année), 恭喜 (félicitations). On répond simplement 謝謝. Si on te fait un compliment, réponds modestement : 哪裡哪裡 (« oh, pas du tout »)."
      ],
      [
        "Les anniversaires à Taïwan",
        "En plus du gâteau, on mange parfois des vermicelles (麵線) : leur longueur souhaite une longue vie. Évite d'offrir une horloge, 送鐘 se dit comme « accompagner jusqu'à la mort »."
      ]
    ]
  },
  {
    "t": "Qu'il fait froid !",
    "zh": "天氣",
    "theme": "La météo",
    "obj": [
      "Parler du temps, y compris des typhons",
      "Parler des quatre saisons et dire pourquoi on les aime ou pas",
      "Comparer",
      "Parler simplement de ce qu'on a vécu (voyages)"
    ],
    "v": [
      [
        "天氣",
        "tiān-qì",
        "le temps (météo)"
      ],
      [
        "冷",
        "lěng",
        "froid"
      ],
      [
        "熱",
        "rè",
        "chaud"
      ],
      [
        "這麼",
        "zhè-me",
        "si, tellement"
      ],
      [
        "度",
        "dù",
        "degré"
      ],
      [
        "颱風",
        "tái-fēng",
        "typhon"
      ],
      [
        "下雪",
        "xià xuě",
        "neiger"
      ],
      [
        "春天",
        "chūn-tiān",
        "printemps"
      ],
      [
        "夏天",
        "xià-tiān",
        "été"
      ],
      [
        "秋天",
        "qiū-tiān",
        "automne"
      ],
      [
        "冬天",
        "dōng-tiān",
        "hiver"
      ],
      [
        "更",
        "gèng",
        "encore plus"
      ],
      [
        "最",
        "zuì",
        "le plus"
      ],
      [
        "快…了",
        "kuài…le",
        "bientôt"
      ],
      [
        "過",
        "guò",
        "passer"
      ],
      [
        "已經",
        "yǐ-jīng",
        "déjà"
      ],
      [
        "大家",
        "dà-jiā",
        "tout le monde"
      ],
      [
        "放颱風假",
        "fàng tái-fēng jià",
        "avoir un congé typhon"
      ],
      [
        "還有",
        "hái yǒu",
        "et aussi, il y a encore"
      ],
      [
        "臺北",
        "Tái-běi",
        "Taipei"
      ]
    ],
    "d": [
      [
        "Amina",
        "天氣這麼冷！今天幾度？",
        "Tiānqì zhème lěng! Jīntiān jǐ dù?",
        "Qu'il fait froid ! Il fait combien de degrés ?"
      ],
      [
        "Li Ming",
        "十二度。冬天快過了，春天就不冷了。",
        "Shí'èr dù. Dōngtiān kuài guò le, chūntiān jiù bù lěng le.",
        "12 degrés. L'hiver est presque fini, au printemps il ne fera plus froid."
      ],
      [
        "Amina",
        "我在臺灣住了四個月了。科納克里沒有臺北這麼冷。",
        "Wǒ zài Táiwān zhù le sì ge yuè le. Kēnàkèlǐ méiyǒu Táiběi zhème lěng.",
        "Ça fait quatre mois que je vis à Taïwan. Conakry n'est pas aussi froid que Taipei."
      ],
      [
        "Li Ming",
        "可是臺灣的夏天更熱，還有颱風！",
        "Kěshì Táiwān de xiàtiān gèng rè, hái yǒu táifēng!",
        "Mais l'été à Taïwan est encore plus chaud, et il y a des typhons !"
      ],
      [
        "Amina",
        "颱風來的時候，要上課嗎？",
        "Táifēng lái de shíhou, yào shàngkè ma?",
        "Quand il y a un typhon, on a cours ?"
      ],
      [
        "Li Ming",
        "颱風很大的時候，大家都放颱風假！",
        "Táifēng hěn dà de shíhou, dàjiā dōu fàng táifēng jià!",
        "Quand le typhon est fort, tout le monde a un « congé typhon » !"
      ],
      [
        "Amina",
        "我最喜歡秋天，因為不冷也不熱。",
        "Wǒ zuì xǐhuān qiūtiān, yīnwèi bù lěng yě bú rè.",
        "Ma saison préférée, c'est l'automne, parce qu'il ne fait ni froid ni chaud."
      ]
    ],
    "g": [
      {
        "t": "Verbe + 了 + durée",
        "p": "Pour dire combien de temps une action a duré.",
        "ex": [
          [
            "我學了兩年。",
            "Wǒ xué le liǎng nián.",
            "J'ai étudié deux ans."
          ]
        ]
      },
      {
        "t": "Double 了 = jusqu'à maintenant",
        "p": "Verbe + 了 + durée + 了 : ça dure depuis ce temps-là et ça continue.",
        "ex": [
          [
            "我在臺灣住了四個月了。",
            "Wǒ zài Táiwān zhù le sì ge yuè le.",
            "Ça fait quatre mois que je vis à Taïwan (et j'y suis encore)."
          ]
        ]
      },
      {
        "t": "快…了 = bientôt",
        "p": "Quelque chose va arriver très bientôt.",
        "ex": [
          [
            "快下雨了。",
            "Kuài xià yǔ le.",
            "Il va bientôt pleuvoir."
          ]
        ]
      },
      {
        "t": "更 = encore plus",
        "p": "更 + adjectif, pour aller plus loin dans la comparaison.",
        "ex": [
          [
            "夏天更熱。",
            "Xiàtiān gèng rè.",
            "L'été est encore plus chaud."
          ]
        ]
      },
      {
        "t": "A 沒有 B (那麼) + adjectif",
        "p": "Pour dire « A n'est pas aussi… que B ».",
        "ex": [
          [
            "科納克里沒有臺北這麼冷。",
            "Kēnàkèlǐ méiyǒu Táiběi zhème lěng.",
            "Conakry n'est pas aussi froid que Taipei."
          ]
        ]
      }
    ],
    "c": [
      [
        "Le congé typhon",
        "En été et en automne, des typhons passent sur Taïwan. Quand un typhon est fort, la ville annonce la veille un « congé typhon » (颱風假) : écoles et bureaux ferment."
      ],
      [
        "Noms de villes étrangères",
        "Les noms étrangers s'écrivent avec des caractères choisis pour leur son : 科納克里 se lit Kē-nà-kè-lǐ, comme « Conakry »."
      ]
    ]
  },
  {
    "t": "Je ne me sens pas bien",
    "zh": "不舒服",
    "theme": "Être malade",
    "obj": [
      "Demander à quelqu'un comment il se sent",
      "Décrire simplement ce qu'on ressent",
      "Donner des conseils à quelqu'un de malade",
      "Accepter ou refuser un conseil"
    ],
    "v": [
      [
        "不舒服",
        "bù shū-fu",
        "ne pas se sentir bien"
      ],
      [
        "生病",
        "shēng bìng",
        "tomber malade"
      ],
      [
        "感冒",
        "gǎn-mào",
        "rhume"
      ],
      [
        "發燒",
        "fā shāo",
        "avoir de la fièvre"
      ],
      [
        "頭",
        "tóu",
        "tête"
      ],
      [
        "肚子",
        "dù-zi",
        "ventre"
      ],
      [
        "喉嚨",
        "hóu-lóng",
        "gorge"
      ],
      [
        "痛",
        "tòng",
        "avoir mal"
      ],
      [
        "咳嗽",
        "ké-sòu",
        "tousser"
      ],
      [
        "醫生",
        "yī-shēng",
        "médecin"
      ],
      [
        "看醫生",
        "kàn yī-shēng",
        "aller chez le médecin"
      ],
      [
        "醫院",
        "yī-yuàn",
        "hôpital"
      ],
      [
        "藥",
        "yào",
        "médicament"
      ],
      [
        "吃藥",
        "chī yào",
        "prendre un médicament"
      ],
      [
        "休息",
        "xiū-xí",
        "se reposer"
      ],
      [
        "口罩",
        "kǒu-zhào",
        "masque"
      ],
      [
        "戴",
        "dài",
        "porter (masque, lunettes)"
      ],
      [
        "把",
        "bǎ",
        "(met l'objet avant le verbe)"
      ],
      [
        "應該",
        "yīng-gāi",
        "devoir (conseil)"
      ],
      [
        "好像",
        "hǎo-xiàng",
        "on dirait que"
      ],
      [
        "怎麼了",
        "zěn-me le",
        "qu'est-ce qui se passe ?"
      ],
      [
        "隨便",
        "suí-biàn",
        "n'importe, comme on veut"
      ],
      [
        "一下",
        "yí-xià",
        "un instant, un peu"
      ],
      [
        "東西",
        "dōng-xi",
        "chose, quelque chose"
      ]
    ],
    "d": [
      [
        "Li Ming",
        "你怎麼了？",
        "Nǐ zěnme le?",
        "Qu'est-ce qui t'arrive ?"
      ],
      [
        "Amina",
        "我頭很痛，喉嚨也不舒服，好像感冒了。",
        "Wǒ tóu hěn tòng, hóulóng yě bù shūfu, hǎoxiàng gǎnmào le.",
        "J'ai très mal à la tête et à la gorge, on dirait que j'ai un rhume."
      ],
      [
        "Li Ming",
        "你應該去看醫生，吃了藥就早一點睡覺。",
        "Nǐ yīnggāi qù kàn yīshēng, chī le yào jiù zǎo yìdiǎn shuìjiào.",
        "Tu devrais voir un médecin, et une fois les médicaments pris, te coucher plus tôt."
      ],
      [
        "Amina",
        "我不想去醫院，休息一下就好了。",
        "Wǒ bù xiǎng qù yīyuàn, xiūxi yíxià jiù hǎo le.",
        "Je ne veux pas aller à l'hôpital, me reposer un peu suffira."
      ],
      [
        "Li Ming",
        "好吧，可是你要多喝一點水。來，把這個口罩戴上。",
        "Hǎo ba, kěshì nǐ yào duō hē yìdiǎn shuǐ. Lái, bǎ zhè ge kǒuzhào dài shàng.",
        "D'accord, mais bois plus d'eau. Tiens, mets ce masque."
      ],
      [
        "Amina",
        "謝謝！你說得對，我隨便吃一點東西就去睡覺。",
        "Xièxie! Nǐ shuō de duì, wǒ suíbiàn chī yìdiǎn dōngxi jiù qù shuìjiào.",
        "Merci ! Tu as raison, je mange un petit quelque chose et je vais dormir."
      ]
    ],
    "g": [
      {
        "t": "Mot interrogatif sans question",
        "p": "什麼, 哪裡, 誰… peuvent vouloir dire « quelque chose, quelque part, quelqu'un » quand on ne veut pas préciser.",
        "ex": [
          [
            "我想吃點什麼。",
            "Wǒ xiǎng chī diǎn shénme.",
            "J'ai envie de manger quelque chose."
          ]
        ]
      },
      {
        "t": "把 : faire quelque chose à un objet",
        "p": "Sujet + 把 + objet + verbe + résultat. On s'en sert quand on « déplace », « termine » ou « change » une chose précise.",
        "ex": [
          [
            "把口罩戴上。",
            "Bǎ kǒuzhào dài shàng.",
            "Mets le masque."
          ],
          [
            "我把藥吃了。",
            "Wǒ bǎ yào chī le.",
            "J'ai pris le médicament."
          ]
        ]
      },
      {
        "t": "Verbe + 了 … 就 … = juste après avoir fait…",
        "p": "La deuxième action suit tout de suite la première.",
        "ex": [
          [
            "吃了藥就睡覺。",
            "Chī le yào jiù shuìjiào.",
            "Après avoir pris le médicament, va dormir."
          ]
        ]
      },
      {
        "t": "一點 = un peu (plus)",
        "p": "Après un verbe ou un adjectif, 一點 veut dire « un peu ». Attention : 有一點 se met AVANT l'adjectif et c'est négatif.",
        "ex": [
          [
            "多喝一點水。",
            "Duō hē yìdiǎn shuǐ.",
            "Bois un peu plus d'eau."
          ],
          [
            "我好一點了。",
            "Wǒ hǎo yìdiǎn le.",
            "Je vais un peu mieux."
          ]
        ]
      },
      {
        "t": "Comparer deux actions avec 得",
        "p": "A + verbe + 得 + 比 + B + adjectif, ou A + 比 + B + verbe + 得 + adjectif.",
        "ex": [
          [
            "他跑得比我快。",
            "Tā pǎo de bǐ wǒ kuài.",
            "Il court plus vite que moi."
          ]
        ]
      },
      {
        "t": "De combien ? 一點, 多了, 得多",
        "p": "Après l'adjectif d'une comparaison : 一點 = un peu, 多了 / 得多 = beaucoup.",
        "ex": [
          [
            "今天比昨天好多了。",
            "Jīntiān bǐ zuótiān hǎo duō le.",
            "Aujourd'hui, ça va beaucoup mieux qu'hier."
          ]
        ]
      },
      {
        "t": "Les verbes qui se coupent en deux",
        "p": "Certains verbes sont en deux morceaux (生病, 睡覺, 上課). On peut mettre des choses au milieu : 了, une durée…",
        "ex": [
          [
            "我生了病。",
            "Wǒ shēng le bìng.",
            "Je suis tombé malade."
          ],
          [
            "我睡了八個小時的覺。",
            "Wǒ shuì le bā ge xiǎoshí de jiào.",
            "J'ai dormi huit heures."
          ]
        ]
      }
    ],
    "c": [
      [
        "Porter un masque",
        "À Taïwan, quand on est enrhumé, on porte un masque (口罩) en public. C'est une façon de protéger les autres, pas un signe de maladie grave."
      ]
    ]
  }
];

export const CLASSROOM: Word[] = [
  [
    "上課了。",
    "shàng-kè le",
    "On commence le cours."
  ],
  [
    "請打開書。",
    "qǐng dǎ-kāi shū",
    "Ouvrez votre livre, s'il vous plaît."
  ],
  [
    "請看第五頁。",
    "qǐng kàn dì wǔ yè",
    "Regardez la page 5."
  ],
  [
    "我說，你們聽。",
    "wǒ shuō, nǐ-men tīng",
    "Je parle, vous écoutez."
  ],
  [
    "請跟我說。",
    "qǐng gēn wǒ shuō",
    "Répétez après moi."
  ],
  [
    "請再說一次。",
    "qǐng zài shuō yí cì",
    "Redites-le, s'il vous plaît."
  ],
  [
    "請回答。",
    "qǐng huí-dá",
    "Répondez, s'il vous plaît."
  ],
  [
    "這個字怎麼念？",
    "zhè ge zì zěn-me niàn?",
    "Comment se lit ce caractère ?"
  ],
  [
    "這個字怎麼寫？",
    "zhè ge zì zěn-me xiě?",
    "Comment s'écrit ce caractère ?"
  ],
  [
    "對了！",
    "duì le!",
    "C'est ça ! Correct !"
  ],
  [
    "不對。",
    "bú duì",
    "Ce n'est pas ça."
  ],
  [
    "懂不懂？",
    "dǒng bù dǒng?",
    "Vous comprenez ?"
  ],
  [
    "懂了！",
    "dǒng le!",
    "J'ai compris !"
  ],
  [
    "有沒有問題？",
    "yǒu méi-yǒu wèn-tí?",
    "Des questions ?"
  ],
  [
    "很好！",
    "hěn hǎo!",
    "Très bien !"
  ],
  [
    "下課。",
    "xià-kè",
    "Le cours est fini."
  ]
];

/** Tous les mots (sans doublon) d'une leçon, de toutes les leçons ("all") ou des phrases de classe ("classe"). */
export function wordsOf(scope: string): Word[] {
  const list = scope === "all" ? LESSONS.flatMap((l) => l.v) : scope === "classe" ? CLASSROOM : LESSONS[Number(scope)]?.v ?? [];
  const seen = new Set<string>();
  return list.filter((w) => !seen.has(w[0]) && (seen.add(w[0]), true));
}

/** Phrases courtes (dialogues + exemples) pour le jeu « Construis la phrase ». */
export function sentencesOf(scope: string): Word[] {
  const ls = scope === "all" ? LESSONS : LESSONS[Number(scope)] ? [LESSONS[Number(scope)]] : LESSONS;
  const out: Word[] = [];
  for (const l of ls) {
    for (const [, z, p, f] of l.d) out.push([z, p, f]);
    for (const g of l.g) for (const e of g.ex ?? []) out.push(e);
  }
  return out.filter(([z]) => {
    const n = [...z].filter((c) => /\p{Script=Han}/u.test(c)).length;
    return n >= 3 && n <= 9 && /[。！？]$/.test(z);
  });
}
