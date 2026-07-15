import Image from "next/image";
import { site } from "@/lib/site";

export default function Footer() {
  return (
    <footer className="mt-auto bg-water-900 py-8 text-water-100">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-3 px-4 text-center">
        <Image
          src="/asc-logo.png"
          alt={`Logo ${site.name}`}
          width={56}
          height={56}
          className="rounded-full"
        />
        <p className="font-display font-bold">{site.name}</p>
        <p className="text-sm text-water-300">{site.address}</p>
        <a
          href={site.instagramUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="text-sm font-semibold text-water-200 hover:text-white"
        >
          Instagram @{site.instagram}
        </a>
        <p className="text-sm text-water-300">
          © {new Date().getFullYear()} {site.name}. Seluruh hak cipta.
        </p>
      </div>
    </footer>
  );
}
