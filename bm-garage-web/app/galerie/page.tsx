// app/galerie/page.tsx
import Image from "next/image";
import fs from "fs";
import path from "path";

export const metadata = {
    title: "Galerie | BM Garage",
    description: "Reálné fotky z dílny a hotových zakázek.",
};

// Načte všechny soubory s názvem 01, 02, ... z public/galerie a seřadí je číselně
function getNumberedPhotos(): string[] {
    const dir = path.join(process.cwd(), "public", "galerie");
    try {
        const files = fs.readdirSync(dir);

        return files
            .map((f) => {
                const m = f.match(/^(\d+)\.(jpe?g|png|webp|avif)$/i);
                return m ? { n: parseInt(m[1], 10), file: f } : null;
            })
            .filter((x): x is { n: number; file: string } => !!x)
            .sort((a, b) => a.n - b.n)
            .map((x) => `/galerie/${x.file}`);
    } catch {
        return [];
    }
}

export default function GalleryPage() {
    const photos = getNumberedPhotos();

    return (
        <section className="mx-auto max-w-7xl px-4 py-12">
            <h1 className="text-3xl font-bold">Galerie</h1>
            <p className="mt-2 text-zinc-600 dark:text-zinc-400">
                Reálné fotky z dílny a hotových zakázek.
            </p>

            <div className="mt-8 grid grid-cols-2 md:grid-cols-3 gap-4">
                {photos.length === 0 && (
                    <div className="col-span-full text-zinc-500">
                        Zatím tu nic není. Nahraj fotky do <code>/public/galerie</code> jako <code>01.jpg</code>, <code>02.jpg</code>… (podporováno: jpg, jpeg, png, webp, avif).
                    </div>
                )}

                {photos.map((src, i) => (
                    <a
                        key={src}
                        href={src}
                        target="_blank"
                        rel="noreferrer"
                        className="group block overflow-hidden rounded-2xl border border-black/10 dark:border-white/10 bg-black/5 dark:bg-white/5"
                    >
                        <div className="relative aspect-[4/3]">
                            <Image
                                src={src}
                                alt={`BM Garage – foto ${i + 1}`}
                                fill
                                className="object-cover transition-transform duration-300 group-hover:scale-105"
                                sizes="(min-width:1024px) 33vw, (min-width:768px) 50vw, 100vw"
                                priority={i < 3}
                            />
                        </div>
                    </a>
                ))}
            </div>
        </section>
    );
}
