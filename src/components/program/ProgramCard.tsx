import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CalendarDays, MapPin } from "lucide-react";
import StatusBadge from "@/components/ui/StatusBadge";
import { cn, formatProgramDate } from "@/lib/utils";
import type { Program } from "@/types";

export default function ProgramCard({
  program,
  className,
}: {
  program: Program;
  className?: string;
}) {
  const dateValue = formatProgramDate(
    program.status === "completed" && program.actualDate
      ? program.actualDate
      : program.estimatedDate
  );

  return (
    <Link
      href={`/program/${program.slug}`}
      className={cn(
        "group flex h-full w-[min(22rem,calc(100vw-3rem))] shrink-0 snap-start flex-col overflow-hidden rounded-card border border-navy/10 bg-white shadow-sm transition-[box-shadow,transform] duration-300 hover:-translate-y-0.5 hover:shadow-lg hover:shadow-navy/10 sm:w-80",
        className
      )}
    >
      <div className="relative aspect-[16/9] overflow-hidden bg-navy/5">
        <Image
          src={program.coverImage ?? "/og-image.png"}
          alt={program.coverImage ? program.title : `Placeholder KABISAT untuk ${program.title}`}
          fill
          sizes="(max-width: 640px) min(352px, calc(100vw - 48px)), 320px"
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute top-3 left-3">
          <StatusBadge status={program.status} />
        </div>
      </div>

      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <p className="text-xs font-bold tracking-[0.16em] text-gold-dark uppercase">Program KABISAT</p>
        <h3 className="mt-2 font-heading text-2xl font-bold leading-tight text-navy">
          {program.title}
        </h3>
        <p className="mt-1.5 line-clamp-2 text-sm leading-relaxed text-navy/65">
          {program.shortDescription}
        </p>

        {dateValue || program.location ? (
          <div className="mt-5 space-y-2 border-t border-navy/10 pt-4 text-sm text-navy/65">
            {dateValue ? (
              <span className="flex items-center gap-1">
                <CalendarDays size={12} />
                {dateValue}
              </span>
            ) : null}
            {program.location ? (
              <span className="flex items-center gap-1">
                <MapPin size={12} />
                {program.location}
              </span>
            ) : null}
          </div>
        ) : null}

        <div className="mt-6 flex flex-1 items-end">
          <span className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-navy px-4 py-3 text-sm font-semibold text-cream transition-colors group-hover:bg-navy-deep">
            Lihat Detail Program <ArrowRight size={16} className="transition-transform duration-300 group-hover:translate-x-0.5" />
          </span>
        </div>
      </div>
    </Link>
  );
}
