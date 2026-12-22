import { PILLARS } from '../../data/homeContent';
import { LinkButton } from '../ui/Button';
import { SectionHeading } from '../ui/SectionHeading';

export function PillarsSection() {
  return (
    <section
      id="pillars"
      className="relative z-0 w-full bg-white px-6 md:px-[50px] pt-20 pb-[75px] lg:pt-[240px]"
    >
      <div className="mx-auto flex max-w-[1280px] flex-col gap-12">
        <SectionHeading
          title={
            <>
              Three Pillars.
              <br />
              One clear routine.
            </>
          }
          subtitle="A calm space dedicated to keeping daily prescriptions organized — where structured scheduling, high-contrast alerts and clinical adherence history come together for effortless peace of mind."
          titleClassName="max-w-[520px]"
        />

        <div className="grid grid-cols-1 gap-10 pt-2 md:grid-cols-3">
          {PILLARS.map((pillar) => (
            <article
              key={pillar.number}
              className="flex h-full flex-col justify-between gap-6"
            >
              <div className="flex flex-col gap-5">
                <div className="relative min-h-[380px] lg:min-h-[460px] w-full overflow-hidden border-2 border-white bg-cream-dark">
                  <img
                    src={pillar.image}
                    alt={pillar.imageAlt}
                    className="h-full w-full object-cover transition-transform duration-700 hover:scale-[1.03]"
                    onError={(e) => {
                      e.currentTarget.style.display = 'none';
                    }}
                  />
                  <div className="pointer-events-none absolute inset-0 bg-ink/10" />
                  <span className="pointer-events-none absolute bottom-4 left-4 bg-cream/92 px-3 py-1 font-sans text-[10px] font-medium uppercase tracking-[1.8px] text-ink">
                    {pillar.number}
                  </span>
                </div>

                <p className="font-sans text-[10px] font-normal uppercase tracking-[2px] text-ink">
                  {pillar.number} · {pillar.label}
                </p>

                <div className="flex flex-col gap-3 font-sans text-[16px] font-light leading-[24px] text-body">
                  <p>{pillar.lead}</p>
                  <p>{pillar.description}</p>
                </div>
              </div>

              <div>
                <LinkButton to={pillar.to}>{pillar.ctaLabel}</LinkButton>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
