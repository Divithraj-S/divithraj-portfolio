import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Download, Menu, X } from 'lucide-react';
import { NAV_ITEMS, RESUME_ASSET } from '../data/portfolio';
import { useActiveSection } from '../hooks/useActiveSection';
import { triggerPdfDownload } from '../lib/download';
import { CARD_SPRING_TRANSITION, CINEMATIC_EASE } from '../lib/motion';

const SECTION_IDS = NAV_ITEMS.map((item) => item.id);

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const activeSection = useActiveSection(SECTION_IDS);

  useEffect(() => {
    let rafId = 0;
    const updateScrolled = () => {
      rafId = 0;
      const next = window.scrollY > 24;
      setIsScrolled((prev) => (prev === next ? prev : next));
    };
    const onScroll = () => {
      if (rafId !== 0) return;
      rafId = window.requestAnimationFrame(updateScrolled);
    };
    updateScrolled();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      if (rafId !== 0) window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
    };
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && mobileOpen) {
        setMobileOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileOpen]);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  const handleNavClick = (id: string) => {
    setMobileOpen(false);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-[background-color,border-color,padding] duration-300 ${
        isScrolled
          ? 'border-b border-white/[0.08] bg-[#050505]/88 py-3 backdrop-blur-md'
          : 'border-b border-transparent bg-gradient-to-b from-[#050505]/90 to-transparent py-4'
      }`}
    >
      <nav
        aria-label="Primary Navigation"
        className="mx-auto flex max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8"
      >
        {/* Brand Monogram + 4-Color Syntax Dot Cluster */}
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            handleNavClick('home');
          }}
          className="group flex items-center gap-3 py-1 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#438DFF]"
          aria-label="Divithraj S - Back to Home"
        >
          <span className="font-['Space_Grotesk'] text-xl font-bold tracking-tight text-[#F5F5F7]">
            SD<span className="text-[#438DFF]">.</span>
          </span>
          <span className="hidden items-center gap-1 sm:flex" aria-hidden="true">
            <span className="h-1.5 w-1.5 rounded-full bg-[#FF4545]" />
            <span className="h-1.5 w-1.5 rounded-full bg-[#FFD447]" />
            <span className="h-1.5 w-1.5 rounded-full bg-[#39D98A]" />
            <span className="h-1.5 w-1.5 rounded-full bg-[#438DFF]" />
          </span>
        </a>

        {/* Desktop Nav */}
        <ul className="hidden items-center gap-1 lg:flex">
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavClick(item.id);
                  }}
                  aria-current={isActive ? 'page' : undefined}
                  className={`relative px-3.5 py-2 text-[13px] font-medium tracking-wide transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#438DFF] ${
                    isActive
                      ? 'text-[#F5F5F7]'
                      : 'text-[#9CA3AF] hover:text-[#F5F5F7]'
                  }`}
                >
                  {item.label}
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-underline"
                      transition={CARD_SPRING_TRANSITION}
                      className="absolute right-3.5 bottom-0 left-3.5 h-[2px] bg-[#438DFF]"
                    />
                  )}
                </a>
              </li>
            );
          })}
        </ul>

        {/* Actions */}
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() =>
              void triggerPdfDownload(RESUME_ASSET.path, RESUME_ASSET.downloadFilename)
            }
            className="hidden items-center gap-2 border border-white/[0.16] bg-[#0D0D0D] px-4 py-2 font-mono-tech text-xs font-medium tracking-wide text-[#F5F5F7] transition-all duration-200 hover:border-[#39D98A]/65 hover:text-[#39D98A] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#438DFF] sm:inline-flex"
          >
            <Download className="h-3.5 w-3.5 text-[#39D98A]" />
            <span>RESUME.PDF</span>
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex h-10 w-10 items-center justify-center border border-white/[0.14] bg-[#080808] text-[#F5F5F7] transition-colors hover:border-[#438DFF] lg:hidden focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#438DFF]"
          >
            <AnimatePresence mode="wait" initial={false}>
              {mobileOpen ? (
                <motion.span
                  key="close"
                  initial={{ rotate: -90, opacity: 0 }}
                  animate={{ rotate: 0, opacity: 1 }}
                  exit={{ rotate: 90, opacity: 0 }}
                  transition={{ duration: 0.16 }}
                >
                  <X className="h-5 w-5" />
                </motion.span>
              ) : (
                <motion.span
                  key="menu"
                  initial={{ rotate: 90, opacity: 0 }}
                  animate={{ rotate: 0, opacity: 1 }}
                  exit={{ rotate: -90, opacity: 0 }}
                  transition={{ duration: 0.16 }}
                >
                  <Menu className="h-5 w-5" />
                </motion.span>
              )}
            </AnimatePresence>
          </button>
        </div>
      </nav>

      {/* Mobile Editorial Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-navigation"
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.25, ease: CINEMATIC_EASE }}
            className="fixed inset-x-0 top-[65px] bottom-0 z-40 overflow-y-auto border-t border-white/[0.1] bg-[#050505]/98 px-5 py-6 backdrop-blur-md lg:hidden"
          >
            <div className="mx-auto flex max-w-md flex-col justify-between gap-8">
              <ul className="divide-y divide-white/[0.08]">
                {NAV_ITEMS.map((item, idx) => {
                  const isActive = activeSection === item.id;
                  return (
                    <motion.li
                      key={item.id}
                      initial={{ opacity: 0, x: -14 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: idx * 0.035, ease: CINEMATIC_EASE }}
                    >
                      <a
                        href={`#${item.id}`}
                        onClick={(e) => {
                          e.preventDefault();
                          handleNavClick(item.id);
                        }}
                        className={`flex items-center justify-between py-4 text-base font-medium transition-colors ${
                          isActive
                            ? 'text-[#F5F5F7]'
                            : 'text-[#9CA3AF] hover:text-[#F5F5F7]'
                        }`}
                      >
                        <span className="flex items-center gap-3.5">
                          <span className="font-mono-tech text-xs text-[#438DFF]">
                            0{idx + 1}
                          </span>
                          <span className="font-['Space_Grotesk'] text-lg">
                            {item.label}
                          </span>
                        </span>
                        <ArrowUpRight
                          className={`h-4 w-4 ${
                            isActive ? 'text-[#39D98A]' : 'text-[#52525B]'
                          }`}
                        />
                      </a>
                    </motion.li>
                  );
                })}
              </ul>

              <div className="pt-2">
                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    void triggerPdfDownload(
                      RESUME_ASSET.path,
                      RESUME_ASSET.downloadFilename
                    );
                  }}
                  className="flex w-full items-center justify-center gap-2 border border-[#39D98A]/50 bg-[#0D0D0D] px-5 py-3.5 font-mono-tech text-xs font-semibold tracking-wider text-[#F5F5F7] uppercase transition-colors hover:bg-[#39D98A]/10"
                >
                  <Download className="h-4 w-4 text-[#39D98A]" />
                  <span>Download Resume (PDF)</span>
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
