// app/faq/page.tsx
export default function FaqPage() {
    const faqs = [
        { q: "Jak rychle mě vezmete?", a: "Většinu běžných oprav zvládneme do 24–48 h podle vytížení a dostupnosti dílů." },
        { q: "Můžu si přinést vlastní díly?", a: "Ano, po domluvě. Záruka se pak vztahuje jen na práci." },
        { q: "Berete karty?", a: "Ano, karta i hotovost." },
    ];
    return (
        <section className="mx-auto max-w-6xl px-4 py-12">
            <h1 className="text-3xl font-bold">Časté dotazy</h1>
            <div className="mt-6 space-y-4">
                {faqs.map((f) => (
                    <details key={f.q} className="rounded-2xl border border-black/10 dark:border-white/10 bg-black/5 dark:bg-white/5 p-4">
                        <summary className="cursor-pointer font-medium">{f.q}</summary>
                        <p className="text-zinc-600 dark:text-zinc-400 mt-2">{f.a}</p>
                    </details>
                ))}
            </div>
        </section>
    );
}
