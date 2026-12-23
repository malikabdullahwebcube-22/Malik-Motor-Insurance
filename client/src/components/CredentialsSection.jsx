import { useState } from 'react';
import { Award, CreditCard, X, ZoomIn } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

export default function CredentialsSection() {
  const { t } = useLanguage();
  const [zoomedImg, setZoomedImg] = useState(null);

  const items = [
    {
      title: t.credentials.certTitle,
      desc: t.credentials.certDesc,
      image: '/images/owner-certificate.jpg',
      icon: Award,
      badge: t.credentials.certBadge,
    },
    {
      title: t.credentials.cardTitle,
      desc: t.credentials.cardDesc,
      image: '/images/office-card.jpg',
      icon: CreditCard,
      badge: t.credentials.cardBadge,
    },
  ];

  return (
    <section id="credentials" className="bg-white py-14 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-xs font-bold tracking-widest text-blue-700 uppercase">
            {t.credentials.eyebrow}
          </span>
          <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
            {t.credentials.title}
          </h2>
          <p className="mt-3 text-base text-slate-600">{t.credentials.subtitle}</p>
        </div>

        <div className="mx-auto mt-10 grid max-w-5xl gap-8 md:grid-cols-2">
          {items.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className="overflow-hidden rounded-2xl border border-slate-200 bg-slate-50 shadow-sm transition hover:shadow-md"
              >
                <button
                  type="button"
                  onClick={() => setZoomedImg(item)}
                  className="group relative block w-full overflow-hidden bg-slate-100"
                >
                  <img
                    src={item.image}
                    alt={item.title}
                    className="h-64 w-full object-contain p-2 transition duration-300 group-hover:scale-[1.02]"
                  />
                  <span className="absolute end-3 bottom-3 inline-flex items-center gap-1 rounded-lg bg-slate-900/80 px-2.5 py-1.5 text-xs font-semibold text-white backdrop-blur-xs">
                    <ZoomIn className="h-3.5 w-3.5" />
                    {t.credentials.zoomBtn}
                  </span>
                </button>

                <div className="p-5">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-100 px-3 py-1 text-xs font-bold text-emerald-800">
                    <Icon className="h-3.5 w-3.5" />
                    {item.badge}
                  </span>
                  <h3 className="mt-3 text-lg font-extrabold text-slate-900">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 text-sm text-slate-600">{item.desc}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {zoomedImg && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 p-4 backdrop-blur-xs"
          onClick={() => setZoomedImg(null)}
        >
          <div
            className="relative max-h-[90vh] max-w-4xl overflow-hidden rounded-2xl bg-white p-3 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setZoomedImg(null)}
              aria-label="Close"
              className="absolute end-3 top-3 z-10 rounded-full bg-slate-900/80 p-2 text-white hover:bg-slate-900"
            >
              <X className="h-5 w-5" />
            </button>
            <img
              src={zoomedImg.image}
              alt={zoomedImg.title}
              className="max-h-[82vh] w-auto rounded-xl object-contain"
            />
          </div>
        </div>
      )}
    </section>
  );
}
