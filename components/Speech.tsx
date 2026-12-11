"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from "react";
import { AUDIO } from "@/lib/audio-manifest";
import { speakable } from "@/lib/pinyin";

type SpeechApi = {
  /** Lit un texte chinois (coupe ce qui est en cours). */
  say: (text: string) => void;
  /** Lit plusieurs phrases à la suite. */
  sayAll: (texts: string[], onLine?: (i: number) => void, onEnd?: () => void) => void;
  rate: number;
  setRate: (r: number) => void;
  /** Toujours true : la voix de Taïwan est enregistrée dans le site. */
  hasVoice: boolean | null;
};

const SpeechContext = createContext<SpeechApi | null>(null);
const RATE_KEY = "zhfr-rate";

/** Fichier audio enregistré (voix de Taïwan) pour ce texte, ou null. */
function audioUrl(text: string): string | null {
  const id = AUDIO[speakable(text).trim()];
  return id ? `/audio/zh/${id}.mp3` : null;
}

export function SpeechProvider({ children }: { children: React.ReactNode }) {
  const [voice, setVoice] = useState<SpeechSynthesisVoice | null>(null);
  const [rate, setRateState] = useState(0.8);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  // Chaque nouvelle lecture invalide la précédente.
  const runRef = useRef(0);

  useEffect(() => {
    try {
      const saved = Number(localStorage.getItem(RATE_KEY));
      if (saved) setRateState(saved);
    } catch {}
    // Voix de l'appareil : seulement en secours, pour un texte non enregistré.
    if (!("speechSynthesis" in window)) return;
    const pick = () => {
      const zh = speechSynthesis.getVoices().filter((v) => /^(zh|cmn)/i.test(v.lang) && !/HK|yue/i.test(v.lang));
      setVoice(zh.find((v) => /TW/i.test(v.lang)) || zh.find((v) => /CN/i.test(v.lang)) || zh[0] || null);
    };
    pick();
    speechSynthesis.addEventListener("voiceschanged", pick);
    return () => speechSynthesis.removeEventListener("voiceschanged", pick);
  }, []);

  const setRate = useCallback((r: number) => {
    setRateState(r);
    try {
      localStorage.setItem(RATE_KEY, String(r));
    } catch {}
  }, []);

  const stop = useCallback(() => {
    runRef.current++;
    audioRef.current?.pause();
    try {
      speechSynthesis.cancel();
    } catch {}
  }, []);

  /** Lit un texte puis appelle done() (même en cas d'erreur). */
  const playOne = useCallback(
    (text: string, run: number, done: () => void) => {
      const url = audioUrl(text);
      if (url) {
        const a = audioRef.current ?? (audioRef.current = new Audio());
        a.src = url;
        a.playbackRate = rate;
        a.onended = a.onerror = () => run === runRef.current && done();
        a.play().catch(() => run === runRef.current && done());
        return;
      }
      try {
        const u = new SpeechSynthesisUtterance(speakable(text));
        u.lang = voice?.lang ?? "zh-TW";
        if (voice) u.voice = voice;
        u.rate = rate;
        u.onend = u.onerror = () => run === runRef.current && done();
        speechSynthesis.speak(u);
      } catch {
        done();
      }
    },
    [voice, rate]
  );

  const say = useCallback(
    (text: string) => {
      stop();
      playOne(text, runRef.current, () => {});
    },
    [stop, playOne]
  );

  const sayAll = useCallback(
    (texts: string[], onLine?: (i: number) => void, onEnd?: () => void) => {
      stop();
      const run = runRef.current;
      const next = (i: number) => {
        if (run !== runRef.current) return;
        if (i >= texts.length) return onEnd?.();
        onLine?.(i);
        playOne(texts[i], run, () => next(i + 1));
      };
      next(0);
    },
    [stop, playOne]
  );

  // L'audio est intégré au site : une voix est toujours disponible.
  const hasVoice = true;
  const value = useMemo(() => ({ say, sayAll, rate, setRate, hasVoice }), [say, sayAll, rate, setRate]);
  return <SpeechContext.Provider value={value}>{children}</SpeechContext.Provider>;
}

export function useSpeech(): SpeechApi {
  const ctx = useContext(SpeechContext);
  if (!ctx) throw new Error("useSpeech doit être utilisé dans <SpeechProvider>");
  return ctx;
}

export function SpeakerIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M11 5 6 9H3v6h3l5 4z" />
      <path d="M15.5 8.5a5 5 0 0 1 0 7" />
      <path d="M18.5 5.5a9 9 0 0 1 0 13" />
    </svg>
  );
}

/** Bouton rond qui lit un texte chinois. */
export function SayButton({ text, className = "" }: { text: string; className?: string }) {
  const { say } = useSpeech();
  return (
    <button
      type="button"
      className={`say ${className}`}
      aria-label={`Écouter ${text}`}
      onClick={(e) => {
        e.stopPropagation();
        say(text);
      }}
    >
      <SpeakerIcon />
    </button>
  );
}

/** Message d'aide quand aucune voix chinoise n'est installée. */
export function NoVoiceBanner() {
  const { hasVoice } = useSpeech();
  if (hasVoice !== false) return null;
  return (
    <div id="novoice">
      <details className="wrap">
        <summary>Pas de voix chinoise sur cet appareil : comment l&apos;ajouter</summary>
        Sans voix chinoise, le son peut ne pas marcher. Pour en ajouter une : sur <b>Windows</b>, Paramètres → Heure et langue → Voix → ajouter « Chinois (Taïwan) ». Sur <b>Android</b>, Paramètres → Synthèse vocale → installer le chinois. Sur <b>iPhone</b>, Réglages → Accessibilité → Contenu énoncé → Voix → Chinois. Chrome et Edge en ont souvent une déjà.
      </details>
    </div>
  );
}
