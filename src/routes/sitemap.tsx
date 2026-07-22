import { createFileRoute, Link } from "@tanstack/react-router";
import { ChevronRight } from "lucide-react";

export const Route = createFileRoute("/sitemap")({
  head: () => ({
    meta: [
      { title: "Sitemap — Sportofit" },
      {
        name: "description",
        content:
          "Peta situs Sportofit — daftar seluruh halaman, kategori produk, dan navigasi cepat.",
      },
      { property: "og:title", content: "Sitemap — Sportofit" },
      {
        property: "og:description",
        content:
          "Peta situs Sportofit untuk menjelajahi halaman utama, produk, cara pesan, tentang kami, dan kontak.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "Sitemap — Sportofit" },
      {
        name: "twitter:description",
        content:
          "Peta situs Sportofit untuk menjelajahi halaman utama, produk, cara pesan, tentang kami, dan kontak.",
      },
    ],
  }),
  component: SitemapPage,
});

const groups = [
  {
    title: "Halaman Utama",
    items: [
      { to: "/", label: "Home" },
      { to: "/produk", label: "Produk" },
      { to: "/cara-pesan", label: "Cara Pesan" },
      { to: "/tentang-kami", label: "Tentang Kami" },
      { to: "/hubungi-kami", label: "Hubungi Kami" },
    ],
  },
  {
    title: "Kategori Produk",
    items: [
      { to: "/produk", label: "Sportofit X-Gym — Strength" },
      { to: "/produk", label: "Sportofit X-Gym — Free Weight" },
      { to: "/produk", label: "Sportofit X-Gym — Bench" },
      { to: "/produk", label: "Sportofit Pro Gym" },
      { to: "/produk", label: "DHZ (Import) Evost Fusion" },
      { to: "/produk", label: "Sportofit Multi Gym" },
      { to: "/produk", label: "Paket PAKAR PRO" },
      { to: "/produk", label: "Paket PAKAR X" },
      { to: "/produk", label: "Commercial Bikes" },
      { to: "/produk", label: "Commercial Treadmills" },
      { to: "/produk", label: "Accessories & Spare Parts" },
    ],
  },
  {
    title: "Informasi Pemesanan",
    items: [
      { to: "/cara-pesan", label: "Kontak & Konsultasi" },
      { to: "/cara-pesan", label: "Pembayaran (BCA & BNI)" },
      { to: "/cara-pesan", label: "Pengiriman & Cargo Indonesia Timur" },
    ],
  },
  {
    title: "Perusahaan",
    items: [
      { to: "/tentang-kami", label: "Sejarah Sportofit" },
      { to: "/tentang-kami", label: "Sponsor Kejurda Binaraga Piala KONI" },
      { to: "/tentang-kami", label: "Milestone & Media" },
      { to: "/hubungi-kami", label: "Sportofit Pusat — Surabaya" },
      { to: "/hubungi-kami", label: "Sportofit Cabang — Jakarta" },
    ],
  },
];

function SitemapPage() {
  return (
    <>
      <section className="border-b border-border bg-secondary/30">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
          <p className="text-sm font-semibold uppercase tracking-widest text-accent">
            Sitemap
          </p>
          <h1 className="mt-2 font-display text-4xl font-bold tracking-tight sm:text-5xl">
            Peta Situs Sportofit
          </h1>
          <p className="mt-4 max-w-2xl text-muted-foreground">
            Semua halaman, kategori produk, dan jalur navigasi Sportofit dalam
            satu tampilan yang rapi.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          {groups.map((g) => (
            <div key={g.title}>
              <h2 className="font-display text-sm font-bold uppercase tracking-widest text-accent">
                {g.title}
              </h2>
              <ul className="mt-4 space-y-1">
                {g.items.map((it, i) => (
                  <li key={g.title + i}>
                    <Link
                      to={it.to}
                      className="group flex items-start gap-1.5 rounded-md px-2 py-2 text-sm text-foreground transition-colors hover:bg-secondary hover:text-accent"
                    >
                      <ChevronRight className="mt-0.5 h-3.5 w-3.5 shrink-0 text-muted-foreground transition-transform group-hover:translate-x-0.5 group-hover:text-accent" />
                      <span>{it.label}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
