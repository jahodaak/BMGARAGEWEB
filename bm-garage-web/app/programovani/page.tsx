// app/programovani/page.tsx
import GalleryLightbox from "../../components/GalleryLightbox";
import BrandAccordion from "../../components/BrandAccordion";
import fs from "fs";
import path from "path";

export const metadata = {
    title: "Programování | BM Garage",
    description: "Kódování, programování řídicích jednotek a funkční úpravy pro běžné značky aut.",
};

// fotky z public/programovani – stačí nahrát 01.jpg, 02.webp, atd.
function getPhotos(): string[] {
    const dir = path.join(process.cwd(), "public", "programovani");
    try {
        return fs
            .readdirSync(dir)
            .filter((f) => /\.(jpe?g|png|webp|avif)$/i.test(f))
            .sort() // 01, 02, ...
            .map((f) => `/programovani/${f}`);
    } catch {
        return [];
    }
}

export default function ProgramovaniPage() {
    const photos = getPhotos();

    // hlavní značky + co často děláme (příklad – uprav dle sebe)
    const brands = [
        {
            name: "Škoda / VW / Audi / Seat (VAG)",
            features: [
                "Aktivace skrytých funkcí (Cornering, Lap Timer, Needle Sweep)",
                "Kódování denního svícení (DRL), Coming/Leaving Home",
                "Změna chování start-stop, akustická signalizace zamknutí",
                "Adaptace tempomatu ACC, Lane Assist (dle výbavy)",
                "Přizpůsobení servisu oleje / intervalů",
            ],
            notes: [
                "Často chtěné: vypnutí trvalého Start-Stop, DRL i se zadními světly.",
            ],
        },
        {
            name: "BMW",
            features: [
                "Kódování komfortních funkcí (zrcátka, denní svícení, videa za jízdy – dle právních možností)",
                "Nastavení výbavy přes VO/FA, reset servisních adaptací",
                "Aktualizace map / HU, regionální nastavení",
            ],
            notes: ["Často chtěné: zrcátka při zamknutí, animace Welcome Light."],
        },
        {
            name: "Mercedes-Benz",
            features: [
                "Kódování komfortních funkcí a asistentů (dle jednotek a výbavy)",
                "Přizpůsobení servisních intervalů ASSYST",
            ],
            notes: ["Často chtěné: denní svícení s tlumeným zadkem, komfortní zavírání."],
        },
        {
            name: "Ford",
            features: [
                "Konfigurace modulů (AsBuilt), komfortní funkce",
                "Kalibrace TPMS, adaptace baterie po výměně",
            ],
            notes: ["Často chtěné: do-kódování mlhovek jako Cornering, zamykací pípnutí."],
        },
        {
            name: "Peugeot / Citroën (PSA)",
            features: [
                "Aktivace komfortních funkcí přes BSI/ECU (dle HW)",
                "Servisní reset, párování snímačů",
            ],
            notes: ["Často chtěné: DRL chování a komfortní směrovky."],
        },
        {
            name: "Renault / Dacia",
            features: [
                "Kódování komfortních prvků, reset servisních intervalů",
                "Adaptace po výměně komponent (dle modelu)",
            ],
            notes: ["Často chtěné: Coming/Leaving Home, automatické zamykání."],
        },
        {
            name: "Toyota",
            features: [
                "Nastavení komfortních funkcí, servisní reset",
                "TPMS přepárování, regionální nastavení multimédií",
            ],
            notes: ["Často chtěné: uzamčení při rozjezdu, DRL konfigurace."],
        },
    ];

    return (
        <section className="mx-auto max-w-7xl px-4 py-12">
            <h1 className="text-3xl font-bold">Programování</h1>
            <p className="mt-2 text-zinc-600 dark:text-zinc-400">
                Kódování komfortních funkcí, adaptace a nastavení řídicích jednotek – bezpečně a s rozumem ke konkrétnímu modelu.
            </p>

            {/* Galerie s lightboxem */}
            <div className="mt-8">
                <h2 className="text-xl font-semibold mb-3">Galerie (programování)</h2>
                <GalleryLightbox images={photos} emptyHint="Nahraj fotky do /public/programovani jako 01.jpg, 02.jpg …" />
            </div>

            {/* Značky a co umíme naprogramovat */}
            <div className="mt-12">
                <h2 className="text-xl font-semibold mb-3">Značky a možnosti kódování</h2>
                <BrandAccordion items={brands} />
            </div>
        </section>
    );
}
