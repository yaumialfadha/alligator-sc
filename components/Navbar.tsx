"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { site, waLink } from "@/lib/site";

const links = [
  { href: "#tentang", label: "Tentang" },
  { href: "#program", label: "Program" },
  { href: "#pelatih", label: "Pelatih" },
  { href: "#galeri", label: "Galeri" },
  { href: "#faq", label: "FAQ" },
  { href: "#kontak", label: "Kontak" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-white/90 backdrop-blur border-b border-water-100">
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
        <Link href="#" className="flex items-center gap-3">
          <Image
            src="/asc-logo.png"
            alt={`Logo ${site.name}`}
            width={44}
            height={44}
            className="rounded-full ring-1 ring-water-100"
          />
          <span className="font-display text-lg font-extrabold text-water-900 leading-tight">
            ALLIGATOR
            <span className="block text-xs font-semibold tracking-[0.2em] text-water-600">
              SWIMMING CLUB
            </span>
          </span>
        </Link>

        <ul className="hidden items-center gap-6 md:flex">
          {links.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                className="text-sm font-semibold text-water-700 hover:text-water-500"
              >
                {l.label}
              </a>
            </li>
          ))}
          <li>
            <a
              href={waLink()}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-md bg-water-700 px-5 py-2.5 text-sm font-bold text-white hover:bg-water-800"
            >
              Daftar Sekarang
            </a>
          </li>
        </ul>

        <div className="flex items-center gap-2 md:hidden">
          <a
            href={waLink()}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-md bg-water-700 px-4 py-2 text-sm font-bold text-white"
          >
            Daftar
          </a>
          <button
            type="button"
            aria-label={open ? "Tutup menu" : "Buka menu"}
            aria-expanded={open}
            onClick={() => setOpen(!open)}
            className="rounded-lg p-2 text-water-700 hover:bg-water-50"
          >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
            {open ? (
              <path d="M6 6l12 12M18 6L6 18" />
            ) : (
              <path d="M4 7h16M4 12h16M4 17h16" />
            )}
          </svg>
          </button>
        </div>
      </nav>

      {open && (
        <ul
          className="animate-fade-up md:hidden border-t border-water-100 bg-white px-4 pb-4"
          style={{ animationDuration: "0.25s" }}
        >
          {links.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                onClick={() => setOpen(false)}
                className="block py-3 font-semibold text-water-700 border-b border-water-50"
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>
      )}
    </header>
  );
}
