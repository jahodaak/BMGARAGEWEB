// app/api/contact/route.ts
import type { NextRequest } from "next/server";
import nodemailer from "nodemailer";

export async function POST(req: NextRequest) {
    try {
        const data = await req.json();
        const { name, contact, message, subject = "Zpráva z webu", hp = "" } = data || {};
        if (hp) return new Response(JSON.stringify({ ok: true }), { status: 200 }); // honeypot
        if (!name || !contact || !message) return new Response("Missing fields", { status: 400 });

        const transporter = nodemailer.createTransport({
            host: process.env.SMTP_HOST,
            port: Number(process.env.SMTP_PORT || 587),
            secure: false,
            auth: process.env.SMTP_USER ? { user: process.env.SMTP_USER!, pass: process.env.SMTP_PASS! } : undefined,
        });

        const sendTo = process.env.TO_EMAIL || process.env.SMTP_USER || "info@bm-garage.cz";

        await transporter.sendMail({
            from: `BM Garage Web <${process.env.SMTP_USER || "no-reply@bm-garage.cz"}>`,
            to: sendTo,
            subject: `[BM Garage] ${subject}`,
            text: `Jméno: ${name}\nKontakt: ${contact}\n\nZpráva:\n${message}`,
        });

        return new Response(JSON.stringify({ ok: true }), { status: 200 });
    } catch (e) {
        console.error(e);
        return new Response("Server error", { status: 500 });
    }
}
