interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  intro?: string;
  align?: 'center' | 'left';
  titleId?: string;
  className?: string;
  tone?: 'dark' | 'light';
}

export function SectionHeading({
  eyebrow,
  title,
  intro,
  align = 'center',
  titleId,
  className = '',
  tone = 'dark',
}: SectionHeadingProps) {
  const alignClasses =
    align === 'center' ? 'mx-auto text-center items-center' : 'items-start text-start';
  const titleColor = tone === 'light' ? 'text-white' : 'text-teal-700';
  const introColor = tone === 'light' ? 'text-teal-50/90' : 'text-slate';

  return (
    <div className={`flex max-w-2xl flex-col ${alignClasses} ${className}`}>
      <p className="eyebrow mb-3 inline-flex items-center before:me-2 before:inline-block before:h-px before:w-6 before:bg-gold-400 before:align-middle">
        {eyebrow}
      </p>
      <h2
        id={titleId}
        className={`text-[1.75rem] font-display font-semibold leading-[1.2] tracking-[-0.01em] md:text-[2.375rem] md:leading-[1.16] ${titleColor}`}
      >
        {title}
      </h2>
      {intro ? <p className={`mt-4 text-lg ${introColor}`}>{intro}</p> : null}
    </div>
  );
}
