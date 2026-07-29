import { Phone, MessageCircle, Wrench, ArrowRight } from 'lucide-react';
import { PHONE, PHONE_TEL, WHATSAPP } from '@/data/content';

export default function FinalCta() {
  return (
    <section id="cta" className="relative overflow-hidden bg-ink-900 py-20 lg:py-28">
      <div className="pointer-events-none absolute inset-0 bg-grid opacity-40" />
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(80%_60%_at_50%_40%,rgba(255,107,26,0.12),transparent_60%)]" />
      <div className="container-x relative">
        <div className="reveal mx-auto max-w-3xl text-center">
          <span className="eyebrow">Ready when your line is</span>
          <h2 className="mt-4 font-display text-4xl font-bold uppercase leading-[1.02] tracking-tightest text-steel-50 sm:text-5xl lg:text-6xl">
            Don't wait for the next
            <br />
            <span className="text-flame-500">breakdown to call.</span>
          </h2>
          <p className="mx-auto mt-6 max-w-xl text-[15px] leading-relaxed text-steel-400 sm:text-lg">
            Whether it is an emergency stoppage or a planned maintenance review, the AeroCore
            service team is one call away across the Pune industrial belt.
          </p>

          {/* control-panel style action row */}
          <div className="mt-9 inline-flex flex-col gap-3 rounded-xl border border-ink-500/70 bg-ink-800/60 p-3 sm:flex-row sm:items-center sm:gap-3 sm:p-4">
            <a href="#enquiry" className="btn-primary">
              <Wrench className="h-4 w-4" /> Request Service
              <ArrowRight className="h-4 w-4" />
            </a>
            <span className="hidden h-8 w-px bg-ink-500/70 sm:block" />
            <a href={`tel:${PHONE_TEL}`} className="btn-ghost">
              <Phone className="h-4 w-4 text-flame-500" /> Call Now
            </a>
            <a
              href={`https://wa.me/${WHATSAPP}`}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-ghost"
            >
              <MessageCircle className="h-4 w-4 text-signal-500" /> WhatsApp
            </a>
          </div>

          <p className="mt-6 font-mono text-[13px] tracking-wider text-steel-300">
            {PHONE}
          </p>
        </div>
      </div>
    </section>
  );
}
