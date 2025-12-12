"use client";

import { Moon, Sun } from "lucide-react";
import { useTheme } from "@/context/ThemeContext";

export default function ThemeToggle() {
    const { theme, toggleTheme } = useTheme();

    return (
        <button
            onClick={toggleTheme}
            className="theme-toggle"
            aria-label="Toggle theme"
            style={{
                background: "none",
                border: "none",
                cursor: "pointer",
                color: "var(--foreground)",
                padding: "0.5rem",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
            }}
        >
            {theme === "light" ? <Moon size={24} /> : <Sun size={24} />}
        </button>
    );
}
