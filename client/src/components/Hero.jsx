import { MessageCircle, ArrowRight, CheckCircle2, FileText } from 'lucide-react';
import { BUSINESS_INFO, getWhatsAppUrl } from '../data/businessData';
import { useLanguage } from '../context/LanguageContext';

export default function Hero() {
  const { t } = useLanguage();

  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-slate-950 via-blue-950 to-slate-900 text-white">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,_rgba(37,99,235,0.28),_transparent_50%)]" />

      <div className="relative mx-auto grid max-w-7xl gap-10 px-4 py-16 sm:px-6 lg:grid-cols-12 lg:items-center lg:px-8 lg:py-24">
        <div className="lg:col-span-7">
          <div className="inline-flex items-center gap-2 rounded-full border border-blue-400/30 bg-blue-500/10 px-3.5 py-1.5 text-xs font-semibold text-blue-200">
            <span className="h-2 w-2 rounded-full bg-emerald-400" />
            {t.hero.badge}
          </div>

          <h1 className="mt-5 text-4xl font-extrabold tracking-tight sm:text-5xl lg:text-6xl">
            {t.hero.titleStart}{' '}
            <span className="text-blue-400">{t.hero.titleHighlight}</span>{' '}
            {t.hero.titleEnd}
          </h1>

          <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
            {t.hero.descPrefix}
            <strong className="text-white">{BUSINESS_INFO.name}</strong>
            {t.hero.descBody}
          </p>

          <ul className="mt-6 grid gap-2.5 sm:grid-cols-2">
            {t.hero.highlights.map((item) => (
              <li key={item} className="flex items-center gap-2 text-sm text-slate-200">
                <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-400" />
                {item}
              </li>
            ))}
          </ul>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <a
              href={getWhatsAppUrl(
                `Assalam-o-Alaikum ${BUSINESS_INFO.name}, I need help with a vehicle service.`
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2.5 rounded-xl bg-emerald-500 px-6 py-3.5 text-sm font-bold text-slate-950 shadow-lg shadow-emerald-500/20 transition hover:bg-emerald-400"
            >
              <MessageCircle className="h-5 w-5" />
              {t.hero.ctaWhatsapp}
            </a>

            <a
              href="#inquiry"
              className="inline-flex items-center gap-2 rounded-xl border border-white/20 bg-white/10 px-6 py-3.5 text-sm font-semibold text-white backdrop-blur transition hover:bg-white/20"
            >
              {t.hero.ctaBook}
              <ArrowRight className="h-4 w-4" />
            </a>
          </div>
        </div>

        <div className="lg:col-span-5">
          <div className="rounded-2xl border border-white/15 bg-white/5 p-6 shadow-2xl backdrop-blur-md">
            <div className="flex items-center gap-3 border-b border-white/10 pb-4">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-blue-500/20 text-blue-300">
                <FileText className="h-6 w-6" />
              </div>
              <div>
                <h2 className="text-lg font-bold text-white">{t.hero.cardTitle}</h2>
                <p className="text-xs text-slate-300">{t.hero.cardSubtitle}</p>
              </div>
            </div>

            <ul className="mt-4 space-y-3 text-sm text-slate-200">
              {t.hero.cardDocs.map((doc) => (
                <li
                  key={doc}
                  className="flex items-center gap-2.5 rounded-lg bg-white/5 px-3.5 py-2.5"
                >
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-blue-400" />
                  <span>{doc}</span>
                </li>
              ))}
            </ul>

            <a
              href="#services"
              className="mt-5 flex w-full items-center justify-center gap-2 rounded-xl bg-blue-600 px-4 py-3 text-sm font-semibold text-white transition hover:bg-blue-500"
            >
              {t.hero.cardBtn}
              <ArrowRight className="h-4 w-4" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
