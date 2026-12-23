import { MessageSquare, FileCheck, Clock, CheckCircle } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

const STEP_ICONS = [MessageSquare, FileCheck, Clock, CheckCircle];

export default function ProcessSection() {
  const { t } = useLanguage();

  return (
    <section id="process" className="bg-slate-900 py-16 text-white sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-xs font-bold tracking-widest text-blue-400 uppercase">
            {t.process.eyebrow}
          </span>
          <h2 className="mt-2 text-3xl font-extrabold tracking-tight sm:text-4xl">
            {t.process.title}
          </h2>
          <p className="mt-3 text-base text-slate-300">{t.process.subtitle}</p>
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {t.process.steps.map((item, idx) => {
            const Icon = STEP_ICONS[idx] || CheckCircle;
            return (
              <div
                key={item.step}
                className="rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur-xs"
              >
                <div className="flex items-center justify-between">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-600/20 text-blue-400">
                    <Icon className="h-5 w-5" />
                  </div>
                  <span className="text-2xl font-black text-white/20">{item.step}</span>
                </div>
                <h3 className="mt-4 text-lg font-bold text-white">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-300">
                  {item.desc}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
