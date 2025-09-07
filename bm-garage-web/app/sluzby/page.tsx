// app/sluzby/page.tsx
export default function ServicesPage() {
    const sections = [
        {
            title: "Diagnostika a elektronika",
            items: [
                "Čtení/mazání chybových kódů (VCDS, OBD-II, BMW ISTA apod.)",
                "Živá data, základní měření, adaptace a reset servisních intervalů",
                "Kódování a základní programování modulů (podle možností modelu)",
                "Startovací a nabíjecí soustava – baterie, alternátor, startér",
            ],
        },
        {
            title: "Mechanické opravy",
            items: [
                "Brzdy (kotouče, destičky, třmeny, kapalina)",
                "Rozvody (řemen/řetěz), vodní pumpy, těsnění",
                "Spojky, dvouhmotové setrvačníky, manuální i automatické převodovky",
                "Tlumiče, pružiny, čepy, ramena, geometrie – doporučení a zajištění",
                "Výfukové systémy, DPF/FAP (diagnostika, čištění)",
            ],
        },
        {
            title: "Pneuservis a podvozek",
            items: [
                "Přezutí osobní/SUV/VAN, oprava defektů, vyvážení",
                "Sezónní uskladnění kol (na dotaz)",
                "Kontrola a nastavení geometrie (zajišťujeme)",
            ],
        },
        {
            title: "Klimatizace",
            items: ["Plnění a servis R134a / R1234yf", "Tlaková zkouška, vakuování, UV barvivo, hledání úniků", "Dezinfekce výparníku (ozón/chemie)"],
        },
        {
            title: "Motor a palivový systém",
            items: ["Výměny olejů a filtrů, čištění sání, EGR, klapky", "Turbo – diagnostika, výměna, repas (zajišťujeme)", "Vstřikování (benzín/diesel) – test/výměna/kalibrace (zajišťujeme)"],
        },
        {
            title: "Elektrika a komfort",
            items: ["Start-stop, dobíjení, elektrické svazky, pojistky", "Okna, zámky, centrální zamykání, komfortní moduly", "Montáž doplňků: tažné, senzory, autorádia"],
        },
        {
            title: "Další služby",
            items: ["Příprava na STK/ME + zajištění", "Originál i kvalitní aftermarket díly", "Individuální projekty a úpravy po domluvě"],
        },
    ];

    return (
        <section className="mx-auto max-w-6xl px-4 py-12">
            <h1 className="text-3xl font-bold">Služby</h1>
            <p className="text-zinc-600 dark:text-zinc-400 mt-2">Opravíme prakticky vše – níže jsou hlavní oblasti. Pokud tu něco nevidíš, ozvi se.</p>
            <div className="mt-8 grid md:grid-cols-2 gap-6">
                {sections.map((s) => (
                    <div key={s.title} className="p-6 rounded-2xl border border-black/10 dark:border-white/10 bg-black/5 dark:bg-white/5">
                        <h2 className="font-semibold mb-3">{s.title}</h2>
                        <ul className="list-disc list-inside text-sm text-zinc-700 dark:text-zinc-300 space-y-1">
                            {s.items.map((i) => (
                                <li key={i}>{i}</li>
                            ))}
                        </ul>
                        {/* IMG_PLACEHOLDER: /public/sluzby/[slug].jpg */}
                    </div>
                ))}
            </div>
        </section>
    );
}
