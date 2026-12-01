import Image from "next/image";
import Link from "next/link";
import { site } from "@/data/site";

export default function Hero() {
  return (
    <section className="relative flex min-h-[92dvh] items-end overflow-hidden bg-navy sm:min-h-dvh">
      <Image
        src={site.heroImage}
        alt="Kebersamaan alumni KABISAT Angkatan Tujuh"
        fill
        priority
        sizes="100vw"
        className="object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-navy/95 via-navy/55 to-navy/20" />
      <div className="absolute inset-0 bg-gradient-to-r from-navy/80 via-navy/40 to-transparent sm:from-navy/85 sm:via-navy/45" />

      <div className="relative z-10 mx-auto w-full max-w-6xl px-6 pb-20 sm:px-8 sm:pb-24">
        <h1 className="font-heading text-5xl leading-[1.05] font-medium text-cream sm:text-7xl">
          KABISAT
          <span className="sr-only">
            {" "}Angkatan Tujuh — Komunitas Alumni Daarul Rahman 3
          </span>
        </h1>
        <p className="font-heading mt-2 text-2xl text-cream sm:text-3xl">
          Angkatan Tujuh
        </p>
        <span aria-hidden="true" className="mt-6 block h-0.5 w-10 bg-gold" />

        <p className="mt-6 max-w-xl text-lg font-medium text-gold-soft sm:text-xl">
          {site.tagline}
        </p>
        <p className="mt-3 max-w-md text-base leading-relaxed text-cream">
          {site.heroSubtext}
        </p>

        <div className="mt-10 flex flex-wrap items-center gap-4">
          <Link
            href="/program"
            className="rounded-control bg-gold px-6 py-3 text-sm font-medium text-navy transition-[transform,background-color] duration-150 hover:bg-gold-soft active:scale-[0.98]"
          >
            Lihat program
          </Link>
          <Link
            href="/tentang"
            className="rounded-control border border-cream/30 px-6 py-3 text-sm font-medium text-cream transition-colors duration-150 hover:border-cream/60 hover:bg-cream/10"
          >
            Tentang KABISAT
          </Link>
        </div>
      </div>
    </section>
  );
}
