import { StarIcon } from "@/components/icons";
import Reveal from "@/components/Reveal";

const testimonials = [
  {
    quote:
      "Anak saya awalnya takut air. Pendekatan pelatihnya bertahap dan sabar, sekarang ia justru menantikan jadwal latihan.",
    name: "Ratna Dewi",
    role: "Orang tua murid Baby Gator",
  },
  {
    quote:
      "Perkembangannya terukur dan ada evaluasi di setiap level. Dalam enam bulan anak saya menguasai gaya bebas dan gaya punggung.",
    name: "Dimas Herlambang",
    role: "Orang tua murid Junior Gator",
  },
  {
    quote:
      "Program latihannya terstruktur dan disiplin. Berkat pembinaan di sini saya lolos seleksi tim renang sekolah.",
    name: "Keisha, 15 tahun",
    role: "Murid kelas Teen & Prestasi",
  },
];

export default function Testimonials() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-20">
      <Reveal className="max-w-2xl">
        <p className="text-sm font-semibold uppercase tracking-[0.25em] text-water-600">
          Testimoni
        </p>
        <h2 className="mt-3 font-display text-3xl font-extrabold text-water-900">
          Apa Kata Orang Tua &amp; Murid
        </h2>
      </Reveal>
      <div className="mt-12 grid gap-6 md:grid-cols-3">
        {testimonials.map((t, i) => (
          <Reveal key={t.name} delay={i * 100}>
            <figure className="flex h-full flex-col rounded-xl bg-white p-7 shadow-sm ring-1 ring-water-100">
            <div className="flex gap-1 text-water-600" aria-label="Rating 5 dari 5">
              {Array.from({ length: 5 }, (_, i) => (
                <StarIcon key={i} />
              ))}
            </div>
            <blockquote className="mt-4 flex-1 leading-relaxed text-slate-700">
              “{t.quote}”
            </blockquote>
            <figcaption className="mt-6 border-t border-water-100 pt-4">
              <p className="font-bold text-water-900">{t.name}</p>
              <p className="text-sm text-slate-500">{t.role}</p>
            </figcaption>
            </figure>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
