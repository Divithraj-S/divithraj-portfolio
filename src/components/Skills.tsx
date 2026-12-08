import { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import {
  ArrowRight,
  ArrowUpRight,
  Blocks,
  Brain,
  Code2,
  Cpu,
  Database,
  FileCode2,
  GitBranch,
  Github,
  Globe,
  Layers,
  MonitorSmartphone,
  Palette,
  RefreshCw,
  Terminal,
} from 'lucide-react';
import { SKILL_CATEGORIES, type SkillCategory } from '../data/portfolio';
import { useViewportTier, type ViewportTier } from '../hooks/useViewportTier';
import { PANEL_TRANSITION } from '../lib/motion';
import { SectionHeading } from './SectionHeading';

interface CategoryVisualMeta {
  identifier: string;
  description: string;
  accentHex: string;
}

const CATEGORY_META: Record<string, CategoryVisualMeta> = {
  languages: {
    identifier: '01',
    description: 'Core languages used for algorithms, backend logic, and ML workflows.',
    accentHex: '#438DFF',
  },
  web: {
    identifier: '02',
    description: 'Foundational frontend standards for structured, responsive interfaces.',
    accentHex: '#39D98A',
  },
  database: {
    identifier: '03',
    description: 'Relational data modeling, querying, and persistence.',
    accentHex: '#FF4545',
  },
  tools: {
    identifier: '04',
    description: 'Version control, collaborative repositories, and IDEs.',
    accentHex: '#FFD447',
  },
  concepts: {
    identifier: '05',
    description: 'Software engineering foundations and applied intelligence principles.',
    accentHex: '#438DFF',
  },
};

function getSkillIcon(iconKey: string) {
  switch (iconKey) {
    case 'java':
      return Code2;
    case 'python':
      return Terminal;
    case 'html5':
      return FileCode2;
    case 'css3':
      return Palette;
    case 'javascript':
      return Globe;
    case 'mysql':
      return Database;
    case 'git':
      return GitBranch;
    case 'github':
      return Github;
    case 'vscode':
      return MonitorSmartphone;
    case 'eclipse':
      return Cpu;
    case 'oop':
      return Blocks;
    case 'crud':
      return RefreshCw;
    case 'responsive':
      return Layers;
    case 'ml':
      return Brain;
    default:
      return Code2;
  }
}

function getWorkspaceGridColsClass(itemCount: number) {
  if (itemCount <= 1) return 'grid-cols-1 max-w-md';
  if (itemCount === 2) return 'grid-cols-1 sm:grid-cols-2';
  if (itemCount === 3) return 'grid-cols-1 sm:grid-cols-3';
  return 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-4';
}

interface PortraitCategoryCardProps {
  category: SkillCategory;
  index: number;
  isActive: boolean;
  isLockedSelected: boolean;
  viewportTier: ViewportTier;
  prefersReducedMotion: boolean;
  onHover: (index: number) => void;
  onSelect: (index: number) => void;
}

function PortraitCategoryCard({
  category,
  index,
  isActive,
  isLockedSelected,
  viewportTier,
  prefersReducedMotion,
  onHover,
  onSelect,
}: PortraitCategoryCardProps) {
  const meta = CATEGORY_META[category.id] ?? {
    identifier: `0${index + 1}`,
    description: category.subtitle,
    accentHex: '#438DFF',
  };

  const sizeClass =
    viewportTier === 'mobile'
      ? 'min-h-[188px] p-3.5 sm:min-h-[196px]'
      : viewportTier === 'tablet'
        ? 'h-[196px] p-3'
        : 'h-[204px] p-3.5 xl:h-[214px] xl:p-4';

  const liftClass =
    prefersReducedMotion || !isActive ? '' : '-translate-y-0.5';

  return (
    <button
      type="button"
      role="tab"
      id={`skill-tab-${category.id}`}
      aria-selected={isActive}
      aria-controls={`skill-panel-${category.id}`}
      onMouseEnter={() => onHover(index)}
      onClick={() => onSelect(index)}
      className={`group relative flex w-full flex-col justify-between text-left transition-transform duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#438DFF] ${sizeClass} ${liftClass} ${
        isActive ? 'portrait-card-surface-active' : 'portrait-card-surface'
      }`}
    >
      {/* Top Colored Accent Hairline */}
      <span
        aria-hidden="true"
        style={{
          backgroundColor: meta.accentHex,
          opacity: isActive ? 1 : 0.34,
          transform: isActive ? 'scaleX(1)' : 'scaleX(0.38)',
        }}
        className="absolute inset-x-0 top-0 h-[2px] origin-left transition-all duration-200"
      />

      {/* TOP: Section Number + Colored Accent Marker */}
      <div className="flex w-full items-center justify-between gap-2">
        <span
          style={{ color: meta.accentHex }}
          className="font-mono-tech text-[11px] font-semibold tracking-[0.2em]"
        >
          {meta.identifier}
        </span>

        <span
          aria-hidden="true"
          style={{
            backgroundColor: isActive
              ? meta.accentHex
              : isLockedSelected
                ? 'rgba(255,255,255,0.45)'
                : 'rgba(255,255,255,0.18)',
          }}
          className="h-1.5 w-1.5 transition-colors duration-200"
        />
      </div>

      {/* MIDDLE: Compact Category Title */}
      <div className="mt-2.5 mb-auto">
        <h3 className="font-['Space_Grotesk'] text-[13.5px] font-bold leading-[1.28] text-[#F5F5F7] lg:text-[14.5px]">
          {category.title}
        </h3>
      </div>

      {/* BOTTOM: Short Description + Explore / Active Indicator */}
      <div className="mt-2 flex w-full flex-col gap-2.5">
        <p className="text-[10.5px] leading-[1.45] text-[#9CA3AF] xl:text-[11px]">
          {meta.description}
        </p>

        <div className="flex w-full items-center justify-end border-t border-white/[0.08] pt-2">
          {isActive ? (
            <ArrowUpRight
              className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              style={{ color: meta.accentHex }}
            />
          ) : (
            <ArrowRight className="h-3.5 w-3.5 text-[#52525B] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:text-[#9CA3AF]" />
          )}
        </div>
      </div>
    </button>
  );
}

export function Skills() {
  const [selectedIndex, setSelectedIndex] = useState<number>(0);
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const viewportTier = useViewportTier();
  const prefersReducedMotion = Boolean(useReducedMotion());

  const isMobile = viewportTier === 'mobile';
  const activeIndex = hoveredIndex ?? selectedIndex;

  const handleHoverCategory = (idx: number) => {
    if (
      typeof window !== 'undefined' &&
      window.matchMedia('(hover: none)').matches
    ) {
      return;
    }
    setHoveredIndex(idx);
  };

  const handleSelectCategory = (idx: number) => {
    setSelectedIndex(idx);
    setHoveredIndex(null);
  };

  const activeCategory = SKILL_CATEGORIES[activeIndex] ?? SKILL_CATEGORIES[0];
  const activeMeta = CATEGORY_META[activeCategory.id] ?? {
    identifier: '01',
    description: activeCategory.subtitle,
    accentHex: '#438DFF',
  };

  return (
    <section id="skills" className="relative py-20 lg:py-24">
      <div className="section-rule absolute inset-x-0 top-0" />

      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Heading Area */}
        <SectionHeading
          index="02"
          label="TECHNICAL SKILLS"
          title="Interactive Skills Explorer."
          italicWord="Explorer."
          accent="yellow"
          description="Languages, web technologies, relational databases, developer tools, and core computer science foundations."
        />

        {/* 1. FIVE VERTICAL PORTRAIT CARDS (Single row on tablet/desktop, compact 2-col grid on mobile) */}
        <div className="mt-7">
          <div
            role="tablist"
            aria-label="Technical skill categories"
            onMouseLeave={() => setHoveredIndex(null)}
            className={
              isMobile
                ? 'grid grid-cols-1 gap-3 min-[360px]:grid-cols-2'
                : 'mx-auto grid w-full max-w-[880px] grid-cols-5 gap-2.5 lg:gap-3.5 xl:gap-4'
            }
          >
            {SKILL_CATEGORIES.map((category, idx) => (
              <PortraitCategoryCard
                key={category.id}
                category={category}
                index={idx}
                isActive={idx === activeIndex}
                isLockedSelected={idx === selectedIndex}
                viewportTier={viewportTier}
                prefersReducedMotion={prefersReducedMotion}
                onHover={handleHoverCategory}
                onSelect={handleSelectCategory}
              />
            ))}
          </div>
        </div>

        {/* 2. STATIC COMPACT SKILLS WORKSPACE BELOW CARDS */}
        <div className="mt-5 lg:mt-6">
          <div
            role="tabpanel"
            id={`skill-panel-${activeCategory.id}`}
            aria-labelledby={`skill-tab-${activeCategory.id}`}
            className="relative border border-white/[0.12] bg-[#080808] p-4 sm:p-5"
          >
            {/* Top Accent Hairline */}
            <div
              aria-hidden="true"
              style={{ backgroundColor: activeMeta.accentHex }}
              className="absolute inset-x-0 top-0 h-[2px] transition-colors duration-200"
            />

            <AnimatePresence mode="wait">
              <motion.div
                key={activeCategory.id}
                initial={
                  prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 5 }
                }
                animate={{ opacity: 1, y: 0 }}
                exit={
                  prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -4 }
                }
                transition={
                  prefersReducedMotion ? { duration: 0.08 } : PANEL_TRANSITION
                }
                className="space-y-4"
              >
                {/* Compact Workspace Header */}
                <div className="flex flex-wrap items-start justify-between gap-3 border-b border-white/[0.08] pb-3.5">
                  <div className="min-w-0 flex-1">
                    <div className="flex items-baseline gap-2.5">
                      <span
                        style={{ color: activeMeta.accentHex }}
                        className="font-mono-tech text-xs font-semibold tracking-[0.18em]"
                      >
                        {activeMeta.identifier}
                      </span>
                      <h3 className="font-['Space_Grotesk'] text-lg font-bold text-[#F5F5F7] sm:text-xl">
                        {activeCategory.title}
                      </h3>
                    </div>

                    <p className="mt-1 text-xs leading-relaxed text-[#9CA3AF]">
                      {activeMeta.description}
                    </p>
                  </div>

                  <span className="shrink-0 border border-white/[0.12] bg-[#050505] px-2.5 py-0.5 font-mono-tech text-[10.5px] font-medium text-[#D1D5DB] uppercase">
                    {activeCategory.items.length}{' '}
                    {activeCategory.items.length === 1 ? 'Skill' : 'Skills'}
                  </span>
                </div>

                {/* Compact Skill Items Grid */}
                <div
                  className={`grid gap-2.5 sm:gap-3 ${getWorkspaceGridColsClass(
                    activeCategory.items.length
                  )}`}
                >
                  {activeCategory.items.map((skill, idx) => {
                    const Icon = getSkillIcon(skill.iconKey);
                    return (
                      <div
                        key={skill.name}
                        className="flex items-center gap-3 border border-white/[0.1] bg-[#050505] p-3 transition-colors duration-200 hover:border-white/[0.24] hover:bg-[#0D0D0D]"
                      >
                        <div className="flex h-8 w-8 shrink-0 items-center justify-center border border-white/[0.12] bg-[#080808]">
                          <Icon
                            className="h-3.5 w-3.5"
                            style={{ color: activeMeta.accentHex }}
                          />
                        </div>

                        <div className="min-w-0 flex-1">
                          <span className="font-mono-tech block text-[9.5px] tracking-[0.18em] text-[#71717A] uppercase">
                            0{idx + 1}
                          </span>
                          <p className="font-['Space_Grotesk'] text-sm font-semibold text-[#F5F5F7]">
                            {skill.name}
                          </p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
