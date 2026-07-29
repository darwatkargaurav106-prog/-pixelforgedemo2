import { Phone, MessageCircle } from 'lucide-react';
import { PHONE_TEL, WHATSAPP } from '@/data/content';

export default function MobileBar() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-50 grid grid-cols-2 border-t border-ink-500/70 bg-ink-900/95 backdrop-blur-md lg:hidden">
      <a
        href={`tel:${PHONE_TEL}`}
        className="flex items-center justify-center gap-2 py-3.5 font-display text-sm font-semibold uppercase tracking-wider text-steel-50 transition-colors active:bg-ink-700"
      >
        <Phone className="h-4 w-4 text-flame-500" /> Call
      </a>
      <a
        href={`https://wa.me/${WHATSAPP}`}
        target="_blank"
        rel="noopener noreferrer"
        className="flex items-center justify-center gap-2 border-l border-ink-500/70 py-3.5 font-display text-sm font-semibold uppercase tracking-wider text-steel-50 transition-colors active:bg-ink-700"
      >
        <MessageCircle className="h-4 w-4 text-signal-500" /> WhatsApp
      </a>
    </div>
  );
}
