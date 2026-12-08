import { ArrowUp, Github, Linkedin, Mail } from 'lucide-react';
import { FOOTER_CONTENT, NAV_ITEMS, SOCIAL_LINKS } from '../data/portfolio';

export function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <footer className="relative border-t border-white/[0.1] bg-[#050505]/95 py-14">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-start gap-8 lg:grid-cols-12">
          {/* Brand */}
          <div className="lg:col-span-4">
            <div className="flex items-center gap-3">
              <p className="font-['Space_Grotesk'] text-xl font-bold tracking-tight text-[#F5F5F7]">
                {FOOTER_CONTENT.name}
              </p>
              <span className="flex items-center gap-1" aria-hidden="true">
                <span className="h-1.5 w-1.5 bg-[#FF4545]" />
                <span className="h-1.5 w-1.5 bg-[#FFD447]" />
                <span className="h-1.5 w-1.5 bg-[#39D98A]" />
                <span className="h-1.5 w-1.5 bg-[#438DFF]" />
              </span>
            </div>
            <p className="mt-2 text-sm text-[#9CA3AF]">{FOOTER_CONTENT.tagline}</p>
          </div>

          {/* Footer Navigation Links */}
          <nav
            aria-label="Footer Navigation"
            className="flex flex-wrap gap-x-5 gap-y-2.5 lg:col-span-5 lg:justify-center"
          >
            {NAV_ITEMS.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  scrollToSection(item.id);
                }}
                className="font-mono-tech text-xs font-medium tracking-wider text-[#9CA3AF] uppercase transition-colors hover:text-[#F5F5F7] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#438DFF]"
              >
                {item.label}
              </a>
            ))}
          </nav>

          {/* Social Links & Back to Top */}
          <div className="flex flex-wrap items-center gap-2.5 lg:col-span-3 lg:justify-end">
            <a
              href={SOCIAL_LINKS.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="inline-flex h-10 w-10 items-center justify-center border border-white/[0.12] bg-[#080808] text-[#9CA3AF] transition-colors hover:border-[#438DFF] hover:text-[#438DFF] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#438DFF]"
            >
              <Github className="h-4 w-4" />
            </a>

            <a
              href={SOCIAL_LINKS.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="inline-flex h-10 w-10 items-center justify-center border border-white/[0.12] bg-[#080808] text-[#9CA3AF] transition-colors hover:border-[#39D98A] hover:text-[#39D98A] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#438DFF]"
            >
              <Linkedin className="h-4 w-4" />
            </a>

            <a
              href={SOCIAL_LINKS.mailto}
              aria-label="Email"
              className="inline-flex h-10 w-10 items-center justify-center border border-white/[0.12] bg-[#080808] text-[#9CA3AF] transition-colors hover:border-[#FF4545] hover:text-[#FF4545] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#438DFF]"
            >
              <Mail className="h-4 w-4" />
            </a>

            <button
              type="button"
              onClick={scrollToTop}
              aria-label="Back to top"
              className="inline-flex h-10 items-center gap-1.5 border border-white/[0.14] bg-[#0D0D0D] px-4 font-mono-tech text-xs font-semibold text-[#F5F5F7] uppercase transition-colors hover:border-[#FFD447] hover:text-[#FFD447] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#438DFF]"
            >
              <ArrowUp className="h-3.5 w-3.5" />
              <span>Top</span>
            </button>
          </div>
        </div>

        <div className="mt-10 border-t border-white/[0.08] pt-6 text-center font-mono-tech text-xs text-[#71717A]">
          {FOOTER_CONTENT.copyright}
        </div>
      </div>
    </footer>
  );
}
