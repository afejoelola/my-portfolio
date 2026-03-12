// app/layout.tsx
import { ThemeProvider } from "./context/ThemeContext";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata = {
  title: "JoelAFE - Portfolio",
  description: "Building awesome stuff with code",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode; // ← Add this type
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={inter.className}>
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}
