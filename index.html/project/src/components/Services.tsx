import { SERVICE_LINES } from '@/data/content';
import SectionHeader from './SectionHeader';

export default function Services() {
  return (
    <section id="services" className="relative bg-ink-900 py-20 lg:py-28">
      <div className="container-x">
        <SectionHeader
          eyebrow="Service capabilities"
          title="Full-scope compressed-air service"
          description="From a single breakdown to a year of planned maintenance — one team covering the equipment, the consumables and the documentation."
        />

        {/* technical spec list — not a card grid */}
        <div className="mt-12 overflow-hidden rounded-xl border border-ink-500/70 bg-ink-800">
          {SERVICE_LINES.map((s, i) => (
            <div
              key={s.title}
              className={`reveal reveal-delay-${(i % 4) + 1} group relative flex items-start gap-5 px-5 py-6 transition-colors hover:bg-ink-700/60 sm:px-7 ${
                i !== SERVICE_LINES.length - 1 ? 'border-b border-ink-500/60' : ''
              }`}
            >
              {/* index */}
              <div className="flex w-14 shrink-0 flex-col items-center gap-2 pt-1">
                <span className="font-mono text-[11px] font-bold text-flame-500">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <span className="h-8 w-px origin-top scale-y-0 bg-flame-500 transition-transform duration-300 group-hover:scale-y-100" />
              </div>

              {/* icon */}
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-ink-400 bg-ink-800 transition-colors group-hover:border-flame-500/50">
                <s.icon className="h-5.5 w-5.5 text-flame-500" />
              </span>

              {/* content */}
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                  <h3 className="font-display text-lg font-semibold uppercase tracking-tight text-steel-50">
                    {s.title}
                  </h3>
                  <span className="font-mono text-[10px] uppercase tracking-wider text-steel-500">
                    {serviceCode(i)}
                  </span>
                </div>
                <p className="mt-1.5 max-w-2xl text-[13px] leading-relaxed text-steel-400">{s.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function serviceCode(i: number) {
  const codes = ['AC-RPR', 'AC-PM', 'AC-AMC', 'AC-DRY', 'AC-SPT', 'AC-LK', 'AC-PIP', 'AC-INS'];
  return codes[i] ?? 'AC-GEN';
}
