import Image from "next/image";

type Coach = {
  name: string;
  role: string;
  photo?: string;
  initials: string;
};

const coaches: Coach[] = [
  {
    name: "Coach Pandu",
    role: "Pelatih Alligator Swimming Club",
    photo: "/coaches/pandu.jpg",
    initials: "P",
  },
];

export default function Coaches() {
  return (
    <section id="pelatih" className="mx-auto max-w-6xl px-4 py-20">
      <div className="max-w-2xl">
        <p className="text-sm font-semibold uppercase tracking-[0.25em] text-water-600">
          Tim Pelatih
        </p>
        <h2 className="mt-3 font-display text-3xl font-extrabold text-water-900">
          Dibimbing Pelatih Berpengalaman
        </h2>
      </div>
      <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {coaches.map((c) => (
          <div
            key={c.name}
            className="rounded-xl bg-white p-6 shadow-sm ring-1 ring-water-100"
          >
            {c.photo ? (
              <div className="relative h-24 w-24 overflow-hidden rounded-full ring-2 ring-water-100">
                <Image
                  src={c.photo}
                  alt={`Foto ${c.name}`}
                  fill
                  sizes="96px"
                  className="object-cover"
                />
              </div>
            ) : (
              <div className="flex h-24 w-24 items-center justify-center rounded-full bg-water-700 font-display text-2xl font-bold text-white">
                {c.initials}
              </div>
            )}
            <h3 className="mt-4 font-display text-lg font-bold text-water-900">
              {c.name}
            </h3>
            <p className="mt-1 text-sm font-medium text-water-700">{c.role}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
