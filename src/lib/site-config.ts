export const siteConfig = {
  name: "Sportofit",
  tagline: "Jual Alat Fitness Murah & Commercial Terlengkap",
  waPrimary: "6281234575178",
  waPrimaryDisplay: "081-234575178",
  waSuplemen: "6281336761466",
  waSuplemenDisplay: "081-336761466",
  phonePusat: "03187852777",
  phonePusatDisplay: "031-87852777",
  waLink(number: string, text = "Halo Sportofit, saya tertarik dengan alat fitness Anda.") {
    return `https://wa.me/${number}?text=${encodeURIComponent(text)}`;
  },
  branches: [
    {
      name: "Sportofit Pusat — Surabaya",
      address:
        "Ruko Royal Paka AA-18, Jl. Royal Paka No. 38, Gunung Anyar, Surabaya",
      phone: "031-87852777",
      waFitness: "081-234575178",
      waSuplemen: "081-336761466",
    },
    {
      name: "Sportofit Cabang — Jakarta",
      address:
        "Mall Taman Palem Lt. 3 Blok B-53, Cengkareng, Jakarta Barat",
      phone: "-",
      waFitness: "081-234575178",
      waSuplemen: "081-336761466",
    },
  ],
  navLinks: [
    { to: "/", label: "Home" },
    { to: "/produk", label: "Produk" },
    { to: "/cara-pesan", label: "Cara Pesan" },
    { to: "/tentang-kami", label: "Tentang Kami" },
    { to: "/hubungi-kami", label: "Hubungi Kami" },
  ] as const,
};
