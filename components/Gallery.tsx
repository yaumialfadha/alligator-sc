import Image from "next/image";
import Reveal from "@/components/Reveal";

const photos = [
  {
    src: "/gallery/kegiatan-1.jpg",
    alt: "Tim Alligator Swimming Club berfoto bersama dengan medali dan spanduk club",
    caption: "Tim ASC di ajang Swimming Carnival",
    wide: true,
  },
  {
    src: "/gallery/kegiatan-2.jpg",
    alt: "Tiga murid dengan medali di tepi kolam renang",
    caption: "Para juara kelompok usia dini",
  },
  {
    src: "/gallery/kegiatan-3.jpg",
    alt: "Murid memegang medali juara 1 di tepi kolam",
    caption: "Peraih medali emas Swimming Carnival",
  },
  {
    src: "/gallery/kegiatan-4.jpg",
    alt: "Murid mengacungkan jempol dengan medali juara 1",
    caption: "Medali pertama murid ASC",
  },
  {
    src: "/gallery/kegiatan-5.jpg",
    alt: "Tiga murid berpose dengan medali di tepi kolam",
    caption: "Peraih medali kelas Kids",
  },
  {
    src: "/gallery/kegiatan-6.jpg",
    alt: "Dua murid putri dengan medali juara 1 dan 2",
    caption: "Juara kelompok putri",
  },
];

export default function Gallery() {
  return (
    <section id="galeri" className="bg-water-800 py-20">
      <div className="mx-auto max-w-6xl px-4">
        <Reveal className="max-w-2xl">
          <p className="text-sm font-semibold uppercase tracking-[0.25em] text-water-300">
            Galeri
          </p>
          <h2 className="mt-3 font-display text-3xl font-extrabold text-white">
            Dokumentasi Kegiatan
          </h2>
        </Reveal>
        <div className="mt-12 grid grid-cols-2 gap-4 md:grid-cols-3">
          {photos.map((p, i) => (
            <Reveal
              key={p.src}
              delay={(i % 3) * 80}
              className={p.wide ? "col-span-2" : ""}
            >
              <figure className="group relative overflow-hidden rounded-lg ring-1 ring-water-600">
              <div className={`relative ${p.wide ? "aspect-[8/5]" : "aspect-[4/5]"}`}>
                <Image
                  src={p.src}
                  alt={p.alt}
                  fill
                  sizes="(max-width: 768px) 50vw, 33vw"
                  className="object-cover transition-transform duration-300 group-hover:scale-105"
                />
              </div>
              <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-water-900/90 to-transparent px-4 pb-3 pt-10 text-sm font-medium text-white">
                {p.caption}
              </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
