# Le chinois pas à pas

A colorful, game-like website for learning Mandarin Chinese **in French**: 15 illustrated lessons (level 1), pronunciation, character writing, flashcards and 5 games, with audio for every word.

Built with **Next.js 15 (App Router) + React 19 + TypeScript**. No database and no API keys needed.

## Run it on your computer

1. Install **Node.js 20 or newer** (https://nodejs.org).
2. Open a terminal in this folder and run:
   ```bash
   npm install
   npm run dev
   ```
3. Open http://localhost:3000 in your browser.

For the production version:
```bash
npm run build
npm start
```

## Put it online

The easiest way is **Vercel**: push this folder to GitHub, then go to https://vercel.com/new, choose the repo and click *Deploy*. Nothing else to set up.

## What's inside

| Page | Route | What it does |
|---|---|---|
| Home | `/` | Hero, XP level card, learning path of the 15 lessons |
| Lesson | `/lecons/1` … `/lecons/15` | Illustration, flip-card vocabulary, chat-style dialogue, grammar, culture, 5-question challenge |
| Sounds | `/sons` | 4 tones (animated), hard sounds, tone-change and pinyin rules |
| Writing | `/ecriture` | Strokes (animated), stroke order, structures, radicals, 6 types, punctuation, classroom phrases |
| Flashcards | `/cartes?paquet=0` | Swipe right = known, left = review again |
| Games | `/jeux` | Quiz, tone hunt, memory, sentence builder, character tracing |

## Project structure

```
app/                 pages (App Router)
  lecons/[id]/       one lesson page (15 pages generated at build time)
  jeux/[jeu]/        one page per game
components/
  Art.tsx            all SVG illustrations (lessons, hero, avatars)
  Speech.tsx         Chinese voice (browser speech synthesis) + speaker button
  LessonBody.tsx     vocabulary, dialogue, grammar, culture, challenge
  Flashcards.tsx     swipeable cards
  games/             QuizGame, ToneGame, MemoryGame, BuilderGame, TraceGame
lib/
  lessons.ts         ALL lesson content (edit here to change words, dialogues, grammar)
  content.ts         content of the Sounds and Writing pages
  progress.ts        XP, level, daily streak, known words (saved in the browser)
  games.ts           list of games
```

## Good to know

- **Audio** is a Taiwan Mandarin voice (zh-TW-HsiaoChenNeural) recorded into `public/audio/zh/` as MP3, so it works on every device with nothing to install. After adding or changing Chinese text, run `pip install edge-tts` once, then `npm run audio`: it records only the new texts and updates `lib/audio-manifest.ts`. Text without a recording falls back to the device voice.
- **Progress** (XP, streak, known words, completed lessons) is saved in the browser's localStorage, so it stays on that device only.
- A lesson is **completed** when you get at least 4/5 in its challenge (+50 XP bonus).
- Characters are **traditional** (as in Taiwan); pinyin is colored by tone (1 red, 2 orange, 3 green, 4 blue).
- The lessons follow the topics, objectives and grammar points of *A Course in Contemporary Chinese 1*. The dialogues, word lists, explanations and illustrations are original; it is not a translation of the textbook.
