import { useAuth } from '../../context/AuthContext';
import { LinkButton } from '../ui/Button';

export function HeroSection() {
  const { isSignedIn } = useAuth();

  return (
    <section className="relative z-10 w-full bg-cream px-6 md:px-[50px]">
      <div className="mx-auto flex max-w-[1280px] flex-col gap-12 pt-16 pb-16 lg:flex-row lg:items-start lg:gap-[60px] lg:pt-[90px] lg:pb-[75px]">
        {/* Left Copy Column — mirrors Paper 50% width */}
        <div className="flex w-full flex-col items-start gap-6 lg:w-1/2 lg:pt-6">
          <h1 className="max-w-[548px] font-serif text-[46px] sm:text-[56px] lg:text-[63px] font-light leading-[1.02] text-ink">
            CareClock keeps every dose calm, clear and{' '}
            <span className="italic">inevitable.</span>
          </h1>
          <p className="max-w-[440px] font-sans text-[16px] font-light leading-[25px] text-body">
            Medication scheduling, accessible reminders and accurate adherence
            logs considered in a single quiet view — designed for patients and
            doctor consultations.
          </p>
          <div className="flex flex-wrap items-center gap-4 pt-1">
            {isSignedIn ? (
              <>
                <LinkButton to="/dashboard">Open App</LinkButton>
                <LinkButton to="/history" variant="outline">
                  View History
                </LinkButton>
              </>
            ) : (
              <>
                <LinkButton to="/signup">Create Account</LinkButton>
                <LinkButton to="/signin" variant="outline">
                  Sign In
                </LinkButton>
              </>
            )}
          </div>
        </div>

        {/* Right Overlapping Editorial Image — mirrors Paper -mb-[200px] */}
        <div className="relative w-full lg:w-1/2 lg:-mb-[190px]">
          <div className="relative aspect-[4/3] lg:aspect-[5/4] w-full overflow-hidden bg-cream-dark shadow-[0_12px_40px_rgba(26,26,26,0.06)]">
            <img
              src="/images/hero-careclock.png"
              alt="Sunlit morning table with ceramic pill organizer, glass of water, and warm linen curtains"
              className="h-full w-full object-cover"
              onError={(e) => {
                e.currentTarget.style.display = 'none';
              }}
            />
            <div className="pointer-events-none absolute bottom-5 left-5 right-5 flex items-center justify-between border border-white/60 bg-white/88 px-5 py-4 backdrop-blur-sm">
              <div>
                <p className="font-sans text-[10px] uppercase tracking-[1.8px] text-muted">
                  Next Reminder · Local Time
                </p>
                <p className="mt-1 font-serif text-[26px] font-normal leading-none text-ink">
                  Lisinopril <span className="italic text-[22px]">10 mg</span>
                </p>
              </div>
              <div className="text-right">
                <p className="font-sans text-[11px] font-medium uppercase tracking-[1.4px] text-taken">
                  Due 08:30 AM
                </p>
                <p className="mt-0.5 font-sans text-[12px] font-light text-body">
                  One-click logging ready
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
