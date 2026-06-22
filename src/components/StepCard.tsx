export function StepCard({
  number,
  title,
  blurb,
}: {
  number: number;
  title: string;
  blurb: string;
}) {
  return (
    <div className="relative flex flex-col items-center gap-3 px-4 text-center">
      <div className="grid h-14 w-14 place-items-center rounded-full bg-teal-700 font-display text-xl text-white shadow-md ring-4 ring-white">
        {number}
      </div>
      <h3 className="text-[1.1875rem] font-display font-semibold leading-snug text-ink md:text-xl">
        {title}
      </h3>
      <p className="text-sm text-slate">{blurb}</p>
    </div>
  );
}
