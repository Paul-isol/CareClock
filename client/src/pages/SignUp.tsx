import { useState, type FormEvent } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import { AuthLayout } from '../components/layout/AuthLayout';
import { Button } from '../components/ui/Button';
import { useAuth } from '../context/AuthContext';
import { getApiErrorMessage } from '../api/axios';

const TIMEZONE_OPTIONS = [
  'Asia/Kolkata',
  'UTC',
  'America/New_York',
  'America/Chicago',
  'America/Los_Angeles',
  'Europe/London',
  'Europe/Paris',
  'Australia/Sydney',
];

export function SignUp() {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [timezone, setTimezone] = useState(() => {
    const detected = Intl.DateTimeFormat().resolvedOptions().timeZone;
    return TIMEZONE_OPTIONS.includes(detected) ? detected : 'Asia/Kolkata';
  });
  const [submitting, setSubmitting] = useState(false);

  const { signUp } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!fullName.trim() || !email.trim() || password.length < 6) {
      toast.error('Please fill all fields (password at least 6 characters).');
      return;
    }

    setSubmitting(true);
    try {
      await signUp({
        fullName: fullName.trim(),
        email: email.trim(),
        password,
        timezone,
      });
      toast.success('Account created. Welcome to CareClock.');
      navigate('/dashboard');
    } catch (error) {
      toast.error(getApiErrorMessage(error, 'Account creation failed.'));
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <AuthLayout
      image="/images/pillar-alerts.png"
      imageAlt="Serene morning bedside table with porcelain water carafe"
      captionTitle="Designed around your exact local timezone."
      captionSubtitle="CareClock keeps morning and evening reminders accurate so you and your doctor always share a reliable adherence log."
    >
      <div className="flex flex-col gap-7">
        <div className="flex flex-col gap-3">
          <span className="font-sans text-[10px] font-normal uppercase tracking-[2px] text-body">
            Get Started
          </span>
          <h1 className="font-serif text-[46px] font-light leading-none text-ink">
            Create <span className="italic">Account</span>
          </h1>
          <p className="font-sans text-[15px] font-light leading-[23px] text-body">
            Set up your CareClock profile to manage medications and reminders.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="flex flex-col gap-5">
          <label className="flex flex-col gap-1.5">
            <span className="font-sans text-[11px] font-medium uppercase tracking-[1.6px] text-body">
              Full Name
            </span>
            <input
              type="text"
              required
              autoComplete="name"
              placeholder="Eleanor Wright"
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              className="h-[46px] w-full border-b border-ink/35 bg-white/70 px-3 font-sans text-[15px] font-light text-ink placeholder:text-ink/45 focus:border-ink focus:outline-none"
            />
          </label>

          <label className="flex flex-col gap-1.5">
            <span className="font-sans text-[11px] font-medium uppercase tracking-[1.6px] text-body">
              Email Address
            </span>
            <input
              type="email"
              required
              autoComplete="email"
              placeholder="name@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="h-[46px] w-full border-b border-ink/35 bg-white/70 px-3 font-sans text-[15px] font-light text-ink placeholder:text-ink/45 focus:border-ink focus:outline-none"
            />
          </label>

          <label className="flex flex-col gap-1.5">
            <span className="font-sans text-[11px] font-medium uppercase tracking-[1.6px] text-body">
              Password
            </span>
            <input
              type="password"
              required
              minLength={6}
              autoComplete="new-password"
              placeholder="At least 6 characters"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="h-[46px] w-full border-b border-ink/35 bg-white/70 px-3 font-sans text-[15px] font-light text-ink placeholder:text-ink/45 focus:border-ink focus:outline-none"
            />
          </label>

          <label className="flex flex-col gap-1.5">
            <span className="font-sans text-[11px] font-medium uppercase tracking-[1.6px] text-body">
              Local Timezone
            </span>
            <select
              value={timezone}
              onChange={(e) => setTimezone(e.target.value)}
              className="h-[46px] w-full border-b border-ink/35 bg-white/70 px-3 font-sans text-[15px] font-light text-ink focus:border-ink focus:outline-none"
            >
              {TIMEZONE_OPTIONS.map((tz) => (
                <option key={tz} value={tz}>
                  {tz}
                </option>
              ))}
            </select>
          </label>

          <Button
            type="submit"
            disabled={submitting}
            className="mt-2 h-[48px] w-full disabled:opacity-60"
          >
            {submitting ? 'Creating Account…' : 'Create Account'}
          </Button>
        </form>

        <p className="font-sans text-[14px] font-light text-body">
          Already have an account?{' '}
          <Link
            to="/signin"
            className="font-medium text-ink underline underline-offset-4 hover:text-body"
          >
            Sign in
          </Link>
        </p>
      </div>
    </AuthLayout>
  );
}
