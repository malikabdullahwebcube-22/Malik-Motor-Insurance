import { useState } from 'react';
import {
  ArrowLeftRight,
  ShieldCheck,
  FileCheck2,
  Bike,
  BadgeCheck,
  Fingerprint,
  CreditCard,
  CheckCircle2,
  FileText,
  MessageCircle,
  X,
} from 'lucide-react';
import { SERVICES, getWhatsAppUrl } from '../data/businessData';
import { useLanguage } from '../context/LanguageContext';

const ICON_MAP = {
  ArrowLeftRight,
  ShieldCheck,
  FileCheck2,
  Bike,
  BadgeCheck,
  Fingerprint,
  CreditCard,
};

export default function ServicesSection({ onSelectService }) {
  const [activeServiceId, setActiveServiceId] = useState(null);
  const { t } = useLanguage();

  const localizedServices = SERVICES.map((s) => {
    const tr = t.services.items[s.id];
    return {
      ...s,
      englishTitle: s.title,
      title: tr?.title || s.title,
      shortDesc: tr?.shortDesc || s.shortDesc,
      badge: tr?.badge || s.badge,
      requiredDocuments: tr?.requiredDocuments || s.requiredDocuments,
      note: tr?.note || s.note,
    };
  });

  const activeService = localizedServices.find((s) => s.id === activeServiceId) || null;

  return (
    <section id="services" className="bg-slate-50 py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-xs font-bold tracking-widest text-blue-700 uppercase">
            {t.services.eyebrow}
          </span>
          <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
            {t.services.title}
          </h2>
          <p className="mt-3 text-base text-slate-600">{t.services.subtitle}</p>
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {localizedServices.map((service) => {
            const Icon = ICON_MAP[service.iconName] || FileText;
            return (
              <div
                key={service.id}
                className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-0.5 hover:border-blue-300 hover:shadow-md"
              >
                <div>
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-50 text-blue-700">
                      <Icon className="h-6 w-6" />
                    </div>
                    <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-700">
                      {service.badge}
                    </span>
                  </div>

                  <h3 className="mt-4 text-xl font-bold text-slate-900">
                    {service.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">
                    {service.shortDesc}
                  </p>

                  <div className="mt-4 rounded-xl bg-slate-50 p-3.5">
                    <p className="text-xs font-bold tracking-wide text-slate-700 uppercase">
                      {t.services.keyReqLabel}
                    </p>
                    <ul className="mt-2 space-y-1.5">
                      {service.requiredDocuments.slice(0, 3).map((doc) => (
                        <li
                          key={doc}
                          className="flex items-start gap-2 text-xs text-slate-600"
                        >
                          <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-600" />
                          <span>{doc}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="mt-5 flex flex-wrap gap-2.5 pt-2">
                  <button
                    type="button"
                    onClick={() => setActiveServiceId(service.id)}
                    className="flex-1 rounded-xl border border-blue-200 bg-blue-50 px-3.5 py-2.5 text-xs font-bold text-blue-700 transition hover:bg-blue-100"
                  >
                    {t.services.reqDocsBtn} ({service.requiredDocuments.length})
                  </button>
                  <a
                    href={getWhatsAppUrl(
                      `Assalam-o-Alaikum, I want to inquire about "${service.englishTitle}".`
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-emerald-600 px-3.5 py-2.5 text-xs font-bold text-white transition hover:bg-emerald-700"
                  >
                    <MessageCircle className="h-3.5 w-3.5" />
                    {t.services.whatsappBtn}
                  </a>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {activeService && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-xs"
          onClick={() => setActiveServiceId(null)}
        >
          <div
            className="w-full max-w-lg rounded-2xl bg-white p-6 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 border-b border-slate-100 pb-4">
              <div>
                <span className="text-xs font-bold text-blue-700 uppercase">
                  {t.services.modalEyebrow}
                </span>
                <h3 className="mt-1 text-2xl font-extrabold text-slate-900">
                  {activeService.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setActiveServiceId(null)}
                className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-700"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <p className="mt-4 text-sm text-slate-600">{activeService.shortDesc}</p>

            <div className="mt-5">
              <h4 className="text-xs font-bold tracking-wider text-slate-700 uppercase">
                {t.services.modalHeading}
              </h4>
              <ul className="mt-3 space-y-2.5">
                {activeService.requiredDocuments.map((doc) => (
                  <li
                    key={doc}
                    className="flex items-start gap-2.5 rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm font-medium text-slate-800"
                  >
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                    <span>{doc}</span>
                  </li>
                ))}
              </ul>
            </div>

            {activeService.note && (
              <div className="mt-4 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-xs font-medium text-amber-900">
                <strong>{t.services.noteLabel}</strong> {activeService.note}
              </div>
            )}

            <div className="mt-6 flex flex-wrap gap-3">
              <a
                href={getWhatsAppUrl(
                  `Assalam-o-Alaikum, I have the documents for "${activeService.englishTitle}" and want to proceed.`
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-emerald-600 px-4 py-3 text-sm font-bold text-white hover:bg-emerald-700"
              >
                <MessageCircle className="h-4 w-4" />
                {t.services.sendDocsWhatsapp}
              </a>
              <a
                href="#inquiry"
                onClick={() => {
                  if (onSelectService) onSelectService(activeService.englishTitle);
                  setActiveServiceId(null);
                }}
                className="inline-flex flex-1 items-center justify-center rounded-xl bg-blue-700 px-4 py-3 text-sm font-bold text-white hover:bg-blue-800"
              >
                {t.services.bookOnline}
              </a>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
