import Reveal from "@/components/Reveal";

const faqs = [
  {
    q: "Mulai usia berapa anak dapat mengikuti kelas?",
    a: "Kelas Baby Gator menerima anak mulai usia 4 tahun. Untuk usia di bawah itu, silakan konsultasikan terlebih dahulu melalui WhatsApp.",
  },
  {
    q: "Apakah tersedia kelas percobaan?",
    a: "Ya. Setiap calon murid mendapat satu kali kelas percobaan gratis untuk mengenal pelatih dan suasana latihan sebelum mendaftar.",
  },
  {
    q: "Berapa lama satu sesi latihan?",
    a: "Satu sesi berlangsung 60 menit termasuk pemanasan, dengan frekuensi satu hingga dua kali per minggu sesuai paket yang dipilih.",
  },
  {
    q: "Apa saja yang perlu dibawa saat latihan?",
    a: "Baju renang, kacamata renang, handuk, dan air minum. Papan latihan dan alat bantu lainnya disediakan oleh club.",
  },
  {
    q: "Bagaimana jika murid berhalangan hadir?",
    a: "Sesi yang terlewat dapat diganti pada jadwal lain di bulan yang sama dengan konfirmasi minimal satu hari sebelumnya.",
  },
];

export default function Faq() {
  return (
    <section id="faq" className="bg-water-50 py-20">
      <div className="mx-auto max-w-3xl px-4">
        <Reveal>
          <p className="text-sm font-semibold uppercase tracking-[0.25em] text-water-600">
            FAQ
          </p>
          <h2 className="mt-3 font-display text-3xl font-extrabold text-water-900">
            Pertanyaan yang Sering Diajukan
          </h2>
        </Reveal>
        <Reveal
          delay={100}
          className="mt-10 divide-y divide-water-100 rounded-xl bg-white shadow-sm ring-1 ring-water-100"
        >
          {faqs.map((f) => (
            <details key={f.q} className="group p-6">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-bold text-water-900">
                {f.q}
                <svg
                  className="h-5 w-5 shrink-0 text-water-600 transition-transform group-open:rotate-180"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="m6 9 6 6 6-6" />
                </svg>
              </summary>
              <p className="mt-3 leading-relaxed text-slate-600">{f.a}</p>
            </details>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
