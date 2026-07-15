export const site = {
  name: "Alligator Swimming Club",
  shortName: "Alligator SC",
  tagline: "Membentuk Perenang Muda yang Percaya Diri",
  description:
    "Sekolah renang untuk anak dan remaja dengan pelatih bersertifikat nasional, kurikulum berjenjang, dan standar keamanan yang ketat.",
  whatsapp: "6285717594165",
  whatsappDisplay: "+62 857-1759-4165",
  whatsappMessage:
    "Halo Alligator Swimming Club, saya ingin bertanya tentang pendaftaran kelas renang.",
  instagram: "alligator_sc",
  instagramUrl: "https://www.instagram.com/alligator_sc/",
  address: "Marinir Cilandak KKO, Cilandak, Jakarta Selatan",
  locations: [
    {
      area: "ASC Jakarta Selatan",
      venues: ["Marinir Cilandak KKO, Cilandak (lokasi utama)", "Jagakarsa", "Pondok Indah"],
    },
    {
      area: "ASC Tangerang",
      venues: ["BSD"],
    },
  ],
  scheduleNote: "Selasa–Minggu, 07.00–17.00 WIB",
};

export const waLink = () =>
  `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(site.whatsappMessage)}`;
