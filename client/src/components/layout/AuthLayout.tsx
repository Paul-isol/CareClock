import { type ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';

interface AuthLayoutProps {
  image: string;
  imageAlt: string;
  captionTitle: string;
  captionSubtitle: string;
  children: ReactNode;
}

export function AuthLayout({
  image,
  imageAlt,
  captionTitle,
  captionSubtitle,
  children,
}: AuthLayoutProps) {
  return (
    <div className="grid min-h-screen w-full grid-cols-1 bg-cream lg:grid-cols-2">
      {/* Left Form Column */}
      <div className="flex flex-col justify-between px-6 py-8 md:px-14 lg:px-20">
        <div className="flex items-center justify-between">
          <Link
            to="/"
            className="font-sans text-[13px] font-medium uppercase tracking-[0.28em] text-ink"
          >
            CareClock
          </Link>
          <Link
            to="/"
            className="inline-flex items-center gap-1.5 font-sans text-[11px] uppercase tracking-[1.2px] text-body hover:text-ink transition-colors"
          >
            <ArrowLeft size={13} />
            Back Home
          </Link>
        </div>

        <div className="mx-auto my-12 w-full max-w-[440px]">{children}</div>

        <p className="font-sans text-[12px] font-light text-muted">
          © 2026 CareClock. Timezone-aware medication adherence.
        </p>
      </div>

      {/* Right Editorial Image Column */}
      <div className="relative hidden min-h-screen overflow-hidden bg-cream-dark lg:block">
        <img
          src={image}
          alt={imageAlt}
          className="h-full w-full object-cover"
          onError={(e) => {
            e.currentTarget.style.display = 'none';
          }}
        />
        <div className="absolute inset-0 bg-ink/25" />
        <div className="absolute bottom-14 left-12 right-12 border border-white/50 bg-cream/92 p-8 backdrop-blur-sm">
          <p className="font-serif text-[34px] font-light leading-[1.08] text-ink">
            {captionTitle}
          </p>
          <p className="mt-3 font-sans text-[14px] font-light leading-[22px] text-body">
            {captionSubtitle}
          </p>
        </div>
      </div>
    </div>
  );
}
