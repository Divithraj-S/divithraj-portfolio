import { memo, useEffect, useRef, useState } from 'react';
import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  type MotionValue,
} from 'framer-motion';
import {
  ArrowUpRight,
  CheckCircle2,
  ExternalLink,
  FileScan,
  Github,
  Layers,
  ShieldCheck,
  X,
} from 'lucide-react';
import { PROJECTS, type ProjectItem } from '../data/portfolio';
import { useViewportTier, type ViewportTier } from '../hooks/useViewportTier';
import {
  ARC_EASE,
  CAROUSEL_SPRING_CONFIG,
  CINEMATIC_EASE,
  VIEWPORT_ONCE,
} from '../lib/motion';
import { SectionHeading } from './SectionHeading';

const CaseStudySchematic = memo(function CaseStudySchematic({
  project,
}: {
  project: ProjectItem;
}) {
  const isPhishGuard = project.previewTheme === 'phishguard';
  const pipelineSteps = isPhishGuard
    ? [
        {
          step: '01',
          title: 'Email Preprocessing',
          sub: 'Tokenization & header parsing',
          accent: 'border-t-[#FF4545]',
          tagColor: 'text-[#FF4545]',
        },
        {
          step: '02',
          title: 'Feature Engineering',
          sub: 'NLP & rule-based extraction',
          accent: 'border-t-[#FFD447]',
          tagColor: 'text-[#FFD447]',
        },
        {
          step: '03',
          title: 'Hybrid Classifier',
          sub: 'Random Forest & Logistic Reg.',
          accent: 'border-t-[#39D98A]',
          tagColor: 'text-[#39D98A]',
        },
      ]
    : [
        {
          step: '01',
          title: 'OCR Extraction',
          sub: 'Automated invoice parsing',
          accent: 'border-t-[#438DFF]',
          tagColor: 'text-[#438DFF]',
        },
        {
          step: '02',
          title: 'Isolation Forest',
          sub: 'Anomaly & fraud scoring',
          accent: 'border-t-[#FF4545]',
          tagColor: 'text-[#FF4545]',
        },
        {
          step: '03',
          title: 'UiPath & Streamlit',
          sub: 'Email alerts & reporting UI',
          accent: 'border-t-[#39D98A]',
          tagColor: 'text-[#39D98A]',
        },
      ];

  return (
    <div className="border border-white/[0.1] bg-[#050505] p-3">
      <div className="flex items-center justify-between gap-2 border-b border-white/[0.08] pb-2">
        <div className="flex items-center gap-2">
          <div className="flex h-6 w-6 items-center justify-center border border-white/[0.14] bg-[#0D0D0D]">
            {isPhishGuard ? (
              <ShieldCheck className="h-3.5 w-3.5 text-[#39D98A]" />
            ) : (
              <FileScan className="h-3.5 w-3.5 text-[#438DFF]" />
            )}
          </div>
          <p className="font-['Space_Grotesk'] text-xs font-bold text-[#F5F5F7]">
            {project.shortTitle}
          </p>
        </div>
        <span className="border border-white/[0.1] bg-[#080808] px-1.5 py-0.5 font-mono-tech text-[9px] tracking-wider text-[#9CA3AF] uppercase">
          Pipeline
        </span>
      </div>

      {/* Compact Vertical Architecture Stages */}
      <div className="mt-2.5 space-y-1.5">
        {pipelineSteps.map((node) => (
          <div
            key={node.step}
            className={`flex items-center justify-between gap-2 border border-white/[0.08] border-t-2 ${node.accent} bg-[#0D0D0D] px-2.5 py-2`}
          >
            <div className="min-w-0">
              <p className="font-['Space_Grotesk'] text-xs font-semibold text-[#F5F5F7]">
                {node.title}
              </p>
              <p className="truncate text-[10.5px] text-[#9CA3AF]">{node.sub}</p>
            </div>
            <span className={`shrink-0 font-mono-tech text-[10px] font-semibold ${node.tagColor}`}>
              {node.step}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
});

interface ProjectCardBodyProps {
  project: ProjectItem;
  index: number;
  onSelectDetails: (project: ProjectItem) => void;
}

const ProjectCardBody = memo(function ProjectCardBody({
  project,
  index,
  onSelectDetails,
}: ProjectCardBodyProps) {
  const indexColor = index === 0 ? 'text-[#FF4545]' : 'text-[#438DFF]';

  return (
    <div>
      {/* Two-Column Core: LEFT Info & Metrics + RIGHT Architecture */}
      <div className="grid items-center gap-4 md:grid-cols-12 md:gap-5">
        {/* LEFT */}
        <div className="md:col-span-7">
          <div className="flex flex-wrap items-center gap-2">
            <span
              className={`font-mono-tech text-[10.5px] font-semibold tracking-[0.2em] uppercase ${indexColor}`}
            >
              PROJECT {project.number}
            </span>
            <span className="h-[1px] w-4 bg-white/15" />
            <span className="font-mono-tech text-[10px] text-[#9CA3AF] uppercase">
              {project.category}
            </span>
          </div>

          <h3 className="mt-1.5 font-['Space_Grotesk'] text-base font-bold leading-snug text-[#F5F5F7] sm:text-lg lg:text-[1.2rem]">
            {project.title}
          </h3>

          <p className="mt-1.5 text-xs leading-[1.6] text-[#9CA3AF] sm:text-[13px]">
            {project.description}
          </p>

          {/* Compact Tech Tags */}
          <div className="mt-2.5 flex flex-wrap gap-1">
            {project.technologies.map((tech) => (
              <span
                key={tech}
                className="border border-white/[0.12] bg-[#050505] px-2 py-0.5 font-mono-tech text-[10px] text-[#D1D5DB]"
              >
                {tech}
              </span>
            ))}
          </div>

          {/* Key Metrics */}
          <div className="mt-3 grid grid-cols-2 gap-2">
            {project.metrics.map((metric, i) => (
              <div
                key={metric.label}
                className="border border-white/[0.08] bg-[#050505] px-2.5 py-1.5"
              >
                <p className="font-mono-tech text-[9px] tracking-wider text-[#9CA3AF] uppercase">
                  {metric.label}
                </p>
                <p
                  className={`font-['Space_Grotesk'] text-sm font-bold ${
                    i === 0 ? 'text-[#39D98A]' : 'text-[#FFD447]'
                  }`}
                >
                  {metric.value}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* RIGHT: Architecture Visualisation */}
        <div className="md:col-span-5">
          <CaseStudySchematic project={project} />
        </div>
      </div>

      {/* BOTTOM: Dedicated Card Action Row */}
      <div className="mt-4 flex flex-wrap items-center gap-2 border-t border-white/[0.08] pt-3.5">
        <a
          href={project.githubUrl}
          target="_blank"
          rel="noopener noreferrer"
          onClick={(e) => e.stopPropagation()}
          className="inline-flex items-center gap-1.5 border border-white/[0.16] bg-[#050505] px-3.5 py-2 text-xs font-semibold text-[#F5F5F7] transition-colors hover:border-[#39D98A] hover:text-[#39D98A] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#438DFF]"
        >
          <Github className="h-3.5 w-3.5" />
          <span>GitHub</span>
        </a>

        <a
          href={project.liveDemoUrl}
          target="_blank"
          rel="noopener noreferrer"
          onClick={(e) => e.stopPropagation()}
          className="inline-flex items-center gap-1.5 bg-[#F5F5F7] px-4 py-2 text-xs font-semibold text-[#050505] transition-colors duration-200 hover:bg-[#438DFF] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#438DFF]"
        >
          <span>Live Demo</span>
          <ArrowUpRight className="h-3.5 w-3.5" />
        </a>

        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onSelectDetails(project);
          }}
          className="inline-flex items-center gap-1.5 px-2.5 py-2 font-mono-tech text-[11px] font-medium tracking-wider text-[#9CA3AF] uppercase transition-colors hover:text-[#FFD447] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#438DFF]"
        >
          <Layers className="h-3.5 w-3.5" />
          <span>Case Details</span>
        </button>
      </div>
    </div>
  );
});

interface ProjectCard3DProps {
  project: ProjectItem;
  index: number;
  isActive: boolean;
  virtualIndex: MotionValue<number>;
  viewportTier: ViewportTier;
  prefersReducedMotion: boolean;
  onSelectDetails: (project: ProjectItem) => void;
}

/**
 * Grid-stacked 3D project card (`col-start-1 row-start-1`):
 * Reserving real layout height via CSS Grid guarantees the active card NEVER overlaps
 * the SectionHeading above or the progress indicator below.
 */
const ProjectCard3D = memo(function ProjectCard3D({
  project,
  index,
  isActive,
  virtualIndex,
  viewportTier,
  prefersReducedMotion,
  onSelectDetails,
}: ProjectCard3DProps) {
  const topBorder = index === 0 ? 'border-t-[#FF4545]' : 'border-t-[#438DFF]';

  // Continuous relative offset (strictly linear 0 <-> 1, never loops)
  const offset = useTransform(virtualIndex, (v) => index - v);

  const x = useTransform(offset, (d) => {
    const step = viewportTier === 'tablet' ? 490 : 660;
    return d * step;
  });

  // Subtle circular orbital arc (crests smoothly at center y=0, dips softly at flanks)
  const y = useTransform(offset, (d) => {
    if (prefersReducedMotion) return 0;
    const clamped = Math.min(1, Math.abs(d));
    return (1 - Math.cos(clamped * Math.PI * 0.5)) * 20;
  });

  const scale = useTransform(offset, (d) => {
    const abs = Math.min(1, Math.abs(d));
    if (prefersReducedMotion) return abs < 0.5 ? 1 : 0.92;
    return 1 - abs * 0.12;
  });

  const rotateY = useTransform(offset, (d) => {
    if (prefersReducedMotion) return 0;
    return -d * 9;
  });

  const opacity = useTransform(offset, (d) => {
    const abs = Math.min(1, Math.abs(d));
    return Math.max(0.35, 1 - abs * 0.58);
  });

  const zIndex = useTransform(offset, (d) => Math.round(30 - Math.abs(d) * 10));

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
      className={`col-start-1 row-start-1 h-fit w-[min(88vw,580px)] max-w-[720px] border border-t-2 bg-[#080808] p-5 transition-[border-color,background-color,box-shadow] duration-200 lg:w-[min(66vw,700px)] lg:p-6 ${topBorder} ${
        isActive
          ? 'border-white/[0.22] bg-[#0D0D0D] shadow-[0_18px_42px_rgba(0,0,0,0.78)]'
          : 'border-white/[0.1]'
      }`}
    >
      <ProjectCardBody
        project={project}
        index={index}
        onSelectDetails={onSelectDetails}
      />
    </motion.article>
  );
});

export function Projects() {
  const sectionRef = useRef<HTMLElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const viewportTier = useViewportTier();
  const prefersReducedMotion = Boolean(useReducedMotion());

  const total = PROJECTS.length;
  const isMobile = viewportTier === 'mobile';
  const isModalOpen = Boolean(selectedProject);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end end'],
  });

  const smoothProgress = useSpring(scrollYProgress, CAROUSEL_SPRING_CONFIG);

  const activeProgress = prefersReducedMotion ? scrollYProgress : smoothProgress;
  // C1-continuous smoothstep plateau dwell zones:
  // 0.00 -> 0.34 keeps Project 01 firmly centered & interactive
  // 0.34 -> 0.66 transitions smoothly via easeInOut curve (zero velocity kinks) to Project 02
  // 0.66 -> 1.00 keeps Project 02 firmly centered & interactive before exiting naturally
  const virtualIndex = useTransform(activeProgress, (p) => {
    if (p <= 0.34) return 0;
    if (p >= 0.66) return total - 1;
    const t = (p - 0.34) / 0.32;
    const smoothStep = t * t * (3 - 2 * t);
    return smoothStep * (total - 1);
  });

  useMotionValueEvent(virtualIndex, 'change', (latest) => {
    if (isMobile || isModalOpen) return;
    const rounded = Math.min(total - 1, Math.max(0, Math.round(latest)));
    setActiveIndex((prev) => (prev === rounded ? prev : rounded));
  });

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSelectedProject(null);
      }
    };
    if (selectedProject) {
      window.addEventListener('keydown', onKeyDown);
      document.body.style.overflow = 'hidden';
    }
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = '';
    };
  }, [selectedProject]);

  return (
    <section
      ref={sectionRef}
      id="projects"
      className={`relative ${isMobile ? 'py-20' : 'md:h-[calc(100svh+1500px)]'}`}
    >
      <div className="section-rule absolute inset-x-0 top-0" />

      {isMobile ? (
        /* Mobile: Natural Vertical Stack with Subtle 3D Entrance */
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <SectionHeading
            index="03"
            label="FEATURED PROJECTS"
            title="Engineering Case Studies."
            italicWord="Case"
            accent="red"
            description="Applied machine learning and intelligent automation systems engineered for reliability and measurable impact."
          />

          <div className="mt-10 space-y-8">
            {PROJECTS.map((project, idx) => (
              <motion.article
                key={project.id}
                initial={
                  prefersReducedMotion
                    ? { opacity: 0 }
                    : { opacity: 0, y: 24, rotateX: 4 }
                }
                whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
                viewport={VIEWPORT_ONCE}
                transition={{ duration: 0.6, ease: CINEMATIC_EASE }}
                className={`border border-t-2 border-white/[0.14] bg-[#080808] p-5 ${
                  idx === 0 ? 'border-t-[#FF4545]' : 'border-t-[#438DFF]'
                }`}
              >
                <ProjectCardBody
                  project={project}
                  index={idx}
                  onSelectDetails={setSelectedProject}
                />
              </motion.article>
            ))}
          </div>
        </div>
      ) : (
        /* Desktop & Tablet: Dedicated Heading Area + Grid-Reserved 3D Showcase Below */
        <div className="md:sticky md:top-0 md:flex md:min-h-[100svh] md:flex-col md:justify-center md:overflow-x-clip md:pt-16 md:pb-4">
          <div className="mx-auto w-full max-w-7xl px-6 lg:px-8">
            {/* Dedicated Heading Area — Never overlapped by 3D cards */}
            <div className="relative z-20">
              <SectionHeading
                index="03"
                label="FEATURED PROJECTS"
                title="Engineering Case Studies."
                italicWord="Case"
                accent="red"
                description="Applied machine learning and automation systems engineered for reliability."
              />
            </div>

            {/* 3D Project Showcase Area — Clearly Below Heading */}
            <div
              role="region"
              aria-label="Featured Projects 3D Sequence"
              className="relative mt-5 overflow-x-clip py-2 lg:mt-6"
            >
              <div
                key={`${viewportTier}-${prefersReducedMotion ? 'rm' : 'motion'}`}
                style={{
                  perspective: viewportTier === 'tablet' ? 1100 : 1400,
                  transformStyle: 'preserve-3d',
                }}
                className="grid w-full place-items-center"
              >
                {PROJECTS.map((project, idx) => (
                  <ProjectCard3D
                    key={project.id}
                    project={project}
                    index={idx}
                    isActive={idx === activeIndex}
                    virtualIndex={virtualIndex}
                    viewportTier={viewportTier}
                    prefersReducedMotion={prefersReducedMotion}
                    onSelectDetails={setSelectedProject}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Black Editorial Project Details Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            onClick={() => setSelectedProject(null)}
            className="fixed inset-0 z-[70] flex items-center justify-center bg-black/85 p-4 backdrop-blur-sm"
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-modal-title"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.97, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.97, y: 8 }}
              transition={{ duration: 0.28, ease: ARC_EASE }}
              onClick={(e) => e.stopPropagation()}
              className="editorial-modal relative max-h-[90vh] w-full max-w-2xl overflow-y-auto p-6 shadow-2xl sm:p-8"
            >
              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                aria-label="Close project details"
                className="absolute top-5 right-5 inline-flex h-9 w-9 items-center justify-center border border-white/[0.14] bg-[#0D0D0D] text-[#9CA3AF] transition-colors hover:border-[#FF4545] hover:text-[#FF4545]"
              >
                <X className="h-4 w-4" />
              </button>

              <p className="font-mono-tech text-xs font-semibold tracking-[0.2em] text-[#438DFF] uppercase">
                PROJECT {selectedProject.number} · {selectedProject.category}
              </p>

              <h3
                id="project-modal-title"
                className="mt-2 pr-10 font-['Space_Grotesk'] text-2xl font-bold text-[#F5F5F7]"
              >
                {selectedProject.title}
              </h3>

              <p className="mt-4 text-base leading-relaxed text-[#9CA3AF]">
                {selectedProject.description}
              </p>

              <div className="mt-6 grid grid-cols-2 gap-3">
                {selectedProject.metrics.map((m, idx) => (
                  <div
                    key={m.label}
                    className="border border-white/[0.1] bg-[#0D0D0D] p-4"
                  >
                    <p className="font-mono-tech text-[10px] text-[#9CA3AF] uppercase">
                      {m.label}
                    </p>
                    <p
                      className={`mt-1 font-['Space_Grotesk'] text-lg font-bold ${
                        idx === 0 ? 'text-[#39D98A]' : 'text-[#FFD447]'
                      }`}
                    >
                      {m.value}
                    </p>
                  </div>
                ))}
              </div>

              <div className="mt-6">
                <h4 className="font-mono-tech text-xs font-semibold tracking-wider text-[#9CA3AF] uppercase">
                  Technologies Used
                </h4>
                <div className="mt-2.5 flex flex-wrap gap-2">
                  {selectedProject.technologies.map((t) => (
                    <span
                      key={t}
                      className="border border-white/[0.12] bg-[#050505] px-3 py-1 font-mono-tech text-xs text-[#D1D5DB]"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-6">
                <h4 className="font-mono-tech text-xs font-semibold tracking-wider text-[#FFD447] uppercase">
                  {selectedProject.highlightsLabel}
                </h4>
                <ul className="mt-3 space-y-2.5">
                  {selectedProject.highlights.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-sm text-[#D1D5DB]"
                    >
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#39D98A]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-8 flex flex-wrap gap-3 border-t border-white/[0.1] pt-5">
                <a
                  href={selectedProject.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex flex-1 items-center justify-center gap-2 border border-white/[0.16] bg-[#0D0D0D] px-4 py-3 text-sm font-semibold text-[#F5F5F7] hover:border-[#39D98A] hover:text-[#39D98A]"
                >
                  <Github className="h-4 w-4" />
                  <span>GitHub Repository</span>
                </a>
                <a
                  href={selectedProject.liveDemoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex flex-1 items-center justify-center gap-2 bg-[#F5F5F7] px-4 py-3 text-sm font-semibold text-[#050505] hover:bg-[#438DFF] hover:text-white"
                >
                  <span>Open Live Demo</span>
                  <ExternalLink className="h-4 w-4" />
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
