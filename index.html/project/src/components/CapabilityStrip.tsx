import { CAPABILITIES } from '@/data/content';

export default function CapabilityStrip() {
  return (
    <section className="relative border-y border-ink-500/60 bg-ink-900 py-12">
      <div className="pointer-events-none absolute inset-0 bg-grid-fine opacity-25" />
      <div className="container-x relative">
        {/* spec-sheet header row */}
        <div className="mb-6 flex items-center gap-3">
          <span className="font-mono text-[11px] uppercase tracking-[0.25em] text-steel-500">
            Capability spec
          </span>
          <span className="h-px flex-1 bg-ink-500/70" />
          <span className="font-mono text-[11px] uppercase tracking-[0.25em] text-flame-500">
            Rev 03 · field-ready
          </span>
        </div>

        {/* horizontal capability rail — not a card grid */}
        <div className="grid gap-0 sm:grid-cols-2 lg:grid-cols-4">
          {CAPABILITIES.map((c, i) => (
            <div
              key={c.title}
              className={`reveal reveal-delay-${(i % 4) + 1} group relative flex gap-4 border-ink-500/60 px-5 py-5 lg:border-l lg:first:border-l-0 ${
                i < 2 ? 'border-b sm:border-b-0' : ''
              } ${i === 2 ? 'border-b lg:border-b-0' : ''}`}
            >
              {/* index marker */}
              <span className="font-mono text-[11px] font-bold text-flame-500">
                {String(i + 1).padStart(2, '0')}
              </span>
              <div className="min-w-0">
                <div className="flex items-center gap-2">
                  <c.icon className="h-5 w-5 text-steel-300 transition-colors group-hover:text-flame-500" />
                  <h3 className="font-display text-base font-semibold uppercase tracking-tight text-steel-50">
                    {c.title}
                  </h3>
                </div>
                <p className="mt-1.5 text-[13px] leading-relaxed text-steel-400">{c.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
