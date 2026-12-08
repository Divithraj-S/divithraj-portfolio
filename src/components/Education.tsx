import { motion, useReducedMotion } from 'framer-motion';
import { Award, Calendar, GraduationCap, School } from 'lucide-react';
import { EDUCATION_TIMELINE } from '../data/portfolio';
import { CINEMATIC_EASE, VIEWPORT_ONCE } from '../lib/motion';
import { SectionHeading } from './SectionHeading';

export function Education() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section id="education" className="relative py-24 sm:py-28 lg:py-32">
      <div className="section-rule absolute inset-x-0 top-0" />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          index="06"
          label="EDUCATION"
          title="Academic Foundation."
          italicWord="Foundation."
          accent="yellow"
          description="Structured academic progression in Information Technology and Computer Science fundamentals."
        />

        <div className="relative mt-14">
          {/* Desktop Vertical Spine */}
          <div
            aria-hidden="true"
            className="absolute top-6 bottom-6 left-5 hidden w-[1px] bg-white/[0.1] md:block"
          />
          <motion.div
            aria-hidden="true"
            initial={{ scaleY: prefersReducedMotion ? 1 : 0 }}
            whileInView={{ scaleY: 1 }}
            viewport={VIEWPORT_ONCE}
            transition={{ duration: 0.75, ease: CINEMATIC_EASE }}
            className="absolute top-6 bottom-6 left-5 hidden w-[2px] origin-top bg-gradient-to-b from-[#438DFF] to-[#39D98A] md:block"
          />

          <div className="divide-y divide-white/[0.08] border-y border-white/[0.08] md:divide-y-0 md:border-y-0 md:space-y-8">
            {EDUCATION_TIMELINE.map((edu, idx) => {
              const isPrimary = idx === 0;
              return (
                <motion.article
                  key={edu.id}
                  initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={VIEWPORT_ONCE}
                  transition={{
                    duration: 0.58,
                    delay: idx * 0.08,
                    ease: CINEMATIC_EASE,
                  }}
                  className="relative py-8 md:py-0 md:pl-16"
                >
                  {/* Node Indicator */}
                  <motion.div
                    aria-hidden="true"
                    initial={prefersReducedMotion ? false : { scale: 0 }}
                    whileInView={{ scale: 1 }}
                    viewport={VIEWPORT_ONCE}
                    transition={{ duration: 0.36, delay: 0.1 + idx * 0.08, ease: CINEMATIC_EASE }}
                    className={`absolute top-8 left-[13px] hidden h-4 w-4 border-2 bg-[#050505] md:block ${
                      isPrimary ? 'border-[#438DFF]' : 'border-[#39D98A]'
                    }`}
                  />

                  <div className="border-white/[0.1] bg-[#080808] p-0 transition-colors duration-200 md:border md:p-8 md:hover:border-white/[0.2]">
                    <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-start">
                      <div className="flex items-start gap-4">
                        <div
                          className={`flex h-11 w-11 shrink-0 items-center justify-center border border-white/[0.14] bg-[#0D0D0D] ${
                            isPrimary ? 'text-[#438DFF]' : 'text-[#39D98A]'
                          }`}
                        >
                          {isPrimary ? (
                            <GraduationCap className="h-5 w-5" />
                          ) : (
                            <School className="h-5 w-5" />
                          )}
                        </div>

                        <div>
                          <span
                            className={`font-mono-tech text-[11px] font-semibold tracking-[0.2em] uppercase ${
                              isPrimary ? 'text-[#438DFF]' : 'text-[#39D98A]'
                            }`}
                          >
                            EDU // {edu.number} · {edu.status}
                          </span>
                          <h3 className="mt-1.5 font-['Space_Grotesk'] text-xl font-bold text-[#F5F5F7] sm:text-2xl">
                            {edu.degree}
                          </h3>
                          <p className="mt-1.5 text-sm text-[#9CA3AF] sm:text-base">
                            {edu.institution}
                          </p>
                        </div>
                      </div>

                      <div className="flex flex-wrap items-center gap-2.5 sm:flex-col sm:items-end">
                        <span className="inline-flex items-center gap-1.5 border border-white/[0.12] bg-[#050505] px-3.5 py-1.5 font-mono-tech text-xs font-medium text-[#D1D5DB]">
                          <Calendar className="h-3.5 w-3.5 text-[#438DFF]" />
                          <span>{edu.duration}</span>
                        </span>

                        <span className="inline-flex items-center gap-1.5 border border-[#FFD447]/35 bg-[#050505] px-3.5 py-1.5 font-mono-tech text-xs font-semibold text-[#FFD447]">
                          <Award className="h-3.5 w-3.5" />
                          <span>
                            {edu.scoreLabel}: {edu.scoreValue}
                          </span>
                        </span>
                      </div>
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
