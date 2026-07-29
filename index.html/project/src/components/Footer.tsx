import { Phone, MessageCircle, Mail, MapPin, Wrench } from 'lucide-react';
import { NAV_LINKS, PHONE, PHONE_TEL, WHATSAPP } from '@/data/content';

export default function Footer() {
  return (
    <footer className="relative border-t border-ink-500/60 bg-ink-800">
      <div className="container-x py-14">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-8">
          {/* brand */}
          <div className="lg:col-span-5">
            <div className="flex items-center gap-2.5">
              <span className="relative flex h-9 w-9 items-center justify-center rounded-md border border-ink-400 bg-ink-700">
                <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" aria-hidden="true">
                  <circle cx="12" cy="12" r="9" stroke="#2B3B45" strokeWidth="1.5" />
                  <path d="M12 12 L17 7" stroke="#FF6B1A" strokeWidth="2" strokeLinecap="round" />
                  <circle cx="12" cy="12" r="1.6" fill="#F2F5F7" />
                </svg>
              </span>
              <span className="font-display text-lg font-bold uppercase tracking-tightest text-steel-50">
                Aero<span className="text-flame-500">Core</span>
              </span>
            </div>
            <p className="mt-4 max-w-sm text-[14px] leading-relaxed text-steel-400">
              Compressed-air service, preventive maintenance and AMC support for industrial
              plants across the Pune belt.
            </p>
            <div className="mt-5 flex flex-wrap gap-2">
              <span className="chip">Repair</span>
              <span className="chip">Maintenance</span>
              <span className="chip">AMC</span>
              <span className="chip">Breakdown</span>
            </div>
          </div>

          {/* nav */}
          <div className="lg:col-span-3">
            <h3 className="font-mono text-[11px] uppercase tracking-[0.2em] text-steel-500">Explore</h3>
            <ul className="mt-4 space-y-2.5">
              {NAV_LINKS.map((l) => (
                <li key={l.id}>
                  <a href={`#${l.id}`} className="text-[14px] text-steel-400 transition-colors hover:text-flame-500">
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* contact */}
          <div className="lg:col-span-4">
            <h3 className="font-mono text-[11px] uppercase tracking-[0.2em] text-steel-500">Contact</h3>
            <ul className="mt-4 space-y-3.5">
              <li>
                <a href={`tel:${PHONE_TEL}`} className="flex items-center gap-3 text-[14px] text-steel-300 transition-colors hover:text-flame-500">
                  <Phone className="h-4 w-4 text-flame-500" /> {PHONE}
                </a>
              </li>
              <li>
                <a href={`https://wa.me/${WHATSAPP}`} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 text-[14px] text-steel-300 transition-colors hover:text-flame-500">
                  <MessageCircle className="h-4 w-4 text-signal-500" /> WhatsApp enquiry
                </a>
              </li>
              <li>
                <a href="#enquiry" className="flex items-center gap-3 text-[14px] text-steel-300 transition-colors hover:text-flame-500">
                  <Mail className="h-4 w-4 text-flame-500" /> Online enquiry form
                </a>
              </li>
              <li>
                <span className="flex items-center gap-3 text-[14px] text-steel-300">
                  <MapPin className="h-4 w-4 text-flame-500" /> Pune industrial belt, Maharashtra
                </span>
              </li>
              <li>
                <span className="flex items-center gap-3 text-[14px] text-steel-300">
                  <Wrench className="h-4 w-4 text-flame-500" /> Mon–Sat · 9:00–19:00
                </span>
              </li>
            </ul>
          </div>
        </div>

        {/* disclaimer */}
        <div className="mt-12 rounded-lg border border-ink-500/60 bg-ink-700/40 p-4">
          <p className="text-[12px] leading-relaxed text-steel-500">
            <span className="font-semibold text-steel-400">Demo disclaimer:</span> AeroCore
            Compressed Air Solutions is a fictional demonstration company created for PixelForge
            Studio's portfolio. Projects, testimonials and company information shown are sample
            content. Brand names referenced are shown for demonstration of service categories and
            do not imply partnership or authorisation.
          </p>
        </div>

        <div className="mt-8 flex flex-col items-center justify-between gap-3 border-t border-ink-500/60 pt-6 sm:flex-row">
          <p className="font-mono text-[11px] uppercase tracking-wider text-steel-500">
            © {new Date().getFullYear()} AeroCore — PixelForge Studio demo
          </p>
          <p className="font-mono text-[11px] uppercase tracking-wider text-steel-500">
            Designed & engineered by PixelForge Studio
          </p>
        </div>
      </div>
    </footer>
  );
}
