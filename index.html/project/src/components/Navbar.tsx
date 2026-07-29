import { Phone } from 'lucide-react';
import { NAV_LINKS, PHONE, PHONE_TEL } from '@/data/content';
import { useActiveSection, useScrolled } from '@/hooks/useReveal';

export default function Navbar() {
  const scrolled = useScrolled(40);
  const active = useActiveSection(NAV_LINKS.map((l) => l.id));

  return (
    <header
      className={[
        'fixed inset-x-0 top-0 z-50 transition-all duration-300',
        scrolled
          ? 'border-b border-ink-500/70 bg-ink-900/85 backdrop-blur-md'
          : 'border-b border-transparent bg-transparent',
      ].join(' ')}
    >
      <div className="container-x flex h-16 items-center justify-between gap-6 lg:h-[72px]">
        <a href="#top" className="group flex items-center gap-2.5">
          <GaugeMark />
          <span className="font-display text-lg font-bold uppercase tracking-tightest text-steel-50">
            Aero<span className="text-flame-500">Core</span>
          </span>
        </a>

        <nav className="hidden items-center gap-1 lg:flex">
          {NAV_LINKS.map((link) => (
            <a
              key={link.id}
              href={`#${link.id}`}
              className={[
                'relative px-3 py-2 font-mono text-[12px] uppercase tracking-wider transition-colors',
                active === link.id ? 'text-flame-500' : 'text-steel-400 hover:text-steel-50',
              ].join(' ')}
            >
              {link.label}
              <span
                className={[
                  'absolute -bottom-px left-3 right-3 h-px origin-left bg-flame-500 transition-transform duration-300',
                  active === link.id ? 'scale-x-100' : 'scale-x-0',
                ].join(' ')}
              />
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <a
            href={`tel:${PHONE_TEL}`}
            className="hidden items-center gap-2 font-mono text-[13px] font-medium text-steel-50 transition-colors hover:text-flame-500 sm:flex"
          >
            <Phone className="h-4 w-4 text-flame-500" />
            {PHONE}
          </a>
          <a href="#enquiry" className="btn-primary px-4 py-2.5 text-[13px]">
            Request Service
          </a>
        </div>
      </div>
    </header>
  );
}

function GaugeMark() {
  return (
    <span className="relative flex h-9 w-9 items-center justify-center rounded-md border border-ink-400 bg-ink-700">
      <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" aria-hidden="true">
        <circle cx="12" cy="12" r="9" stroke="#2B3B45" strokeWidth="1.5" />
        <path d="M12 12 L17 7" stroke="#FF6B1A" strokeWidth="2" strokeLinecap="round" />
        <circle cx="12" cy="12" r="1.6" fill="#F2F5F7" />
        <path d="M5 5.5 A9 9 0 0 1 19 5.5" stroke="#3A4D59" strokeWidth="1.2" />
      </svg>
    </span>
  );
}
