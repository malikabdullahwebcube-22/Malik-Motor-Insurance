import { useEffect, useState } from 'react';
import { Send, MessageCircle, CheckCircle2, AlertCircle } from 'lucide-react';
import { SERVICES, getWhatsAppUrl } from '../data/businessData';
import { useLanguage } from '../context/LanguageContext';

export default function InquiryForm({ preselectedService }) {
  const { t } = useLanguage();
  const [form, setForm] = useState({
    name: '',
    phone: '',
    service: preselectedService || 'Vehicle Ownership Change',
    vehicleType: 'Car',
    vehicleNumber: '',
    message: '',
  });
  const [status, setStatus] = useState({ type: 'idle', text: '' });
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (preselectedService) {
      setForm((prev) => ({ ...prev, service: preselectedService }));
    }
  }, [preselectedService]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setStatus({ type: 'idle', text: '' });

    try {
      const res = await fetch('/api/inquiries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || 'Submission failed');
      }

      setStatus({
        type: 'success',
        text: t.inquiry.successMsg,
      });
      setForm((prev) => ({
        ...prev,
        name: '',
        phone: '',
        vehicleNumber: '',
        message: '',
      }));
    } catch (err) {
      setStatus({
        type: 'error',
        text: err.message || 'Could not submit right now. Please message us on WhatsApp.',
      });
    } finally {
      setSubmitting(false);
    }
  };

  const whatsappSummary = `Assalam-o-Alaikum Malik Motor Insurance,\nName: ${form.name || '-'}\nPhone: ${form.phone || '-'}\nService: ${form.service}\nVehicle Type: ${form.vehicleType}\nVehicle No: ${form.vehicleNumber || '-'}\nDetails: ${form.message || '-'}`;

  return (
    <section id="inquiry" className="bg-slate-50 py-16 sm:py-20">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-xl sm:p-10">
          <div className="text-center">
            <span className="text-xs font-bold tracking-widest text-blue-700 uppercase">
              {t.inquiry.eyebrow}
            </span>
            <h2 className="mt-2 text-3xl font-extrabold text-slate-900">
              {t.inquiry.title}
            </h2>
            <p className="mt-2 text-sm text-slate-600">{t.inquiry.subtitle}</p>
          </div>

          {status.type === 'success' && (
            <div className="mt-6 flex items-start gap-3 rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-900">
              <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600" />
              <div>
                <p className="font-semibold">{status.text}</p>
                <a
                  href={getWhatsAppUrl(whatsappSummary)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-2 inline-flex items-center gap-1.5 font-bold text-emerald-700 underline"
                >
                  <MessageCircle className="h-4 w-4" />
                  {t.inquiry.successWhatsapp}
                </a>
              </div>
            </div>
          )}

          {status.type === 'error' && (
            <div className="mt-6 flex items-start gap-3 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-900">
              <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-red-600" />
              <div>
                <p className="font-semibold">{status.text}</p>
                <a
                  href={getWhatsAppUrl(whatsappSummary)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-1 inline-flex items-center gap-1.5 font-bold text-emerald-700 underline"
                >
                  <MessageCircle className="h-4 w-4" />
                  {t.inquiry.errorWhatsapp}
                </a>
              </div>
            </div>
          )}

          <form onSubmit={handleSubmit} className="mt-8 grid gap-5 sm:grid-cols-2">
            <div>
              <label className="mb-1.5 block text-xs font-bold text-slate-700 uppercase">
                {t.inquiry.nameLabel}
              </label>
              <input
                type="text"
                name="name"
                required
                value={form.name}
                onChange={handleChange}
                placeholder={t.inquiry.namePlaceholder}
                className="w-full rounded-xl border border-slate-300 px-4 py-3 text-sm outline-none transition focus:border-blue-600 focus:ring-2 focus:ring-blue-600/20"
              />
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-bold text-slate-700 uppercase">
                {t.inquiry.phoneLabel}
              </label>
              <input
                type="tel"
                name="phone"
                required
                value={form.phone}
                onChange={handleChange}
                placeholder={t.inquiry.phonePlaceholder}
                className="w-full rounded-xl border border-slate-300 px-4 py-3 text-sm outline-none transition focus:border-blue-600 focus:ring-2 focus:ring-blue-600/20"
              />
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-bold text-slate-700 uppercase">
                {t.inquiry.serviceLabel}
              </label>
              <select
                name="service"
                value={form.service}
                onChange={handleChange}
                className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm outline-none transition focus:border-blue-600 focus:ring-2 focus:ring-blue-600/20"
              >
                {SERVICES.map((s) => (
                  <option key={s.id} value={s.title}>
                    {t.services.items[s.id]?.title || s.title}
                  </option>
                ))}
                <option value="Other">{t.inquiry.otherService}</option>
              </select>
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-bold text-slate-700 uppercase">
                {t.inquiry.vehicleTypeLabel}
              </label>
              <select
                name="vehicleType"
                value={form.vehicleType}
                onChange={handleChange}
                className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm outline-none transition focus:border-blue-600 focus:ring-2 focus:ring-blue-600/20"
              >
                <option value="Car">{t.inquiry.vehicleTypes.Car}</option>
                <option value="Bike">{t.inquiry.vehicleTypes.Bike}</option>
                <option value="Commercial">{t.inquiry.vehicleTypes.Commercial}</option>
                <option value="Other">{t.inquiry.vehicleTypes.Other}</option>
              </select>
            </div>

            <div className="sm:col-span-2">
              <label className="mb-1.5 block text-xs font-bold text-slate-700 uppercase">
                {t.inquiry.vehicleNoLabel}
              </label>
              <input
                type="text"
                name="vehicleNumber"
                value={form.vehicleNumber}
                onChange={handleChange}
                placeholder={t.inquiry.vehicleNoPlaceholder}
                className="w-full rounded-xl border border-slate-300 px-4 py-3 text-sm uppercase outline-none transition focus:border-blue-600 focus:ring-2 focus:ring-blue-600/20"
              />
            </div>

            <div className="sm:col-span-2">
              <label className="mb-1.5 block text-xs font-bold text-slate-700 uppercase">
                {t.inquiry.messageLabel}
              </label>
              <textarea
                name="message"
                rows={3}
                value={form.message}
                onChange={handleChange}
                placeholder={t.inquiry.messagePlaceholder}
                className="w-full rounded-xl border border-slate-300 px-4 py-3 text-sm outline-none transition focus:border-blue-600 focus:ring-2 focus:ring-blue-600/20"
              />
            </div>

            <div className="flex flex-wrap gap-3 sm:col-span-2">
              <button
                type="submit"
                disabled={submitting}
                className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-blue-700 px-6 py-3.5 text-sm font-bold text-white shadow-sm transition hover:bg-blue-800 disabled:opacity-60"
              >
                <Send className="h-4 w-4" />
                {submitting ? t.inquiry.submittingBtn : t.inquiry.submitBtn}
              </button>

              <a
                href={getWhatsAppUrl(whatsappSummary)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-emerald-600 px-6 py-3.5 text-sm font-bold text-white shadow-sm transition hover:bg-emerald-700"
              >
                <MessageCircle className="h-4 w-4" />
                {t.inquiry.whatsappBtn}
              </a>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
