// app/rezervace/page.tsx
"use client";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";

const schemaR = z.object({
    name: z.string().min(2),
    contact: z.string().min(5),
    car: z.string().min(2),
    message: z.string().min(5),
    hp: z.string().optional(),
});
type RData = z.infer<typeof schemaR>;

export default function BookingPage() {
    const { register, handleSubmit, formState: { isSubmitting, isSubmitSuccessful }, reset } =
        useForm<RData>({ resolver: zodResolver(schemaR) });

    async function onSubmit(values: RData) {
        const res = await fetch("/api/contact", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ ...values, subject: "Rezervace" }),
        });
        if (res.ok) reset();
    }

    return (
        <section className="mx-auto max-w-6xl px-4 py-12">
            <h1 className="text-3xl font-bold">Rezervace termínu</h1>
            <p className="text-zinc-600 dark:text-zinc-400 mt-2">Zanech kontakt a popiš problém – ozveme se s potvrzením termínu.</p>
            <form onSubmit={handleSubmit(onSubmit)} className="mt-6 grid md:grid-cols-2 gap-4">
                <input className="w-full rounded-xl bg-white dark:bg-white/5 border border-black/10 dark:border-white/10 p-3" placeholder="Jméno" {...register("name")} />
                <input className="w-full rounded-xl bg-white dark:bg-white/5 border border-black/10 dark:border-white/10 p-3" placeholder="Telefon / Email" {...register("contact")} />
                <input className="md:col-span-2 rounded-xl bg-white dark:bg-white/5 border border-black/10 dark:border-white/10 p-3" placeholder="Značka a model (např. BMW E92)" {...register("car")} />
                <textarea className="md:col-span-2 rounded-xl bg-white dark:bg-white/5 border border-black/10 dark:border-white/10 p-3 h-32" placeholder="Popiš závadu nebo požadovanou službu" {...register("message")} />
                <input type="text" className="hidden" tabIndex={-1} autoComplete="off" {...register("hp")} />
                <button disabled={isSubmitting} className="md:col-span-2 px-5 py-3 rounded-xl bg-black text-white dark:bg-white dark:text-zinc-900 font-semibold disabled:opacity-50">
                    {isSubmitting ? "Odesílám…" : "Odeslat"}
                </button>
                {isSubmitSuccessful && <p className="md:col-span-2 text-green-600">Díky! Ozveme se co nejdřív.</p>}
            </form>
        </section>
    );
}
