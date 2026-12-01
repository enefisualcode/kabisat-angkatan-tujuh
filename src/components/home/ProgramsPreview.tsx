import Link from "next/link";
import { ArrowRight } from "lucide-react";
import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import FadeIn from "@/components/ui/FadeIn";
import ProgramCard from "@/components/program/ProgramCard";
import { programs } from "@/data/programs";

export default function ProgramsPreview() {
  const featured = programs.slice(0, 3);

  return (
    <section id="program" className="scroll-mt-24 py-16 sm:py-28">
      <Container>
        <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
          <FadeIn>
            <SectionHeading
              eyebrow="Program"
              title="Agenda dan acara"
              description="Ikuti perkembangan program dan kegiatan KABISAT Angkatan Tujuh."
            />
          </FadeIn>
          <FadeIn delay={0.1}>
            <Link
              href="/program"
              className="hidden items-center gap-2 text-sm font-medium text-navy link-underline sm:flex"
            >
              Lihat semua program
              <ArrowRight size={16} />
            </Link>
          </FadeIn>
        </div>

        <div className="-mx-6 mt-12 flex snap-x snap-mandatory scroll-px-6 sm:scroll-px-8 gap-5 overflow-x-auto px-6 pb-4 [-ms-overflow-style:none] [scrollbar-width:none] sm:-mx-8 sm:px-8 [&::-webkit-scrollbar]:hidden">
          {featured.map((program, index) => (
            <FadeIn key={program.id} delay={index * 0.1} className="shrink-0 snap-start">
              <ProgramCard program={program} />
            </FadeIn>
          ))}
        </div>

        <div className="mt-10 sm:hidden">
          <Link
            href="/program"
            className="flex items-center justify-center gap-2 rounded-control border border-navy/15 py-3 text-sm font-medium text-navy"
          >
            Lihat semua program
            <ArrowRight size={16} />
          </Link>
        </div>
      </Container>
    </section>
  );
}
