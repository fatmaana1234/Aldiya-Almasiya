import { useState } from 'react';
import { Check, Download, Loader2, X } from 'lucide-react';

const ZIP_URL = `${import.meta.env.BASE_URL}aldiya-almasiya-project.zip`;
const ZIP_NAME = 'aldiya-almasiya-project.zip';

export function ProjectDownloadButton() {
  const [status, setStatus] = useState<'idle' | 'downloading' | 'done' | 'error'>('idle');
  const [dismissed, setDismissed] = useState(false);

  if (dismissed) return null;

  const handleDownload = async () => {
    if (status === 'downloading') return;
    setStatus('downloading');

    try {
      const response = await fetch(ZIP_URL);
      if (!response.ok) {
        throw new Error('Download failed');
      }
      const blob = await response.blob();
      const blobUrl = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = blobUrl;
      link.download = ZIP_NAME;
      document.body.appendChild(link);
      link.click();
      link.remove();
      window.setTimeout(() => URL.revokeObjectURL(blobUrl), 5000);
      setStatus('done');
      window.setTimeout(() => setStatus('idle'), 3000);
    } catch {
      // Direct anchor fallback
      const link = document.createElement('a');
      link.href = ZIP_URL;
      link.download = ZIP_NAME;
      document.body.appendChild(link);
      link.click();
      link.remove();
      setStatus('error');
      window.setTimeout(() => setStatus('idle'), 3000);
    }
  };

  return (
    <div
      className="fixed bottom-[76px] right-4 md:bottom-6 md:right-6 z-50 flex items-center gap-1.5"
      dir="rtl"
    >
      <button
        type="button"
        onClick={handleDownload}
        className="inline-flex items-center gap-2.5 px-5 py-3 rounded-full bg-[#0B3C7A] hover:bg-[#1476C6] text-white font-display font-bold text-sm shadow-[0_14px_32px_-8px_rgba(11,60,122,0.65)] ring-2 ring-[#C9A44C]/80 transition-all duration-200 hover:-translate-y-0.5 cursor-pointer min-h-[46px]"
        aria-label="تحميل ملف المشروع بصيغة ZIP"
      >
        {status === 'downloading' ? (
          <Loader2 className="w-5 h-5 animate-spin shrink-0 text-[#7ED3E8]" />
        ) : status === 'done' ? (
          <Check className="w-5 h-5 shrink-0 text-emerald-300" />
        ) : (
          <Download className="w-5 h-5 shrink-0 text-[#C9A44C]" />
        )}
        <span>
          {status === 'downloading'
            ? 'جاري التحميل...'
            : status === 'done'
            ? 'تم تحميل الملف!'
            : status === 'error'
            ? 'أعد المحاولة'
            : 'تحميل ملف المشروع (ZIP)'}
        </span>
      </button>

      <button
        type="button"
        onClick={() => setDismissed(true)}
        aria-label="إخفاء زر التحميل"
        className="w-8 h-8 rounded-full bg-white/95 text-[#0B3C7A] hover:bg-[#DFF2FF] shadow-md ring-1 ring-[#0B3C7A]/15 flex items-center justify-center transition-colors"
      >
        <X className="w-4 h-4" />
      </button>
    </div>
  );
}
