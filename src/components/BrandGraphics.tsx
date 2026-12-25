import React, { useEffect, useRef, useState } from 'react';
import { Droplets } from 'lucide-react';

/** Official-style WhatsApp glyph SVG */
export function WhatsAppIcon({ className = 'w-5 h-5' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      aria-hidden="true"
    >
      <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2 22l5.25-1.38a9.86 9.86 0 0 0 4.79 1.22h.01c5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.82 9.82 0 0 0 12.04 2Zm0 18.15h-.01a8.2 8.2 0 0 1-4.18-1.15l-.3-.18-3.12.82.83-3.04-.2-.31a8.22 8.22 0 0 1-1.26-4.38c0-4.54 3.7-8.24 8.24-8.24 2.2 0 4.27.86 5.82 2.42a8.18 8.18 0 0 1 2.41 5.83c0 4.54-3.7 8.23-8.23 8.23Zm4.52-6.16c-.25-.12-1.47-.72-1.7-.81-.23-.08-.39-.12-.56.12-.17.25-.64.81-.79.97-.14.17-.29.19-.54.06-.25-.12-1.05-.39-2-1.23-.74-.66-1.24-1.47-1.38-1.72-.14-.25-.02-.38.11-.5.11-.11.25-.29.37-.43.12-.14.17-.25.25-.41.08-.17.04-.31-.02-.43-.06-.12-.56-1.35-.77-1.85-.2-.48-.41-.42-.56-.43h-.48c-.17 0-.43.06-.66.31-.23.25-.87.85-.87 2.07 0 1.22.89 2.4 1.01 2.57.12.17 1.75 2.67 4.24 3.75.59.25 1.05.41 1.41.52.59.19 1.13.16 1.56.1.48-.07 1.47-.6 1.67-1.18.21-.58.21-1.07.14-1.18-.06-.1-.23-.16-.48-.28Z" />
    </svg>
  );
}

/** Instagram icon */
export function InstagramIcon({ className = 'w-5 h-5' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
    </svg>
  );
}

/** Facebook icon */
export function FacebookIcon({ className = 'w-5 h-5' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M14 13.5h2.5l1-4H14v-2c0-1.03 0-2 2-2h1.5V2.14c-.326-.043-1.557-.14-2.857-.14C11.928 2 10 3.657 10 6.7v2.8H7v4h3V22h4v-8.5Z" />
    </svg>
  );
}

/** Snapchat ghost icon */
export function SnapchatIcon({ className = 'w-5 h-5' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M12.2 2c2.77 0 4.94 2.01 5.04 4.89.03.81-.03 1.72-.06 2.25.2.1.44.14.66.08.28-.08.53-.22.74-.22.39 0 .77.26.77.67 0 .45-.45.77-.95.97-.35.14-.72.24-.97.43-.17.13-.12.39.04.67.57.99 1.54 2.13 2.75 2.55.25.09.42.3.42.54 0 .44-.61.82-1.72 1.02-.14.03-.23.22-.27.49-.04.26-.15.55-.45.55-.27 0-.62-.15-1.15-.15-.59 0-1.02.18-1.56.56-.72.51-1.54 1.24-3.28 1.24h-.4c-1.74 0-2.56-.73-3.28-1.24-.54-.38-.97-.56-1.56-.56-.53 0-.88.15-1.15.15-.3 0-.41-.29-.45-.55-.04-.27-.13-.46-.27-.49-1.11-.2-1.72-.58-1.72-1.02 0-.24.17-.45.42-.54 1.21-.42 2.18-1.56 2.75-2.55.16-.28.21-.54.04-.67-.25-.19-.62-.29-.97-.43-.5-.2-.95-.52-.95-.97 0-.41.38-.67.77-.67.21 0 .46.14.74.22.22.06.46.02.66-.08-.03-.53-.09-1.44-.06-2.25C6.86 4.01 9.03 2 11.8 2h.4Z" />
    </svg>
  );
}

/** Smooth animated layered water wave divider matching brand palette */
export function WaveDivider({
  topColor = 'transparent',
  bottomColor = '#FFFFFF',
  className = '',
  withGoldEdge = false,
  flip = false,
}: {
  topColor?: string;
  bottomColor?: string;
  className?: string;
  withGoldEdge?: boolean;
  flip?: boolean;
}) {
  return (
    <div
      className={`relative w-full overflow-hidden leading-none pointer-events-none select-none ${
        flip ? 'rotate-180' : ''
      } ${className}`}
      style={{ backgroundColor: topColor }}
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 1440 120"
        preserveAspectRatio="none"
        className="block w-[108%] -mr-[4%] h-14 sm:h-20 md:h-24"
      >
        <path
          className="animate-wave-reverse"
          d="M0,48 C220,104 420,10 720,62 C1020,114 1220,24 1440,56 L1440,120 L0,120 Z"
          fill="#7ED3E8"
          fillOpacity="0.34"
        />
        <path
          className="animate-wave-slow"
          d="M0,70 C280,18 520,112 820,60 C1080,16 1280,82 1440,48 L1440,120 L0,120 Z"
          fill="#1476C6"
          fillOpacity="0.14"
        />
        {withGoldEdge && (
          <path
            d="M0,76 C300,34 560,118 880,68 C1140,28 1310,88 1440,62"
            fill="none"
            stroke="#C9A44C"
            strokeWidth="1.5"
            strokeOpacity="0.55"
          />
        )}
        <path
          d="M0,84 C320,38 580,120 900,72 C1160,34 1320,90 1440,68 L1440,120 L0,120 Z"
          fill={bottomColor}
        />
      </svg>
    </div>
  );
}

/** Faint traditional Omani fort & palm silhouette for background heritage depth */
export function OmaniHeritageBackdrop({ className = '' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 1440 240"
      fill="none"
      preserveAspectRatio="xMidYMax slice"
      className={`pointer-events-none select-none ${className}`}
      aria-hidden="true"
    >
      {/* Subtle Omani Fort silhouette on far left */}
      <g fill="currentColor" opacity="0.9">
        <path d="M55 240V145h22v-14h10v14h10v-14h10v14h10v-14h10v14h24v95H55Z" />
        <path d="M168 240V125h18v-14h10v14h10v-14h10v14h10v-14h10v14h18v115h-86Z" />
        <path d="M270 240V162h18v-12h9v12h9v-12h9v12h18v78h-63Z" />
        <path d="M32 240V182h16v-10h8v10h12v58H32Z" />
      </g>
      {/* Subtle palm fronds on far left */}
      <g fill="currentColor" opacity="0.72">
        <path d="M348 240c2-34 5-66 10-96-14-4-27-12-38-22 16 2 30 7 41 14-8-14-12-31-11-47 9 13 15 27 17 42 10-16 24-28 40-36-10 15-21 27-35 37 16-2 32 1 46 8-17 4-32 4-46 0 13 11 23 25 29 41-13-11-25-22-35-35-4 31-7 62-8 94h-10Z" />
      </g>
      {/* Subtle distant fort tower on right */}
      <g fill="currentColor" opacity="0.6">
        <path d="M1195 240v-72h16v-11h9v11h9v-11h9v11h16v72h-59Z" />
        <path d="M1270 240v-94h18v-12h10v12h10v-12h10v12h18v94h-66Z" />
        <path d="M1352 240c1-28 4-54 8-79-12-4-23-10-32-18 14 2 25 6 35 12-7-12-10-26-9-40 8 11 13 23 14 36 9-13 20-23 34-30-9 13-18 23-30 31 13-1 27 1 39 7-14 3-27 3-39 0 11 9 19 21 24 34-11-9-21-19-29-30-3 26-6 52-6 77h-9Z" />
      </g>
    </svg>
  );
}

/** Resilient image component with domain-native gradient fallback */
export function SafeImage({
  src,
  alt,
  className = '',
  fallbackTitle,
  loading = 'lazy',
}: {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
  loading?: 'lazy' | 'eager';
}) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        className={`flex flex-col items-center justify-center gap-2 bg-gradient-to-br from-[#DFF2FF] via-[#BCE3FB] to-[#7ED3E8]/50 text-[#0B3C7A] p-6 text-center ${className}`}
        role="img"
        aria-label={alt}
      >
        <Droplets className="w-8 h-8 text-[#1476C6]" />
        <span className="text-sm font-semibold">{fallbackTitle || alt}</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={loading}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
}

/** Gentle scroll-triggered reveal wrapper (respects reduced motion & stays fast) */
export function Reveal({
  children,
  className = '',
  delay = 0,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === 'undefined') return;

    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight * 0.95) {
      setVisible(true);
      return;
    }

    setVisible(false);
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.08, rootMargin: '0px 0px -30px 0px' }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      style={delay > 0 ? { transitionDelay: `${delay}ms` } : undefined}
      className={`reveal-section ${visible ? 'reveal-visible' : 'reveal-hidden'} ${className}`}
    >
      {children}
    </div>
  );
}
