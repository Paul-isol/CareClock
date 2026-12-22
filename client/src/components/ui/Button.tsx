import type { ButtonHTMLAttributes, ReactNode } from 'react';
import { Link } from 'react-router-dom';

type ButtonVariant = 'primary' | 'outline' | 'subtle';

interface BaseProps {
  variant?: ButtonVariant;
  className?: string;
  children: ReactNode;
}

type ButtonProps = BaseProps & ButtonHTMLAttributes<HTMLButtonElement>;

interface LinkButtonProps extends BaseProps {
  to: string;
}

const variantClasses: Record<ButtonVariant, string> = {
  primary:
    'bg-ink text-cream border border-ink hover:bg-[#2F2F2F] hover:border-[#2F2F2F]',
  outline:
    'bg-transparent text-ink border border-ink hover:bg-ink hover:text-cream',
  subtle:
    'bg-cream text-ink border border-divider hover:border-ink',
};

const baseClasses =
  'inline-flex items-center justify-center gap-2 px-[30px] py-[11px] font-sans text-[12px] font-medium uppercase tracking-[1.4px] leading-none transition-colors duration-200 cursor-pointer rounded-none';

export function Button({
  variant = 'primary',
  className = '',
  children,
  type = 'button',
  ...props
}: ButtonProps) {
  return (
    <button
      type={type}
      className={`${baseClasses} ${variantClasses[variant]} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}

export function LinkButton({
  to,
  variant = 'primary',
  className = '',
  children,
}: LinkButtonProps) {
  if (to.startsWith('#') || to.startsWith('/#')) {
    return (
      <a
        href={to}
        className={`${baseClasses} ${variantClasses[variant]} ${className}`}
      >
        {children}
      </a>
    );
  }

  return (
    <Link
      to={to}
      className={`${baseClasses} ${variantClasses[variant]} ${className}`}
    >
      {children}
    </Link>
  );
}
