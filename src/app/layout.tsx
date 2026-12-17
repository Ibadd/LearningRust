import type { Metadata } from "next";
import {
  JetBrains_Mono,
  Plus_Jakarta_Sans,
  Space_Grotesk,
} from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import { MotionProvider } from "@/components/providers/MotionProvider";
import {
  DEFAULT_LANG,
  getActiveLessons,
  getCourse,
} from "@/content/registry";
import { THEME_STORAGE_KEY } from "@/lib/storage";
import "./globals.css";

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-plus-jakarta",
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "RustForge — Portal Belajar Rust Interaktif",
    template: "%s | RustForge",
  },
  description:
    "Portal belajar bahasa pemrograman Rust pribadi dengan roadmap visual, code walkthrough animatif, mini-kuis, dan cheat sheet cepat-cari.",
};

const THEME_INIT_SCRIPT = `(function(){try{var t=localStorage.getItem(${JSON.stringify(THEME_STORAGE_KEY)});var root=document.documentElement;if(t==="light"){root.classList.remove("dark");root.style.colorScheme="light";}else{root.classList.add("dark");root.style.colorScheme="dark";}}catch(_){}})();`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const defaultCourse = getCourse(DEFAULT_LANG);
  const totalActiveLessons = defaultCourse
    ? getActiveLessons(defaultCourse).length
    : 0;

  return (
    <html
      lang="id"
      className={`dark ${plusJakarta.variable} ${spaceGrotesk.variable} ${jetbrainsMono.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_INIT_SCRIPT }} />
      </head>
      <body className="bg-ember-grid flex min-h-screen flex-col antialiased">
        <MotionProvider>
          <Navbar
            totalActiveLessons={totalActiveLessons}
            defaultLang={DEFAULT_LANG}
          />
          <main className="flex-1">{children}</main>
          <Footer />
        </MotionProvider>
        <Analytics />
      </body>
    </html>
  );
}
