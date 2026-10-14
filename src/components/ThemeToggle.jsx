
import React from "react";
import { Sun, Moon } from "lucide-react";
import { useTheme } from "../context/ThemeContext";

const ThemeToggle = () => {
  const { theme, toggleTheme } = useTheme();

  const isDark = theme === "dark";

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
      title={isDark ? "Switch to light mode" : "Switch to dark mode"}
      aria-pressed={isDark}
      className="
        inline-flex h-10 w-10 items-center justify-center
        rounded-full border
        transition-all duration-300
        hover:scale-105
        focus-visible:outline-none
        focus-visible:ring-2
        focus-visible:ring-[var(--accent)]
      "
      style={{
        backgroundColor: "var(--bg-card)",
        color: "var(--text-primary)",
        borderColor: "var(--border-color)",
      }}
    >
      {isDark ? (
        <Sun
          size={20}
          strokeWidth={1.8}
          className="text-[var(--accent)]"
        />
      ) : (
        <Moon size={20} strokeWidth={1.8} />
      )}
    </button>
  );
};

export default ThemeToggle;
