import { motion } from 'framer-motion';
import { CINEMATIC_EASE, VIEWPORT_ONCE } from '../lib/motion';

export type AccentTone = 'red' | 'green' | 'blue' | 'yellow';

const TONE_MAP: Record<AccentTone, { text: string }> = {
  red: { text: 'text-[#FF4545]' },
  green: { text: 'text-[#39D98A]' },
  blue: { text: 'text-[#438DFF]' },
  yellow: { text: 'text-[#FFD447]' },
};

interface SectionHeadingProps {
  index?: string;
  label?: string;
  title: string;
  italicWord?: string;
  description?: string;
  accent?: AccentTone;
  align?: 'left' | 'center';
}

export function SectionHeading({
  title,
  italicWord,
  description,
  accent = 'blue',
  align = 'left',
}: SectionHeadingProps) {
  const isCenter = align === 'center';
  const tone = TONE_MAP[accent];

  const renderTitle = () => {
    if (!italicWord || !title.includes(italicWord)) {
      return title;
    }
    const parts = title.split(italicWord);
    return (
      <>
        {parts[0]}
        <span className={`font-editorial font-normal italic ${tone.text}`}>
          {italicWord}
        </span>
        {parts.slice(1).join(italicWord)}
      </>
    );
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={VIEWPORT_ONCE}
      transition={{ duration: 0.58, ease: CINEMATIC_EASE }}
      className={isCenter ? 'mx-auto max-w-2xl text-center' : 'max-w-3xl'}
    >
      <h2 className="text-3xl font-bold tracking-[-0.03em] text-[#F5F5F7] sm:text-5xl lg:text-[3.25rem] lg:leading-[1.06]">
        {renderTitle()}
      </h2>

      {description && (
        <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#9CA3AF] sm:text-[1.0625rem]">
          {description}
        </p>
      )}
    </motion.div>
  );
}
