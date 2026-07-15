import { AwardIcon, ChartIcon, ShieldIcon, UsersIcon } from "@/components/icons";
import Reveal from "@/components/Reveal";

const features = [
  {
    icon: AwardIcon,
    title: "Pelatih Bersertifikat",
    desc: "Seluruh pelatih tersertifikasi nasional dan berpengalaman menangani usia dini hingga remaja.",
  },
  {
    icon: ChartIcon,
    title: "Kurikulum Berjenjang",
    desc: "Materi tersusun per level, dari adaptasi air hingga penguasaan empat gaya renang, dengan evaluasi berkala.",
  },
  {
    icon: ShieldIcon,
    title: "Standar Keamanan",
    desc: "Rasio maksimal enam murid per pelatih dan pengawasan penuh selama sesi berlangsung.",
  },
  {
    icon: UsersIcon,
    title: "Pendekatan Sesuai Usia",
    desc: "Metode latihan disesuaikan dengan tahap perkembangan anak agar proses belajar efektif dan nyaman.",
  },
];

export default function About() {
  return (
    <section id="tentang" className="mx-auto max-w-6xl px-4 py-20">
      <Reveal className="max-w-2xl">
        <p className="text-sm font-semibold uppercase tracking-[0.25em] text-water-600">
          Tentang Kami
        </p>
        <h2 className="mt-3 font-display text-3xl font-extrabold text-water-900">
          Standar Pembinaan yang Terukur
        </h2>
        <p className="mt-4 leading-relaxed text-slate-600">
          Alligator Swimming Club berfokus pada pembinaan renang usia dini hingga
          remaja. Setiap murid mengikuti jenjang yang jelas, dengan laporan
          perkembangan yang dapat dipantau orang tua.
        </p>
      </Reveal>
      <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
        {features.map((f, i) => (
          <Reveal key={f.title} delay={i * 100}>
            <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-water-700 text-white">
              <f.icon />
            </div>
            <h3 className="mt-4 font-display text-lg font-bold text-water-900">
              {f.title}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">{f.desc}</p>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
