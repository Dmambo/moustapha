import type { Metadata, Viewport } from "next";
import Header from "@/components/Header";
import { NoVoiceBanner, SpeechProvider } from "@/components/Speech";
import "./globals.css";

export const metadata: Metadata = {
  title: { default: "Le chinois pas à pas", template: "%s · Le chinois pas à pas" },
  description:
    "Apprendre le chinois mandarin en français : 15 leçons de niveau débutant, prononciation, écriture, cartes mémoire et quiz, avec le son de chaque mot.",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        {/* eslint-disable-next-line @next/next/no-page-custom-font */}
        <link
          href="https://fonts.googleapis.com/css2?family=Fredoka:wght@500;600;700&family=Inter:wght@400;600;700&family=Noto+Sans+TC:wght@400;700;900&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
        <SpeechProvider>
          <Header />
          <NoVoiceBanner />
          <main>{children}</main>
        </SpeechProvider>
      </body>
    </html>
  );
}
