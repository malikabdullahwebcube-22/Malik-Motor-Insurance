import { useState } from 'react';
import { Menu, X, MessageCircle, Globe } from 'lucide-react';
import BrandLogo from './BrandLogo';
import { BUSINESS_INFO, getWhatsAppUrl } from '../data/businessData';
import { LANGUAGES } from '../data/translations';
import { useLanguage } from '../context/LanguageContext';

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const { lang, setLang, t } = useLanguage();

  const navLinks = [
    { label: t.nav.services, href: '#services' },
    { label: t.nav.pricing, href: '#pricing' },
    { label: t.nav.owners, href: '#owners' },
    { label: t.nav.process, href: '#process' },
    { label: t.nav.quote, href: '#inquiry' },
  ];

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200/80 bg-white/95 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-3.5 sm:px-6 lg:px-8">
        <a href="#" className="flex items-center gap-2.5">
          <BrandLogo className="h-11 w-11 shrink-0 drop-shadow-xs" />
          <div>
            <span className="block text-base font-extrabold tracking-tight text-slate-900 sm:text-lg">
              {BUSINESS_INFO.name}
            </span>
            <span className="block text-[11px] font-medium text-slate-500">
              {t.brandSubtitle}
            </span>
          </div>
        </a>

        <nav className="hidden items-center gap-6 lg:flex">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="text-sm font-semibold text-slate-600 transition hover:text-blue-700"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2.5">
          {/* Top Language Dropdown */}
          <div className="relative flex items-center">
            <Globe className="pointer-events-none absolute start-2.5 h-4 w-4 text-blue-700" />
            <select
              aria-label="Select Language"
              value={lang}
              onChange={(e) => setLang(e.target.value)}
              className="cursor-pointer rounded-xl border border-slate-300 bg-slate-50 py-2 ps-8 pe-3 text-xs font-bold text-slate-800 outline-none transition hover:border-blue-500 focus:border-blue-600 focus:ring-2 focus:ring-blue-600/20 sm:text-sm"
            >
              {LANGUAGES.map((l) => (
                <option key={l.code} value={l.code}>
                  {l.nativeLabel} ({l.label})
                </option>
              ))}
            </select>
          </div>

          <a
            href={getWhatsAppUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden items-center gap-2 rounded-xl bg-emerald-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-emerald-700 md:inline-flex"
          >
            <MessageCircle className="h-4 w-4" />
            {t.nav.whatsapp}
          </a>

          <button
            onClick={() => setOpen(!open)}
            aria-label="Toggle menu"
            className="rounded-lg p-2 text-slate-600 hover:bg-slate-100 lg:hidden"
          >
            {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {open && (
        <div className="border-t border-slate-200 bg-white px-4 py-4 lg:hidden">
          <div className="flex flex-col gap-3">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={() => setOpen(false)}
                className="rounded-lg px-3 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-100"
              >
                {link.label}
              </a>
            ))}
            <a
              href={getWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-1 inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-600 px-4 py-2.5 text-sm font-semibold text-white"
            >
              <MessageCircle className="h-4 w-4" />
              {t.nav.whatsappMobile}
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
