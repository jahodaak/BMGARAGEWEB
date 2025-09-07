"use client";
import Link from "next/link";
import { useEffect, useState } from "react";

type Props = {
    text?: string;
    href?: string;
    days?: number;           // jak dlouho zůstat skrytý po zavření
    storageKey?: string;     // klíč v localStorage
};

export default function PromoBanner({
    text = "Sezóna pneuservisu: přezutí –10 % do 31.10.",
    href = "/rezervace",
    days = 7,
    storageKey = "bm-promo-dismissed",
}: Props) {
    const [open, setOpen] = useState(false);

    useEffect(() => {
        try {
            const raw = localStorage.getItem(storageKey);
            if (!raw) return setOpen(true);
            const until = new Date(raw).getTime();
            setOpen(Date.now() > until); // po expiraci znovu ukázat
        } catch {
            setOpen(true);
        }
    }, [storageKey]);

    function dismiss() {
        try {
            const until = new Date(Date.now() + days * 24 * 60 * 60 * 1000).toISOString();
            localStorage.setItem(storageKey, until);
        } catch { }
        setOpen(false);
    }

    if (!open) return null;

    return (
        <div className="bg-amber-500 text-zinc-900 dark:bg-amber-400">
            <div className="mx-auto max-w-7xl px-4 py-2 flex items-center gap-3 text-sm">
                <span className="font-medium">🔥 {text}</span>
                <Link
                    href={href}
                    className="ml-auto inline-flex items-center rounded-lg bg-zinc-900 text-white dark:bg-zinc-950 px-3 py-1.5 text-xs font-semibold hover:opacity-90"
                >
                    Objednat
                </Link>
                <button
                    onClick={dismiss}
                    className="h-7 w-7 inline-flex items-center justify-center rounded-lg bg-black/10 hover:bg-black/20"
                    aria-label="Zavřít banner"
                >
                    ✕
                </button>
            </div>
        </div>
    );
}
