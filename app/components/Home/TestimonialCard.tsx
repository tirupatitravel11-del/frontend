import Link from "next/link";
import { Calendar, Quote, Star } from "lucide-react";

interface Props {
  id?: number;
  name: string;
  location: string;
  date?: string;
  dateLabel?: string;
  routeLabel?: string;
  routeHref?: string;
  vehicle?: string;
  rating: number;
  review: string;
  image: string;
}

export default function TestimonialCard({
  id,
  name,
  location,
  date,
  dateLabel,
  routeLabel,
  routeHref,
  vehicle,
  rating,
  review,
}: Props) {
  const anchorId = id ? `review-${id}` : undefined;

  return (
    <article
      id={anchorId}
      className="group flex h-full flex-col rounded-3xl border border-stone-200 bg-white p-8 shadow-md transition-all duration-300 hover:-translate-y-2 hover:border-gold hover:shadow-2xl"
    >
      <div className="mb-4 flex items-center justify-between gap-2">
        <Quote className="text-gold" size={36} />
        {dateLabel && (
          <time
            dateTime={date}
            className="inline-flex items-center gap-1.5 rounded-full bg-stone-100 px-3 py-1 text-xs font-medium text-stone-600"
          >
            <Calendar size={12} className="text-gold" />
            {dateLabel}
          </time>
        )}
      </div>

      <p className="flex-1 leading-7 text-stone-600">&ldquo;{review}&rdquo;</p>

      <div className="mt-5 flex items-center justify-between gap-2">
        <div className="flex gap-1">
          {Array.from({ length: rating }).map((_, index) => (
            <Star
              key={index}
              size={17}
              fill="currentColor"
              className="text-gold"
            />
          ))}
        </div>
        {vehicle && (
          <span className="text-xs font-medium text-stone-500">{vehicle}</span>
        )}
      </div>

      <div className="mt-6 border-t border-stone-100 pt-4">
        <h3 className="font-bold text-stone-900">{name}</h3>
        <div className="mt-1 flex flex-wrap items-center justify-between gap-2 text-sm text-stone-500">
          <span>{location}</span>
          {routeLabel && routeHref && (
            <Link
              href={routeHref}
              className="text-xs font-semibold text-gold hover:underline"
            >
              {routeLabel} →
            </Link>
          )}
        </div>
      </div>
    </article>
  );
}
