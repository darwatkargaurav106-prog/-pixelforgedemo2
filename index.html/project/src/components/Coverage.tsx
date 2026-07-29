import { INDUSTRIES, SERVICE_AREAS } from '@/data/content';
import SectionHeader from './SectionHeader';

export default function Coverage() {
  return (
    <section id="areas" className="relative border-t border-ink-500/60 bg-ink-800 py-20 lg:py-28">
      <div className="container-x">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Industries */}
          <div className="lg:col-span-7">
            <SectionHeader
              eyebrow="Industries served"
              title="Built for production environments"
              description="Compressed air is the hidden utility behind most production lines. We support the sectors that depend on it running clean and continuous."
            />
            <div className="mt-10 flex flex-wrap gap-2.5">
              {INDUSTRIES.map((ind, i) => (
                <div
                  key={ind.name}
                  className={`reveal reveal-delay-${(i % 4) + 1} group flex items-center gap-2.5 rounded-md border border-ink-500/60 bg-ink-700/40 py-2.5 pl-3 pr-4 transition-all hover:border-flame-500/50 hover:bg-ink-700`}
                >
                  <span className="flex h-8 w-8 items-center justify-center rounded border border-ink-400 bg-ink-800 transition-colors group-hover:border-flame-500/50">
                    <ind.icon className="h-4.5 w-4.5 text-steel-300 transition-colors group-hover:text-flame-500" />
                  </span>
                  <span className="font-display text-sm font-semibold uppercase tracking-tight text-steel-50">
                    {ind.name}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Service areas — field deployment board */}
          <div className="lg:col-span-5">
            <div className="reveal">
              <div className="mb-3 flex items-center gap-2">
                <span className="h-px w-8 bg-flame-500" />
                <span className="eyebrow">Service areas</span>
              </div>
              <h2 className="section-title text-3xl sm:text-4xl">Pune industrial belt</h2>
              <p className="mt-4 text-[15px] leading-relaxed text-steel-400">
                Field teams mobilise across the core industrial zones of Pune. For sites just
                outside these areas, ask us — we will confirm coverage.
              </p>
            </div>

            {/* deployment board header */}
            <div className="reveal reveal-delay-1 mt-8 overflow-hidden rounded-xl border border-ink-500/70 bg-ink-900">
              <div className="flex items-center justify-between border-b border-ink-500/60 bg-ink-800 px-5 py-2.5">
                <span className="font-mono text-[10px] uppercase tracking-wider text-steel-500">
                  Zone · status
                </span>
                <span className="flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-wider text-signal-500">
                  <span className="relative flex h-2 w-2">
                    <span className="absolute inline-flex h-full w-full animate-pulse-ring rounded-full bg-signal-500" />
                    <span className="relative inline-flex h-2 w-2 rounded-full bg-signal-500" />
                  </span>
                  Live
                </span>
              </div>
              {SERVICE_AREAS.map((area, i) => (
                <div
                  key={area}
                  className={`group flex items-center gap-4 px-5 py-3.5 transition-colors hover:bg-ink-800 ${
                    i !== SERVICE_AREAS.length - 1 ? 'border-b border-ink-500/60' : ''
                  }`}
                >
                  {/* coordinate marker */}
                  <span className="font-mono text-[11px] font-bold text-flame-500">
                    Z{String(i + 1).padStart(2, '0')}
                  </span>
                  <span className="font-display text-base font-semibold uppercase tracking-tight text-steel-50">
                    {area}
                  </span>
                  {/* status pill */}
                  <span className="ml-auto flex items-center gap-1.5 rounded-full border border-signal-500/30 bg-signal-500/10 px-2.5 py-0.5 font-mono text-[9px] uppercase tracking-wider text-signal-500">
                    <span className="h-1.5 w-1.5 rounded-full bg-signal-500" />
                    Covered
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
