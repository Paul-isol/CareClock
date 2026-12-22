import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { NAV_LINKS } from '../../data/homeContent';
import { useAuth } from '../../context/AuthContext';
import { LinkButton } from '../ui/Button';

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();
  const { isSignedIn } = useAuth();

  return (
    <header className="sticky top-0 z-50 w-full bg-cream/95 backdrop-blur-sm border-b border-divider/70">
      <div className="mx-auto flex h-[70px] w-full max-w-[1905px] items-center justify-between px-6 md:px-[50px]">
        {/* Wordmark — matches Paper left column */}
        <Link
          to="/"
          onClick={() => setMobileOpen(false)}
          className="font-sans text-[13px] font-medium uppercase tracking-[0.28em] text-ink whitespace-nowrap"
        >
          CareClock
        </Link>

        {/* Center navigation — public marketing links only */}
        <nav
          aria-label="Primary navigation"
          className="hidden lg:flex items-center justify-center gap-1"
        >
          {NAV_LINKS.map((item) => {
            const isHash = item.to.startsWith('/#');
            const isActive = !isHash && location.pathname === item.to;

            const linkClass = `px-3.5 py-2 font-sans text-[12px] uppercase tracking-[1px] leading-none transition-colors duration-200 whitespace-nowrap ${
              isActive
                ? 'text-ink font-medium underline underline-offset-[6px] decoration-1'
                : 'text-ink/80 hover:text-ink'
            }`;

            if (isHash) {
              return (
                <a key={item.label} href={item.to} className={linkClass}>
                  {item.label}
                </a>
              );
            }

            return (
              <Link key={item.label} to={item.to} className={linkClass}>
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* Right Actions — show Open App ONLY when signed in */}
        <div className="hidden lg:flex items-center justify-end gap-4">
          {isSignedIn ? (
            <LinkButton to="/dashboard" className="py-[10px] px-[26px]">
              Open App
            </LinkButton>
          ) : (
            <>
              <Link
                to="/signin"
                className="font-sans text-[12px] uppercase tracking-[1px] text-ink/85 hover:text-ink transition-colors whitespace-nowrap"
              >
                Sign In
              </Link>
              <LinkButton to="/signup" className="py-[10px] px-[24px]">
                Sign Up
              </LinkButton>
            </>
          )}
        </div>

        {/* Mobile menu button */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={mobileOpen}
          className="inline-flex lg:hidden items-center justify-center p-2 text-ink"
        >
          {mobileOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="lg:hidden border-t border-divider bg-cream px-6 py-6">
          <nav className="flex flex-col gap-4" aria-label="Mobile navigation">
            {NAV_LINKS.map((item) => {
              const isHash = item.to.startsWith('/#');
              const cls =
                'font-sans text-[13px] uppercase tracking-[1.2px] text-ink py-1.5';
              return isHash ? (
                <a
                  key={item.label}
                  href={item.to}
                  onClick={() => setMobileOpen(false)}
                  className={cls}
                >
                  {item.label}
                </a>
              ) : (
                <Link
                  key={item.label}
                  to={item.to}
                  onClick={() => setMobileOpen(false)}
                  className={cls}
                >
                  {item.label}
                </Link>
              );
            })}

            <div className="flex flex-col gap-3 pt-2">
              {isSignedIn ? (
                <LinkButton to="/dashboard" className="w-full">
                  Open App
                </LinkButton>
              ) : (
                <>
                  <LinkButton to="/signin" variant="outline" className="w-full">
                    Sign In
                  </LinkButton>
                  <LinkButton to="/signup" className="w-full">
                    Sign Up
                  </LinkButton>
                </>
              )}
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
