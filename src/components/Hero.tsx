import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import {
  ArrowRight,
  Download,
  ExternalLink,
  Github,
  Linkedin,
  Mail,
} from 'lucide-react';
import {
  HERO_CONTENT,
  PROFILE_IMAGE,
  RESUME_ASSET,
  SOCIAL_LINKS,
} from '../data/portfolio';
import { triggerPdfDownload } from '../lib/download';
import { ARC_EASE, CINEMATIC_EASE } from '../lib/motion';

export function Hero() {
  const [roleIndex, setRoleIndex] = useState(0);
  const prefersReducedMotion = Boolean(useReducedMotion());

  useEffect(() => {
    const interval = window.setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % HERO_CONTENT.designations.length);
    }, 3200);
    return () => window.clearInterval(interval);
  }, []);

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section
      id="home"
      className="relative flex min-h-[100svh] flex-col justify-between overflow-x-clip pt-20 pb-10 sm:pt-22 sm:pb-10 lg:pt-24 lg:pb-10"
    >
      {/* LAYER 1 & 2: Large Layered Crimson Circle Backdrop + Softly Masked Portrait Behind Content */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 flex items-start justify-center overflow-hidden pt-[102px] sm:pt-[110px] lg:pt-[112px]"
      >
        <div className="relative flex w-full max-w-[340px] justify-center min-[390px]:max-w-[375px] sm:max-w-[440px] md:max-w-[500px] lg:max-w-[580px] xl:max-w-[630px]">
          {/* Large Layered Crimson Circle Backdrop (Larger than Portrait, Blended Edges) */}
          <div className="pointer-events-none absolute top-0 left-1/2 flex aspect-square w-full -translate-x-1/2 items-center justify-center">
            {/* Layer A: Wide Outer Diffused Crimson Atmospheric Halo */}
            <div className="hero-crimson-ambient absolute inset-0 rounded-full bg-[radial-gradient(circle_at_50%_46%,rgba(192,24,34,0.34)_0%,rgba(118,16,24,0.22)_34%,rgba(42,8,12,0.12)_56%,transparent_75%)]" />

            {/* Layer B: Architectural Mid-Circle Depth Disk + Soft Rim */}
            <div className="absolute aspect-square w-[78%] rounded-full bg-[radial-gradient(circle_at_50%_42%,rgba(218,38,48,0.24)_0%,rgba(82,12,18,0.22)_48%,rgba(16,8,10,0.1)_70%,transparent_90%)] shadow-[0_0_80px_rgba(185,24,34,0.2)] ring-1 ring-[#FF4545]/[0.07]" />

            {/* Layer C: Inner Warm Rim Highlight Behind Shoulders & Head */}
            <div className="absolute aspect-square w-[56%] rounded-full bg-[radial-gradient(circle_at_50%_38%,rgba(255,69,69,0.15)_0%,transparent_68%)]" />
          </div>

          {/* Portrait Container Positioned Cleanly Below Header Divider */}
          <div className="relative z-10 mt-[32px] flex w-full max-w-[250px] justify-center min-[390px]:max-w-[275px] sm:mt-[32px] sm:max-w-[325px] md:max-w-[370px] lg:mt-[38px] lg:max-w-[425px] xl:max-w-[460px]">
            {/* Subtle Grounded Depth Shadow Behind Torso */}
            <div className="pointer-events-none absolute inset-x-4 top-10 bottom-2 bg-[radial-gradient(ellipse_56%_52%_at_50%_54%,rgba(0,0,0,0.62),transparent_76%)]" />

            {/* Middle Layer: Softly Rounded Elliptical Edge-Blended Portrait */}
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.75, ease: CINEMATIC_EASE }}
              style={{
                maskImage:
                  'radial-gradient(ellipse 68% 72% at 50% 44%, #000 54%, rgba(0,0,0,0.72) 76%, transparent 98%)',
                WebkitMaskImage:
                  'radial-gradient(ellipse 68% 72% at 50% 44%, #000 54%, rgba(0,0,0,0.72) 76%, transparent 98%)',
              }}
              className="relative z-10 w-full overflow-hidden rounded-[44%]"
            >
              <img
                src={PROFILE_IMAGE.cinematicPath}
                alt={PROFILE_IMAGE.alt}
                loading="eager"
                fetchPriority="high"
                decoding="async"
                className="block h-auto w-full object-contain drop-shadow-[0_14px_28px_rgba(0,0,0,0.65)] select-none"
              />
            </motion.div>
          </div>
        </div>

        {/* Contrast & Blending Gradient Scrims (Preserves clear bright face while keeping lower text readable) */}
        <div className="pointer-events-none absolute inset-x-0 bottom-0 z-20 h-[62%] bg-gradient-to-t from-[#050505] via-[#050505]/80 to-transparent sm:h-[58%] md:h-[54%]" />
        <div className="pointer-events-none absolute inset-0 z-20 hidden bg-[radial-gradient(ellipse_56%_60%_at_18%_78%,rgba(5,5,5,0.88)_0%,rgba(5,5,5,0.48)_54%,transparent_80%)] md:block" />
      </div>

      {/* LAYER 3: Foreground Content Above Portrait */}
      <div className="relative z-20 mx-auto flex w-full max-w-7xl flex-1 flex-col justify-between px-4 sm:px-6 lg:px-8">
        {/* Top Coordinate Metadata Strip */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: CINEMATIC_EASE }}
          className="flex items-center justify-between gap-3 border-b border-white/[0.08] pb-3 font-mono-tech text-[10.5px] tracking-[0.18em] text-[#9CA3AF] uppercase lg:text-[11px] lg:tracking-[0.2em]"
        >
          <span>CHENNAI, INDIA</span>
          <div className="flex items-center gap-3.5">
            <span className="text-[#FFD447]">B.TECH IT · 2027</span>
            <span className="hidden items-center gap-1.5 sm:flex" aria-hidden="true">
              <span className="h-1.5 w-1.5 bg-[#FF4545]" />
              <span className="h-1.5 w-1.5 bg-[#39D98A]" />
              <span className="h-1.5 w-1.5 bg-[#438DFF]" />
              <span className="h-1.5 w-1.5 bg-[#FFD447]" />
            </span>
          </div>
        </motion.div>

        {/* Foreground Introduction (Anchored below portrait face line, left-aligned on desktop & balanced on mobile) */}
        <div className="mt-[220px] max-w-2xl min-[390px]:mt-[235px] sm:mt-[255px] md:mt-[225px] lg:mt-[245px] xl:mt-[260px]">
          <motion.p
            initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: CINEMATIC_EASE }}
            className="font-mono-tech text-[11px] font-medium tracking-[0.26em] text-[#D1D5DB] uppercase sm:text-xs"
          >
            <span className="text-[#FF4545]">&gt;</span> {HERO_CONTENT.eyebrow}
          </motion.p>

          {/* Primary Name Headline */}
          <div className="mt-2 overflow-hidden sm:mt-2.5">
            <motion.h1
              initial={
                prefersReducedMotion ? { opacity: 1 } : { y: '100%', opacity: 0 }
              }
              animate={{ y: '0%', opacity: 1 }}
              transition={{ duration: 0.7, delay: 0.06, ease: CINEMATIC_EASE }}
              className="font-['Space_Grotesk'] text-[2.45rem] font-bold leading-[1.02] tracking-[-0.04em] text-[#F5F5F7] min-[390px]:text-[2.75rem] sm:text-5xl md:text-[3.75rem] lg:text-[4.65rem] lg:leading-[0.98] xl:text-[5.25rem]"
            >
              DIVITHRAJ <span className="text-[#438DFF]">S</span>
              <span className="font-editorial font-normal italic text-[#FFD447]">.</span>
            </motion.h1>
          </div>

          {/* Animated Professional Title Readout */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.14, ease: CINEMATIC_EASE }}
            className="mt-3.5 flex min-h-[2rem] items-center gap-3 border-l-2 border-[#39D98A] pl-3.5 sm:mt-4 sm:min-h-[2.35rem] sm:pl-4"
          >
            <AnimatePresence mode="wait">
              <motion.p
                key={HERO_CONTENT.designations[roleIndex]}
                initial={
                  prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 7 }
                }
                animate={{ opacity: 1, y: 0 }}
                exit={
                  prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: -7 }
                }
                transition={{ duration: 0.36, ease: ARC_EASE }}
                className="font-['Space_Grotesk'] text-lg font-medium tracking-tight text-[#F5F5F7] sm:text-xl md:text-[1.4rem] lg:text-[1.6rem]"
              >
                {HERO_CONTENT.designations[roleIndex]}
              </motion.p>
            </AnimatePresence>
          </motion.div>

          {/* Professional Introduction */}
          <motion.p
            initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.2, ease: CINEMATIC_EASE }}
            className="mt-4 max-w-xl text-[14.5px] leading-[1.7] text-[#D1D5DB]/90 sm:mt-5 sm:text-base sm:leading-[1.78] lg:text-[1.0625rem]"
          >
            {HERO_CONTENT.intro}
          </motion.p>

          {/* Action Buttons */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.26, ease: CINEMATIC_EASE }}
            className="mt-6 flex flex-col items-stretch gap-2.5 sm:mt-7 sm:flex-row sm:flex-wrap sm:items-center sm:gap-3"
          >
            <button
              type="button"
              onClick={() => scrollToSection('projects')}
              className="group inline-flex items-center justify-center gap-2.5 bg-[#F5F5F7] px-6 py-3 text-sm font-semibold text-[#050505] transition-colors duration-200 hover:bg-[#438DFF] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#438DFF] lg:px-7 lg:py-3.5"
            >
              <span>Explore My Work</span>
              <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
            </button>

            <button
              type="button"
              onClick={() =>
                void triggerPdfDownload(
                  RESUME_ASSET.path,
                  RESUME_ASSET.downloadFilename
                )
              }
              className="inline-flex items-center justify-center gap-2.5 border border-white/[0.18] bg-[#080808]/95 px-5 py-3 text-sm font-semibold text-[#F5F5F7] transition-colors duration-200 hover:border-[#39D98A] hover:text-[#39D98A] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#438DFF] lg:px-6 lg:py-3.5"
            >
              <Download className="h-4 w-4 text-[#39D98A]" />
              <span>Download Resume</span>
            </button>

            <a
              href={RESUME_ASSET.path}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-1.5 px-3 py-2.5 text-sm font-medium text-[#9CA3AF] transition-colors hover:text-[#FFD447] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#438DFF]"
            >
              <span>View Resume</span>
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
          </motion.div>

          {/* Editorial Social Links */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.32, ease: CINEMATIC_EASE }}
            className="mt-7 flex flex-wrap items-center gap-5 border-t border-white/[0.08] pt-5 sm:mt-8 sm:gap-6"
          >
            <a
              href={SOCIAL_LINKS.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub profile"
              className="group inline-flex items-center gap-2 font-mono-tech text-xs font-medium tracking-wider text-[#9CA3AF] uppercase transition-colors hover:text-[#F5F5F7]"
            >
              <Github className="h-4 w-4 text-[#438DFF]" />
              <span>GitHub</span>
            </a>

            <a
              href={SOCIAL_LINKS.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn profile"
              className="group inline-flex items-center gap-2 font-mono-tech text-xs font-medium tracking-wider text-[#9CA3AF] uppercase transition-colors hover:text-[#F5F5F7]"
            >
              <Linkedin className="h-4 w-4 text-[#39D98A]" />
              <span>LinkedIn</span>
            </a>

            <a
              href={SOCIAL_LINKS.mailto}
              aria-label="Email Divithraj S"
              className="group inline-flex items-center gap-2 font-mono-tech text-xs font-medium tracking-wider text-[#9CA3AF] uppercase transition-colors hover:text-[#F5F5F7]"
            >
              <Mail className="h-4 w-4 text-[#FF4545]" />
              <span>Email</span>
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
