// app/layout.tsx
import type { Metadata } from "next";
import "./globals.css";
import Providers from "../components/Providers";
import SiteHeader from "../components/SiteHeader";
import PromoBanner from "../components/PromoBanner";

export const metadata: Metadata = {
    title: {
        default: "BM Garage | Autoservis Plzeň",
        template: "%s | BM Garage",
    },
    description:
        "Moderní autoservis BM Garage – mechanika, diagnostika, pneuservis, klimatizace a víc.",
    metadataBase: new URL("https://www.bm-garage.cz"),
    alternates: { canonical: "/" },
    robots: { index: true, follow: true },
    icons: { icon: "/favicon.ico", shortcut: "/favicon.ico" },
    openGraph: {
        type: "website",
        url: "https://www.bm-garage.cz/",
        siteName: "BM Garage",
        title: "BM Garage | Autoservis Plzeň",
        description:
            "Poctivý autoservis v Plzni – mechanika, diagnostika, klima, pneuservis.",
        images: [{ url: "/og.jpg", width: 1200, height: 630, alt: "BM Garage" }],
        locale: "cs_CZ",
    },
    twitter: {
        card: "summary_large_image",
        title: "BM Garage | Autoservis Plzeň",
        description: "Poctivý autoservis v Plzni",
        images: ["/og.jpg"],
    },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
    return (
        <html lang="cs" suppressHydrationWarning>
            <body className="min-h-screen bg-zinc-50 text-zinc-900 antialiased dark:bg-zinc-950 dark:text-zinc-100">
                <Providers>
                    {/* Sticky: promo banner + header drží u horní hrany */}
                    <div className="sticky top-0 z-50">
                        <PromoBanner />
                        <SiteHeader />
                    </div>

                    <main className="mx-auto max-w-7xl px-4">{children}</main>

                    <footer className="mt-16 border-t border-black/5 dark:border-white/10">
                        <div className="mx-auto max-w-7xl px-4 py-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                            <div>
                                <h3 className="font-semibold">BM Garage</h3>
                                <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">
                                    Kompletní autoservis – mechanika, diagnostika, pneuservis, klima.
                                </p>
                            </div>
                            <div>
                                <h3 className="font-semibold">Otevírací doba</h3>
                                <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">
                                    Po–Pá: 8:00–20:00<br />So: dle domluvy<br />Ne: dle domluvy
                                </p>
                            </div>
                            <div>
                                <h3 className="font-semibold">Kontakt</h3>
                                <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">
                                    Tel: +420 777 000 000<br />
                                    Email: info@bm-garage.cz<br />
                                    Adresa: Plzeň – Na rychtě Hradiště
                                </p>
                            </div>
                        </div>
                        <div className="mx-auto max-w-7xl px-4 py-6 text-xs text-zinc-500">
                            © {new Date().getFullYear()} BM Garage. Všechna práva vyhrazena.
                        </div>
                    </footer>

                    {/* JSON-LD – strukturovaná data pro SEO */}
                    <script
                        type="application/ld+json"
                        dangerouslySetInnerHTML={{
                            __html: JSON.stringify({
                                "@context": "https://schema.org",
                                "@type": "AutoRepair",
                                name: "BM Garage",
                                url: "https://www.bm-garage.cz",
                                telephone: "+420777000000",
                                address: {
                                    "@type": "PostalAddress",
                                    addressLocality: "Plzeň",
                                    addressCountry: "CZ",
                                },
                            }),
                        }}
                    />
                </Providers>
            </body>
        </html>
    );
}
