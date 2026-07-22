import { createFileRoute } from "@tanstack/react-router";
import { Award, Trophy, Newspaper, MapPin, Users } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

export const Route = createFileRoute("/tentang-kami")({
  head: () => ({
    meta: [
      { title: "Tentang Kami — Sportofit" },
      {
        name: "description",
        content:
          "Sportofit — puluhan tahun pengalaman menyediakan alat fitness commercial & home use terlengkap, dipercaya dari Aceh hingga Sorong.",
      },
      { property: "og:title", content: "Tentang Kami — Sportofit" },
      {
        property: "og:description",
        content:
          "Kenali perjalanan Sportofit melayani ribuan pelanggan dan mendukung industri fitness Indonesia.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "Tentang Kami — Sportofit" },
      {
        name: "twitter:description",
        content:
          "Kenali perjalanan Sportofit melayani ribuan pelanggan dan mendukung industri fitness Indonesia.",
      },
    ],
  }),
  component: TentangPage,
});

function TentangPage() {
  return (
    <>
      <section className="border-b border-border bg-secondary/30">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
          <p className="text-sm font-semibold uppercase tracking-widest text-accent">
            Tentang Kami
          </p>
          <h1 className="mt-2 max-w-3xl font-display text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl">
            Dua dekade menemani industri fitness Indonesia
          </h1>
          <p className="mt-6 max-w-3xl text-lg text-muted-foreground">
            Sportofit lahir dari kecintaan pada olahraga dan komitmen untuk
            membawa alat fitness commercial-grade yang tahan banting, aman, dan
            terjangkau ke setiap pojok Nusantara.
          </p>
        </div>
      </section>

      {/* STORY */}
      <section className="mx-auto max-w-4xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="prose-neutral space-y-6 text-lg leading-relaxed text-foreground">
          <p>
            Berdiri lebih dari <strong>20 tahun</strong>, Sportofit tumbuh dari
            sebuah toko alat fitness kecil di Surabaya menjadi salah satu
            distributor terlengkap di Indonesia — melayani pribadi, corporate
            gym, hotel, universitas, hingga instansi pemerintah dan BUMN.
          </p>
          <p>
            Kami percaya bahwa alat fitness bukan sekadar mesin — alat adalah
            investasi jangka panjang bagi kesehatan pengguna dan kelangsungan
            bisnis gym. Karena itu, setiap alat yang kami distribusikan melalui
            proses seleksi ketat: bahan, konstruksi, dan ketersediaan spare part.
          </p>
          <p>
            Dari <strong>Aceh sampai Sorong, Irian Jaya</strong>, jaringan
            distribusi kami telah menghantarkan ribuan alat, membangun ratusan
            gym, dan menjadi mitra terpercaya banyak coach & pemilik usaha
            fitness.
          </p>
        </div>
      </section>

      {/* SPONSORSHIP */}
      <section className="border-y border-border bg-secondary/30 py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-8 rounded-3xl border border-border bg-gradient-hero p-10 text-primary-foreground shadow-elegant md:grid-cols-[auto_1fr] md:items-center md:p-14">
            <div className="grid h-24 w-24 shrink-0 place-items-center rounded-2xl bg-accent text-accent-foreground">
              <Trophy className="h-12 w-12" />
            </div>
            <div>
              <Badge className="border-white/20 bg-white/10 text-white">
                Sponsor Utama
              </Badge>
              <h2 className="mt-3 font-display text-3xl font-bold text-white sm:text-4xl">
                Kejurda Binaraga Piala KONI — Sportofit
              </h2>
              <p className="mt-3 max-w-2xl text-white/75">
                Kami bangga menjadi sponsor utama Kejuaraan Daerah Binaraga
                Piala KONI, mendukung atlet dan komunitas olahraga tanah air.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* MILESTONES */}
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <h2 className="font-display text-3xl font-bold tracking-tight sm:text-4xl">
          Milestone Sportofit
        </h2>
        <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {[
            { icon: Users, k: "1000+", v: "Fitness center dilayani" },
            { icon: MapPin, k: "34", v: "Provinsi terjangkau, Aceh–Papua" },
            { icon: Award, k: "BUMN", v: "Instansi pemerintah & korporat" },
            { icon: Newspaper, k: "20+", v: "Tahun pengalaman industri" },
          ].map((m) => (
            <Card key={m.v} className="border-border/60 p-6 shadow-card">
              <m.icon className="h-8 w-8 text-accent" />
              <div className="mt-4 font-display text-3xl font-bold">{m.k}</div>
              <div className="mt-1 text-sm text-muted-foreground">{m.v}</div>
            </Card>
          ))}
        </div>
      </section>

      {/* MEDIA HIGHLIGHTS */}
      <section className="border-t border-border bg-secondary/30 py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-sm font-semibold uppercase tracking-widest text-accent">
            Media Highlights
          </p>
          <h2 className="mt-2 font-display text-3xl font-bold tracking-tight sm:text-4xl">
            Sportofit di berbagai media
          </h2>
          <div className="mt-8 grid grid-cols-2 gap-4 md:grid-cols-4">
            {["JAWA POS", "SURYA", "TRIBUN", "DETIK"].map((m) => (
              <div
                key={m}
                className="grid h-24 place-items-center rounded-xl border border-border bg-background font-display text-xl font-bold tracking-widest text-muted-foreground"
              >
                {m}
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
