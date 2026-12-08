import { motion, useReducedMotion } from 'framer-motion';
import { Download, ExternalLink } from 'lucide-react';
import { ABOUT_CONTENT, RESUME_ASSET } from '../data/portfolio';
import { triggerPdfDownload } from '../lib/download';
import { CINEMATIC_EASE, VIEWPORT_ONCE } from '../lib/motion';

const KEY_COLORS = [
  'text-[#FF4545]',
  'text-[#39D98A]',
  'text-[#438DFF]',
  'text-[#FFD447]',
  'text-[#438DFF]',
  'text-[#39D98A]',
  'text-[#FFD447]',
] as const;

export function About() {
  const prefersReducedMotion = Boolean(useReducedMotion());

  return (
    <section id="about" className="relative py-24 sm:py-28 lg:py-32">
      <div className="section-rule absolute inset-x-0 top-0" />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Creative Developer Heading: // BEHIND THE CODE */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={VIEWPORT_ONCE}
          transition={{ duration: 0.58, ease: CINEMATIC_EASE }}
          className="border-b border-white/[0.1] pb-10"
        >
          <h2 className="flex flex-wrap items-baseline gap-x-4 gap-y-1 font-['Space_Grotesk'] text-3xl font-bold tracking-[-0.03em] text-[#F5F5F7] sm:text-5xl lg:text-[3.5rem] lg:leading-[1.05]">
            <span className="font-mono-tech font-medium text-[#39D98A]">//</span>
            <span>BEHIND THE</span>
            <span className="font-editorial font-normal italic text-[#438DFF]">
              CODE
            </span>
          </h2>

          <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#9CA3AF] sm:text-lg">
            More than the code — the curiosity, ideas and thinking behind every build.
          </p>
        </motion.div>

        {/* Balanced Mindset Broadsheet Layout (No Profile Photograph) */}
        <div className="mt-12 grid items-start gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: Narrative & Resume Actions */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={VIEWPORT_ONCE}
            transition={{ duration: 0.58, ease: CINEMATIC_EASE }}
            className="lg:col-span-6"
          >
            <h3 className="font-['Space_Grotesk'] text-2xl font-bold tracking-tight text-[#F5F5F7] sm:text-3xl">
              {ABOUT_CONTENT.heading}
            </h3>

            <blockquote className="mt-6 border-l-2 border-[#39D98A] pl-5 sm:pl-6">
              <p className="text-base leading-[1.82] text-[#D1D5DB] sm:text-[1.0625rem]">
                {ABOUT_CONTENT.biography}
              </p>
            </blockquote>

            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <button
                type="button"
                onClick={() =>
                  void triggerPdfDownload(
                    RESUME_ASSET.path,
                    RESUME_ASSET.downloadFilename
                  )
                }
                className="inline-flex items-center gap-2 bg-[#F5F5F7] px-6 py-3 text-sm font-semibold text-[#050505] transition-colors duration-200 hover:bg-[#39D98A] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#438DFF]"
              >
                <Download className="h-4 w-4" />
                <span>Download Resume</span>
              </button>

              <a
                href={RESUME_ASSET.path}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 border border-white/[0.16] bg-[#080808] px-5 py-3 text-sm font-semibold text-[#F5F5F7] transition-colors hover:border-[#438DFF] hover:text-[#438DFF] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#438DFF]"
              >
                <span>View Resume</span>
                <ExternalLink className="h-4 w-4" />
              </a>
            </div>
          </motion.div>

          {/* Right Column: Editorial Specification Ledger */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={VIEWPORT_ONCE}
            transition={{ duration: 0.58, delay: 0.06, ease: CINEMATIC_EASE }}
            className="lg:col-span-6"
          >
            <div className="border-t border-white/[0.12]">
              <dl className="grid divide-y divide-white/[0.08] sm:grid-cols-2 sm:divide-y-0">
                {ABOUT_CONTENT.personalInfo.map((item, idx) => (
                  <div
                    key={item.label}
                    className={`border-white/[0.08] py-3.5 sm:border-b sm:pr-6 ${
                      ABOUT_CONTENT.personalInfo.length % 2 === 1 &&
                      item.label === 'Career Interest'
                        ? 'sm:col-span-2'
                        : ''
                    }`}
                  >
                    <dt
                      className={`font-mono-tech text-[10.5px] font-medium tracking-[0.2em] uppercase ${
                        KEY_COLORS[idx % KEY_COLORS.length]
                      }`}
                    >
                      {item.label}
                    </dt>
                    <dd className="mt-0.5 font-['Space_Grotesk'] text-base font-semibold text-[#F5F5F7]">
                      {item.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
