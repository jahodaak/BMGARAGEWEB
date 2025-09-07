// components/ThemeToggle.tsx
"use client";
import { useTheme } from "next-themes";
import { useEffect, useState } from "react";

export default function ThemeToggle() {
    const { theme, setTheme, resolvedTheme } = useTheme();
    const [mounted, setMounted] = useState(false);
    useEffect(() => setMounted(true), []);
    if (!mounted) return null;
    const active = theme === "system" ? resolvedTheme : theme;

    return (
        <button
            aria-label="Přepnout téma"
            onClick={() => setTheme(active === "dark" ? "light" : "dark")}
            className="rounded-lg border border-black/10 dark:border-white/10 px-3 py-1 text-xs"
        >
            {active === "dark" ? "🌙 Dark" : "☀️ Light"}
        </button>
    );
}
