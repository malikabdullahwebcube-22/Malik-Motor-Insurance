import { useState } from 'react';
import { Phone, Award, User } from 'lucide-react';
import { OWNERS } from '../data/businessData';
import { useLanguage } from '../context/LanguageContext';

function OwnerAvatar({ owner, addPhotoHint }) {
  const [imgError, setImgError] = useState(false);

  if (imgError) {
    return (
      <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-blue-100 to-slate-200 text-blue-800">
        <User className="h-16 w-16 opacity-60" />
        <span className="mt-2 px-3 text-center text-xs font-semibold text-slate-600">
          {addPhotoHint} {owner.image}
        </span>
      </div>
    );
  }

  return (
    <img
      src={owner.image}
      alt={owner.name}
      onError={() => setImgError(true)}
      className="h-full w-full object-cover"
    />
  );
}

export default function OwnersSection() {
  const { t } = useLanguage();

  return (
    <section id="owners" className="bg-white py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-xs font-bold tracking-widest text-blue-700 uppercase">
            {t.owners.eyebrow}
          </span>
          <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
            {t.owners.title}
          </h2>
          <p className="mt-3 text-base text-slate-600">{t.owners.subtitle}</p>
        </div>

        <div className="mx-auto mt-12 grid max-w-4xl gap-8 md:grid-cols-2">
          {OWNERS.map((owner) => {
            const profile = t.owners.profiles[owner.id] || owner;
            return (
              <div
                key={owner.id}
                className="overflow-hidden rounded-2xl border border-slate-200 bg-slate-50 shadow-sm transition hover:shadow-md"
              >
                <div className="aspect-[4/3] w-full overflow-hidden bg-slate-200">
                  <OwnerAvatar owner={owner} addPhotoHint={t.owners.addPhotoHint} />
                </div>

                <div className="p-6">
                  <div className="inline-flex items-center gap-1.5 rounded-full bg-blue-100 px-3 py-1 text-xs font-bold text-blue-800">
                    <Award className="h-3.5 w-3.5" />
                    {profile.experience}
                  </div>

                  <h3 className="mt-3 text-xl font-extrabold text-slate-900">
                    {profile.name}
                  </h3>
                  <p className="text-sm font-semibold text-blue-700">{profile.role}</p>
                  <p className="mt-3 text-sm leading-relaxed text-slate-600">
                    {profile.bio}
                  </p>

                  <div className="mt-5 flex flex-wrap gap-3 border-t border-slate-200 pt-4">
                    {(owner.phones || [owner.phone]).map((phone) => (
                      <a
                        key={phone}
                        href={`tel:${phone.replace(/[\s-]+/g, '')}`}
                        dir="ltr"
                        className="inline-flex items-center gap-1.5 rounded-lg bg-white px-3 py-1.5 text-xs font-bold text-slate-800 shadow-2xs ring-1 ring-slate-200 hover:text-blue-700 hover:ring-blue-300"
                      >
                        <Phone className="h-3.5 w-3.5 text-blue-700" />
                        {phone}
                      </a>
                    ))}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
