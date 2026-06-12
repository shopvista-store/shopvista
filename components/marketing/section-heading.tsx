export function SectionHeading({
  eyebrow,
  title,
  subtitle,
  className,
}: {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  className?: string;
}) {
  return (
    <div className={`mx-auto max-w-2xl text-center ${className ?? ""}`}>
      {eyebrow && (
        <span className="inline-block text-[11px] font-bold uppercase tracking-[0.22em] text-ink-400">
          {eyebrow}
        </span>
      )}
      <h2 className="mt-3 font-display text-4xl font-black tracking-tight text-ink-950 sm:text-5xl">
        {title}
      </h2>
      {subtitle && (
        <p className="mt-4 text-lg leading-relaxed text-ink-600">{subtitle}</p>
      )}
    </div>
  );
}
