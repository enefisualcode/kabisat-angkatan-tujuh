import Container from "@/components/ui/Container";

export default function PageHero({
  eyebrow,
  title,
  description,
  children,
}: {
  eyebrow: string;
  title: string;
  description?: string;
  children?: React.ReactNode;
}) {
  return (
    <section className="bg-navy pt-32 pb-16 sm:pt-40 sm:pb-20">
      <Container className="max-w-3xl">
        <p className="mb-4 text-sm font-medium text-gold-soft">{eyebrow}</p>
        <h1 className="font-heading text-4xl leading-[1.1] font-medium text-cream sm:text-5xl">
          {title}
        </h1>
        <span aria-hidden="true" className="mt-5 block h-0.5 w-10 bg-gold" />
        {description ? (
          <p className="mt-5 max-w-xl text-base leading-relaxed text-cream/85 sm:text-lg">
            {description}
          </p>
        ) : null}
        {children}
      </Container>
    </section>
  );
}
