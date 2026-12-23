import { CheckCircle2, MessageCircle, Info, Tag } from 'lucide-react';
import { getWhatsAppUrl } from '../data/businessData';
import { useLanguage } from '../context/LanguageContext';

export default function PricingSection() {
  const { t } = useLanguage();

  return (
    <section id="pricing" className="bg-white py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-xs font-bold tracking-widest text-blue-700 uppercase">
            {t.pricing.eyebrow}
          </span>
          <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
            {t.pricing.title}
          </h2>
          <p className="mt-3 text-base text-slate-600">{t.pricing.subtitle}</p>
        </div>

        <div className="mt-12 grid gap-6 lg:grid-cols-3">
          {t.pricing.cards.map((card, idx) => {
            const isHighlighted = idx === 0;
            return (
              <div
                key={idx}
                className={`flex flex-col justify-between rounded-2xl border p-6 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md ${
                  isHighlighted
                    ? 'border-blue-600 bg-gradient-to-b from-blue-50/80 to-white ring-1 ring-blue-600/20'
                    : 'border-slate-200 bg-slate-50'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-bold ${
                        isHighlighted
                          ? 'bg-blue-700 text-white'
                          : 'bg-slate-200 text-slate-700'
                      }`}
                    >
                      <Tag className="h-3.5 w-3.5" />
                      {card.badge}
                    </span>
                  </div>

                  <h3 className="mt-4 text-xl font-extrabold text-slate-900">
                    {card.title}
                  </h3>

                  <div className="mt-3 flex items-baseline gap-2">
                    <span className="text-3xl font-black text-blue-700">
                      {card.price}
                    </span>
                    {card.priceNote && (
                      <span className="text-xs font-semibold text-slate-500">
                        {card.priceNote}
                      </span>
                    )}
                  </div>

                  <p className="mt-3 text-sm leading-relaxed text-slate-600">
                    {card.desc}
                  </p>

                  <ul className="mt-5 space-y-2.5 border-t border-slate-200/80 pt-4">
                    {card.points.map((pt) => (
                      <li
                        key={pt}
                        className="flex items-start gap-2 text-sm text-slate-700"
                      >
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <a
                  href={getWhatsAppUrl(
                    `Assalam-o-Alaikum, I want to ask about pricing for: ${card.whatsappTopic}`
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`mt-6 inline-flex items-center justify-center gap-2 rounded-xl px-4 py-3 text-sm font-bold transition ${
                    isHighlighted
                      ? 'bg-emerald-600 text-white hover:bg-emerald-700'
                      : 'bg-blue-700 text-white hover:bg-blue-800'
                  }`}
                >
                  <MessageCircle className="h-4 w-4" />
                  {card.cta}
                </a>
              </div>
            );
          })}
        </div>

        <div className="mx-auto mt-8 flex max-w-4xl items-start gap-3 rounded-2xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-950 sm:p-5">
          <Info className="mt-0.5 h-5 w-5 shrink-0 text-amber-700" />
          <p className="leading-relaxed">
            <strong>{t.pricing.noteTitle}</strong> {t.pricing.noteBody}
          </p>
        </div>
      </div>
    </section>
  );
}
