// app/page.tsx
import Link from "next/link";
import Image from "next/image";

export default function HomePage() {
    return (
        <section className="mx-auto max-w-7xl px-4">
            {/* HERO */}
            <div className="grid lg:grid-cols-2 gap-10 items-center py-16">
                {/* Text vlevo */}
                <div>
                    <h1 className="text-4xl md:text-5xl font-bold leading-tight">
                        Autoservis, kde se práce dělá poctivě.
                    </h1>
                    <p className="mt-4 text-zinc-600 dark:text-zinc-400">
                        Diagnostika, mechanika, klima, pneuservis a víc. Rychle, transparentně a za fér cenu.
                    </p>
                    <div className="mt-8 flex gap-3">
                        <Link href="/rezervace" className="px-5 py-3 rounded-xl bg-black text-white dark:bg-white dark:text-zinc-900 font-semibold">
                            Objednat termín
                        </Link>
                        <Link href="/sluzby" className="px-5 py-3 rounded-xl border border-black/10 dark:border-white/10">
                            Zobrazit služby
                        </Link>
                    </div>
                </div>

                {/* Velký obrázek vpravo */}
                <div className="relative">
                    <div className="relative aspect-[16/10] w-full">
                        <Image
                            src="/hero/uvod.jpg"   // soubor dej do public/hero/uvod.jpg
                            alt="BM Garage – dílna"
                            fill
                            priority
                            className="rounded-2xl object-cover border border-black/10 dark:border-white/10"
                            sizes="(min-width:1024px) 42rem, (min-width:768px) 90vw, 100vw"
                        />
                    </div>
                </div>
            </div>

            {/* Tři karty */}
            <div className="grid md:grid-cols-3 gap-6">
                {[
                    { title: "Diagnostika", desc: "VAG, BMW, univerzál – čtení/mazání chyb, live data, adaptace." },
                    { title: "Mechanické opravy", desc: "Brzdy, rozvody, spojky, oleje, tlumiče, výfuky, motory, převodovky." },
                    { title: "Pneuservis", desc: "Přezutí, vyvážení, opravy defektů, sezónní uskladnění." },
                ].map((c) => (
                    <div key={c.title} className="p-6 rounded-2xl border border-black/10 dark:border-white/10 bg-black/5 dark:bg-white/5">
                        <h3 className="font-semibold text-lg">{c.title}</h3>
                        <p className="text-zinc-600 dark:text-zinc-400 text-sm mt-1">{c.desc}</p>
                    </div>
                ))}
            </div>
        </section>
    );
}
