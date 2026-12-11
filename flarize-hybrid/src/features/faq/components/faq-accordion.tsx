'use client';

import { useState } from 'react';
import type { FaqItem } from '../schemas/faq.schema';

const PLUS_MINUS =
  'relative size-[18px] flex-none text-ink ' +
  'before:absolute before:top-2 before:left-0 before:h-[2.5px] before:w-[18px] before:rounded-[2px] before:bg-current ' +
  'after:absolute after:top-0 after:left-2 after:h-[18px] after:w-[2.5px] after:rounded-[2px] after:bg-current ' +
  'after:transition-transform after:duration-200 after:ease-standard group-aria-expanded:after:scale-y-0';

/** One-open-at-a-time accordion (DS Accordion); the first answer starts open. */
export function FaqAccordion({ items }: { items: FaqItem[] }) {
  const [openId, setOpenId] = useState<string | null>(items[0]?.id ?? null);

  return (
    <div className="flex flex-col gap-3">
      {items.map((item) => {
        const isOpen = item.id === openId;
        const questionId = `faq-q-${item.id}`;
        const answerId = `faq-a-${item.id}`;
        return (
          <div
            key={item.id}
            className="rounded-xl bg-white p-0.5 shadow-card inset-ring-2 inset-ring-n200 transition-shadow duration-250 ease-standard hover:inset-ring-teal-light"
          >
            <h3>
              <button
                type="button"
                id={questionId}
                aria-expanded={isOpen}
                aria-controls={answerId}
                onClick={() => setOpenId(isOpen ? null : item.id)}
                className="group flex w-full items-center justify-between gap-6 rounded-[10px] border-0 bg-transparent px-6 py-[22px] text-left text-h3 font-medium text-n800 hover:bg-n100 max-md:gap-4 max-md:px-[18px] max-md:py-4 max-md:text-[18px] max-md:leading-[26px]"
              >
                <span>{item.question}</span>
                <span aria-hidden="true" className={PLUS_MINUS} />
              </button>
            </h3>
            <div
              id={answerId}
              role="region"
              aria-labelledby={questionId}
              hidden={!isOpen}
              className="px-6 pb-[22px] text-base text-n800 max-md:px-[18px] max-md:pb-[18px] max-md:text-sm/[22px]"
            >
              <p>{item.answer}</p>
            </div>
          </div>
        );
      })}
    </div>
  );
}
