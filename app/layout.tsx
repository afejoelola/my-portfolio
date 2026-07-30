// app/layout.tsx
import { ThemeProvider } from "./context/ThemeContext";
import { Fraunces, JetBrains_Mono, Instrument_Sans } from "next/font/google";
import "./globals.css";

// Display font — used for headlines. Fraunces has real character:
// high-contrast, slightly wonky serifs, a soft-serif "optical size" axis.
const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-display",
  style: ["normal", "italic"],
  weight: ["400", "500", "600"],
});

// Technical accent — labels, tags, stat numbers, nav. Nods to the
// engineering background without leaning on a "hacker" cliché.
const mono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  weight: ["400", "500"],
});

// Body / UI text — clean and legible, but not the Inter/Roboto default.
const instrument = Instrument_Sans({
  subsets: ["latin"],
  variable: "--font-body",
  weight: ["400", "500", "600"],
});

export const metadata = {
  title: "Joel Afe — Full-Stack Developer",
  description:
    "Full-stack developer building production SaaS for the Nigerian market — property management, freelance marketplaces, and fintech tools.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${fraunces.variable} ${mono.variable} ${instrument.variable}`}
    >
      <body>
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}
