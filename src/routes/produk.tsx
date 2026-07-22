import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { ArrowRight, Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { siteConfig } from "@/lib/site-config";
import multiGymImg from "@/assets/product-multigym.jpg";
import smithImg from "@/assets/product-smith.jpg";
import legPressImg from "@/assets/product-legpress.jpg";
import treadmillImg from "@/assets/product-treadmill.jpg";

export const Route = createFileRoute("/produk")({
  head: () => ({
    meta: [
      { title: "Produk — Sportofit" },
      {
        name: "description",
        content:
          "Katalog lengkap alat fitness Sportofit: X-Gym, Pro Gym, DHZ Evost Fusion, Multi Gym, treadmill, sepeda commercial, dan spare part.",
      },
      { property: "og:title", content: "Produk — Sportofit" },
      {
        property: "og:description",
        content:
          "Jelajahi katalog alat fitness Sportofit untuk home use, studio, dan kebutuhan commercial gym.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "Produk — Sportofit" },
      {
        name: "twitter:description",
        content:
          "Jelajahi katalog alat fitness Sportofit untuk home use, studio, dan kebutuhan commercial gym.",
      },
    ],
  }),
  component: ProdukPage,
});

type Product = {
  title: string;
  category: string;
  tag: string;
  img: string;
};

const products: Product[] = [
  { title: "Multi Gym MGS-03", category: "Multi Gym", tag: "Strength", img: multiGymImg },
  { title: "Smith Machine Commercial", category: "Free Weight", tag: "Free Weight", img: smithImg },
  { title: "42° Leg Press", category: "X-Gym Strength", tag: "Strength", img: legPressImg },
  { title: "Treadmill Electric ST-7100", category: "Cardio", tag: "Cardio", img: treadmillImg },
  { title: "Home Multi Gym MGS-01", category: "Multi Gym", tag: "Home Use", img: multiGymImg },
  { title: "Half Rack Pro", category: "Free Weight", tag: "Free Weight", img: smithImg },
  { title: "Hack Squat", category: "X-Gym Strength", tag: "Strength", img: legPressImg },
  { title: "Treadmill Commercial ST-9000", category: "Cardio", tag: "Cardio", img: treadmillImg },
  { title: "DHZ Evost Fusion Chest Press", category: "DHZ Evost Fusion", tag: "Import", img: multiGymImg },
  { title: "Pro Gym Cable Crossover", category: "Pro Gym", tag: "Strength", img: smithImg },
  { title: "Paket PAKAR PRO (10 alat)", category: "Paket", tag: "Bundle", img: legPressImg },
  { title: "Paket PAKAR X (Full Set)", category: "Paket", tag: "Bundle", img: treadmillImg },
];

const filters = [
  "Semua",
  "Multi Gym",
  "Free Weight",
  "X-Gym Strength",
  "Pro Gym",
  "DHZ Evost Fusion",
  "Cardio",
  "Paket",
];

function ProdukPage() {
  const [active, setActive] = useState("Semua");
  const [q, setQ] = useState("");

  const list = useMemo(
    () =>
      products.filter(
        (p) =>
          (active === "Semua" || p.category === active) &&
          (q === "" || p.title.toLowerCase().includes(q.toLowerCase())),
      ),
    [active, q],
  );

  return (
    <>
      <section className="border-b border-border bg-secondary/30">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
          <p className="text-sm font-semibold uppercase tracking-widest text-accent">
            Katalog Produk
          </p>
          <h1 className="mt-2 font-display text-4xl font-bold tracking-tight sm:text-5xl">
            Semua alat fitness Sportofit
          </h1>
          <p className="mt-4 max-w-2xl text-muted-foreground">
            Dari home multi gym hingga full-set commercial. Filter berdasarkan
            kategori atau cari produk yang Anda butuhkan.
          </p>

          <div className="mt-8 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div className="relative w-full md:max-w-sm">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                placeholder="Cari produk…"
                className="pl-9"
                value={q}
                onChange={(e) => setQ(e.target.value)}
              />
            </div>
            <div className="flex flex-wrap gap-2">
              {filters.map((f) => (
                <button
                  key={f}
                  onClick={() => setActive(f)}
                  className={
                    "rounded-full border px-3 py-1.5 text-xs font-medium transition-colors " +
                    (active === f
                      ? "border-accent bg-accent text-accent-foreground"
                      : "border-border bg-background text-muted-foreground hover:text-foreground")
                  }
                >
                  {f}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        {list.length === 0 ? (
          <p className="py-20 text-center text-muted-foreground">
            Tidak ada produk yang cocok. Coba kata kunci lain.
          </p>
        ) : (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {list.map((p) => (
              <Card
                key={p.title}
                className="group overflow-hidden border-border/60 p-0 shadow-card transition-all hover:-translate-y-1 hover:shadow-elegant"
              >
                <div className="relative aspect-square overflow-hidden bg-white">
                  <img
                    src={p.img}
                    alt={p.title}
                    loading="lazy"
                    width={1024}
                    height={1024}
                    className="h-full w-full object-contain p-6 transition-transform duration-500 group-hover:scale-105"
                  />
                  <Badge className="absolute left-3 top-3 bg-primary text-primary-foreground">
                    {p.tag}
                  </Badge>
                </div>
                <div className="border-t border-border p-5">
                  <div className="text-xs uppercase tracking-wider text-muted-foreground">
                    {p.category}
                  </div>
                  <h3 className="mt-1 font-display text-base font-semibold">
                    {p.title}
                  </h3>
                  <p className="mt-2 text-xs italic text-muted-foreground">
                    *Hubungi kami untuk penawaran harga terbaik.
                  </p>
                  <Button
                    asChild
                    variant="outline"
                    size="sm"
                    className="mt-4 w-full"
                  >
                    <a
                      href={siteConfig.waLink(
                        siteConfig.waPrimary,
                        `Halo Sportofit, mohon info harga ${p.title}.`,
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Tanya harga <ArrowRight className="ml-1 h-3 w-3" />
                    </a>
                  </Button>
                </div>
              </Card>
            ))}
          </div>
        )}
      </section>
    </>
  );
}
