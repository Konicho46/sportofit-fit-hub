import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { MapPin, Phone, MessageCircle, Send, Mail } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { toast } from "sonner";
import { z } from "zod";
import { siteConfig } from "@/lib/site-config";

export const Route = createFileRoute("/hubungi-kami")({
  head: () => ({
    meta: [
      { title: "Hubungi Kami — Sportofit" },
      {
        name: "description",
        content:
          "Hubungi Sportofit Surabaya (Pusat) atau Jakarta (Cabang). WhatsApp, telepon, alamat, dan form kontak online.",
      },
      { property: "og:title", content: "Hubungi Kami — Sportofit" },
      {
        property: "og:description",
        content:
          "Kontak Sportofit Pusat Surabaya dan Cabang Jakarta untuk konsultasi alat fitness dan pemesanan.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "Hubungi Kami — Sportofit" },
      {
        name: "twitter:description",
        content:
          "Kontak Sportofit Pusat Surabaya dan Cabang Jakarta untuk konsultasi alat fitness dan pemesanan.",
      },
    ],
  }),
  component: HubungiPage,
});

const schema = z.object({
  nama: z.string().trim().min(2, "Nama minimal 2 karakter").max(100),
  email: z.string().trim().email("Email tidak valid").max(255),
  hp: z.string().trim().min(8, "Nomor HP tidak valid").max(20),
  pesan: z.string().trim().min(5, "Pesan terlalu pendek").max(1000),
});

const branches = [
  {
    name: "Sportofit Pusat",
    city: "Surabaya",
    address:
      "Ruko Royal Paka AA-18, Jl. Royal Paka No. 38, Gunung Anyar, Surabaya",
    phone: "031-87852777",
    waFitness: "081-234575178",
    waSuplemen: "081-336761466",
    map: "https://www.google.com/maps?q=Royal+Paka+Gunung+Anyar+Surabaya&output=embed",
  },
  {
    name: "Sportofit Cabang",
    city: "Jakarta",
    address:
      "Mall Taman Palem Lt. 3 Blok B-53, Cengkareng, Jakarta Barat",
    phone: null,
    waFitness: "081-234575178",
    waSuplemen: "081-336761466",
    map: "https://www.google.com/maps?q=Mall+Taman+Palem+Cengkareng+Jakarta&output=embed",
  },
];

function HubungiPage() {
  const [form, setForm] = useState({ nama: "", email: "", hp: "", pesan: "" });
  const [submitting, setSubmitting] = useState(false);

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const parsed = schema.safeParse(form);
    if (!parsed.success) {
      toast.error(parsed.error.issues[0]?.message ?? "Data tidak valid");
      return;
    }
    setSubmitting(true);
    const text = `Halo Sportofit,%0A%0ANama: ${parsed.data.nama}%0AEmail: ${parsed.data.email}%0AHP: ${parsed.data.hp}%0A%0A${parsed.data.pesan}`;
    window.open(`https://wa.me/${siteConfig.waPrimary}?text=${text}`, "_blank");
    toast.success("Pesan Anda diarahkan ke WhatsApp. Terima kasih!");
    setForm({ nama: "", email: "", hp: "", pesan: "" });
    setSubmitting(false);
  };

  return (
    <>
      <section className="border-b border-border bg-secondary/30">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
          <p className="text-sm font-semibold uppercase tracking-widest text-accent">
            Hubungi Kami
          </p>
          <h1 className="mt-2 font-display text-4xl font-bold tracking-tight sm:text-5xl">
            Kami siap membantu Anda
          </h1>
          <p className="mt-4 max-w-2xl text-muted-foreground">
            Kunjungi showroom kami di Surabaya atau Jakarta, atau kirim pesan
            langsung — tim kami akan merespons dengan cepat.
          </p>
        </div>
      </section>

      {/* BRANCHES */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-2">
          {branches.map((b) => (
            <Card key={b.city} className="overflow-hidden border-border/60 p-0 shadow-card">
              <div className="aspect-[16/9] w-full bg-muted">
                <iframe
                  title={`Peta ${b.city}`}
                  src={b.map}
                  className="h-full w-full border-0"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
              <div className="p-6">
                <div className="text-xs font-semibold uppercase tracking-wider text-accent">
                  {b.name}
                </div>
                <h2 className="mt-1 font-display text-2xl font-bold">
                  {b.city}
                </h2>
                <ul className="mt-5 space-y-3 text-sm">
                  <li className="flex gap-3">
                    <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                    <span className="text-muted-foreground">{b.address}</span>
                  </li>
                  {b.phone && (
                    <li className="flex gap-3">
                      <Phone className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                      <a href={`tel:${b.phone.replace(/-/g, "")}`} className="text-foreground hover:text-accent">
                        {b.phone}
                      </a>
                    </li>
                  )}
                  <li className="flex gap-3">
                    <MessageCircle className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                    <span>WA Alat Fitness: <a className="text-foreground hover:text-accent" href={siteConfig.waLink(siteConfig.waPrimary)} target="_blank" rel="noopener noreferrer">{b.waFitness}</a></span>
                  </li>
                  <li className="flex gap-3">
                    <MessageCircle className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                    <span>WA Suplemen: <a className="text-foreground hover:text-accent" href={siteConfig.waLink(siteConfig.waSuplemen)} target="_blank" rel="noopener noreferrer">{b.waSuplemen}</a></span>
                  </li>
                </ul>
              </div>
            </Card>
          ))}
        </div>
      </section>

      {/* CONTACT FORM */}
      <section className="border-t border-border bg-secondary/30 py-20">
        <div className="mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-[1fr_1.2fr] lg:px-8">
          <div>
            <p className="text-sm font-semibold uppercase tracking-widest text-accent">
              Formulir
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight sm:text-4xl">
              Kirim pesan ke tim kami
            </h2>
            <p className="mt-4 text-muted-foreground">
              Isi form di samping — pesan Anda akan langsung diteruskan ke
              WhatsApp tim sales Sportofit.
            </p>
            <div className="mt-8 space-y-3 text-sm">
              <div className="flex items-center gap-3">
                <Mail className="h-4 w-4 text-accent" />
                <span className="text-muted-foreground">info@sportofit.co.id</span>
              </div>
              <div className="flex items-center gap-3">
                <Phone className="h-4 w-4 text-accent" />
                <span className="text-muted-foreground">031-87852777</span>
              </div>
            </div>
          </div>

          <Card className="border-border/60 p-6 shadow-card md:p-8">
            <form onSubmit={onSubmit} className="space-y-5">
              <div className="grid gap-5 sm:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="nama">Nama Lengkap</Label>
                  <Input
                    id="nama"
                    value={form.nama}
                    onChange={(e) => setForm({ ...form, nama: e.target.value })}
                    placeholder="Nama Anda"
                    maxLength={100}
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="hp">Nomor HP</Label>
                  <Input
                    id="hp"
                    value={form.hp}
                    onChange={(e) => setForm({ ...form, hp: e.target.value })}
                    placeholder="0812xxxxxxxx"
                    maxLength={20}
                    required
                  />
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="email">Email</Label>
                <Input
                  id="email"
                  type="email"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  placeholder="anda@email.com"
                  maxLength={255}
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="pesan">Pesan</Label>
                <Textarea
                  id="pesan"
                  rows={5}
                  value={form.pesan}
                  onChange={(e) => setForm({ ...form, pesan: e.target.value })}
                  placeholder="Ceritakan kebutuhan alat fitness Anda…"
                  maxLength={1000}
                  required
                />
              </div>
              <Button type="submit" variant="hero" size="lg" disabled={submitting} className="w-full sm:w-auto">
                <Send className="h-4 w-4" /> Kirim Pesan
              </Button>
            </form>
          </Card>
        </div>
      </section>
    </>
  );
}
