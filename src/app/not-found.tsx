import Link from "next/link";
import Container from "@/components/ui/Container";

export default function NotFound() {
  return (
    <section className="relative flex min-h-[80vh] items-center overflow-hidden bg-navy">
      <Container className="relative max-w-xl text-center">
        <p className="mb-4 text-xs font-medium text-gold-soft">
          404
        </p>
        <h1 className="font-heading text-3xl font-medium text-cream sm:text-4xl">
          Halaman tidak ditemukan
        </h1>
        <p className="mt-4 text-base leading-relaxed text-cream/70">
          Halaman yang kamu cari mungkin sudah dipindahkan atau belum
          tersedia.
        </p>
        <Link
          href="/"
          className="mt-8 inline-block rounded-control bg-gold px-6 py-3 text-sm font-medium text-navy transition-[transform,background-color] duration-150 hover:bg-gold-soft active:scale-[0.98]"
        >
          Kembali ke beranda
        </Link>
      </Container>
    </section>
  );
}
