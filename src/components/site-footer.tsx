import { Link } from "@tanstack/react-router";
import { Dumbbell, MapPin, Phone, MessageCircle } from "lucide-react";
import { siteConfig } from "@/lib/site-config";

export function SiteFooter() {
  return (
    <footer className="border-t border-border bg-secondary/30">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:px-6 lg:grid-cols-4 lg:px-8">
        <div>
          <div className="flex items-center gap-2">
            <span className="grid h-9 w-9 place-items-center rounded-md bg-gradient-accent text-accent-foreground">
              <Dumbbell className="h-5 w-5" />
            </span>
            <span className="font-display text-xl font-bold">
              Sport<span className="text-accent">o</span>fit
            </span>
          </div>
          <p className="mt-4 text-sm text-muted-foreground">
            Penyedia alat fitness commercial & home use terlengkap di Indonesia.
            Dipercaya oleh BUMN, instansi pemerintah, dan ribuan fitness center
            dari Aceh hingga Papua.
          </p>
        </div>

        <div>
          <h4 className="font-display text-sm font-semibold uppercase tracking-wider">
            Menu
          </h4>
          <ul className="mt-4 space-y-2 text-sm">
            {siteConfig.navLinks.map((l) => (
              <li key={l.to}>
                <Link
                  to={l.to}
                  className="text-muted-foreground transition-colors hover:text-foreground"
                >
                  {l.label}
                </Link>
              </li>
            ))}
            <li>
              <Link
                to="/sitemap"
                className="text-muted-foreground transition-colors hover:text-foreground"
              >
                Sitemap
              </Link>
            </li>
          </ul>
        </div>

        {siteConfig.branches.map((b) => (
          <div key={b.name}>
            <h4 className="font-display text-sm font-semibold uppercase tracking-wider">
              {b.name}
            </h4>
            <ul className="mt-4 space-y-3 text-sm text-muted-foreground">
              <li className="flex gap-2">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                <span>{b.address}</span>
              </li>
              {b.phone !== "-" && (
                <li className="flex gap-2">
                  <Phone className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                  <span>{b.phone}</span>
                </li>
              )}
              <li className="flex gap-2">
                <MessageCircle className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                <span>WA Fitness: {b.waFitness}</span>
              </li>
              <li className="flex gap-2">
                <MessageCircle className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                <span>WA Suplemen: {b.waSuplemen}</span>
              </li>
            </ul>
          </div>
        ))}
      </div>

      <div className="border-t border-border">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-2 px-4 py-6 text-xs text-muted-foreground sm:flex-row sm:px-6 lg:px-8">
          <p>© {new Date().getFullYear()} CV Sportofit. Seluruh hak cipta dilindungi.</p>
          <p>Made with steel &amp; sweat in Surabaya.</p>
        </div>
      </div>
    </footer>
  );
}
