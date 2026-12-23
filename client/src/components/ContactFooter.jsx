import { MapPin, Phone, Mail, Clock, MessageCircle } from 'lucide-react';
import BrandLogo from './BrandLogo';
import { Link } from 'react-router-dom';
import { BUSINESS_INFO, getWhatsAppUrl } from '../data/businessData';
import { useLanguage } from '../context/LanguageContext';

export default function ContactFooter() {
  const { t } = useLanguage();

  return (
    <footer className="border-t border-slate-800 bg-slate-950 text-slate-300">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:px-6 md:grid-cols-3 lg:px-8">
        <div>
          <div className="flex items-center gap-2.5 text-white">
            <BrandLogo className="h-10 w-10 shrink-0" />
            <span className="text-lg font-extrabold">{BUSINESS_INFO.name}</span>
          </div>
          <p className="mt-3 text-sm leading-relaxed text-slate-400">{t.footer.desc}</p>
        </div>

        <div>
          <h4 className="text-sm font-bold tracking-wider text-white uppercase">
            {t.footer.contactHeading}
          </h4>
          <ul className="mt-4 space-y-3 text-sm">
            <li className="flex items-start gap-2.5">
              <Phone className="mt-0.5 h-4 w-4 shrink-0 text-blue-400" />
              <span dir="ltr">{BUSINESS_INFO.phoneDisplay}</span>
            </li>
            <li className="flex items-start gap-2.5">
              <Mail className="mt-0.5 h-4 w-4 shrink-0 text-blue-400" />
              <span dir="ltr">{BUSINESS_INFO.email}</span>
            </li>
            <li className="flex items-start gap-2.5">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-blue-400" />
              <a
                href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
                  `${BUSINESS_INFO.name}, ${BUSINESS_INFO.address}`
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="transition hover:text-white hover:underline"
              >
                {BUSINESS_INFO.address}
              </a>
            </li>
            <li className="flex items-start gap-2.5">
              <Clock className="mt-0.5 h-4 w-4 shrink-0 text-blue-400" />
              <span>{BUSINESS_INFO.workingHours}</span>
            </li>
          </ul>
        </div>

        <div>
          <h4 className="text-sm font-bold tracking-wider text-white uppercase">
            {t.footer.quickHeading}
          </h4>
          <p className="mt-4 text-sm text-slate-400">{t.footer.quickDesc}</p>
          <a
            href={getWhatsAppUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-4 inline-flex items-center gap-2 rounded-xl bg-emerald-600 px-5 py-3 text-sm font-bold text-white transition hover:bg-emerald-500"
          >
            <MessageCircle className="h-4 w-4" />
            {t.footer.chatBtn}
          </a>
        </div>
      </div>

      <div className="border-t border-slate-800/80">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-4 py-5 text-xs text-slate-500 sm:px-6 lg:px-8">
          <p>
            © {new Date().getFullYear()} {BUSINESS_INFO.name}. {t.footer.rights}
          </p>
          <Link to="/admin" className="hover:text-slate-300">
            {t.footer.adminPortal}
          </Link>
        </div>
      </div>
    </footer>
  );
}
