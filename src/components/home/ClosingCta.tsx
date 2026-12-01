import Link from "next/link";
import Container from "@/components/ui/Container";
import FadeIn from "@/components/ui/FadeIn";
import { site } from "@/data/site";

export default function ClosingCta() {
  return (
    <section className="relative overflow-hidden bg-navy py-20 sm:py-36">
      <Container className="relative max-w-2xl text-center">
        <FadeIn>
          <div className="space-y-5">
            {site.closingCta.lines.map((line, index) => (
              <p
                key={index}
                className={
                  index === 0
                    ? "font-heading text-3xl font-medium text-cream sm:text-4xl"
                    : "text-base leading-relaxed text-cream/85 sm:text-lg"
                }
              >
                {line}
              </p>
            ))}
          </div>
          <Link
            href="/program"
            className="mt-10 inline-block rounded-control bg-gold px-6 py-3 text-sm font-medium text-navy transition-[transform,background-color] duration-150 hover:bg-gold-soft active:scale-[0.98]"
          >
            Lihat program
          </Link>
        </FadeIn>
      </Container>
    </section>
  );
}
