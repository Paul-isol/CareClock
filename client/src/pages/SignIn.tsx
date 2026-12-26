import { useState, type FormEvent } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import { AuthLayout } from '../components/layout/AuthLayout';
import { Button } from '../components/ui/Button';
import { useAuth } from '../context/AuthContext';
import { getApiErrorMessage } from '../api/axios';

export function SignIn() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const { signIn } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !password.trim()) {
      toast.error('Please enter both your email and password.');
      return;
    }

    setSubmitting(true);
    try {
      await signIn({ email: email.trim(), password });
      toast.success('Welcome back to CareClock.');
      navigate('/dashboard');
    } catch (error) {
      toast.error(getApiErrorMessage(error, 'Sign in failed.'));
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <AuthLayout
      image="/images/hero-careclock.png"
      imageAlt="Calm sunlit morning medication organizer and glass of water"
      captionTitle="A calmer rhythm for every prescription."
      captionSubtitle="Sign in to view today’s scheduled doses, respond to timely reminders, and prepare your doctor consultation history."
    >
      <div className="flex flex-col gap-7">
        <div className="flex flex-col gap-3">
          <span className="font-sans text-[10px] font-normal uppercase tracking-[2px] text-body">
            Patient Access
          </span>
          <h1 className="font-serif text-[46px] font-light leading-none text-ink">
            Sign <span className="italic">In</span>
          </h1>
          <p className="font-sans text-[15px] font-light leading-[23px] text-body">
            Enter your account details to continue to your medication dashboard.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="flex flex-col gap-6">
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
              autoComplete="current-password"
              placeholder="Enter your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="h-[46px] w-full border-b border-ink/35 bg-white/70 px-3 font-sans text-[15px] font-light text-ink placeholder:text-ink/45 focus:border-ink focus:outline-none"
            />
          </label>

          <Button
            type="submit"
            disabled={submitting}
            className="mt-2 h-[48px] w-full disabled:opacity-60"
          >
            {submitting ? 'Signing In…' : 'Sign In'}
          </Button>
        </form>

        <p className="font-sans text-[14px] font-light text-body">
          New to CareClock?{' '}
          <Link
            to="/signup"
            className="font-medium text-ink underline underline-offset-4 hover:text-body"
          >
            Create an account
          </Link>
        </p>
      </div>
    </AuthLayout>
  );
}
