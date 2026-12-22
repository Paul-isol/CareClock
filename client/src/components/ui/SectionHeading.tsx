import type { ReactNode } from 'react';

interface SectionHeadingProps {
  eyebrow?: string;
  title: ReactNode;
  subtitle?: string;
  align?: 'center' | 'left';
  className?: string;
  titleClassName?: string;
}

export function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = 'center',
  className = '',
  titleClassName = '',
}: SectionHeadingProps) {
  const alignment =
    align === 'center' ? 'text-center items-center mx-auto' : 'text-left items-start';

  return (
    <div className={`flex flex-col gap-5 ${alignment} ${className}`}>
      {eyebrow && (
        <span className="font-sans text-[10px] font-normal uppercase tracking-[2px] leading-none text-ink">
          {eyebrow}
        </span>
      )}
      <h2
        className={`font-serif text-[40px] md:text-[56px] font-light leading-none text-ink ${titleClassName}`}
      >
        {title}
      </h2>
      {subtitle && (
        <p className="font-sans text-[16px] font-light leading-[24px] text-body max-w-[780px]">
          {subtitle}
        </p>
      )}
    </div>
  );
}
