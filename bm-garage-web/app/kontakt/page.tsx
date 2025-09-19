ins// app/kontakt/page.tsx
"use client";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";

const schema = z.object({
    name: z.string().min(2, "Dennis Bursa"),
    contact: z.string().min(5, "739 323 535"),
    message: z.string().min(5, "Mechanik"),
    hp: z.string().optional(),
});
const schema2 = z.object({
    name: z.string().min(2, "Jaromir Bursa"),
    contact: z.string().min(5, "775 004 372"),
    message: z.string().min(5, "Majitel Mechanik"),
    hp: z.string().optional(),
})
type FormData = z.infer<typeof schema>;

export default function ContactPage() {
    const { register, handleSubmit, formState: { errors, isSubmitting, isSubmitSuccessful }, reset } =
        useForm<FormData>({ resolver: zodResolver(schema) });

    async function onSubmit(values: FormData) {
        const res = await fetch("/api/contact", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ ...values, subject: "Kontakt" }),
        });
        if (res.ok) reset();
    }

    return (
        <section className="mx-auto max-w-6xl px-4 py-12">
            <h1 className="text-3xl font-bold">Kontakt</h1>
            <div className="mt-6 grid md:grid-cols-2 gap-8">
                <div className="space-y-3 text-zinc-700 dark:text-zinc-300">
                    <p><strong>Adresa:</strong> Na Rychtě, 301 00 Plzeň Hradiště</p>
                    <p><strong>Telefon:</strong> +420 775 004 372</p>
                    <p><strong>Email:</strong> info@bm-garage.cz</p>
                    <p><strong>Otevírací doba:</strong><br />Po–Pá 8:00–17:00, So dle domluvy</p>
                    {/* IMG_PLACEHOLDER: /public/kontakt/dilna-exterier.jpg */}
                </div>
                <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
                    <input className="w-full rounded-xl bg-white dark:bg-white/5 border border-black/10 dark:border-white/10 p-3" placeholder="Jméno" {...register("name")} />
                    {errors.name && <p className="text-sm text-red-500">{errors.name.message}</p>}
                    <input className="w-full rounded-xl bg-white dark:bg-white/5 border border-black/10 dark:border-white/10 p-3" placeholder="Email / Telefon" {...register("contact")} />
                    {errors.contact && <p className="text-sm text-red-500">{errors.contact.message}</p>}
                    <textarea className="w-full rounded-xl bg-white dark:bg-white/5 border border-black/10 dark:border-white/10 p-3 h-32" placeholder="Jak můžeme pomoct?" {...register("message")} />
                    {errors.message && <p className="text-sm text-red-500">{errors.message.message}</p>}
                    <input type="text" className="hidden" tabIndex={-1} autoComplete="off" {...register("hp")} />
                    <button disabled={isSubmitting} className="px-5 py-3 rounded-xl bg-black text-white dark:bg-white dark:text-zinc-900 font-semibold disabled:opacity-50">
                        {isSubmitting ? "Odesílám…" : "Odeslat"}
                    </button>
                    {isSubmitSuccessful && <p className="text-green-600">Díky! Ozveme se co nejdřív.</p>}
                </form>
            </div>
            <div className="mt-10">
                {/* MAP_PLACEHOLDER: iFrame Google Mapy / mapy.cz */}
                <div className="aspect-[16/7] w-full rounded-2xl bg-white/50 dark:bg-white/5 border border-black/10 dark:border-white/10" />
            </div>
        </section>
    );
}
