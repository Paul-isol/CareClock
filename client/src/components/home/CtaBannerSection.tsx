import { useAuth } from '../../context/AuthContext';
import { LinkButton } from '../ui/Button';

export function CtaBannerSection() {
  const { isSignedIn } = useAuth();

  return (
    <section
      className="w-full px-6 md:px-[50px] mb-[75px]"
      style={{
        backgroundImage:
          'linear-gradient(90deg, rgba(220,204,188,0) 50%, #F4EFE9 50%)',
      }}
    >
      <div className="mx-auto max-w-[1280px]">
        <div className="flex flex-col bg-cream lg:flex-row lg:items-stretch">
          {/* Left Copy — mirrors Paper 65% width */}
          <div className="flex w-full flex-col items-start justify-center gap-6 px-8 py-14 md:px-[75px] md:py-[75px] lg:w-[62%]">
            <span className="font-sans text-[10px] font-normal uppercase tracking-[2px] leading-none text-ink">
              Ready to Simplify Your Routine?
            </span>
            <h2 className="max-w-[460px] font-serif text-[40px] md:text-[54px] font-light leading-[1.03] text-ink">
              Begin a calmer routine for your daily health and peace of mind.
            </h2>
            <div className="pt-1">
              {isSignedIn ? (
                <LinkButton to="/dashboard">Open App</LinkButton>
              ) : (
                <LinkButton to="/signup">Get Started</LinkButton>
              )}
            </div>
          </div>

          {/* Right Overlapping Portrait — mirrors Paper -mt-[75px] */}
          <div className="relative w-full lg:w-[38%] lg:-mt-[60px] lg:mb-0">
            <div className="h-[360px] lg:h-full lg:min-h-[520px] w-full overflow-hidden bg-cream-dark">
              <img
                src="/images/hero-careclock.png"
                alt="Calm sunlit medication routine with water glass and ceramic organizer"
                className="h-full w-full object-cover"
                onError={(e) => {
                  e.currentTarget.style.display = 'none';
                }}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
