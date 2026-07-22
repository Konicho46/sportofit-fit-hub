import { createFileRoute } from "@tanstack/react-router";
import { MessageCircle, CreditCard, Truck, CheckCircle2, Ship } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import { siteConfig } from "@/lib/site-config";

export const Route = createFileRoute("/cara-pesan")({
  head: () => ({
    meta: [
      { title: "Cara Pesan — Sportofit" },
      {
        name: "description",
        content:
          "Panduan lengkap cara memesan alat fitness Sportofit: kontak, pembayaran, dan pengiriman ke seluruh Indonesia.",
      },
      { property: "og:title", content: "Cara Pesan — Sportofit" },
      {
        property: "og:description",
        content:
          "Panduan kontak, pembayaran resmi, gratis ongkir area tertentu, dan cargo door-to-door Sportofit.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "Cara Pesan — Sportofit" },
      {
        name: "twitter:description",
        content:
          "Panduan kontak, pembayaran resmi, gratis ongkir area tertentu, dan cargo door-to-door Sportofit.",
      },
    ],
  }),
  component: CaraPesanPage,
});

const steps = [
  {
    icon: MessageCircle,
    title: "1. Kontak Kami",
    text: "Hubungi kantor pusat atau cabang via WhatsApp/telepon untuk mendapatkan diskon khusus dan rekomendasi paket sesuai kebutuhan gym Anda.",
  },
  {
    icon: CreditCard,
    title: "2. Pembayaran",
    text: "Transfer melalui rekening resmi perusahaan. Kami hanya menerima pembayaran ke atas nama badan usaha resmi Sportofit.",
  },
  {
    icon: Truck,
    title: "3. Pengiriman",
    text: "Pengiriman retail gratis ongkir ke Surabaya, Sidoarjo & Gresik. Untuk order di atas 100jt di Jawa Timur, ongkir kami tanggung.",
  },
];

const banks = [
  { name: "BCA", holder: "CV Sportofit" },
  { name: "BCA", holder: "CV DHZ Indonesia" },
  { name: "BNI", holder: "CV Sportofit" },
];

const cargo = [
  { region: "Kalimantan", area: "Banjarmasin, Balikpapan, Pontianak, Samarinda", price: "Mulai Rp 1.200/kg", eta: "5–7 hari" },
  { region: "Sulawesi", area: "Makassar, Manado, Kendari, Palu", price: "Mulai Rp 1.400/kg", eta: "6–8 hari" },
  { region: "Bali", area: "Denpasar & sekitarnya", price: "Mulai Rp 900/kg", eta: "3–4 hari" },
  { region: "NTB", area: "Mataram, Bima, Sumbawa", price: "Mulai Rp 1.500/kg", eta: "5–7 hari" },
  { region: "NTT", area: "Kupang, Ende, Maumere", price: "Mulai Rp 2.000/kg", eta: "7–10 hari" },
  { region: "Maluku", area: "Ambon, Ternate", price: "Mulai Rp 2.500/kg", eta: "8–12 hari" },
  { region: "Papua", area: "Sorong, Jayapura, Manokwari, Merauke", price: "Mulai Rp 3.000/kg", eta: "10–14 hari" },
];

function CaraPesanPage() {
  return (
    <>
      <section className="border-b border-border bg-secondary/30">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
          <p className="text-sm font-semibold uppercase tracking-widest text-accent">
            Panduan
          </p>
          <h1 className="mt-2 font-display text-4xl font-bold tracking-tight sm:text-5xl">
            Cara Pesan
          </h1>
          <p className="mt-4 max-w-2xl text-muted-foreground">
            Tiga langkah sederhana untuk mendapatkan alat fitness Sportofit di
            gym atau rumah Anda — dari konsultasi hingga barang sampai tujuan.
          </p>
        </div>
      </section>

      {/* STEPS */}
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="grid gap-6 md:grid-cols-3">
          {steps.map((s, i) => (
            <Card key={s.title} className="relative border-border/60 p-8 shadow-card">
              <div className="absolute -top-4 left-8 rounded-full bg-accent px-3 py-1 text-xs font-bold uppercase tracking-wider text-accent-foreground">
                Step {i + 1}
              </div>
              <div className="mb-5 grid h-12 w-12 place-items-center rounded-lg bg-secondary text-foreground">
                <s.icon className="h-6 w-6" />
              </div>
              <h3 className="font-display text-lg font-semibold">{s.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{s.text}</p>
            </Card>
          ))}
        </div>
      </section>

      {/* PAYMENT */}
      <section className="border-y border-border bg-secondary/30 py-20">
        <div className="mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
          <div>
            <Badge className="bg-accent text-accent-foreground">
              <CreditCard className="mr-1.5 h-3 w-3" /> Pembayaran
            </Badge>
            <h2 className="mt-4 font-display text-3xl font-bold tracking-tight sm:text-4xl">
              Rekening resmi Sportofit
            </h2>
            <p className="mt-4 text-muted-foreground">
              Demi keamanan transaksi, pastikan Anda hanya mentransfer ke
              rekening atas nama badan usaha berikut. Kami tidak menerima
              pembayaran ke rekening pribadi.
            </p>
          </div>

          <div className="space-y-4">
            {banks.map((b, i) => (
              <Card key={i} className="flex items-center justify-between border-border/60 p-6 shadow-card">
                <div>
                  <div className="font-display text-xs uppercase tracking-wider text-muted-foreground">
                    Bank {b.name}
                  </div>
                  <div className="mt-1 font-display text-lg font-semibold">
                    a/n {b.holder}
                  </div>
                </div>
                <CheckCircle2 className="h-5 w-5 text-accent" />
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* SHIPPING */}
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-[1fr_2fr]">
          <div>
            <Badge className="bg-accent text-accent-foreground">
              <Ship className="mr-1.5 h-3 w-3" /> Pengiriman
            </Badge>
            <h2 className="mt-4 font-display text-3xl font-bold tracking-tight sm:text-4xl">
              Kirim ke seluruh Indonesia
            </h2>
            <div className="mt-6 space-y-4 text-sm">
              <Card className="border-border/60 p-5 shadow-card">
                <h3 className="font-display font-semibold">Gratis Ongkir Retail</h3>
                <p className="mt-1 text-muted-foreground">
                  Berlaku untuk area Surabaya, Sidoarjo, dan Gresik.
                </p>
              </Card>
              <Card className="border-border/60 p-5 shadow-card">
                <h3 className="font-display font-semibold">Order di atas Rp 100jt</h3>
                <p className="mt-1 text-muted-foreground">
                  Gratis ongkir untuk seluruh wilayah Jawa Timur.
                </p>
              </Card>
              <Card className="border-border/60 p-5 shadow-card">
                <h3 className="font-display font-semibold">Cargo Kapal Cepat</h3>
                <p className="mt-1 text-muted-foreground">
                  Door-to-door untuk wilayah Indonesia Timur.
                </p>
              </Card>
            </div>
          </div>

          <div>
            <div className="hidden overflow-hidden rounded-xl border border-border shadow-card md:block">
              <Table>
                <TableHeader>
                  <TableRow className="bg-secondary/60">
                    <TableHead>Wilayah</TableHead>
                    <TableHead>Kota Tujuan</TableHead>
                    <TableHead>Tarif</TableHead>
                    <TableHead>Estimasi</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {cargo.map((c) => (
                    <TableRow key={c.region}>
                      <TableCell className="font-semibold">{c.region}</TableCell>
                      <TableCell className="text-muted-foreground">{c.area}</TableCell>
                      <TableCell>{c.price}</TableCell>
                      <TableCell className="text-muted-foreground">{c.eta}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>

            <Accordion type="single" collapsible className="md:hidden">
              {cargo.map((c) => (
                <AccordionItem key={c.region} value={c.region}>
                  <AccordionTrigger>{c.region}</AccordionTrigger>
                  <AccordionContent>
                    <div className="space-y-1 text-sm">
                      <p><span className="font-semibold">Kota:</span> {c.area}</p>
                      <p><span className="font-semibold">Tarif:</span> {c.price}</p>
                      <p><span className="font-semibold">Estimasi:</span> {c.eta}</p>
                    </div>
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>

            <p className="mt-4 text-xs italic text-muted-foreground">
              *Tarif estimatif, dapat berubah sewaktu-waktu. Konfirmasi final
              melalui tim CS.
            </p>
          </div>
        </div>

        <div className="mt-16 flex flex-col items-center gap-4 rounded-2xl border border-border bg-gradient-hero p-10 text-center text-primary-foreground shadow-elegant">
          <h3 className="font-display text-2xl font-bold text-white sm:text-3xl">
            Butuh estimasi ongkir yang pasti?
          </h3>
          <p className="max-w-xl text-white/70">
            Kirim daftar alat &amp; alamat tujuan Anda via WhatsApp, kami hitung ongkir dalam 1×24 jam.
          </p>
          <Button asChild variant="hero" size="lg">
            <a
              href={siteConfig.waLink(siteConfig.waPrimary)}
              target="_blank"
              rel="noopener noreferrer"
            >
              Minta estimasi ongkir
            </a>
          </Button>
        </div>
      </section>
    </>
  );
}
