// components/BrandAccordion.tsx
"use client";
import { useState } from "react";

type Brand = {
    name: string;
    features: string[];
    notes?: string[];
};

export default function BrandAccordion({ items }: { items: Brand[] }) {
    const [openIndex, setOpenIndex] = useState<number | null>(null);

    return (
        <div className="divide-y divide-black/10 dark:divide-white/10 rounded-2xl border border-black/10 dark:border-white/10 overflow-hidden">
            {items.map((b, i) => {
                const open = openIndex === i;
                return (
                    <div key={b.name} className="bg-black/5 dark:bg-white/5">
                        <button
                            onClick={() => setOpenIndex(open ? null : i)}
                            className="w-full flex items-center gap-3 px-4 py-3 text-left hover:bg-black/5 dark:hover:bg-white/5"
                            aria-expanded={open}
                        >
                            <span className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-emerald-500 text-white text-xs">
                                ✓
                            </span>
                            <span className="font-medium">{b.name}</span>
                            <span className="ml-auto text-sm text-zinc-500">{open ? "Skrýt" : "Zobrazit"}</span>
                        </button>

                        {open && (
                            <div className="px-6 pb-5 pt-1 text-sm text-zinc-700 dark:text-zinc-300">
                                <ul className="list-disc ml-5 space-y-1">
                                    {b.features.map((f) => (
                                        <li key={f}>{f}</li>
                                    ))}
                                </ul>
                                {b.notes && b.notes.length > 0 && (
                                    <p className="mt-3 text-zinc-500">
                                        <strong className="text-zinc-400">Tip:</strong> {b.notes.join(" ")}
                                    </p>
                                )}
                            </div>
                        )}
                    </div>
                );
            })}
        </div>
    );
}
