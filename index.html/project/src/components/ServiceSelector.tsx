import { ArrowRight } from 'lucide-react';
import { SERVICE_SELECTOR } from '@/data/content';
import SectionHeader from './SectionHeader';

export default function ServiceSelector() {
  return (
    <section id="support" className="relative border-t border-ink-500/60 bg-ink-800 py-20 lg:py-28">
      <div className="container-x">
        <SectionHeader
          eyebrow="Quick service selector"
          title="What support do you need?"
          description="Pick the closest match and we will route your enquiry to the right technician. Every card links straight to the enquiry form with the service pre-selected."
        />

        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICE_SELECTOR.map((s, i) => (
            <a
              key={s.title}
              href="#enquiry"
              data-service={s.title}
              onClick={(e) => {
                e.preventDefault();
                const sel = document.getElementById('f-service') as HTMLSelectElement | null;
                if (sel) sel.value = s.title;
                document.getElementById('enquiry')?.scrollIntoView({ behavior: 'smooth' });
              }}
              className={`reveal reveal-delay-${(i % 3) + 1} group relative flex flex-col overflow-hidden rounded-xl border border-ink-500/70 bg-ink-700/50 p-6 transition-all duration-300 hover:border-flame-500/60 hover:bg-ink-700`}
            >
              {/* hover accent line */}
              <span className="absolute inset-x-0 top-0 h-px origin-left scale-x-0 bg-flame-500 transition-transform duration-300 group-hover:scale-x-100" />

              {/* header row: ticket id + tag */}
              <div className="flex items-center justify-between">
                <span className="font-mono text-[11px] font-bold text-steel-500">
                  SVC-{String(i + 1).padStart(2, '0')}
                </span>
                <span className="chip">{s.tag}</span>
              </div>

              {/* icon */}
              <span className="mt-5 flex h-12 w-12 items-center justify-center rounded-lg border border-ink-400 bg-ink-800 transition-colors duration-300 group-hover:border-flame-500/50">
                <s.icon className="h-6 w-6 text-flame-500" />
              </span>

              <h3 className="mt-5 font-display text-xl font-semibold uppercase tracking-tight text-steel-50">
                {s.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-steel-400">{s.desc}</p>

              {/* footer: start enquiry + diagnostic tick line */}
              <div className="mt-5 flex items-center gap-2 font-mono text-[12px] uppercase tracking-wider text-steel-500 transition-colors group-hover:text-flame-500">
                Start enquiry
                <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
              </div>
              <div className="mt-3 flex gap-1">
                {Array.from({ length: 8 }).map((_, t) => (
                  <span
                    key={t}
                    className="h-0.5 flex-1 origin-left scale-x-0 bg-flame-500/40 transition-transform duration-300 group-hover:scale-x-100"
                    style={{ transitionDelay: `${t * 40}ms` }}
                  />
                ))}
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
