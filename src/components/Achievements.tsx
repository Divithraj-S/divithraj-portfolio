import { motion, useReducedMotion } from 'framer-motion';
import { Languages, Trophy } from 'lucide-react';
import { ACHIEVEMENTS_LIST, LANGUAGES_LIST } from '../data/portfolio';
import { CINEMATIC_EASE, VIEWPORT_ONCE } from '../lib/motion';
import { SectionHeading } from './SectionHeading';

const ACH_COLORS = ['text-[#FF4545]', 'text-[#39D98A]', 'text-[#FFD447]'] as const;

export function Achievements() {
  const prefersReducedMotion = Boolean(useReducedMotion());

  return (
    <section id="achievements" className="relative py-20 sm:py-24">
      <div className="section-rule absolute inset-x-0 top-0" />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          index="07"
          label="ACHIEVEMENTS & LANGUAGES"
          title="Consistent Practice & Communication."
          italicWord="Practice"
          accent="red"
        />

        <div className="mt-14 grid gap-10 lg:grid-cols-12">
          {/* Editorial Numbered Achievements */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={VIEWPORT_ONCE}
            transition={{ duration: 0.58, ease: CINEMATIC_EASE }}
            className="lg:col-span-8"
          >
            <div className="mb-5 flex items-center gap-3">
              <Trophy className="h-4 w-4 text-[#FFD447]" />
              <h3 className="font-mono-tech text-xs font-semibold tracking-[0.2em] text-[#9CA3AF] uppercase">
                Highlights
              </h3>
            </div>

            <ul className="divide-y divide-white/[0.1] border-y border-white/[0.1]">
              {ACHIEVEMENTS_LIST.map((item, idx) => (
                <motion.li
                  key={item}
                  initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={VIEWPORT_ONCE}
                  transition={{
                    duration: 0.45,
                    delay: idx * 0.06,
                    ease: CINEMATIC_EASE,
                  }}
                  className="flex items-start gap-5 py-5"
                >
                  <span
                    className={`font-mono-tech pt-0.5 text-xs font-semibold ${
                      ACH_COLORS[idx % ACH_COLORS.length]
                    }`}
                  >
                    0{idx + 1}
                  </span>
                  <span className="font-['Space_Grotesk'] text-base leading-relaxed font-medium text-[#F5F5F7] sm:text-lg">
                    {item}
                  </span>
                </motion.li>
              ))}
            </ul>
          </motion.div>

          {/* Languages Column */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={VIEWPORT_ONCE}
            transition={{ duration: 0.58, delay: 0.06, ease: CINEMATIC_EASE }}
            className="border border-white/[0.1] bg-[#080808] p-6 sm:p-8 lg:col-span-4"
          >
            <div className="flex items-center gap-3">
              <Languages className="h-4 w-4 text-[#39D98A]" />
              <h3 className="font-mono-tech text-xs font-semibold tracking-[0.2em] text-[#9CA3AF] uppercase">
                Languages
              </h3>
            </div>

            <p className="mt-3 text-sm leading-relaxed text-[#9CA3AF]">
              Communication proficiency for technical collaboration and documentation.
            </p>

            <div className="mt-6 divide-y divide-white/[0.08] border-t border-white/[0.08]">
              {LANGUAGES_LIST.map((lang, idx) => (
                <div
                  key={lang}
                  className="flex items-center justify-between py-4"
                >
                  <span className="font-['Space_Grotesk'] text-lg font-semibold text-[#F5F5F7]">
                    {lang}
                  </span>
                  <span
                    className={`h-2 w-2 ${
                      idx === 0 ? 'bg-[#39D98A]' : 'bg-[#438DFF]'
                    }`}
                  />
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
