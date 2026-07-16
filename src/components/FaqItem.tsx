import { useId, useState } from 'react';
import { ChevronDownIcon } from './Icon';

export function FaqItem({ question, answer }: { question: string; answer: string }) {
  const [open, setOpen] = useState(false);
  const uid = useId();
  const btnId = `faq-btn-${uid}`;
  const panelId = `faq-panel-${uid}`;

  return (
    <div>
      <h3 className="m-0">
        <button
          id={btnId}
          type="button"
          aria-expanded={open}
          aria-controls={panelId}
          onClick={() => setOpen((v) => !v)}
          className="flex w-full items-center justify-between gap-4 py-5 text-start font-display text-lg text-ink transition-colors hover:text-teal-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-400 focus-visible:ring-offset-2 rounded"
        >
          <span>{question}</span>
          <ChevronDownIcon
            className={`shrink-0 text-teal-700 transition-transform duration-200 ${
              open ? 'rotate-180' : ''
            }`}
            width={22}
            height={22}
          />
        </button>
      </h3>
      <div
        id={panelId}
        role="region"
        aria-labelledby={btnId}
        className={`grid transition-all duration-300 ease-soft ${
          open ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'
        }`}
      >
        <div className="overflow-hidden">
          <p className="max-w-[68ch] pb-5 leading-relaxed text-slate">{answer}</p>
        </div>
      </div>
    </div>
  );
}
