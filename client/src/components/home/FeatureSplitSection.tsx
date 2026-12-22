import { LinkButton } from '../ui/Button';

export function FeatureSplitSection() {
  return (
    <section className="w-full bg-white px-6 md:px-[50px] py-[75px]">
      <div className="mx-auto flex max-w-[1280px] flex-col gap-12 lg:flex-row lg:items-center lg:gap-[60px]">
        {/* Left Image — mirrors Paper 45% width */}
        <div className="relative w-full lg:w-[45%]">
          <div className="aspect-[4/5] w-full overflow-hidden bg-cream-dark">
            <img
              src="/images/pillar-alerts.png"
              alt="Serene morning bedside setup illustrating calm medication adherence"
              className="h-full w-full object-cover"
              onError={(e) => {
                e.currentTarget.style.display = 'none';
              }}
            />
          </div>
        </div>

        {/* Right Editorial Copy — mirrors Paper 55% width */}
        <div className="flex w-full flex-col items-start gap-5 lg:w-[55%] lg:py-[50px]">
          <h2 className="max-w-[600px] font-serif text-[42px] md:text-[56px] font-light leading-[1.02] text-ink">
            CareClock’s <span className="italic">Signature</span> Consultation
            Log
          </h2>
          <p className="max-w-[500px] font-sans text-[16px] font-light leading-[24px] text-body">
            Accurate adherence is not built from guesswork. CareClock records
            every scheduled dose in the patient’s local timezone, transitions
            unanswered doses to Missed after a 2-hour grace period, and keeps
            archived medications intact for clear clinical reviews.
          </p>
          <div className="pt-4">
            <LinkButton to="/history">Explore History Log</LinkButton>
          </div>
        </div>
      </div>
    </section>
  );
}
