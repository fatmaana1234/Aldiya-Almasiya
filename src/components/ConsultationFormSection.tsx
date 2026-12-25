import React, { useState } from 'react';
import { CheckCircle2, Send } from 'lucide-react';
import {
  COMPANY,
  OMAN_REGIONS,
  PROBLEM_TYPES,
  buildWhatsAppUrl,
} from '../data/siteContent';
import { Reveal, WaveDivider, WhatsAppIcon } from './BrandGraphics';

interface FormState {
  name: string;
  phone: string;
  region: string;
  problemType: string;
  description: string;
}

const INITIAL_STATE: FormState = {
  name: '',
  phone: '',
  region: OMAN_REGIONS[0],
  problemType: PROBLEM_TYPES[0],
  description: '',
};

export function ConsultationFormSection() {
  const [form, setForm] = useState<FormState>(INITIAL_STATE);
  const [errors, setErrors] = useState<Partial<Record<keyof FormState, string>>>({});
  const [submittedUrl, setSubmittedUrl] = useState<string | null>(null);

  const handleChange = (
    field: keyof FormState,
    value: string
  ) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
    if (submittedUrl) {
      setSubmittedUrl(null);
    }
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const nextErrors: Partial<Record<keyof FormState, string>> = {};

    const trimmedName = form.name.trim();
    const trimmedPhone = form.phone.trim();
    const phoneDigits = trimmedPhone.replace(/\D/g, '');

    if (trimmedName.length < 2) {
      nextErrors.name = 'يرجى إدخال الاسم الكريم.';
    }
    if (phoneDigits.length < 8) {
      nextErrors.phone = 'يرجى إدخال رقم هاتف صحيح (٨ أرقام على الأقل).';
    }
    if (!form.region) {
      nextErrors.region = 'يرجى اختيار المنطقة.';
    }
    if (!form.problemType) {
      nextErrors.problemType = 'يرجى اختيار نوع المشكلة.';
    }

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    const message = [
      'السلام عليكم ورحمة الله،',
      'أرغب في طلب استشارة مجانية من شركة الضياء الماسية:',
      `• الاسم: ${trimmedName}`,
      `• رقم الهاتف: ${trimmedPhone}`,
      `• المنطقة: ${form.region} — سلطنة عُمان`,
      `• نوع المشكلة: ${form.problemType}`,
      form.description.trim() ? `• وصف مختصر: ${form.description.trim()}` : '',
    ]
      .filter(Boolean)
      .join('\n');

    const waUrl = buildWhatsAppUrl(message);
    setSubmittedUrl(waUrl);

    // Open WhatsApp via anchor click (safe inside sandboxed iframes without window.open/alert)
    const link = document.createElement('a');
    link.href = waUrl;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    document.body.appendChild(link);
    link.click();
    link.remove();
  };

  return (
    <section id="consultation" className="relative bg-[#EAF6FF] overflow-x-clip">
      <WaveDivider topColor="#FFFFFF" bottomColor="#EAF6FF" withGoldEdge />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20">
        <Reveal className="text-center max-w-2xl mx-auto mb-10">
          <p className="text-sm font-bold text-[#1476C6] mb-2">
            دعنا نساعدك في حماية منزلك
          </p>
          <h2 className="font-display font-extrabold text-[clamp(1.75rem,3.2vw,2.6rem)] text-[#0B3C7A] leading-tight text-balance">
            اطْلُبِ اسْتِشَارَةً مَجَّانِيَّة
          </h2>
          <div className="w-28 h-[1.5px] gold-hairline mx-auto mt-4 mb-4" aria-hidden="true" />
          <p className="text-base text-[#102A49]/80 leading-relaxed">
            أدخل بياناتك باختصار، وسيتم تجهيز رسالتك مباشرة للواتساب على الرقم{' '}
            <span className="font-bold text-[#0B3C7A] tabular-nums" dir="ltr">
              {COMPANY.phoneDisplay}
            </span>{' '}
            للتواصل السريع.
          </p>
        </Reveal>

        <Reveal delay={80}>
          <div className="rounded-[2rem] bg-white p-6 sm:p-10 shadow-[0_24px_60px_-24px_rgba(11,60,122,0.2)] ring-1 ring-white">
            <form onSubmit={handleSubmit} noValidate className="space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                {/* Name */}
                <div>
                  <label
                    htmlFor="consult-name"
                    className="block text-sm font-bold text-[#0B3C7A] mb-2"
                  >
                    الاسم <span className="text-red-600">*</span>
                  </label>
                  <input
                    id="consult-name"
                    type="text"
                    autoComplete="name"
                    value={form.name}
                    onChange={(e) => handleChange('name', e.target.value)}
                    placeholder="اكتب اسمك الكريم"
                    className={`w-full px-4 py-3 rounded-xl bg-[#F4FAFF] text-[#0B3C7A] placeholder:text-[#4A6585]/70 ring-1 transition-all outline-none min-h-[48px] ${
                      errors.name
                        ? 'ring-red-400 focus:ring-red-500'
                        : 'ring-[#1476C6]/20 focus:ring-2 focus:ring-[#1476C6] focus:bg-white'
                    }`}
                  />
                  {errors.name && (
                    <p className="mt-1.5 text-xs font-semibold text-red-600">
                      {errors.name}
                    </p>
                  )}
                </div>

                {/* Phone */}
                <div>
                  <label
                    htmlFor="consult-phone"
                    className="block text-sm font-bold text-[#0B3C7A] mb-2"
                  >
                    رقم الهاتف <span className="text-red-600">*</span>
                  </label>
                  <input
                    id="consult-phone"
                    type="tel"
                    inputMode="tel"
                    dir="ltr"
                    autoComplete="tel"
                    value={form.phone}
                    onChange={(e) => handleChange('phone', e.target.value)}
                    placeholder="9XXXXXXX"
                    className={`w-full px-4 py-3 rounded-xl bg-[#F4FAFF] text-[#0B3C7A] text-right placeholder:text-[#4A6585]/70 ring-1 transition-all outline-none tabular-nums min-h-[48px] ${
                      errors.phone
                        ? 'ring-red-400 focus:ring-red-500'
                        : 'ring-[#1476C6]/20 focus:ring-2 focus:ring-[#1476C6] focus:bg-white'
                    }`}
                  />
                  {errors.phone && (
                    <p className="mt-1.5 text-xs font-semibold text-red-600">
                      {errors.phone}
                    </p>
                  )}
                </div>

                {/* Region */}
                <div>
                  <label
                    htmlFor="consult-region"
                    className="block text-sm font-bold text-[#0B3C7A] mb-2"
                  >
                    المنطقة (سلطنة عُمان) <span className="text-red-600">*</span>
                  </label>
                  <select
                    id="consult-region"
                    value={form.region}
                    onChange={(e) => handleChange('region', e.target.value)}
                    className="w-full px-4 py-3 rounded-xl bg-[#F4FAFF] text-[#0B3C7A] ring-1 ring-[#1476C6]/20 focus:ring-2 focus:ring-[#1476C6] focus:bg-white transition-all outline-none min-h-[48px]"
                  >
                    {OMAN_REGIONS.map((region) => (
                      <option key={region} value={region}>
                        {region}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Problem Type */}
                <div>
                  <label
                    htmlFor="consult-problem"
                    className="block text-sm font-bold text-[#0B3C7A] mb-2"
                  >
                    نوع المشكلة <span className="text-red-600">*</span>
                  </label>
                  <select
                    id="consult-problem"
                    value={form.problemType}
                    onChange={(e) => handleChange('problemType', e.target.value)}
                    className="w-full px-4 py-3 rounded-xl bg-[#F4FAFF] text-[#0B3C7A] ring-1 ring-[#1476C6]/20 focus:ring-2 focus:ring-[#1476C6] focus:bg-white transition-all outline-none min-h-[48px]"
                  >
                    {PROBLEM_TYPES.map((type) => (
                      <option key={type} value={type}>
                        {type}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Short Description */}
              <div>
                <label
                  htmlFor="consult-desc"
                  className="block text-sm font-bold text-[#0B3C7A] mb-2"
                >
                  وصف قصير للحالة (اختياري)
                </label>
                <textarea
                  id="consult-desc"
                  rows={3}
                  value={form.description}
                  onChange={(e) => handleChange('description', e.target.value)}
                  placeholder="مثال: توجد رطوبة في سقف الغرفة أو تسريب قرب الحمام..."
                  className="w-full px-4 py-3 rounded-xl bg-[#F4FAFF] text-[#0B3C7A] placeholder:text-[#4A6585]/70 ring-1 ring-[#1476C6]/20 focus:ring-2 focus:ring-[#1476C6] focus:bg-white transition-all outline-none resize-y"
                />
              </div>

              <div className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4">
                <p className="text-xs sm:text-sm text-[#4A6585]">
                  الاستشارة مجانية — سيفتح تطبيق واتساب بالرسالة جاهزة للإرسال.
                </p>

                <button
                  type="submit"
                  className="inline-flex items-center justify-center gap-2.5 px-8 py-3.5 rounded-full bg-[#15803D] hover:bg-[#166534] text-white font-bold text-base shadow-[0_12px_26px_-10px_rgba(21,128,61,0.65)] transition-all duration-200 hover:-translate-y-0.5 whitespace-nowrap min-h-[50px]"
                >
                  <Send className="w-4 h-4 shrink-0" />
                  <span>إرسال عبر واتساب</span>
                </button>
              </div>
            </form>

            {/* Confirmation Panel with Direct Fallback Link */}
            {submittedUrl && (
              <div
                role="status"
                className="mt-6 p-5 rounded-2xl bg-[#F0FDF4] ring-1 ring-[#15803D]/25 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4"
              >
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-6 h-6 text-[#15803D] shrink-0 mt-0.5" />
                  <div>
                    <p className="font-display font-bold text-base text-[#0B3C7A]">
                      تم تجهيز طلب الاستشارة بنجاح
                    </p>
                    <p className="text-sm text-[#102A49]/80 mt-0.5">
                      إذا لم يفتح واتساب تلقائياً، اضغط على الزر المقابل لإرسال الرسالة مباشرة.
                    </p>
                  </div>
                </div>
                <a
                  href={submittedUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#15803D] hover:bg-[#166534] text-white font-bold text-sm whitespace-nowrap shrink-0 min-h-[42px]"
                >
                  <WhatsAppIcon className="w-4 h-4" />
                  <span>فتح واتساب الآن</span>
                </a>
              </div>
            )}
          </div>
        </Reveal>
      </div>

      <WaveDivider topColor="#EAF6FF" bottomColor="#FFFFFF" />
    </section>
  );
}
