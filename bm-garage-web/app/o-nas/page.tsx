// app/o-nas/page.tsx
import Image from "next/image";

export default function AboutPage() {
    return (
        <section className="mx-auto max-w-6xl px-4 py-12">
            <h1 className="text-3xl font-bold">O nás</h1>

            <div className="mt-6 grid md:grid-cols-2 gap-8 items-start">
                <div className="prose prose-invert max-w-none">
                    <p>
                        Jsme rodinný autoservis – poctivá práce, férové jednání a jasná komunikace.
                        Milujeme auta a dáváme si záležet na každém detailu.
                    </p>
                    <ul>
                        <li>Více než X let praxe</li>
                        <li>Transparentní kalkulace předem</li>
                        <li>Reálné fotky a průběžné info ze zakázky</li>
                    </ul>
                </div>

                {/* Obrázek týmu / dílny */}
                <div className="relative">
                    <div className="relative aspect-[4/3] w-full">
                        <Image
                            src="/o-nas/tym.jpg"        // ← soubor v /public/o-nas/
                            alt="BM Garage – náš tým"
                            fill
                            priority
                            className="rounded-2xl object-cover border border-black/10 dark:border-white/10"
                            sizes="(min-width:1024px) 36rem, 100vw"
                        />
                    </div>
                </div>
            </div>
        </section>
    );
}
