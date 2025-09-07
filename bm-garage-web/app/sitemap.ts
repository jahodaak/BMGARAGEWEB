// app/sitemap.ts
import type { MetadataRoute } from "next";
export default function sitemap(): MetadataRoute.Sitemap {
    const base = "https://www.bm-garage.cz";
    const pages = ["/", "/sluzby", "/cenik", "/galerie", "/o-nas", "/faq", "/rezervace", "/kontakt"];
    return pages.map((p) => ({ url: base + p, lastModified: new Date() }));
}
