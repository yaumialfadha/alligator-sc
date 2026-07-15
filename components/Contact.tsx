import { site, waLink } from "@/lib/site";
import { ClockIcon, MapPinIcon, WhatsAppIcon } from "@/components/icons";
import Reveal from "@/components/Reveal";

const infos = [
  ...site.locations.map((loc) => ({
    icon: MapPinIcon,
    title: loc.area,
    lines: loc.venues,
  })),
  { icon: ClockIcon, title: "Jam Latihan", lines: [site.scheduleNote] },
  {
    icon: WhatsAppIcon,
    title: "WhatsApp & Instagram",
    lines: [site.whatsappDisplay, `@${site.instagram}`],
  },
];

export default function Contact() {
  return (
    <section id="kontak" className="bg-water-800 py-20 text-white">
      <div className="mx-auto max-w-6xl px-4">
        <div className="grid items-center gap-10 md:grid-cols-2">
          <Reveal>
            <p className="text-sm font-semibold uppercase tracking-[0.25em] text-water-300">
              Pendaftaran
            </p>
            <h2 className="mt-3 font-display text-3xl font-extrabold">
              Mulai dari Kelas Percobaan
            </h2>
            <p className="mt-4 max-w-md leading-relaxed text-water-100">
              Hubungi kami melalui WhatsApp untuk informasi jadwal, biaya, dan
              pendaftaran kelas percobaan gratis.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <a
                href={waLink()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-3 rounded-md bg-white px-7 py-3.5 font-bold text-water-800 hover:bg-water-100"
              >
                <WhatsAppIcon />
                Hubungi via WhatsApp
              </a>
              <a
                href={site.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center rounded-md border border-water-400 px-7 py-3.5 font-bold text-white hover:bg-water-700"
              >
                @{site.instagram}
              </a>
            </div>
          </Reveal>

          <div className="grid gap-4">
            {infos.map((info, i) => (
              <Reveal
                key={info.title}
                delay={i * 100}
                className="flex items-start gap-4 rounded-lg bg-water-700 p-5 ring-1 ring-water-600"
              >
                <span className="mt-0.5 text-water-300">
                  <info.icon />
                </span>
                <div>
                  <h3 className="font-bold">{info.title}</h3>
                  {info.lines.map((line) => (
                    <p key={line} className="mt-1 text-sm text-water-200">
                      {line}
                    </p>
                  ))}
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
