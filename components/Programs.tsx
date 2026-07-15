import { waLink } from "@/lib/site";
import { CheckIcon } from "@/components/icons";
import Reveal from "@/components/Reveal";

const programs = [
  {
    name: "Toddler Class",
    age: "Balita — Boys & Girls",
    desc: "Pengenalan air dan pembentukan rasa aman sebagai fondasi belajar renang sejak dini.",
    points: [
      "Adaptasi dan keberanian di air",
      "Teknik napas dan mengapung dasar",
      "Latihan motorik dalam air",
    ],
  },
  {
    name: "Kids Class",
    age: "Anak & Remaja — Boys & Girls",
    desc: "Penguasaan teknik gaya renang secara berjenjang hingga siap berkompetisi.",
    points: [
      "Gaya bebas dan gaya punggung",
      "Persiapan gaya dada dan kupu-kupu",
      "Pembinaan endurance dan kompetisi",
    ],
  },
];

export default function Programs() {
  return (
    <section id="program" className="bg-water-50 py-20">
      <div className="mx-auto max-w-6xl px-4">
        <Reveal className="max-w-2xl">
          <p className="text-sm font-semibold uppercase tracking-[0.25em] text-water-600">
            Program
          </p>
          <h2 className="mt-3 font-display text-3xl font-extrabold text-water-900">
            Jenjang Kelas Sesuai Usia
          </h2>
          <p className="mt-4 leading-relaxed text-slate-600">
            Setiap kelas dibatasi maksimal enam murid per pelatih agar setiap anak
            mendapat perhatian penuh.
          </p>
        </Reveal>

        <div className="mx-auto mt-12 grid max-w-4xl gap-6 md:grid-cols-2">
          {programs.map((p, i) => (
            <Reveal
              key={p.name}
              delay={i * 120}
              className="flex flex-col overflow-hidden rounded-xl bg-white shadow-sm ring-1 ring-water-100 hover:-translate-y-1 hover:shadow-lg"
            >
              <div className="bg-water-700 px-7 py-5 text-white">
                <h3 className="font-display text-xl font-bold">{p.name}</h3>
                <p className="mt-1 text-sm font-medium text-water-200">
                  Usia {p.age}
                </p>
              </div>
              <div className="flex flex-1 flex-col p-7">
                <p className="text-sm leading-relaxed text-slate-600">{p.desc}</p>
                <ul className="mt-5 flex-1 space-y-3 text-sm text-slate-700">
                  {p.points.map((pt) => (
                    <li key={pt} className="flex items-start gap-2.5">
                      <span className="mt-0.5 text-water-600">
                        <CheckIcon />
                      </span>
                      {pt}
                    </li>
                  ))}
                </ul>
                <a
                  href={waLink()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-7 rounded-md bg-water-700 py-2.5 text-center text-sm font-bold text-white hover:bg-water-800"
                >
                  Tanya Jadwal &amp; Biaya
                </a>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
