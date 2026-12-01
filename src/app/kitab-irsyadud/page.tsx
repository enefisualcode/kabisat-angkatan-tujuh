import { Download, FileText } from "lucide-react";
import PageHero from "@/components/layout/PageHero";
import Container from "@/components/ui/Container";
import { createPageMetadata } from "@/lib/metadata";

export const metadata = createPageMetadata({
  title: "Kitab & Irsyadud",
  description:
    "Unduh kitab pilihan dan Irsyadud Thalabah untuk keluarga alumni KABISAT Angkatan Tujuh.",
  path: "/kitab-irsyadud",
});

const books = [
  {
    title: "Irsyadud Thalabah",
    arabicTitle: "إِرْشَادُ الطَّلَبَةِ",
    description: "Bacaan dan panduan untuk para penuntut ilmu.",
    href: "/kitab-dan-irsyadud/irsyadud-thalabah.pdf",
    size: "1,9 MB",
  },
  {
    title: "Intabah Dinuka Fil Khatar",
    arabicTitle: "انتبه دينك فى الخطر",
    description: "Kitab pengingat untuk menjaga agama dan kehidupan.",
    href: "/kitab-dan-irsyadud/kitab-intabah-dinuka-fil-khatar.pdf",
    size: "5,4 MB",
  },
];

export default function KitabIrsyadudPage() {
  return (
    <>
      <PageHero
        eyebrow="Bahan Bacaan"
        title="Kitab & Irsyadud"
        description="Kumpulan kitab pilihan yang dapat dibaca dan diunduh oleh alumni KABISAT Angkatan Tujuh."
      />

      <section className="py-16 sm:py-20">
        <Container>
          <div className="grid gap-6 sm:grid-cols-2">
            {books.map((book) => (
              <article
                key={book.href}
                className="flex h-full flex-col rounded-card border border-navy/10 bg-white p-7 sm:p-8"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-control bg-gold/15 text-gold-dark">
                  <FileText size={22} />
                </div>
                <p className="mt-6 text-right text-lg text-navy/70" dir="rtl">
                  {book.arabicTitle}
                </p>
                <h2 className="mt-2 font-heading text-2xl font-medium text-navy">
                  {book.title}
                </h2>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-navy/70 sm:text-base">
                  {book.description}
                </p>
                <div className="mt-7 flex items-center justify-between gap-4 border-t border-navy/10 pt-5">
                  <span className="text-xs text-navy/70">PDF · {book.size}</span>
                  <a
                    href={book.href}
                    download
                    className="inline-flex items-center gap-2 rounded-control bg-gold px-4 py-3 text-sm font-medium text-navy transition-[transform,background-color] duration-150 hover:bg-gold-soft active:scale-[0.98]"
                  >
                    Unduh PDF
                    <Download size={16} />
                  </a>
                </div>
              </article>
            ))}
          </div>
        </Container>
      </section>
    </>
  );
}
