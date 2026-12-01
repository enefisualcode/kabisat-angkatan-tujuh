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
        "group flex h-full w-[min(22rem,calc(100vw-3rem))] shrink-0 snap-start flex-col overflow-hidden rounded-card border border-navy/10 bg-white shadow-sm transition-[box-shadow,border-color] duration-150 hover:border-navy/25 hover:shadow-[0_8px_24px_rgba(0,0,0,0.06)] sm:w-80",
        className
      )}
    >
      <div className="relative aspect-[16/9] overflow-hidden bg-navy/5">
        <Image
          src={program.coverImage ?? "/og-image.png"}
          alt={program.coverImage ? program.title : `Placeholder KABISAT untuk ${program.title}`}
          fill
          sizes="(max-width: 640px) min(352px, calc(100vw - 48px)), 320px"
          className="object-cover"
        />
        <div className="absolute top-3 left-3">
          <StatusBadge status={program.status} />
        </div>
      </div>

      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <h3 className="font-heading text-2xl font-medium leading-tight text-navy">
          {program.title}
        </h3>
        <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-navy/70">
          {program.shortDescription}
        </p>

        {dateValue || program.location ? (
          <div className="mt-5 space-y-2 border-t border-navy/10 pt-4 text-sm text-navy/70">
            {dateValue ? (
              <span className="flex items-center gap-2">
                <CalendarDays size={16} />
                {dateValue}
              </span>
            ) : null}
            {program.location ? (
              <span className="flex items-center gap-2">
                <MapPin size={16} />
                {program.location}
              </span>
            ) : null}
          </div>
        ) : null}

        <div className="mt-6 flex flex-1 items-end">
          <span className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-control bg-navy px-4 py-3 text-sm font-medium text-cream transition-colors group-hover:bg-navy-deep">
            Lihat detail program <ArrowRight size={16} />
          </span>
        </div>
      </div>
    </Link>
  );
}
