"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import ThemeToggle from "./ThemeToggle";
import Image from "next/image"; // ⬅︎ přidané

function NavLink({ href, children }: { href: string; children: React.ReactNode }) {
    const pathname = usePathname();
    const active = href === "/" ? pathname === "/" : pathname?.startsWith(href || "");
    return (
        <Link
            href={href}
            className={`relative px-3 py-2 rounded-xl transition hover:bg-zinc-900/5 dark:hover:bg-white/5
      ${active ? "text-zinc-900 dark:text-zinc-100" : "text-zinc-600 dark:text-zinc-400"}`}
        >
            <span>{children}</span>
            {active && <span className="pointer-events-none absolute inset-x-2 -bottom-1 h-0.5 rounded bg-zinc-900/70 dark:bg-zinc-100/70" />}
        </Link>
    );
}

export default function SiteHeader() {
    const pathname = usePathname();
    const [open, setOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => setOpen(false), [pathname]);
    useEffect(() => {
        const onScroll = () => setScrolled(window.scrollY > 6);
        onScroll();
        window.addEventListener("scroll", onScroll, { passive: true });
        return () => window.removeEventListener("scroll", onScroll);
    }, []);

    return (
        <header
            className={[
                "bg-zinc-50/80 dark:bg-zinc-950/80 backdrop-blur-md",
                "border-b transition-shadow",
                scrolled ? "shadow-md ring-1 ring-black/5 dark:ring-white/10 border-transparent" : "border-zinc-200/60 dark:border-zinc-800",
            ].join(" ")}
        >
            <div className="mx-auto max-w-7xl px-4">
                <div className="flex h-16 items-center gap-3">
                    <Link href="/" className="flex items-center gap-3">

                       
                        <div className="relative">
                            <div className="relative aspect-video w-full">
                                <Image
                                    src="/hero/bm-garage-hero.jpg"      // ← sem dej svou cestu/název
                                    alt="BM Garage – dílna"
                                    fill
                                    priority
                                    className="rounded-2xl border border-black/10 dark:border-white/10 object-cover"
                                    sizes="(min-width:1025px) 48rem, 100vw"
                                />
                            </div>
                        </div>

                        {/* ⬇︎ Tady je logo */}
                        <Image
                            src="/logo-bm-garage.png"
                            alt="BM Garage"
                            width={590}
                            height={590}
                            priority
                            className="h-9 w-9 rounded-full object-contain ring-1 ring-black/10 dark:ring-white/10"
                        />
                        <span className="font-semibold tracking-wide">BM GARAGE</span>
                    </Link>

                    {/* …zbytek kódu zůstává beze změny */}
                    <nav className="ml-auto hidden md:flex items-center gap-1">
                        <NavLink href="/sluzby">Služby</NavLink>
                        <NavLink href="/cenik">Ceník</NavLink>
                        <NavLink href="/galerie">Galerie</NavLink>
                        <NavLink href="/o-nas">O nás</NavLink>
                        <NavLink href="/faq">FAQ</NavLink>                  
                        <NavLink href="/rezervace">Rezervace</NavLink>
                        <NavLink href="/kontakt">Kontakt</NavLink>
                        <NavLink href="/programovani">programovani auta</NavLink>
                        <div className="mx-2 h-6 w-px bg-zinc-200 dark:bg-zinc-800" />
                        <ThemeToggle />
                        <Link
                            href="/rezervace"
                            className="ml-2 hidden lg:inline-flex items-center rounded-xl bg-zinc-900 text-white dark:bg-white dark:text-zinc-900 px-4 py-2 font-medium shadow hover:shadow-md focus:outline-none focus:ring-2 focus:ring-zinc-900/20 dark:focus:ring-white/20"
                        >
                            Objednat
                        </Link>
                    </nav>

                    <button
                        onClick={() => setOpen(!open)}
                        className="ml-auto md:hidden inline-flex h-9 w-9 items-center justify-center rounded-xl border border-black/10 dark:border-white/10 hover:bg-black/5 dark:hover:bg-white/5"
                        aria-label="Menu"
                    >
                        <svg width="20" height="20" viewBox="0 0 24 24" className="stroke-current">
                            <path d="M4 7h16M4 12h16M4 17h16" strokeWidth="2" strokeLinecap="round" fill="none" />
                        </svg>
                    </button>
                </div>
            </div>

            {open && (
                <div className="md:hidden border-t border-zinc-200 dark:border-zinc-800 bg-zinc-50/95 dark:bg-zinc-950/95 backdrop-blur-md">
                    <div className="mx-auto max-w-7xl px-4 py-3 flex flex-col gap-1">
                        <NavLink href="/sluzby">Služby</NavLink>
                        <NavLink href="/cenik">Ceník</NavLink>
                        <NavLink href="/galerie">Galerie</NavLink>
                        <NavLink href="/o-nas">O nás</NavLink>
                        <NavLink href="/faq">FAQ</NavLink>
                        <NavLink href="/rezervace">Rezervace</NavLink>
                        <NavLink href="/kontakt">Kontakt</NavLink>
                        <NavLink href="/programovani">programovani auta</NavLink>
                        <div className="flex items-center justify-between pt-2">
                            <ThemeToggle />
                            <Link href="/rezervace" className="rounded-xl bg-zinc-900 text-white dark:bg-white dark:text-zinc-900 px-4 py-2 font-medium">
                                Objednat
                            </Link>
                        </div>
                    </div>
                </div>
            )}
        </header>
    );
}
