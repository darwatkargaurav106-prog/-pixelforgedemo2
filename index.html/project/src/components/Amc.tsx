import { CheckCircle2 } from 'lucide-react';
import { AMC_BENEFITS } from '@/data/content';
import SectionHeader from './SectionHeader';

const AMC_IMG =
  'https://images.pexels.com/photos/37668423/pexels-photo-37668423.jpeg?auto=compress&cs=tinysrgb&h=900&w=1200';

export default function Amc() {
  return (
    <section id="amc" className="relative border-t border-ink-500/60 bg-ink-800 py-20 lg:py-28">
      <div className="container-x">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          {/* visual + maintenance cycle */}
          <div className="lg:col-span-5">
            <div className="reveal relative overflow-hidden rounded-2xl border border-ink-500/80">
              <div className="aspect-[4/3]">
                <img
                  src={AMC_IMG}
                  alt="Engineer inspecting heavy industrial machinery"
                  className="h-full w-full object-cover opacity-80"
                  loading="lazy"
                />
              </div>
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink-800 via-transparent to-transparent" />
              <div className="absolute left-5 top-5">
                <span className="chip border-flame-500/40 text-flame-500">
                  <span className="h-2 w-2 rounded-full bg-flame-500" />
                  AMC — planned maintenance
                </span>
              </div>
              {/* maintenance cycle timeline */}
              <div className="absolute inset-x-5 bottom-5">
                <div className="rounded-lg border border-ink-400/60 bg-ink-900/85 p-4 backdrop-blur-sm">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-[10px] uppercase tracking-wider text-steel-500">Contract status</span>
                    <span className="flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-wider text-signal-500">
                      <span className="h-1.5 w-1.5 rounded-full bg-signal-500" /> Active
                    </span>
                  </div>
                  {/* visit cycle nodes */}
                  <div className="mt-3 flex items-center gap-1.5">
                    {[0, 1, 2, 3, 4, 5, 6].map((v) => (
                      <div key={v} className="flex flex-1 items-center">
                        <span
                          className={`h-2.5 w-2.5 rounded-full border ${
                            v < 5
                              ? 'border-flame-500 bg-flame-500'
                              : 'border-ink-400 bg-ink-800'
                          }`}
                        />
                        {v < 6 && <span className={`h-px flex-1 ${v < 4 ? 'bg-flame-500/60' : 'bg-ink-500'}`} />}
                      </div>
                    ))}
                  </div>
                  <div className="mt-2 flex justify-between font-mono text-[9px] uppercase tracking-wider text-steel-500">
                    <span>Q1</span><span>Q2</span><span>Q3</span><span>Q4</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* benefits — vertical maintenance schedule list */}
          <div className="lg:col-span-7">
            <SectionHeader
              eyebrow="Annual maintenance contract"
              title="Planned maintenance, not panic repairs"
              description="An AMC shifts compressed-air care from reactive to planned — inspections on a schedule, records you can show, and fewer 2 a.m. breakdowns."
            />

            <div className="mt-10 overflow-hidden rounded-xl border border-ink-500/70 bg-ink-900">
              {AMC_BENEFITS.map((b, i) => (
                <div
                  key={b.title}
                  className={`reveal reveal-delay-${(i % 2) + 1} group flex items-start gap-4 px-5 py-5 transition-colors hover:bg-ink-800 sm:px-6 ${
                    i !== AMC_BENEFITS.length - 1 ? 'border-b border-ink-500/60' : ''
                  }`}
                >
                  {/* visit marker */}
                  <div className="flex w-10 shrink-0 flex-col items-center gap-1.5 pt-1">
                    <span className="flex h-7 w-7 items-center justify-center rounded-md border border-ink-400 bg-ink-800 transition-colors group-hover:border-flame-500/50">
                      <b.icon className="h-4 w-4 text-flame-500" />
                    </span>
                    <span className="font-mono text-[9px] font-bold text-steel-500">
                      V{String(i + 1).padStart(2, '0')}
                    </span>
                  </div>
                  <div className="min-w-0 flex-1">
                    <h3 className="font-display text-base font-semibold uppercase tracking-tight text-steel-50">
                      {b.title}
                    </h3>
                    <p className="mt-1 text-[13px] leading-relaxed text-steel-400">{b.desc}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="reveal mt-6 flex items-center gap-3 rounded-lg border border-signal-500/30 bg-signal-500/5 p-4">
              <CheckCircle2 className="h-5 w-5 shrink-0 text-signal-500" />
              <p className="text-[13px] leading-relaxed text-steel-300">
                AMC terms are tailored to your equipment, duty cycle and site count — request a
                contract scope and we will prepare a structured proposal.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
