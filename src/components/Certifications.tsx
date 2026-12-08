import { memo, useEffect, useRef, useState } from 'react';
import {
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  type MotionValue,
} from 'framer-motion';
import {
  Award,
  BarChart3,
  Brain,
  Cloud,
  Code2,
  Cpu,
  Database,
  Eye,
  FileText,
  Globe,
  ShieldCheck,
} from 'lucide-react';
import { CERTIFICATES, type CertificateItem } from '../data/certificates';
import { CAROUSEL_SPRING_CONFIG } from '../lib/motion';
import { CertificateNote } from './CertificateNote';
import { SectionHeading } from './SectionHeading';

const CARD_ACCENTS = [
  { text: 'text-[#438DFF]', border: 'border-t-[#438DFF]' },
  { text: 'text-[#39D98A]', border: 'border-t-[#39D98A]' },
  { text: 'text-[#FFD447]', border: 'border-t-[#FFD447]' },
  { text: 'text-[#FF4545]', border: 'border-t-[#FF4545]' },
] as const;

function getFallbackIcon(certId: string) {
  switch (certId) {
    case 'infosys-web-design':
      return Globe;
    case 'oracle-ai-foundations':
      return Cloud;
    case 'nasscom-acquiring-data':
      return Database;
    case 'tcsion-ai-real-world':
      return Cpu;
    case 'nptel-data-science':
      return BarChart3;
    case 'hackerrank-java-basic':
      return Code2;
    case 'nptel-software-testing':
      return ShieldCheck;
    case 'ybi-internship':
      return Brain;
    default:
      return Award;
  }
}

type ViewportTier = 'mobile' | 'tablet' | 'desktop';

interface CertificationsProps {
  onViewCertificate: (certificate: CertificateItem) => void;
  isModalOpen?: boolean;
}

interface CertificateCard3DProps {
  cert: CertificateItem;
  index: number;
  isActive: boolean;
  virtualIndex: MotionValue<number>;
  viewportTier: ViewportTier;
  prefersReducedMotion: boolean;
  onViewCertificate: (certificate: CertificateItem) => void;
}

const CertificateCard3D = memo(function CertificateCard3D({
  cert,
  index,
  isActive,
  virtualIndex,
  viewportTier,
  prefersReducedMotion,
  onViewCertificate,
}: CertificateCard3DProps) {
  const [imageError, setImageError] = useState(false);
  const accent = CARD_ACCENTS[index % CARD_ACCENTS.length];
  const FallbackIcon = getFallbackIcon(cert.id);

  // Continuous relative offset: negative = left/passed, 0 = centered, positive = right/upcoming
  const offset = useTransform(virtualIndex, (v) => index - v);

  const x = useTransform(offset, (d) => {
    if (prefersReducedMotion) {
      const step = viewportTier === 'mobile' ? 125 : 215;
      return Math.max(-2, Math.min(2, d)) * step;
    }
    if (viewportTier === 'mobile') {
      const clamped = Math.max(-2, Math.min(2, d));
      return clamped * 142;
    }
    if (viewportTier === 'tablet') {
      const clamped = Math.max(-2.2, Math.min(2.2, d));
      return clamped * 205;
    }
    // Smooth nonlinear curve on desktop so immediate neighbors sit at ±255 and outer at ±430
    const sign = d < 0 ? -1 : 1;
    const abs = Math.abs(d);
    if (abs <= 1) return d * 255;
    if (abs <= 2) return sign * (255 + (abs - 1) * 175);
    return sign * (430 + Math.min(1, abs - 2) * 70);
  });

  const scale = useTransform(offset, (d) => {
    const abs = Math.abs(d);
    if (prefersReducedMotion) {
      return abs < 0.5 ? 1 : 0.86;
    }
    if (abs <= 1) return 1 - abs * 0.14;
    if (abs <= 2) return 0.86 - (abs - 1) * 0.14;
    return Math.max(0.58, 0.72 - (abs - 2) * 0.12);
  });

  const rotateY = useTransform(offset, (d) => {
    if (prefersReducedMotion) return 0;
    const clamped = Math.max(-2, Math.min(2, d));
    const maxDeg = viewportTier === 'mobile' ? 9 : viewportTier === 'tablet' ? 11 : 13;
    return -clamped * maxDeg;
  });

  // Gentle circular-arc dip as cards orbit left/right of focal center
  const y = useTransform(offset, (d) => {
    if (prefersReducedMotion) return 0;
    const clamped = Math.min(2, Math.abs(d));
    return clamped * clamped * 7;
  });

  const opacity = useTransform(offset, (d) => {
    const abs = Math.abs(d);
    if (viewportTier === 'mobile' || viewportTier === 'tablet') {
      if (abs <= 1) return 1 - abs * 0.48;
      if (abs <= 1.65) return Math.max(0, 0.52 * (1 - (abs - 1) / 0.65));
      return 0;
    }
    // Desktop: smooth fade across center -> neighbor 1 -> neighbor 2 -> hidden
    if (abs <= 1) return 1 - abs * 0.3;
    if (abs <= 2) return 0.7 - (abs - 1) * 0.38;
    if (abs <= 2.65) return Math.max(0, 0.32 * (1 - (abs - 2) / 0.65));
    return 0;
  });

  const zIndex = useTransform(offset, (d) => Math.round(40 - Math.abs(d) * 10));

  return (
    <motion.article
      style={{
        x,
        y,
        scale,
        rotateY,
        opacity,
        zIndex,
        pointerEvents: isActive ? 'auto' : 'none',
        transformStyle: 'preserve-3d',
        willChange: prefersReducedMotion ? undefined : 'transform, opacity',
      }}
      aria-hidden={!isActive}
      className={`absolute flex min-h-[430px] w-[min(82vw,315px)] flex-col justify-between border border-t-2 bg-[#080808] p-5 transition-colors duration-300 sm:min-h-[455px] sm:w-[355px] sm:p-5 lg:w-[395px] ${
        accent.border
      } ${
        isActive
          ? 'border-white/[0.24] bg-[#0D0D0D] shadow-[0_18px_42px_rgba(0,0,0,0.78)]'
          : 'border-white/[0.1]'
      }`}
    >
      <div>
        {/* Top Index & Year Bar */}
        <div className="flex items-center justify-between border-b border-white/[0.08] pb-3.5">
          <div className="flex items-center gap-2.5">
            {cert.category === 'Internship & Participation' ? (
              <FileText className={`h-4 w-4 ${accent.text}`} />
            ) : (
              <Award className={`h-4 w-4 ${accent.text}`} />
            )}
            <span className={`font-mono-tech text-xs font-semibold ${accent.text}`}>
              CERT // {cert.number}
            </span>
          </div>
          <span className="border border-white/[0.12] bg-[#050505] px-2.5 py-0.5 font-mono-tech text-[11px] font-medium text-[#F5F5F7]">
            {cert.year}
          </span>
        </div>

        {/* Relevant Subject Visual with Soft Blending & Icon Fallback */}
        <div className="relative mt-3.5 overflow-hidden rounded-md border border-white/[0.08] bg-[#060608]">
          {imageError || !cert.imageSrc ? (
            <div className="flex aspect-[16/6] w-full items-center justify-center bg-[radial-gradient(circle_at_50%_45%,rgba(255,255,255,0.05),transparent_72%)]">
              <FallbackIcon className={`h-8 w-8 ${accent.text} opacity-80`} />
            </div>
          ) : (
            <img
              src={cert.imageSrc}
              alt={cert.imageAlt ?? `${cert.title} visual`}
              loading="lazy"
              decoding="async"
              onError={() => setImageError(true)}
              className="block aspect-[16/6] w-full object-cover object-center transition-transform duration-500"
            />
          )}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#080808]/65 via-transparent to-transparent"
          />
        </div>

        {/* Organization & Title */}
        <div className="mt-4">
          <p className="font-mono-tech text-[11px] font-semibold tracking-wider text-[#9CA3AF] uppercase">
            {cert.organization}
          </p>
          <h3 className="mt-1.5 font-['Space_Grotesk'] text-[1.0625rem] font-bold leading-snug text-[#F5F5F7] sm:text-lg">
            {cert.title}
          </h3>
          <p className="mt-1.5 text-xs text-[#71717A]">{cert.documentType}</p>
        </div>

        {cert.accuracyNote && <CertificateNote text={cert.accuracyNote} />}
      </div>

      {/* Active Card Footer — View Certificate Only */}
      <div className="mt-4 border-t border-white/[0.08] pt-3.5">
        {isActive ? (
          <button
            type="button"
            onClick={() => onViewCertificate(cert)}
            className="inline-flex w-full items-center justify-center gap-2 bg-[#F5F5F7] px-4 py-3 font-mono-tech text-xs font-semibold tracking-wider text-[#050505] uppercase transition-colors duration-200 hover:bg-[#438DFF] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#438DFF]"
          >
            <Eye className="h-3.5 w-3.5" />
            <span>View Certificate</span>
          </button>
        ) : (
          <div className="flex items-center justify-between py-2 font-mono-tech text-[11px] tracking-wider text-[#52525B] uppercase">
            <span>{cert.category}</span>
            <span>#{cert.number}</span>
          </div>
        )}
      </div>
    </motion.article>
  );
});

export function Certifications({
  onViewCertificate,
  isModalOpen = false,
}: CertificationsProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [viewportTier, setViewportTier] = useState<ViewportTier>('desktop');
  const prefersReducedMotion = Boolean(useReducedMotion());

  const total = CERTIFICATES.length;

  useEffect(() => {
    const updateTier = () => {
      const w = window.innerWidth;
      if (w < 640) {
        setViewportTier('mobile');
      } else if (w < 1024) {
        setViewportTier('tablet');
      } else {
        setViewportTier('desktop');
      }
    };
    updateTier();
    window.addEventListener('resize', updateTier, { passive: true });
    return () => window.removeEventListener('resize', updateTier);
  }, []);

  // Native vertical scroll track mapped linearly 01 -> 08 without trapping or wrapping
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end end'],
  });

  // Smooth spring eliminates wheel/trackpad roughness while preserving direct 1:1 linear flow
  const smoothProgress = useSpring(scrollYProgress, CAROUSEL_SPRING_CONFIG);

  const activeProgress = prefersReducedMotion ? scrollYProgress : smoothProgress;
  const virtualIndex = useTransform(activeProgress, [0, 1], [0, total - 1]);

  useMotionValueEvent(virtualIndex, 'change', (latest) => {
    if (isModalOpen) return;
    const clamped = Math.min(total - 1, Math.max(0, Math.round(latest)));
    setActiveIndex((prev) => (prev === clamped ? prev : clamped));
  });

  return (
    <section
      ref={sectionRef}
      id="certifications"
      className="relative h-[calc(100svh+1540px)] sm:h-[calc(100svh+1960px)]"
    >
      <div className="section-rule absolute inset-x-0 top-0" />

      {/* Sticky Viewport Stage — Continuous GPU-interpolated linear 3D flow */}
      <div className="sticky top-0 flex min-h-[100svh] flex-col justify-center overflow-hidden pt-16 pb-6 sm:pt-20 sm:pb-8">
        <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            index="05"
            label="CERTIFICATIONS & CREDENTIALS"
            title="Verified Original Certificates."
            italicWord="Original"
            accent="green"
            description="Verified technical certifications, workshops, and industry credentials."
          />

          {/* 3D Layered Certificate Stage */}
          <div
            role="region"
            aria-label="Certifications sequential 3D showcase"
            className="relative mt-4 py-2 sm:mt-6 sm:py-4"
          >
            <div
              key={`${viewportTier}-${prefersReducedMotion ? 'rm' : 'motion'}`}
              style={{
                perspective:
                  viewportTier === 'mobile'
                    ? 900
                    : viewportTier === 'tablet'
                      ? 1050
                      : 1300,
                transformStyle: 'preserve-3d',
              }}
              className="relative mx-auto flex h-[475px] w-full items-center justify-center select-none sm:h-[510px]"
            >
              {CERTIFICATES.map((cert, idx) => (
                <CertificateCard3D
                  key={cert.id}
                  cert={cert}
                  index={idx}
                  isActive={idx === activeIndex}
                  virtualIndex={virtualIndex}
                  viewportTier={viewportTier}
                  prefersReducedMotion={prefersReducedMotion}
                  onViewCertificate={onViewCertificate}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
