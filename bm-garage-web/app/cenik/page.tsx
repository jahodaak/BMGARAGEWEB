// app/cenik/page.tsx
export default function PricingPage() {
    const items = [
        { name: "Hodinová sazba mechanické práce", price: "od 690 Kč / hod" },
        { name: "Diagnostika (základ)", price: "od 490 Kč" },
        { name: "Plnění klimatizace", price: "dle typu chladiva" },
        { name: "Přezutí + vyvážení (4 ks)", price: "od 800 Kč" },
    ];
    return (
        <section className="mx-auto max-w-6xl px-4 py-12">
            <h1 className="text-3xl font-bold">Ceník</h1>
            <p className="text-zinc-600 dark:text-zinc-400 mt-2">Orientační ceny – přesnou kalkulaci potvrdíme před zahájením práce.</p>
            <div className="mt-8 divide-y divide-black/10 dark:divide-white/10 rounded-2xl border border-black/10 dark:border-white/10">
                {items.map((i) => (
                    <div key={i.name} className="flex items-center justify-between p-4">
                        <span>{i.name}</span>
                        <span className="text-zinc-600 dark:text-zinc-400">{i.price}</span>
                    </div>
                ))}
            </div>
        </section>
    );
}
