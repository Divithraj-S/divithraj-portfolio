import { Info } from 'lucide-react';

interface CertificateNoteProps {
  text: string;
  variant?: 'card' | 'modal';
}

export function CertificateNote({
  text,
  variant = 'card',
}: CertificateNoteProps) {
  if (variant === 'modal') {
    return (
      <div className="flex items-center gap-2.5 border-b border-white/[0.08] bg-[#0D0D0D] px-4 py-2.5 text-xs text-[#D1D5DB] sm:px-6">
        <Info className="h-3.5 w-3.5 shrink-0 text-[#438DFF]" aria-hidden="true" />
        <span className="leading-relaxed">{text}</span>
      </div>
    );
  }

  return (
    <div className="mt-3.5 flex items-start gap-2.5 border border-[#438DFF]/20 border-l-2 border-l-[#438DFF] bg-[#050505]/90 px-3 py-2.5 text-[11.5px] leading-relaxed text-[#D1D5DB] transition-colors duration-200 group-hover:border-[#438DFF]/35">
      <Info
        className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#438DFF]"
        aria-hidden="true"
      />
      <span>{text}</span>
    </div>
  );
}
