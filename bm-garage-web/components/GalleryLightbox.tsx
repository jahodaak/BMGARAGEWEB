// components/GalleryLightbox.tsx
"use client";
import Image from "next/image";
import { useEffect, useState } from "react";

export default function GalleryLightbox({
    images,
    emptyHint,
}: {
    images: string[];
    emptyHint?: string;
}) {
    const [open, setOpen] = useState(false);
    const [idx, setIdx] = useState(0);

    function openAt(i: number) {
        setIdx(i);
        setOpen(true);
    }
    function next() {
        setIdx((i) => (i + 1) % images.length);
    }
    function prev() {
        setIdx((i) => (i - 1 + images.length) % images.length);
    }

    // klávesy (Esc, šipky)
    useEffect(() => {
        if (!open) return;
        function onKey(e: KeyboardEvent) {
            if (e.key === "Escape") setOpen(false);
            if (e.key === "ArrowRight") next();
            if (e.key === "ArrowLeft") prev();
        }
        window.addEventListener("keydown", onKey);
        return () => window.removeEventListener("keydown", onKey);
    }, [open, images.length]);

    if (!images || images.length === 0) {
        return (
            <div className="rounded-2xl border border-black/10 dark:border-white/10 p-6 text-sm text-zinc-500">
                {emptyHint ?? "Zatím žádné fotky."}
            </div>
        );
    }

    return (
        <>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                {images.map((src, i) => (
                    <button
                        key={src}
                        onClick={() => openAt(i)}
                        className="group block overflow-hidden rounded-2xl border border-black/10 dark:border-white/10 bg-black/5 dark:bg-white/5"
                    >
                        <div className="relative aspect-[4/3]">
                            <Image
                                src={src}
                                alt={`Foto ${i + 1}`}
                                fill
                                className="object-cover transition-transform duration-300 group-hover:scale-105"
                                sizes="(min-width:1024px) 33vw, (min-width:768px) 50vw, 100vw"
                            />
                        </div>
                    </button>
                ))}
            </div>

            {open && (
                <div
                    className="fixed inset-0 z-[60] bg-black/70 backdrop-blur-sm flex items-center justify-center p-4"
                    onClick={() => setOpen(false)}
                    aria-modal
                    role="dialog"
                >
                    <div className="relative w-full max-w-5xl" onClick={(e) => e.stopPropagation()}>
                        <div className="relative aspect-[16/10] w-full">
                            <Image
                                src={images[idx]}
                                alt={`Foto ${idx + 1}`}
                                fill
                                className="rounded-2xl object-contain bg-black/40"
                                sizes="100vw"
                                priority
                            />
                        </div>

                        {/* ovládání */}
                        <button
                            onClick={() => setOpen(false)}
                            className="absolute -top-3 -right-3 h-9 w-9 rounded-full bg-white text-zinc-900 font-bold shadow"
                            aria-label="Zavřít"
                        >
                            ✕
                        </button>
                        <button
                            onClick={prev}
                            className="absolute left-0 top-1/2 -translate-y-1/2 px-3 py-2 rounded-r-xl bg-white/80 text-zinc-900 hover:bg-white"
                            aria-label="Předchozí"
                        >
                            ‹
                        </button>
                        <button
                            onClick={next}
                            className="absolute right-0 top-1/2 -translate-y-1/2 px-3 py-2 rounded-l-xl bg-white/80 text-zinc-900 hover:bg-white"
                            aria-label="Další"
                        >
                            ›
                        </button>
                    </div>
                </div>
            )}
        </>
    );
}
