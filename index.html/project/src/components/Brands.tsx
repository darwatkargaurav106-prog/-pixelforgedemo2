import { BRAND_GROUPS } from '@/data/content';
import SectionHeader from './SectionHeader';

export default function Brands() {
  return (
    <section id="brands" className="relative border-t border-ink-500/60 bg-ink-800 py-20 lg:py-28">
      <div className="container-x">
        <SectionHeader
          eyebrow="Equipment supported"
          title="Brands & equipment we service"
          description="Field experience across the major industrial compressor platforms and their air-treatment accessories."
        />

        <div className="mt-12 grid gap-4 lg:grid-cols-3">
          {BRAND_GROUPS.map((group, i) => (
            <div
              key={group.name}
              className={`reveal reveal-delay-${(i % 3) + 1} panel relative overflow-hidden p-6`}
            >
              {/* category header with index */}
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="h-2 w-2 rounded-full bg-flame-500" />
                  <h3 className="font-display text-lg font-semibold uppercase tracking-tight text-steel-50">
                    {group.name}
                  </h3>
                </div>
                <span className="font-mono text-[11px] font-bold text-steel-500">
                  EQ-{String(i + 1).padStart(2, '0')}
                </span>
              </div>

              {/* brand tags */}
              <div className="mt-5 flex flex-wrap gap-2">
                {group.items.map((b) => (
                  <span
                    key={b}
                    className="rounded-md border border-ink-400/70 bg-ink-800 px-3 py-2 font-display text-sm font-semibold uppercase tracking-tight text-steel-300 transition-colors hover:border-flame-500/50 hover:text-steel-50"
                  >
                    {b}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

        <p className="reveal mt-8 max-w-3xl rounded-lg border border-ink-500/70 bg-ink-700/40 p-4 text-[13px] leading-relaxed text-steel-500">
          <span className="font-semibold text-steel-400">Disclaimer:</span> Brand names shown above
          are displayed for demonstration of service categories and do not imply any partnership,
          dealership, or authorisation with or by the respective manufacturers.
        </p>
      </div>
    </section>
  );
}
