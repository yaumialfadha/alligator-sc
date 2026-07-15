import Image from "next/image";
import { site, waLink } from "@/lib/site";

const stats = [
  { value: "10+", label: "Tahun pengalaman" },
  { value: "500+", label: "Murid lulus program" },
  { value: "8", label: "Pelatih bersertifikat" },
];

export default function Hero() {
  return (
    <section className="bg-water-800 text-white">
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-4 py-12 md:grid-cols-[1.2fr_1fr] md:py-28">
        <div>
          <div className="animate-fade-up mb-6 flex items-center gap-4 md:hidden">
            <Image
              src="/asc-logo.png"
              alt={`Logo ${site.name}`}
              width={72}
              height={72}
              priority
              className="rounded-full"
            />
            <p className="text-sm font-semibold uppercase tracking-[0.25em] text-water-300">
              Sekolah Renang Anak &amp; Remaja
            </p>
          </div>
          <p className="animate-fade-up mb-4 hidden text-sm font-semibold uppercase tracking-[0.25em] text-water-300 md:block">
            Sekolah Renang Anak &amp; Remaja
          </p>
          <h1
            className="animate-fade-up font-display text-4xl font-extrabold leading-tight md:text-5xl"
            style={{ animationDelay: "100ms" }}
          >
            {site.tagline}
          </h1>
          <p
            className="animate-fade-up mt-5 max-w-xl text-lg leading-relaxed text-water-100"
            style={{ animationDelay: "200ms" }}
          >
            {site.description}
          </p>
          <div
            className="animate-fade-up mt-9 flex flex-wrap gap-4"
            style={{ animationDelay: "300ms" }}
          >
            <a
              href={waLink()}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-md bg-white px-7 py-3.5 font-bold text-water-800 hover:bg-water-100"
            >
              Jadwalkan Kelas Percobaan
            </a>
            <a
              href="#program"
              className="rounded-md border border-water-400 px-7 py-3.5 font-bold text-white hover:bg-water-700"
            >
              Lihat Program
            </a>
          </div>
          <dl
            className="animate-fade-up mt-12 grid max-w-md grid-cols-3 gap-6 border-t border-water-700 pt-8"
            style={{ animationDelay: "400ms" }}
          >
            {stats.map((s) => (
              <div key={s.label}>
                <dt className="sr-only">{s.label}</dt>
                <dd className="font-display text-3xl font-extrabold">{s.value}</dd>
                <dd className="mt-1 text-sm text-water-300">{s.label}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div
          className="animate-fade-up hidden justify-center md:flex"
          style={{ animationDelay: "250ms" }}
        >
          <Image
            src="/asc-logo.png"
            alt={`Logo ${site.name}`}
            width={320}
            height={320}
            priority
            className="rounded-full ring-8 ring-water-700"
          />
        </div>
      </div>
    </section>
  );
}
