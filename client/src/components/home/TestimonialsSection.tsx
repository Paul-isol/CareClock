import { useState } from 'react';
import { ChevronLeft, ChevronRight, Star, CheckCircle2 } from 'lucide-react';
import { TESTIMONIALS } from '../../data/homeContent';
import { SectionHeading } from '../ui/SectionHeading';
import { LinkButton } from '../ui/Button';

export function TestimonialsSection() {
  const [startIndex, setStartIndex] = useState(0);
  const visibleCount = 4;
  const maxStart = Math.max(0, TESTIMONIALS.length - visibleCount);

  const handlePrev = () => {
    setStartIndex((prev) => (prev <= 0 ? maxStart : prev - 1));
  };

  const handleNext = () => {
    setStartIndex((prev) => (prev >= maxStart ? 0 : prev + 1));
  };

  const visibleTestimonials = TESTIMONIALS.slice(
    startIndex,
    startIndex + visibleCount,
  );

  return (
    <section
      id="reviews"
      className="w-full bg-white px-6 md:px-[50px] pt-[75px] pb-[120px]"
    >
      <div className="mx-auto flex max-w-[1280px] flex-col items-center gap-8">
        <SectionHeading title="What Patients Think" />

        {/* 4-card carousel — mirrors Paper floating avatar card style */}
        <div className="relative w-full pt-12">
          {/* Desktop prev/next controls */}
          <button
            type="button"
            onClick={handlePrev}
            aria-label="Previous testimonials"
            className="hidden lg:inline-flex absolute -left-4 top-[58%] z-20 h-[34px] w-[34px] -translate-y-1/2 items-center justify-center rounded-full border border-border bg-white text-body transition-colors hover:border-ink hover:text-ink cursor-pointer"
          >
            <ChevronLeft size={16} />
          </button>
          <button
            type="button"
            onClick={handleNext}
            aria-label="Next testimonials"
            className="hidden lg:inline-flex absolute -right-4 top-[58%] z-20 h-[34px] w-[34px] -translate-y-1/2 items-center justify-center rounded-full border border-border bg-white text-body transition-colors hover:border-ink hover:text-ink cursor-pointer"
          >
            <ChevronRight size={16} />
          </button>

          <div className="grid grid-cols-1 gap-x-4 gap-y-14 sm:grid-cols-2 lg:grid-cols-4">
            {visibleTestimonials.map((item) => (
              <article
                key={item.id}
                className="relative flex flex-col items-center rounded-[12px] border border-border bg-white px-5 pb-6 pt-11 text-center"
              >
                {/* Floating circular avatar — exact Paper silhouette */}
                <div
                  className="absolute -top-8 left-1/2 flex h-[64px] w-[64px] -translate-x-1/2 items-center justify-center rounded-full border-4 border-white font-sans text-[18px] font-medium text-white shadow-sm"
                  style={{ backgroundColor: item.avatarBg }}
                >
                  {item.initials}
                </div>

                <h3 className="font-sans text-[15px] font-semibold leading-[21px] text-ink">
                  {item.name}
                </h3>
                <p className="font-sans text-[13px] font-normal text-muted">
                  {item.role} · {item.timeAgo}
                </p>

                <div className="my-3 flex items-center justify-center gap-0.5">
                  {Array.from({ length: item.rating }).map((_, idx) => (
                    <Star
                      key={idx}
                      size={15}
                      className="fill-[#E5A93B] text-[#E5A93B]"
                    />
                  ))}
                  <CheckCircle2
                    size={14}
                    className="ml-1.5 text-[#3B82F6] fill-[#3B82F6]/15"
                  />
                </div>

                <p className="font-sans text-[14px] font-light leading-[21px] text-body">
                  {item.quote}
                </p>
              </article>
            ))}
          </div>
        </div>

        {/* Summary rating line — mirrors Paper */}
        <p className="font-sans text-[13px] text-body">
          Patient rating score: <strong className="font-semibold text-ink">5.0</strong>{' '}
          of 5, based on <strong className="font-semibold text-ink">148</strong>{' '}
          reviews
        </p>

        <LinkButton to="/dashboard">Start Tracking Today</LinkButton>
      </div>
    </section>
  );
}
