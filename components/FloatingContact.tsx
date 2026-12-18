import { useRouter } from 'next/router';
import { Phone } from 'lucide-react';
import { CONTACT, callLink, whatsappLink } from '../data/hotels';
import { WhatsAppIcon } from './ContactActions';

/**
 * A gold Call button above a green WhatsApp button (WhatsApp is the main way, so it sits lowest,
 * within easy thumb reach), fixed in the bottom-right corner of every public page, on phones and
 * on desktop. Both use the one booking number.
 */
export default function FloatingContact() {
  const { pathname } = useRouter();
  if (pathname.startsWith('/admin')) return null;
  const base = 'group pointer-events-auto relative flex items-center justify-center rounded-full text-white shadow-[0_8px_24px_rgba(0,0,0,0.35)] transition-transform duration-200 hover:scale-105 active:scale-95 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink';
  const tip = 'pointer-events-none absolute right-full mr-3 hidden whitespace-nowrap rounded-full bg-ink px-3 py-1.5 text-[11px] font-medium uppercase tracking-[0.14em] text-gold-light opacity-0 shadow-lg transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100 md:block';
  return (
    <div className="pointer-events-none fixed bottom-4 right-4 z-50 flex flex-col items-end gap-3 md:bottom-6 md:right-6" data-testid="floating-contact" style={{ paddingBottom: 'env(safe-area-inset-bottom)' }}>
      <a href={callLink()} aria-label={`Call Aura Suites on ${CONTACT.phoneDisplay}`} className={`${base} h-14 w-14 bg-gradient-to-br from-gold-light via-gold to-gold-dark !text-ink`}>
        <Phone size={24} aria-hidden />
        <span className={tip} aria-hidden>Call us</span>
      </a>
      <a href={whatsappLink('Hello Aura Suites, I would like to book a room.')} target="_blank" rel="noopener noreferrer" aria-label="Message Aura Suites on WhatsApp" className={`${base} h-14 w-14 bg-[#25D366]`}>
        <WhatsAppIcon size={30} />
        <span className={tip} aria-hidden>WhatsApp us</span>
      </a>
    </div>
  );
}
