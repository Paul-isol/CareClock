import { useState, type ReactNode } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { CalendarClock, History, LogOut, Menu, X, ArrowLeft } from 'lucide-react';
import toast from 'react-hot-toast';
import { useAuth } from '../../context/AuthContext';

interface DashboardLayoutProps {
  children: ReactNode;
}

const APP_LINKS = [
  { label: 'Dashboard', to: '/dashboard', icon: CalendarClock },
  { label: 'History', to: '/history', icon: History },
];

export function DashboardLayout({ children }: DashboardLayoutProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const { user, signOut } = useAuth();

  const handleSignOut = async () => {
    await signOut();
    toast.success('Signed out of CareClock.');
    navigate('/');
  };

  return (
    <div className="flex min-h-screen flex-col bg-white text-ink">
      {/* Focused App Header — cleanly separated from the marketing site */}
      <header className="sticky top-0 z-50 w-full border-b border-divider bg-cream/95 backdrop-blur-sm no-print">
        <div className="mx-auto flex h-[68px] max-w-[1440px] items-center justify-between px-6 md:px-[40px]">
          <div className="flex items-center gap-8">
            <Link
              to="/dashboard"
              className="font-sans text-[13px] font-medium uppercase tracking-[0.28em] text-ink whitespace-nowrap"
            >
              CareClock
            </Link>

            <nav
              aria-label="App navigation"
              className="hidden md:flex items-center gap-2"
            >
              {APP_LINKS.map(({ label, to, icon: Icon }) => {
                const isActive = location.pathname === to;
                return (
                  <Link
                    key={to}
                    to={to}
                    className={`inline-flex items-center gap-2 px-3.5 py-2 font-sans text-[12px] uppercase tracking-[1.1px] transition-colors ${
                      isActive
                        ? 'bg-ink text-cream font-medium'
                        : 'text-body hover:text-ink hover:bg-cream-dark/60'
                    }`}
                  >
                    <Icon size={14} />
                    {label}
                  </Link>
                );
              })}
            </nav>
          </div>

          <div className="hidden md:flex items-center gap-5">
            {user && (
              <div className="text-right leading-tight">
                <p className="font-sans text-[13px] font-medium text-ink">
                  {user.fullName}
                </p>
                <p className="font-sans text-[11px] font-light text-muted">
                  {user.timezone}
                </p>
              </div>
            )}

            <Link
              to="/"
              className="inline-flex items-center gap-1.5 font-sans text-[11px] uppercase tracking-[1.2px] text-body hover:text-ink transition-colors"
            >
              <ArrowLeft size={13} />
              Home
            </Link>

            <button
              type="button"
              onClick={handleSignOut}
              className="inline-flex items-center gap-1.5 border border-ink px-4 py-2 font-sans text-[11px] font-medium uppercase tracking-[1.2px] text-ink transition-colors hover:bg-ink hover:text-cream cursor-pointer"
            >
              <LogOut size={13} />
              Sign Out
            </button>
          </div>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            className="inline-flex md:hidden items-center justify-center p-2 text-ink"
          >
            {mobileOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>

        {mobileOpen && (
          <div className="md:hidden border-t border-divider bg-cream px-6 py-5">
            <nav className="flex flex-col gap-3">
              {APP_LINKS.map(({ label, to, icon: Icon }) => {
                const isActive = location.pathname === to;
                return (
                  <Link
                    key={to}
                    to={to}
                    onClick={() => setMobileOpen(false)}
                    className={`inline-flex items-center gap-2.5 px-3 py-2.5 font-sans text-[13px] uppercase tracking-[1.1px] ${
                      isActive ? 'bg-ink text-cream' : 'text-ink'
                    }`}
                  >
                    <Icon size={15} />
                    {label}
                  </Link>
                );
              })}
              <Link
                to="/"
                onClick={() => setMobileOpen(false)}
                className="inline-flex items-center gap-2.5 px-3 py-2 font-sans text-[13px] uppercase tracking-[1.1px] text-body"
              >
                <ArrowLeft size={15} />
                Back to Home
              </Link>
              <button
                type="button"
                onClick={handleSignOut}
                className="mt-1 inline-flex items-center justify-center gap-2 border border-ink px-4 py-2.5 font-sans text-[12px] font-medium uppercase tracking-[1.2px] text-ink"
              >
                <LogOut size={14} />
                Sign Out
              </button>
            </nav>
          </div>
        )}
      </header>

      <main className="flex-1">{children}</main>
    </div>
  );
}
