import { MessageCircle } from 'lucide-react';
import { getWhatsAppUrl } from '../data/businessData';
import { useLanguage } from '../context/LanguageContext';

export default function WhatsAppFloat() {
  const { t } = useLanguage();

  return (
    <a
      href={getWhatsAppUrl()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp"
      className="fixed end-5 bottom-5 z-40 flex items-center gap-2.5 rounded-full bg-emerald-500 px-4 py-3.5 text-sm font-bold text-slate-950 shadow-xl shadow-emerald-500/30 transition hover:scale-105 hover:bg-emerald-400"
    >
      <MessageCircle className="h-5 w-5" />
      <span className="hidden sm:inline">{t.floatWhatsapp}</span>
    </a>
  );
}
