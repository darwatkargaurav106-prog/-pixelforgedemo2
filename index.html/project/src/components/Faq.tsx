import { useState } from 'react';
import { Plus, Minus } from 'lucide-react';
import { FAQS } from '@/data/content';
import SectionHeader from './SectionHeader';

export default function Faq() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section id="faq" className="relative bg-ink-900 py-20 lg:py-28">
      <div className="container-x">
        <SectionHeader
          eyebrow="Frequently asked"
          title="Questions plant teams ask us"
          description="Straight answers to the things a maintenance or purchase manager needs to know before picking up the phone."
        />

        <div className="mt-12 grid gap-8 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-7">
            <div className="divide-y divide-ink-500/60 overflow-hidden rounded-xl border border-ink-500/70 bg-ink-800">
              {FAQS.map((f, i) => {
                const isOpen = open === i;
                return (
                  <div key={f.q} className="reveal">
                    <button
                      type="button"
                      onClick={() => setOpen(isOpen ? null : i)}
                      className="flex w-full items-center justify-between gap-4 px-5 py-5 text-left transition-colors hover:bg-ink-700/50"
                      aria-expanded={isOpen}
                    >
                      <span className="font-display text-base font-semibold uppercase tracking-tight text-steel-50 sm:text-lg">
                        {f.q}
                      </span>
                      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md border border-ink-400 bg-ink-800">
                        {isOpen ? <Minus className="h-4 w-4 text-flame-500" /> : <Plus className="h-4 w-4 text-steel-400" />}
                      </span>
                    </button>
                    <div
                      className="grid transition-all duration-300 ease-out"
                      style={{ gridTemplateRows: isOpen ? '1fr' : '0fr' }}
                    >
                      <div className="overflow-hidden">
                        <p className="px-5 pb-5 text-[14px] leading-relaxed text-steel-400">{f.a}</p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="reveal sticky top-24 rounded-xl border border-ink-500/70 bg-ink-800 p-6">
              <h3 className="font-display text-xl font-semibold uppercase tracking-tight text-steel-50">
                Still have a question?
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-steel-400">
                The fastest route is a direct call or a WhatsApp message — share your compressor
                model and the symptom and we will take it from there.
              </p>
              <div className="mt-5 space-y-3">
                <a href="#enquiry" className="btn-primary w-full">Submit an enquiry</a>
                <a href="#cta" className="btn-ghost w-full">View contact options</a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
