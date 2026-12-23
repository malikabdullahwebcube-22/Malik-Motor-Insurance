import { MapPin, Clock, Phone, Navigation } from 'lucide-react';
import { BUSINESS_INFO } from '../data/businessData';
import { useLanguage } from '../context/LanguageContext';

export default function LocationSection() {
  const { t } = useLanguage();
  const fullQuery = `${BUSINESS_INFO.name}, ${BUSINESS_INFO.address}`;
  const encodedQuery = encodeURIComponent(fullQuery);
  const embedSrc = `https://maps.google.com/maps?q=${encodedQuery}&t=&z=16&ie=UTF8&iwloc=&output=embed`;
  const directionsUrl = `https://www.google.com/maps/search/?api=1&query=${encodedQuery}`;

  return (
    <section id="location" className="bg-white py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-xs font-bold tracking-widest text-blue-700 uppercase">
            {t.location.eyebrow}
          </span>
          <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
            {t.location.title}
          </h2>
          <p className="mt-3 text-base text-slate-600">{t.location.subtitle}</p>
        </div>

        <div className="mt-12 grid gap-8 overflow-hidden rounded-3xl border border-slate-200 bg-slate-50 shadow-lg lg:grid-cols-12">
          <div className="flex flex-col justify-between p-6 sm:p-8 lg:col-span-5">
            <div>
              <h3 className="text-2xl font-extrabold text-slate-900">
                {BUSINESS_INFO.name}
              </h3>
              <p className="mt-1 text-xs font-semibold text-blue-700 uppercase">
                {t.location.officeBadge}
              </p>

              <div className="mt-6 space-y-4 text-sm text-slate-700">
                <div className="flex items-start gap-3">
                  <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-blue-700" />
                  <div>
                    <p className="font-bold text-slate-900">{t.location.addressLabel}</p>
                    <p className="mt-0.5 leading-relaxed text-slate-600">
                      {BUSINESS_INFO.address}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Clock className="mt-0.5 h-5 w-5 shrink-0 text-blue-700" />
                  <div>
                    <p className="font-bold text-slate-900">{t.location.hoursLabel}</p>
                    <p className="mt-0.5 text-slate-600">{BUSINESS_INFO.workingHours}</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Phone className="mt-0.5 h-5 w-5 shrink-0 text-blue-700" />
                  <div>
                    <p className="font-bold text-slate-900">{t.location.phoneLabel}</p>
                    <p className="mt-0.5 text-slate-600" dir="ltr">
                      {BUSINESS_INFO.phoneDisplay}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <a
              href={directionsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-8 inline-flex items-center justify-center gap-2 rounded-xl bg-blue-700 px-5 py-3.5 text-sm font-bold text-white shadow-sm transition hover:bg-blue-800"
            >
              <Navigation className="h-4 w-4" />
              {t.location.directionsBtn}
            </a>
          </div>

          <div className="min-h-[340px] bg-slate-200 lg:col-span-7 lg:min-h-[420px]">
            <iframe
              title="Malik Motor Insurance Office Location"
              src={embedSrc}
              className="h-full w-full border-0"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
          </div>
        </div>
      </div>
    </section>
  );
}
