import { Phone, Wrench, ShieldCheck, MapPin, ArrowRight, Activity, Thermometer, Gauge as GaugeIcon } from 'lucide-react';
import { PHONE, PHONE_TEL } from '@/data/content';

const HERO_IMG =
  'https://images.pexels.com/photos/31257317/pexels-photo-31257317.jpeg?auto=compress&cs=tinysrgb&h=900&w=1400';

export default function Hero() {
  return (
    <section id="top" className="relative overflow-hidden bg-ink-900 pt-24 lg:pt-28">
      {/* backdrop: blueprint grid + radial + bottom fade */}
      <div className="pointer-events-none absolute inset-0 bg-grid opacity-50" />
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(120%_80%_at_88%_8%,rgba(255,107,26,0.10),transparent_55%)]" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-44 bg-gradient-to-b from-transparent to-ink-900" />
      {/* technical crosshair top-right */}
      <div className="pointer-events-none absolute right-8 top-24 hidden lg:block">
        <Crosshair />
      </div>

      <div className="container-x relative pb-16 lg:pb-24">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left: copy */}
          <div className="lg:col-span-7">
            <div className="reveal flex items-center gap-3">
              <span className="chip">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-pulse-ring rounded-full bg-signal-500" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-signal-500" />
                </span>
                Field teams active · Pune industrial belt
              </span>
            </div>

            <h1 className="reveal reveal-delay-1 mt-6 font-display text-[40px] font-bold uppercase leading-[0.98] tracking-tightest text-steel-50 sm:text-6xl lg:text-[76px]">
              Compressor uptime
              <br />
              is <span className="text-flame-500">production uptime.</span>
            </h1>

            <p className="reveal reveal-delay-2 mt-6 max-w-xl text-[15px] leading-relaxed text-steel-400 sm:text-lg">
              AeroCore keeps industrial compressed-air systems running across the Pune belt —
              expert <span className="text-steel-50">repair</span>,{' '}
              <span className="text-steel-50">preventive maintenance</span>,{' '}
              <span className="text-steel-50">AMC support</span> and{' '}
              <span className="text-steel-50">breakdown response</span> for screw, reciprocating,
              centrifugal and vane compressors.
            </p>

            <div className="reveal reveal-delay-3 mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
              <a href="#enquiry" className="btn-primary">
                <Wrench className="h-4 w-4" />
                Request Compressor Service
              </a>
              <a href={`tel:${PHONE_TEL}`} className="btn-ghost">
                <Phone className="h-4 w-4 text-flame-500" />
                Call Service Team
              </a>
            </div>

            {/* inline telemetry strip — not a card grid */}
            <div className="reveal reveal-delay-4 mt-10 flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-ink-500/60 pt-6">
              <Telemetry icon={GaugeIcon} label="Pressure" value="7.2 bar" />
              <Divider />
              <Telemetry icon={Activity} label="Dewpoint" value="−40°C" />
              <Divider />
              <Telemetry icon={ShieldCheck} label="Equipment" value="Screw · Recip · Vane" />
              <Divider />
              <Telemetry icon={MapPin} label="Coverage" value="Pune belt" />
            </div>
          </div>

          {/* Right: industrial diagnostic visual */}
          <div className="lg:col-span-5">
            <HeroVisual />
          </div>
        </div>
      </div>
    </section>
  );
}

function Telemetry({ icon: Icon, label, value }: { icon: typeof ShieldCheck; label: string; value: string }) {
  return (
    <div className="flex items-center gap-2.5">
      <Icon className="h-4 w-4 text-flame-500" />
      <div>
        <div className="font-mono text-[10px] uppercase tracking-wider text-steel-500">{label}</div>
        <div className="font-display text-sm font-semibold uppercase tracking-tight text-steel-50">{value}</div>
      </div>
    </div>
  );
}

function Divider() {
  return <span className="hidden h-8 w-px bg-ink-500/70 sm:block" />;
}

function HeroVisual() {
  return (
    <div className="reveal reveal-delay-2 relative">
      {/* gauge motif top-right */}
      <div className="absolute -right-4 -top-8 z-20 hidden sm:block">
        <GaugeDial />
      </div>

      <div className="relative overflow-hidden rounded-2xl border border-ink-500/80 bg-ink-800">
        <div className="aspect-[4/5] sm:aspect-[5/5] lg:aspect-[4/5]">
          <img
            src={HERO_IMG}
            alt="Industrial air compressor installation with receiver tanks and pipework"
            className="h-full w-full object-cover opacity-80"
            loading="eager"
          />
        </div>
        {/* tint */}
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink-900 via-ink-900/30 to-transparent" />
        <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,transparent_0%,rgba(255,107,26,0.04)_50%,transparent_100%)]" />

        {/* spec overlay — diagnostic readout */}
        <div className="absolute inset-x-0 bottom-0 p-5">
          <div className="rounded-lg border border-ink-400/50 bg-ink-900/85 p-4 backdrop-blur-sm">
            <div className="flex items-center justify-between border-b border-ink-500/60 pb-3">
              <div className="flex items-center gap-2">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-pulse-ring rounded-full bg-signal-500" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-signal-500" />
                </span>
                <span className="font-mono text-[10px] uppercase tracking-wider text-steel-400">Unit 03 · online</span>
              </div>
              <span className="font-mono text-[10px] uppercase tracking-wider text-steel-500">SCFM 320</span>
            </div>
            <div className="mt-3 grid grid-cols-3 gap-3">
              <Readout icon={GaugeIcon} label="Pressure" value="7.2" unit="bar" />
              <Readout icon={Thermometer} label="Oil temp" value="82" unit="°C" />
              <Readout icon={Activity} label="Load" value="68" unit="%" />
            </div>
            <div className="mt-3 h-1.5 w-full overflow-hidden rounded-full bg-ink-600">
              <div className="h-full w-[68%] rounded-full bg-gradient-to-r from-flame-600 to-flame-400" />
            </div>
          </div>
        </div>
      </div>

      {/* corner bracket detail */}
      <CornerBracket className="left-2 top-2 border-l-2 border-t-2" />
      <CornerBracket className="right-2 bottom-2 border-r-2 border-b-2" />
    </div>
  );
}

function Readout({ icon: Icon, label, value, unit }: { icon: typeof ShieldCheck; label: string; value: string; unit: string }) {
  return (
    <div>
      <div className="flex items-center gap-1.5">
        <Icon className="h-3.5 w-3.5 text-flame-500" />
        <span className="font-mono text-[9px] uppercase tracking-wider text-steel-500">{label}</span>
      </div>
      <div className="mt-0.5 font-mono text-lg font-bold text-steel-50">
        {value}<span className="text-xs font-medium text-steel-400"> {unit}</span>
      </div>
    </div>
  );
}

function CornerBracket({ className = '' }: { className?: string }) {
  return <span className={`pointer-events-none absolute h-8 w-8 border-flame-500/50 ${className}`} />;
}

function Crosshair() {
  return (
    <svg width="120" height="120" viewBox="0 0 120 120" fill="none" className="opacity-30">
      <circle cx="60" cy="60" r="40" stroke="#2B3B45" strokeWidth="1" />
      <circle cx="60" cy="60" r="24" stroke="#2B3B45" strokeWidth="1" />
      <line x1="60" y1="10" x2="60" y2="40" stroke="#2B3B45" strokeWidth="1" />
      <line x1="60" y1="80" x2="60" y2="110" stroke="#2B3B45" strokeWidth="1" />
      <line x1="10" y1="60" x2="40" y2="60" stroke="#2B3B45" strokeWidth="1" />
      <line x1="80" y1="60" x2="110" y2="60" stroke="#2B3B45" strokeWidth="1" />
      <circle cx="60" cy="60" r="2" fill="#FF6B1A" />
    </svg>
  );
}

function GaugeDial() {
  return (
    <div className="relative h-28 w-28 rounded-full border border-ink-400 bg-ink-800/90 p-3 backdrop-blur-sm">
      <svg viewBox="0 0 100 100" className="h-full w-full" fill="none">
        {Array.from({ length: 21 }).map((_, i) => {
          const angle = -120 + (i * 240) / 20;
          const rad = (angle * Math.PI) / 180;
          const x1 = 50 + 38 * Math.cos(rad);
          const y1 = 50 + 38 * Math.sin(rad);
          const x2 = 50 + 44 * Math.cos(rad);
          const y2 = 50 + 44 * Math.sin(rad);
          const major = i % 5 === 0;
          return (
            <line
              key={i}
              x1={x1}
              y1={y1}
              x2={x2}
              y2={y2}
              stroke={major ? '#AAB7C0' : '#3A4D59'}
              strokeWidth={major ? 1.6 : 0.8}
            />
          );
        })}
        <path d="M 14 72 A 40 40 0 1 1 86 72" stroke="#2B3B45" strokeWidth="3" />
        <g style={{ transform: 'rotate(30deg)', transformOrigin: '50px 50px' }}>
          <line x1="50" y1="50" x2="50" y2="14" stroke="#FF6B1A" strokeWidth="2.4" strokeLinecap="round" />
        </g>
        <circle cx="50" cy="50" r="3.5" fill="#F2F5F7" />
        <circle cx="50" cy="50" r="1.5" fill="#0B1117" />
      </svg>
      <div className="absolute inset-x-0 -bottom-1 text-center font-mono text-[9px] uppercase tracking-wider text-steel-500">
        bar
      </div>
    </div>
  );
}
