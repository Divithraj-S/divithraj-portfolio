import { motion, useReducedMotion } from 'framer-motion';
import {
  ArrowUpRight,
  Download,
  ExternalLink,
  FileText,
  Github,
  Linkedin,
  Mail,
  MapPin,
} from 'lucide-react';
import { CERTIFICATES } from '../data/certificates';
import {
  ACHIEVEMENTS_LIST,
  CONTACT_CONTENT,
  EDUCATION_TIMELINE,
  INTERNSHIP,
  LANGUAGES_LIST,
  PROFILE_IMAGE,
  PROJECTS,
  RESUME_ASSET,
  RESUME_SUMMARY,
  SKILL_CATEGORIES,
  SOCIAL_LINKS,
} from '../data/portfolio';
import { triggerPdfDownload } from '../lib/download';
import { CINEMATIC_EASE, VIEWPORT_ONCE } from '../lib/motion';

const RESUME_STATS = [
  { label: 'Education', value: '02', detail: 'B.Tech IT · 8.4/10 CGPA', color: 'text-[#438DFF]' },
  { label: 'Featured Projects', value: '02', detail: 'ML & Automation', color: 'text-[#39D98A]' },
  { label: 'Certifications', value: '08', detail: 'Verified PDFs', color: 'text-[#FFD447]' },
  { label: 'Internship', value: '01', detail: 'YBI Foundation · 2 Weeks', color: 'text-[#FF4545]' },
] as const;

export function Resume() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section id="resume" className="relative py-24 sm:py-28 lg:py-32">
      <div className="section-rule absolute inset-x-0 top-0" />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <motion.div
          initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={VIEWPORT_ONCE}
          transition={{ duration: 0.58, ease: CINEMATIC_EASE }}
          className="border-b border-white/[0.1] pb-10"
        >
          <div className="max-w-3xl">
            <h2 className="text-3xl font-bold tracking-[-0.03em] text-[#F5F5F7] sm:text-5xl lg:text-[3.35rem] lg:leading-[1.04]">
              BEYOND THE{' '}
              <span className="font-editorial font-normal italic text-[#438DFF]">
                CODE
              </span>
              <span className="text-[#FF4545]">.</span>
            </h2>

            <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#9CA3AF] sm:text-[1.0625rem]">
              A closer look at my academic background, technical foundation, projects and development journey.
            </p>
          </div>
        </motion.div>

        {/* Two-Column Editorial Composition */}
        <div className="mt-14 grid items-start gap-10 lg:grid-cols-12 lg:gap-12">
          {/* LEFT COLUMN — RESUME CONTENT (Wider editorial document) */}
          <motion.div
            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={VIEWPORT_ONCE}
            transition={{ duration: 0.58, ease: CINEMATIC_EASE }}
            className="order-2 border border-white/[0.12] bg-[#080808] p-5 sm:p-8 lg:order-1 lg:col-span-8 lg:p-10"
          >
            {/* 01. Document Identity Header + Compact Profile Portrait */}
            <header className="border-b border-white/[0.12] pb-7">
              <div className="grid items-center gap-6 sm:grid-cols-[148px_minmax(0,1fr)] lg:grid-cols-[164px_minmax(0,1fr)] lg:gap-7">
                {/* Compact Asymmetric Portrait (Original profile.webp preserved) */}
                <div className="relative mx-auto w-[136px] shrink-0 sm:mx-0 sm:w-[148px] lg:w-[164px]">
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -inset-2 rounded-tl-[28px] rounded-tr-[8px] rounded-br-[28px] rounded-bl-[8px] bg-[radial-gradient(circle_at_50%_40%,rgba(67,141,255,0.16),rgba(255,69,69,0.1)_55%,transparent_80%)]"
                  />
                  <div className="relative aspect-[4/5] overflow-hidden rounded-tl-[24px] rounded-tr-[6px] rounded-br-[24px] rounded-bl-[6px] border border-white/[0.14] bg-[#0D0D0D]">
                    <img
                      src={PROFILE_IMAGE.path}
                      alt={PROFILE_IMAGE.alt}
                      loading="lazy"
                      decoding="async"
                      className="block h-full w-full object-cover object-top"
                    />
                  </div>
                </div>

                {/* Biography & Developer Identity */}
                <div className="min-w-0">
                  <div>
                    <h3 className="font-['Space_Grotesk'] text-2xl font-bold tracking-tight text-[#F5F5F7] sm:text-3xl">
                      Divithraj S
                    </h3>
                    <p className="mt-1 font-['Space_Grotesk'] text-base font-medium text-[#39D98A]">
                      Aspiring Software Developer
                    </p>
                  </div>

                  <div className="mt-3 flex flex-col gap-1.5 font-mono-tech text-xs text-[#9CA3AF]">
                    <div className="flex flex-wrap items-center gap-x-5 gap-y-1.5">
                      <span className="inline-flex items-center gap-1.5">
                        <MapPin className="h-3.5 w-3.5 shrink-0 text-[#FFD447]" />
                        <span>
                          <span className="text-[#71717A]">Current Location:</span>{' '}
                          {CONTACT_CONTENT.currentLocation}
                        </span>
                      </span>
                      <span className="inline-flex items-center gap-1.5">
                        <MapPin className="h-3.5 w-3.5 shrink-0 text-[#39D98A]" />
                        <span>
                          <span className="text-[#71717A]">Native Place:</span>{' '}
                          {CONTACT_CONTENT.nativePlace}
                        </span>
                      </span>
                    </div>
                    <a
                      href={SOCIAL_LINKS.mailto}
                      className="inline-flex w-fit items-center gap-1.5 transition-colors hover:text-[#F5F5F7]"
                    >
                      <Mail className="h-3.5 w-3.5 text-[#FF4545]" />
                      {SOCIAL_LINKS.email}
                    </a>
                  </div>

                  <div className="mt-3.5 flex flex-wrap gap-5 font-mono-tech text-xs">
                    <a
                      href={SOCIAL_LINKS.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-[#9CA3AF] transition-colors hover:text-[#438DFF]"
                    >
                      <Github className="h-3.5 w-3.5 text-[#438DFF]" />
                      <span>github.com/Divithraj-S</span>
                    </a>
                    <a
                      href={SOCIAL_LINKS.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-[#9CA3AF] transition-colors hover:text-[#39D98A]"
                    >
                      <Linkedin className="h-3.5 w-3.5 text-[#39D98A]" />
                      <span>linkedin.com/in/divithraj-s</span>
                    </a>
                  </div>

                  <p className="mt-4 border-l-2 border-[#438DFF] pl-4 text-sm leading-[1.8] text-[#D1D5DB]">
                    {RESUME_SUMMARY}
                  </p>
                </div>
              </div>
            </header>

            {/* 02. Education */}
            <section aria-labelledby="resume-edu-heading" className="border-b border-white/[0.1] py-7">
              <h4
                id="resume-edu-heading"
                className="font-['Space_Grotesk'] text-lg font-semibold tracking-[0.01em] text-[#FFD447]"
              >
                Education
              </h4>

              <div className="mt-5 divide-y divide-white/[0.08]">
                {EDUCATION_TIMELINE.map((edu, idx) => (
                  <div
                    key={edu.id}
                    className="flex flex-col justify-between gap-2 py-4 first:pt-0 last:pb-0 sm:flex-row sm:items-start"
                  >
                    <div>
                      <p className="font-['Space_Grotesk'] text-base font-bold text-[#F5F5F7] sm:text-lg">
                        {idx === 0
                          ? 'B.Tech — Information Technology'
                          : 'Higher Secondary Education'}
                      </p>
                      <p className="mt-0.5 text-sm text-[#9CA3AF]">
                        {edu.institution}
                      </p>
                    </div>
                    <div className="flex flex-wrap items-center gap-3 sm:flex-col sm:items-end sm:gap-1">
                      <span className="font-mono-tech text-xs text-[#D1D5DB]">
                        {edu.duration}
                      </span>
                      <span className="font-mono-tech text-xs font-semibold text-[#39D98A]">
                        {edu.scoreLabel}: {edu.scoreValue}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* 03. Technical Skills */}
            <section aria-labelledby="resume-skills-heading" className="border-b border-white/[0.1] py-7">
              <h4
                id="resume-skills-heading"
                className="font-['Space_Grotesk'] text-lg font-semibold tracking-[0.01em] text-[#39D98A]"
              >
                Technical Skills
              </h4>

              <dl className="mt-5 divide-y divide-white/[0.07]">
                {SKILL_CATEGORIES.map((category) => (
                  <div
                    key={category.id}
                    className="grid gap-1.5 py-3 first:pt-0 last:pb-0 sm:grid-cols-12 sm:items-baseline sm:gap-4"
                  >
                    <dt className="font-mono-tech text-xs font-medium text-[#9CA3AF] sm:col-span-4">
                      {category.title}
                    </dt>
                    <dd className="flex flex-wrap gap-x-2 gap-y-1 text-sm font-medium text-[#F5F5F7] sm:col-span-8">
                      {category.items.map((item, i) => (
                        <span key={item.name}>
                          {item.name}
                          {i < category.items.length - 1 && (
                            <span className="ml-2 text-[#52525B]">·</span>
                          )}
                        </span>
                      ))}
                    </dd>
                  </div>
                ))}
              </dl>
            </section>

            {/* 04. Featured Projects */}
            <section aria-labelledby="resume-projects-heading" className="border-b border-white/[0.1] py-7">
              <h4
                id="resume-projects-heading"
                className="font-['Space_Grotesk'] text-lg font-semibold tracking-[0.01em] text-[#FF4545]"
              >
                Featured Projects
              </h4>

              <div className="mt-5 space-y-6 divide-y divide-white/[0.08]">
                {PROJECTS.map((project, idx) => (
                  <div key={project.id} className={idx > 0 ? 'pt-6' : ''}>
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <h5 className="font-['Space_Grotesk'] text-base font-bold text-[#F5F5F7] sm:text-lg">
                        <span className="font-mono-tech mr-2 text-xs text-[#438DFF]">
                          {project.number}.
                        </span>
                        {project.title}
                      </h5>
                      <div className="flex items-center gap-3 font-mono-tech text-[11px]">
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-[#9CA3AF] hover:text-[#39D98A]"
                        >
                          <span>GitHub</span>
                          <ArrowUpRight className="h-3 w-3" />
                        </a>
                        <a
                          href={project.liveDemoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-[#9CA3AF] hover:text-[#438DFF]"
                        >
                          <span>Live Demo</span>
                          <ArrowUpRight className="h-3 w-3" />
                        </a>
                      </div>
                    </div>

                    <p className="mt-2 text-sm leading-relaxed text-[#9CA3AF]">
                      {project.description}
                    </p>

                    <div className="mt-3 flex flex-wrap gap-1.5">
                      {project.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="border border-white/[0.1] bg-[#050505] px-2.5 py-0.5 font-mono-tech text-[11px] text-[#D1D5DB]"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    <ul className="mt-3 flex flex-wrap gap-x-4 gap-y-1.5 font-mono-tech text-xs text-[#D1D5DB]">
                      {project.highlights.map((h) => (
                        <li key={h} className="flex items-center gap-1.5">
                          <span className="h-1 w-1 bg-[#39D98A]" />
                          <span>{h}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </section>

            {/* 05. Internship */}
            <section aria-labelledby="resume-internship-heading" className="border-b border-white/[0.1] py-7">
              <h4
                id="resume-internship-heading"
                className="font-['Space_Grotesk'] text-lg font-semibold tracking-[0.01em] text-[#438DFF]"
              >
                Internship
              </h4>

              <div className="mt-4 flex flex-col justify-between gap-2 sm:flex-row sm:items-start">
                <div>
                  <p className="font-['Space_Grotesk'] text-base font-bold text-[#F5F5F7]">
                    {INTERNSHIP.title}
                  </p>
                  <p className="mt-0.5 text-sm text-[#9CA3AF]">
                    {INTERNSHIP.organization}
                  </p>
                </div>
                <div className="flex flex-wrap items-center gap-3 font-mono-tech text-xs sm:flex-col sm:items-end sm:gap-1">
                  <span className="text-[#D1D5DB]">Duration: {INTERNSHIP.duration}</span>
                  <span className="text-[#FFD447]">
                    Completed: {INTERNSHIP.completionDate}
                  </span>
                </div>
              </div>
            </section>

            {/* 06. Certifications (All 8 Compact Accurate List) */}
            <section aria-labelledby="resume-certs-heading" className="border-b border-white/[0.1] py-7">
              <h4
                id="resume-certs-heading"
                className="font-['Space_Grotesk'] text-lg font-semibold tracking-[0.01em] text-[#FFD447]"
              >
                Certifications ({CERTIFICATES.length})
              </h4>

              <ul className="mt-4 divide-y divide-white/[0.06]">
                {CERTIFICATES.map((cert) => (
                  <li
                    key={cert.id}
                    className="flex flex-col justify-between gap-1 py-2.5 first:pt-0 last:pb-0 sm:flex-row sm:items-baseline sm:gap-4"
                  >
                    <div className="min-w-0">
                      <span className="font-mono-tech mr-2 text-[11px] text-[#71717A]">
                        {cert.number}
                      </span>
                      <span className="text-sm font-medium text-[#F5F5F7]">
                        {cert.title}
                      </span>
                      {cert.accuracyNote && (
                        <span className="mt-0.5 block pl-6 font-mono-tech text-[11px] text-[#71717A]">
                          {cert.accuracyNote}
                        </span>
                      )}
                    </div>
                    <span className="shrink-0 pl-6 font-mono-tech text-[11px] text-[#9CA3AF] sm:pl-0">
                      {cert.organization} · {cert.year}
                    </span>
                  </li>
                ))}
              </ul>
            </section>

            {/* 07. Achievements & Languages */}
            <section aria-labelledby="resume-ach-heading" className="pt-7">
              <div className="grid gap-8 sm:grid-cols-12">
                <div className="sm:col-span-8">
                  <h4
                    id="resume-ach-heading"
                    className="font-['Space_Grotesk'] text-lg font-semibold tracking-[0.01em] text-[#39D98A]"
                  >
                    Achievements
                  </h4>
                  <ul className="mt-3 space-y-2 text-sm text-[#D1D5DB]">
                    {ACHIEVEMENTS_LIST.map((item) => (
                      <li key={item} className="flex items-start gap-2.5">
                        <span className="mt-2 h-1 w-1 shrink-0 bg-[#FF4545]" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="sm:col-span-4">
                  <h4 className="font-['Space_Grotesk'] text-lg font-semibold tracking-[0.01em] text-[#438DFF]">
                    Languages
                  </h4>
                  <ul className="mt-3 space-y-1.5 text-sm font-medium text-[#F5F5F7]">
                    {LANGUAGES_LIST.map((lang) => (
                      <li key={lang} className="flex items-center gap-2">
                        <span className="h-1.5 w-1.5 bg-[#39D98A]" />
                        <span>{lang}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </section>
          </motion.div>

          {/* RIGHT COLUMN — RESUME INTRODUCTION & ACTIONS */}
          <motion.aside
            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={VIEWPORT_ONCE}
            transition={{ duration: 0.58, delay: 0.06, ease: CINEMATIC_EASE }}
            className="order-1 lg:sticky lg:top-24 lg:order-2 lg:col-span-4"
          >
            <div className="border border-white/[0.12] bg-[#080808] p-6 sm:p-8">
              <div className="flex items-center gap-2 border-b border-white/[0.08] pb-4 font-mono-tech text-[11px] tracking-[0.2em] text-[#438DFF] uppercase">
                <FileText className="h-3.5 w-3.5" />
                <span>Curriculum Vitae</span>
              </div>

              <h3 className="mt-5 font-['Space_Grotesk'] text-2xl font-bold tracking-tight text-[#F5F5F7]">
                DEVELOPER PROFILE
              </h3>

              <p className="mt-3 text-sm leading-[1.8] text-[#9CA3AF]">
                Explore my academic background, technical skills, projects, internship, and verified certifications directly on this page, or open and download my original resume PDF.
              </p>

              {/* Prominent Resume Actions */}
              <div className="mt-6 flex flex-col gap-3">
                <a
                  href={RESUME_ASSET.path}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex w-full items-center justify-center gap-2 border border-white/[0.18] bg-[#0D0D0D] px-5 py-3.5 font-mono-tech text-xs font-semibold tracking-wider text-[#F5F5F7] uppercase transition-colors duration-200 hover:border-[#438DFF] hover:text-[#438DFF] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#438DFF]"
                >
                  <span>VIEW RESUME</span>
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>

                <button
                  type="button"
                  onClick={() =>
                    void triggerPdfDownload(
                      RESUME_ASSET.path,
                      RESUME_ASSET.downloadFilename
                    )
                  }
                  className="inline-flex w-full items-center justify-center gap-2 bg-[#F5F5F7] px-5 py-3.5 font-mono-tech text-xs font-semibold tracking-wider text-[#050505] uppercase transition-colors duration-200 hover:bg-[#39D98A] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#438DFF]"
                >
                  <Download className="h-3.5 w-3.5" />
                  <span>DOWNLOAD RESUME</span>
                </button>
              </div>

              {/* Verified Resume Statistics */}
              <div className="mt-8 border-t border-white/[0.08] pt-6">
                <p className="font-mono-tech text-[10px] font-semibold tracking-[0.22em] text-[#71717A] uppercase">
                  Document Summary
                </p>

                <dl className="mt-4 divide-y divide-white/[0.07]">
                  {RESUME_STATS.map((stat) => (
                    <div
                      key={stat.label}
                      className="flex items-center justify-between gap-3 py-3 first:pt-0 last:pb-0"
                    >
                      <div>
                        <dt className="font-mono-tech text-[11px] font-medium text-[#D1D5DB] uppercase">
                          {stat.label}
                        </dt>
                        <dd className="text-[11px] text-[#71717A]">{stat.detail}</dd>
                      </div>
                      <span
                        className={`font-['Space_Grotesk'] text-xl font-bold ${stat.color}`}
                      >
                        {stat.value}
                      </span>
                    </div>
                  ))}
                </dl>
              </div>
            </div>
          </motion.aside>
        </div>
      </div>
    </section>
  );
}
