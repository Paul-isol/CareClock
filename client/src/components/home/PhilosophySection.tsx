import { LinkButton } from '../ui/Button';

export function PhilosophySection() {
  return (
    <section className="w-full bg-white px-6 md:px-[50px]">
      <div className="mx-auto flex max-w-[1280px] flex-col items-center gap-5 border-t border-divider/60 py-[75px] text-center">
        <span className="font-sans text-[10px] font-normal uppercase tracking-[2px] leading-none text-ink">
          Philosophy
        </span>
        <blockquote className="max-w-[680px] font-serif text-[38px] md:text-[56px] font-light leading-[1.05] text-ink">
          “A routine so calm and dependable, you never have to wonder if you
          took today’s dose.”
        </blockquote>
        <p className="max-w-[760px] font-sans text-[16px] font-light leading-[24px] text-body mb-3">
          Most health apps overwhelm patients with tiny controls and relentless
          noise. CareClock focuses on dignity, clarity and clinical accuracy —
          preserving every historical dose log so patients, families and
          physicians share one trustworthy record.
        </p>
        <LinkButton to="/philosophy">Find Out More</LinkButton>
      </div>
    </section>
  );
}
