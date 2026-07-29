import { PROCESS_STEPS } from '@/data/content';
import SectionHeader from './SectionHeader';

export default function Process() {
  return (
    <section id="process" className="relative border-t border-ink-500/60 bg-ink-800 py-20 lg:py-28">
      <div className="pointer-events-none absolute inset-0 bg-grid-fine opacity-20" />
      <div className="container-x relative">
        <SectionHeader
          eyebrow="Breakdown response"
          title="How a service call moves"
          description="A clear, five-step path from the first call to a documented repair — so you always know what happens next."
        />

        {/* vertical diagnostic flow on mobile, horizontal on desktop */}
        <div className="relative mt-14">
          {/* desktop connecting line */}
          <div className="absolute left-[8%] right-[8%] top-[27px] hidden h-px bg-gradient-to-r from-flame-500/0 via-ink-400 to-flame-500/0 lg:block" />
          {/* animated progress overlay */}
          <div className="absolute left-[8%] top-[27px] hidden h-px origin-left animate-line-grow bg-gradient-to-r from-flame-500/0 via-flame-500 to-flame-500/0 lg:block" style={{ width: '84%', animationDuration: '1.6s' }} />

          <div className="grid gap-8 lg:grid-cols-5 lg:gap-3">
            {PROCESS_STEPS.map((p, i) => (
              <div key={p.step} className={`reveal reveal-delay-${(i % 5) + 1} group relative`}>
                {/* node — hex-ish technical marker */}
                <div className="flex items-center gap-4 lg:block">
                  <div className="relative flex h-14 w-14 shrink-0 items-center justify-center rounded-md border border-ink-400 bg-ink-900 transition-all duration-300 group-hover:border-flame-500/60 lg:mx-auto">
                    <span className="absolute -top-2.5 left-1/2 hidden -translate-x-1/2 font-mono text-[10px] font-bold text-flame-500 lg:block">
                      {p.step}
                    </span>
                    <p.icon className="h-6 w-6 text-steel-50 transition-colors group-hover:text-flame-500" />
                    {/* corner ticks */}
                    <span className="absolute -left-px -top-px h-2 w-2 border-l border-t border-flame-500/0 transition-colors group-hover:border-flame-500" />
                    <span className="absolute -right-px -bottom-px h-2 w-2 border-r border-b border-flame-500/0 transition-colors group-hover:border-flame-500" />
                  </div>
                  <span className="font-mono text-[11px] font-bold text-flame-500 lg:hidden">
                    STEP {p.step}
                  </span>
                </div>

                <h3 className="mt-4 font-display text-base font-semibold uppercase tracking-tight text-steel-50 lg:mt-5 lg:text-center">
                  {p.title}
                </h3>
                <p className="mt-2 text-[13px] leading-relaxed text-steel-400 lg:text-center">
                  {p.desc}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* footer note */}
        <div className="reveal mt-12 flex items-center gap-3 border-t border-ink-500/60 pt-6">
          <span className="h-2 w-2 shrink-0 rounded-full bg-flame-500" />
          <p className="font-mono text-[12px] uppercase tracking-wider text-steel-500">
            Every visit closes with a documented service record — parts, hours, findings.
          </p>
        </div>
      </div>
    </section>
  );
}
