import { PROJECTS } from '@/data/content';
import SectionHeader from './SectionHeader';

export default function Work() {
  return (
    <section id="work" className="relative bg-ink-900 py-20 lg:py-28">
      <div className="container-x">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <SectionHeader
            eyebrow="Sample service work"
            title="Representative project cards"
            description="Illustrative examples of the kind of work the AeroCore team handles. Shown for portfolio demonstration."
          />
          <span className="reveal chip border-flame-500/40 text-flame-500">
            Demo / sample portfolio
          </span>
        </div>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {PROJECTS.map((p, i) => (
            <article
              key={p.title}
              className={`reveal reveal-delay-${(i % 4) + 1} group relative overflow-hidden rounded-xl border border-ink-500/70 bg-ink-800`}
            >
              {/* image */}
              <div className="relative aspect-[4/3] overflow-hidden">
                <img
                  src={p.image}
                  alt={p.title}
                  className="h-full w-full object-cover opacity-75 transition-transform duration-500 ease-out group-hover:scale-105"
                  loading="lazy"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink-800 via-ink-800/20 to-transparent" />
                {/* diagnostic corner ticks */}
                <span className="absolute left-2 top-2 h-3 w-3 border-l border-t border-flame-500/60" />
                <span className="absolute right-2 top-2 h-3 w-3 border-r border-t border-flame-500/60" />
                {/* ticket header */}
                <div className="absolute inset-x-3 top-3 flex items-center justify-between">
                  <span className="chip bg-ink-900/70 backdrop-blur-sm">{p.tag}</span>
                  <span className="font-mono text-[10px] font-bold text-flame-500">
                    SR-{String(i + 1).padStart(3, '0')}
                  </span>
                </div>
              </div>

              {/* body — service-ticket style */}
              <div className="p-5">
                <h3 className="font-display text-lg font-semibold uppercase leading-tight tracking-tight text-steel-50">
                  {p.title}
                </h3>
                <p className="mt-2 text-[13px] leading-relaxed text-steel-400">{p.desc}</p>
                {/* meta footer */}
                <div className="mt-4 flex items-center justify-between border-t border-ink-500/60 pt-3">
                  <span className="font-mono text-[10px] uppercase tracking-wider text-steel-500">
                    {p.meta}
                  </span>
                  <span className="flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-wider text-signal-500">
                    <span className="h-1.5 w-1.5 rounded-full bg-signal-500" />
                    Closed
                  </span>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
