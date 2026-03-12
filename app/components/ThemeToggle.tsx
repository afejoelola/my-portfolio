// components/ThemeToggle.tsx
"use client";

import { useTheme } from "../context/ThemeContext";
import { Moon, Sun } from "lucide-react";
import { useEffect, useState } from "react";

export default function ThemeToggle() {
  const { theme, toggleTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => setMounted(true), []);

  if (!mounted) return null;

  return (
    <button
      onClick={toggleTheme}
      className="theme-toggle"
      aria-label={`Switch to ${theme === "light" ? "dark" : "light"} mode`}
    >
      <div className={`toggle-track ${theme}`}>
        <Sun size={18} className={`sun ${theme === "dark" ? "hidden" : ""}`} />
        <Moon
          size={18}
          className={`moon ${theme === "light" ? "hidden" : ""}`}
        />
        <div className={`toggle-thumb ${theme}`} />
      </div>
    </button>
  );
}
