import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowRight,
  ShieldCheck,
  Truck,
  Award,
  Wrench,
  Star,
  Quote,
  CheckCircle2,
  Building2,
  Dumbbell,
  Bike,
  HeartPulse,
  Boxes,
  Package,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { siteConfig } from "@/lib/site-config";
import heroImg from "@/assets/hero-gym.jpg";
import multiGymImg from "@/assets/product-multigym.jpg";
import smithImg from "@/assets/product-smith.jpg";
import legPressImg from "@/assets/product-legpress.jpg";
import treadmillImg from "@/assets/product-treadmill.jpg";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Sportofit — Penyedia Alat Fitness Commercial & Home Use" },
      {
        name: "description",
        content:
          "Katalog alat fitness commercial & home use terlengkap. Sportofit X-Gym, DHZ Evost, Multi Gym, Treadmill, dan paket PAKAR PRO / PAKAR X.",
      },
      { property: "og:title", content: "Sportofit — Penyedia Alat Fitness Commercial & Home Use" },
      {
        property: "og:description",
        content:
          "Penyedia alat fitness commercial & home use terlengkap, dipercaya BUMN dan fitness center dari Aceh hingga Papua.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "Sportofit — Penyedia Alat Fitness Commercial & Home Use" },
      {
        name: "twitter:description",
        content:
          "Penyedia alat fitness commercial & home use terlengkap, dipercaya BUMN dan fitness center dari Aceh hingga Papua.",
      },
    ],
  }),
  component: HomePage,
});

const categories = [
  { icon: Dumbbell, title: "Sportofit X-Gym", desc: "Strength, Free Weight & Bench" },
  { icon: Building2, title: "Sportofit Pro Gym", desc: "Line-up commercial pilihan" },
  { icon: Award, title: "DHZ Evost Fusion", desc: "Premium import series" },
  { icon: Boxes, title: "Sportofit Multi Gym", desc: "Home & studio all-in-one" },
  { icon: Package, title: "Paket PAKAR PRO & PAKAR X", desc: "Solusi buka gym langsung jadi" },
  { icon: Bike, title: "Commercial Bikes & Treadmills", desc: "Kardio kelas commercial" },
  { icon: Wrench, title: "Accessories & Spare Parts", desc: "Suku cadang & aksesori" },
  { icon: HeartPulse, title: "Suplemen & Nutrisi", desc: "Pendamping program latihan" },
];

const featured = [
  { title: "Multi Gym MGS-03", tag: "Strength", img: multiGymImg },
  { title: "Smith Machine", tag: "Free Weight", img: smithImg },
  { title: "42° Leg Press", tag: "Strength", img: legPressImg },
  { title: "Treadmill Electric ST-7100", tag: "Cardio", img: treadmillImg },
];

const testimonials = [
  {
    name: "Novi Iswandono",
    city: "Surabaya",
    text: "Respon cepat, harga bersaing, dan tim Sportofit sabar menjelaskan setiap alat. Buka gym kecil di rumah jadi mudah.",
  },
  {
    name: "Merry G. E.",
    city: "Malang",
    text: "Sudah dua kali order untuk studio pribadi. Barang sesuai spec, pengiriman rapi sampai Malang.",
  },
  {
    name: "Willy Thejasukmana",
    city: "Lombok",
    text: "Paket commercial dikirim door-to-door sampai Lombok. Semua dipandu jelas dari pemilihan alat hingga layout.",
  },
  {
    name: "Bpk. Andi",
    city: "Makassar",
    text: "Alat kokoh, jauh beda dengan dupe murahan. Setelah 2 tahun dipakai member harian masih prima.",
  },
  {
    name: "Ibu Ratih",
    city: "Jakarta",
    text: "Tim Sportofit membantu kami memilih paket PAKAR PRO. ROI terasa cepat karena member puas dengan kualitas alat.",
  },
  {
    name: "Coach Reza",
    city: "Bandung",
    text: "Spare part dan servisnya juga tersedia. Ini yang bikin saya tenang pakai Sportofit untuk gym komersial.",
  },
];

function HomePage() {
  return (
    <>
      {/* HERO */}
      <section className="relative isolate overflow-hidden bg-primary text-primary-foreground">
        <img
          src={heroImg}
          alt="Interior gym commercial modern dengan alat fitness premium"
          width={1920}
          height={1280}
          className="absolute inset-0 h-full w-full object-cover opacity-40"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/85 via-black/60 to-transparent" />
        <div className="relative mx-auto grid max-w-7xl gap-10 px-4 py-24 sm:px-6 md:py-32 lg:grid-cols-2 lg:gap-16 lg:px-8 lg:py-40">
          <div className="max-w-2xl">
            <Badge className="mb-6 border-white/20 bg-white/10 text-white backdrop-blur">
              <span className="mr-1.5 inline-block h-1.5 w-1.5 rounded-full bg-accent" />
              Trusted since decades in Indonesia
            </Badge>
            <h1 className="font-display text-4xl font-bold leading-[1.05] tracking-tight text-white sm:text-5xl md:text-6xl lg:text-7xl">
              Penyedia Alat Fitness{" "}
              <span className="text-accent">Commercial & Home Use</span>{" "}
              Terlengkap
            </h1>
            <p className="mt-6 max-w-xl text-base text-white/80 sm:text-lg">
              Dipercaya oleh BUMN &amp; ribuan fitness center dari Aceh hingga
              Papua. Kualitas commercial-grade, harga terbaik, dukungan servis
              & spare part yang siap.
            </p>
            <div className="mt-10 flex flex-wrap items-center gap-3">
              <Button asChild variant="hero" size="xl">
                <Link to="/produk">
                  Lihat Katalog <ArrowRight className="ml-1 h-4 w-4" />
                </Link>
              </Button>
              <Button asChild variant="outlineLight" size="xl">
                <a
                  href={siteConfig.waLink(siteConfig.waPrimary)}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Konsultasi Gratis
                </a>
              </Button>
            </div>
          </div>

          <div className="hidden self-end lg:block">
            <div className="grid grid-cols-2 gap-4">
              {[
                { k: "20+", v: "Tahun pengalaman" },
                { k: "1000+", v: "Fitness center dilayani" },
                { k: "34", v: "Provinsi terjangkau" },
                { k: "BUMN", v: "Klien institusi" },
              ].map((s) => (
                <div
                  key={s.v}
                  className="rounded-xl border border-white/15 bg-white/5 p-5 backdrop-blur"
                >
                  <div className="font-display text-3xl font-bold text-white">
                    {s.k}
                  </div>
                  <div className="mt-1 text-sm text-white/70">{s.v}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CATEGORIES */}
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="mb-12 flex flex-col items-start justify-between gap-4 md:flex-row md:items-end">
          <div>
            <p className="text-sm font-semibold uppercase tracking-widest text-accent">
              Kategori Produk
            </p>
            <h2 className="mt-2 max-w-2xl font-display text-3xl font-bold tracking-tight sm:text-4xl">
              Semua kebutuhan fitness — dari home use hingga commercial full-set.
            </h2>
          </div>
          <Button asChild variant="outline">
            <Link to="/produk">
              Semua kategori <ArrowRight className="ml-1 h-4 w-4" />
            </Link>
          </Button>
        </div>

        <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4">
          {categories.map((c) => (
            <Card
              key={c.title}
              className="group relative overflow-hidden border-border/60 p-6 shadow-card transition-all hover:-translate-y-1 hover:border-accent/60 hover:shadow-elegant"
            >
              <div className="mb-5 grid h-11 w-11 place-items-center rounded-lg bg-secondary text-foreground transition-colors group-hover:bg-accent group-hover:text-accent-foreground">
                <c.icon className="h-5 w-5" />
              </div>
              <h3 className="font-display text-base font-semibold">{c.title}</h3>
              <p className="mt-1 text-sm text-muted-foreground">{c.desc}</p>
            </Card>
          ))}
        </div>
      </section>

      {/* FEATURED PRODUCTS */}
      <section className="border-y border-border bg-secondary/30 py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-10 flex flex-col items-start justify-between gap-4 md:flex-row md:items-end">
            <div>
              <p className="text-sm font-semibold uppercase tracking-widest text-accent">
                Produk Unggulan
              </p>
              <h2 className="mt-2 font-display text-3xl font-bold tracking-tight sm:text-4xl">
                Pilihan terbaik untuk gym Anda
              </h2>
            </div>
            <p className="max-w-md text-sm italic text-muted-foreground">
              *Hubungi kami untuk penawaran harga terbaik / termurah.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {featured.map((p) => (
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
                  <h3 className="font-display text-base font-semibold">
                    {p.title}
                  </h3>
                  <p className="mt-1 text-xs text-muted-foreground">
                    Commercial grade — garansi resmi
                  </p>
                  <Button
                    asChild
                    variant="ghost"
                    size="sm"
                    className="mt-3 h-auto px-0 text-accent hover:bg-transparent hover:text-accent"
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
        </div>
      </section>

      {/* BUMN TRUST */}
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-3xl border border-border bg-gradient-hero p-10 text-primary-foreground shadow-elegant md:p-16">
          <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full bg-accent/20 blur-3xl" />
          <div className="relative grid gap-8 md:grid-cols-[1fr_auto] md:items-center">
            <div>
              <Badge className="border-white/20 bg-white/10 text-white">
                <ShieldCheck className="mr-1.5 h-3 w-3" /> Trust & Compliance
              </Badge>
              <h2 className="mt-4 font-display text-3xl font-bold text-white sm:text-4xl">
                Dipercaya oleh BUMN &amp; Instansi Pemerintah
              </h2>
              <p className="mt-3 max-w-2xl text-white/75">
                Sportofit telah menjadi mitra resmi berbagai BUMN, TNI/Polri,
                pemerintah daerah, universitas, dan corporate gym di Indonesia.
              </p>
            </div>
            <div className="flex flex-wrap gap-2">
              {["BUMN", "TNI/POLRI", "PEMDA", "UNIVERSITAS", "KORPORAT"].map((t) => (
                <span
                  key={t}
                  className="rounded-full border border-white/20 bg-white/10 px-3 py-1.5 text-xs font-semibold tracking-wider text-white"
                >
                  {t}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* EDUCATIONAL */}
      <section className="border-y border-border bg-secondary/30 py-20">
        <div className="mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-[1fr_1.2fr] lg:gap-16 lg:px-8">
          <div>
            <p className="text-sm font-semibold uppercase tracking-widest text-accent">
              Panduan
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight sm:text-4xl">
              Cara Cerdas Memilih Alat Fitness Center
            </h2>
            <p className="mt-5 text-muted-foreground">
              Salah pilih alat = biaya perbaikan yang tidak berhenti dan member
              yang kabur. Kami merangkum kesalahan paling umum saat pemilik
              gym membeli alat &quot;murah&quot; yang ternyata amateur dupe.
            </p>
            <Button asChild variant="hero" className="mt-8">
              <a
                href={siteConfig.waLink(
                  siteConfig.waPrimary,
                  "Halo Sportofit, saya butuh konsultasi memilih alat untuk gym.",
                )}
                target="_blank"
                rel="noopener noreferrer"
              >
                Konsultasi dengan ahli
              </a>
            </Button>
          </div>

          <div className="grid gap-4">
            {[
              {
                icon: ShieldCheck,
                title: "Cek integritas struktur, bukan sekadar tampilan",
                text: "Ketebalan pipa, kualitas las, dan sistem bearing menentukan usia pakai. Alat commercial harus tahan pemakaian harian intensif.",
              },
              {
                icon: Award,
                title: "Pilih brand dengan track record & garansi jelas",
                text: "Merek dupe sering hilang setelah 6 bulan. Pastikan supplier punya kantor fisik, spare part, dan tim servis di Indonesia.",
              },
              {
                icon: Truck,
                title: "Pertimbangkan biaya jangka panjang (ROI)",
                text: "Alat commercial-grade 30% lebih mahal di awal, tapi bertahan 3–5x lebih lama. Hitung biaya per tahun, bukan harga beli.",
              },
              {
                icon: Wrench,
                title: "Pastikan ketersediaan spare part & servis lokal",
                text: "Alat rusak tanpa spare part = alat mati. Sportofit menyediakan spare part & servis di Surabaya dan Jakarta.",
              },
            ].map((t) => (
              <Card
                key={t.title}
                className="flex gap-4 border-border/60 p-6 shadow-card"
              >
                <div className="grid h-10 w-10 shrink-0 place-items-center rounded-lg bg-accent/10 text-accent">
                  <t.icon className="h-5 w-5" />
                </div>
                <div className="min-w-0">
                  <h3 className="font-display font-semibold">{t.title}</h3>
                  <p className="mt-1 text-sm text-muted-foreground">{t.text}</p>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="mb-12 text-center">
          <p className="text-sm font-semibold uppercase tracking-widest text-accent">
            Testimoni Pelanggan
          </p>
          <h2 className="mt-2 font-display text-3xl font-bold tracking-tight sm:text-4xl">
            Ribuan pelanggan puas dari Aceh hingga Papua
          </h2>
        </div>

        <div className="columns-1 gap-6 md:columns-2 lg:columns-3 [&>*]:mb-6 [&>*]:break-inside-avoid">
          {testimonials.map((t) => (
            <Card key={t.name} className="border-border/60 p-6 shadow-card">
              <Quote className="h-6 w-6 text-accent" />
              <p className="mt-3 text-sm leading-relaxed text-foreground">
                &ldquo;{t.text}&rdquo;
              </p>
              <div className="mt-5 flex items-center justify-between border-t border-border pt-4">
                <div>
                  <div className="font-display text-sm font-semibold">{t.name}</div>
                  <div className="text-xs text-muted-foreground">{t.city}</div>
                </div>
                <div className="flex gap-0.5 text-accent">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} className="h-3.5 w-3.5 fill-current" />
                  ))}
                </div>
              </div>
            </Card>
          ))}
        </div>
      </section>

      {/* CTA STRIP */}
      <section className="border-t border-border bg-primary text-primary-foreground">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 px-4 py-12 sm:px-6 md:flex-row md:items-center lg:px-8">
          <div>
            <h3 className="font-display text-2xl font-bold sm:text-3xl">
              Siap mulai proyek gym Anda?
            </h3>
            <p className="mt-1 text-primary-foreground/70">
              Dapatkan penawaran harga terbaik langsung dari tim kami.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Button asChild variant="hero" size="lg">
              <Link to="/cara-pesan">
                Cara Pesan <ArrowRight className="ml-1 h-4 w-4" />
              </Link>
            </Button>
            <Button asChild variant="whatsapp" size="lg">
              <a
                href={siteConfig.waLink(siteConfig.waPrimary)}
                target="_blank"
                rel="noopener noreferrer"
              >
                <CheckCircle2 className="h-4 w-4" /> WhatsApp Sekarang
              </a>
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
