import { useState } from 'react';
import { ArrowLeftRight, ImagePlus, Video } from 'lucide-react';
import { COMPARISON_CASES } from '../data/siteContent';
import { Reveal, SafeImage } from './BrandGraphics';

export function BeforeAfterSection() {
  const [activeId, setActiveId] = useState<'roof' | 'bathroom'>('roof');
  const [position, setPosition] = useState(50);

  const current =
    COMPARISON_CASES.find((item) => item.id === activeId) ?? COMPARISON_CASES[0];

  const handleTabSwitch = (id: 'roof' | 'bathroom') => {
    setActiveId(id);
    setPosition(50);
  };

  return (
    <section id="works" className="relative bg-white py-16 sm:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal className="text-center max-w-2xl mx-auto mb-10 sm:mb-12">
          <p className="text-sm font-bold text-[#1476C6] mb-2">
            أعمالنا والفرق الواضح
          </p>
          <h2 className="font-display font-extrabold text-[clamp(1.75rem,3.2vw,2.6rem)] text-[#0B3C7A] leading-tight text-balance">
            قَبْلَ وَبَعْدَ المُعَالَجَة
          </h2>
          <div className="w-28 h-[1.5px] gold-hairline mx-auto mt-4 mb-4" aria-hidden="true" />
          <p className="text-base text-[#4A6585] leading-relaxed">
            اسحب المؤشر يميناً أو يساراً لمشاهدة الفرق التوضيحي بين الحالة المتضررة بالرطوبة والنتيجة المعزولة والنظيفة.
          </p>
        </Reveal>

        {/* Interactive Case Switcher */}
        <div className="flex justify-center mb-8">
          <div
            className="inline-flex items-center gap-1.5 p-1.5 rounded-full bg-[#EAF6FF] ring-1 ring-[#1476C6]/15"
            role="tablist"
            aria-label="اختيار نموذج المقارنة"
          >
            {COMPARISON_CASES.map((item) => {
              const isActive = item.id === activeId;
              return (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => handleTabSwitch(item.id)}
                  className={`px-5 sm:px-7 py-2.5 rounded-full text-sm font-bold transition-all duration-200 whitespace-nowrap min-h-[42px] ${
                    isActive
                      ? 'bg-[#0B3C7A] text-white shadow-[0_8px_20px_-8px_rgba(11,60,122,0.5)]'
                      : 'text-[#0B3C7A] hover:bg-white/80'
                  }`}
                >
                  {item.tabLabel}
                </button>
              );
            })}
          </div>
        </div>

        {/* Comparison Slider Container */}
        <Reveal>
          <div className="max-w-4xl mx-auto">
            <div className="mb-4 text-center">
              <h3 className="font-display font-bold text-xl text-[#0B3C7A]">
                {current.title}
              </h3>
              <p className="text-sm text-[#4A6585] mt-1">{current.description}</p>
            </div>

            <div
              className="relative w-full aspect-[4/3] sm:aspect-[16/10] rounded-[2rem] overflow-hidden select-none shadow-[0_24px_60px_-24px_rgba(11,60,122,0.28)] ring-1 ring-[#DFF2FF] bg-[#EAF6FF]"
              dir="ltr"
            >
              {/* AFTER image (base full layer) */}
              <SafeImage
                src={current.afterImage}
                alt={current.afterAlt}
                fallbackTitle={current.afterLabel}
                className="absolute inset-0 w-full h-full object-cover pointer-events-none"
              />

              {/* BEFORE image (clipped layer) */}
              <div
                className="absolute inset-0 overflow-hidden pointer-events-none"
                style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
              >
                <SafeImage
                  src={current.beforeImage}
                  alt={current.beforeAlt}
                  fallbackTitle={current.beforeLabel}
                  className="absolute inset-0 w-full h-full object-cover"
                />
              </div>

              {/* Clean Scrim Labels */}
              <span
                className="absolute top-4 left-4 px-3.5 py-1.5 rounded-full bg-[#0B3C7A]/80 backdrop-blur-sm text-white text-xs sm:text-sm font-bold shadow pointer-events-none"
                dir="rtl"
              >
                {current.beforeLabel}
              </span>
              <span
                className="absolute top-4 right-4 px-3.5 py-1.5 rounded-full bg-[#1476C6]/90 backdrop-blur-sm text-white text-xs sm:text-sm font-bold shadow pointer-events-none"
                dir="rtl"
              >
                {current.afterLabel}
              </span>

              {/* Divider Line & Draggable Handle */}
              <div
                className="absolute inset-y-0 w-[3px] bg-white shadow-[0_0_14px_rgba(11,60,122,0.45)] pointer-events-none"
                style={{ left: `${position}%`, transform: 'translateX(-50%)' }}
              >
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-white text-[#0B3C7A] ring-[3px] ring-[#1476C6] shadow-[0_8px_24px_rgba(11,60,122,0.35)] flex items-center justify-center">
                  <ArrowLeftRight className="w-5 h-5" />
                </div>
              </div>

              {/* Accessible Range Input covering the entire comparison area */}
              <input
                type="range"
                min={0}
                max={100}
                value={position}
                onChange={(e) => setPosition(Number(e.target.value))}
                aria-label="شريط المقارنة بين قبل وبعد المعالجة"
                className="absolute inset-0 w-full h-full opacity-0 cursor-ew-resize z-20"
              />
            </div>

            <p className="text-center text-xs text-[#4A6585] mt-3">
              صور توضيحية لحالة الرطوبة والعزل — يمكنك التبديل بين الأسطح والحمامات من الأعلى.
            </p>
          </div>
        </Reveal>

        {/* Reserved Media Slots for Future Real Photos & Videos */}
        <Reveal delay={100} className="mt-14 max-w-4xl mx-auto">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-5">
            <h3 className="font-display font-bold text-lg text-[#0B3C7A]">
              معرض الأعمال الحقيقية (صور وفيديوهات)
            </h3>
            <span className="text-xs text-[#4A6585]">
              مساحات مخصصة لإضافة أعمال الضياء الماسية المصوّرة لاحقاً
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="aspect-[4/3] rounded-2xl border border-dashed border-[#1476C6]/35 bg-[#F4FAFF] flex flex-col items-center justify-center gap-2 p-5 text-center text-[#4A6585]">
              <ImagePlus className="w-7 h-7 text-[#1476C6]/70" />
              <span className="text-sm font-semibold text-[#0B3C7A]">
                صورة عمل حقيقي — سطح معزول
              </span>
              <span className="text-xs">تُستبدل بصور المشاريع المنفذة</span>
            </div>

            <div className="aspect-[4/3] rounded-2xl border border-dashed border-[#1476C6]/35 bg-[#F4FAFF] flex flex-col items-center justify-center gap-2 p-5 text-center text-[#4A6585]">
              <ImagePlus className="w-7 h-7 text-[#1476C6]/70" />
              <span className="text-sm font-semibold text-[#0B3C7A]">
                صورة عمل حقيقي — حمام معالج
              </span>
              <span className="text-xs">تُستبدل بصور المشاريع المنفذة</span>
            </div>

            <div className="aspect-[4/3] rounded-2xl border border-dashed border-[#C9A44C]/60 bg-[#FBFDFE] flex flex-col items-center justify-center gap-2 p-5 text-center text-[#4A6585]">
              <Video className="w-7 h-7 text-[#C9A44C]" />
              <span className="text-sm font-semibold text-[#0B3C7A]">
                فيديو توثيقي لأعمال العزل
              </span>
              <span className="text-xs">مساحة مخصصة لمقطع فيديو لاحقاً</span>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
