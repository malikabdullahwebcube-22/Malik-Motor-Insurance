import { useEffect, useState } from 'react';
import { Star, Quote, ShieldCheck, ChevronLeft, ChevronRight } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

export default function ReviewsSection() {
  const { t, dir } = useLanguage();
  const items = t.reviews.items || [];
  const [index, setIndex] = useState(0);
  const [perPage, setPerPage] = useState(3);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    const updatePerPage = () => {
      if (window.innerWidth >= 1024) setPerPage(3);
      else if (window.innerWidth >= 768) setPerPage(2);
      else setPerPage(1);
    };
    updatePerPage();
    window.addEventListener('resize', updatePerPage);
    return () => window.removeEventListener('resize', updatePerPage);
  }, []);

  const maxIndex = Math.max(0, items.length - perPage);

  useEffect(() => {
    if (index > maxIndex) setIndex(0);
  }, [maxIndex, index]);

  useEffect(() => {
    if (paused || maxIndex === 0) return;
    const timer = setInterval(() => {
      setIndex((prev) => (prev >= maxIndex ? 0 : prev + 1));
    }, 4500);
    return () => clearInterval(timer);
  }, [paused, maxIndex]);

  const handlePrev = () => {
    setIndex((prev) => (prev <= 0 ? maxIndex : prev - 1));
  };

  const handleNext = () => {
    setIndex((prev) => (prev >= maxIndex ? 0 : prev + 1));
  };

  const translateSign = dir === 'rtl' ? 1 : -1;

  return (
    <section id="reviews" className="bg-slate-50 py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl text-center md:text-start">
            <span className="text-xs font-bold tracking-widest text-blue-700 uppercase">
              {t.reviews.eyebrow}
            </span>
            <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
              {t.reviews.title}
            </h2>
            <p className="mt-3 text-base text-slate-600">{t.reviews.subtitle}</p>
          </div>

          <div className="flex items-center gap-2.5" dir="ltr">
            <button
              type="button"
              onClick={dir === 'rtl' ? handleNext : handlePrev}
              aria-label="Previous review"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-slate-300 bg-white text-slate-700 shadow-2xs transition hover:border-blue-600 hover:text-blue-700"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button
              type="button"
              onClick={dir === 'rtl' ? handlePrev : handleNext}
              aria-label="Next review"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-slate-300 bg-white text-slate-700 shadow-2xs transition hover:border-blue-600 hover:text-blue-700"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
        </div>

        <div
          className="mt-10 overflow-hidden"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
        >
          <div
            className="flex transition-transform duration-500 ease-out"
            style={{
              transform: `translateX(${translateSign * (index * (100 / perPage))}%)`,
            }}
          >
            {items.map((review, idx) => (
              <div
                key={idx}
                className="shrink-0 px-3"
                style={{ width: `${100 / perPage}%` }}
              >
                <div className="flex h-full flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:border-blue-300 hover:shadow-md">
                  <div>
                    <div className="flex items-center justify-between">
                      <div className="flex gap-1 text-amber-400">
                        {[...Array(5)].map((_, i) => (
                          <Star key={i} className="h-4 w-4 fill-amber-400" />
                        ))}
                      </div>
                      <Quote className="h-6 w-6 text-blue-100" />
                    </div>

                    <p className="mt-4 text-sm leading-relaxed text-slate-700">
                      “{review.text}”
                    </p>
                  </div>

                  <div className="mt-6 flex items-center justify-between gap-2 border-t border-slate-100 pt-4">
                    <div>
                      <h3 className="text-sm font-bold text-slate-900">{review.name}</h3>
                      <p className="text-xs text-slate-500">{review.service}</p>
                    </div>
                    <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-emerald-50 px-2.5 py-1 text-[11px] font-bold text-emerald-700">
                      <ShieldCheck className="h-3.5 w-3.5" />
                      {t.reviews.verifiedLabel}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Pagination Dots */}
        <div className="mt-7 flex justify-center gap-2">
          {Array.from({ length: maxIndex + 1 }).map((_, dotIdx) => (
            <button
              key={dotIdx}
              type="button"
              onClick={() => setIndex(dotIdx)}
              aria-label={`Go to slide ${dotIdx + 1}`}
              className={`h-2.5 rounded-full transition-all ${
                index === dotIdx ? 'w-7 bg-blue-700' : 'w-2.5 bg-slate-300 hover:bg-slate-400'
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
