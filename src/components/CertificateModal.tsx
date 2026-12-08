import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  AlertTriangle,
  ExternalLink,
  FileText,
  Loader2,
  Smartphone,
  X,
} from 'lucide-react';
import type { CertificateItem } from '../data/certificates';
import { ARC_EASE } from '../lib/motion';
import { CertificateNote } from './CertificateNote';

interface CertificateModalProps {
  certificate: CertificateItem | null;
  onClose: () => void;
}

export function CertificateModal({ certificate, onClose }: CertificateModalProps) {
  const [status, setStatus] = useState<'loading' | 'ready' | 'error'>('loading');
  const [errorMessage, setErrorMessage] = useState<string>('');

  useEffect(() => {
    if (!certificate) return;

    let cancelled = false;
    setStatus('loading');
    setErrorMessage('');

    fetch(certificate.filePath, { method: 'HEAD' })
      .then((res) => {
        if (cancelled) return;
        if (!res.ok) {
          setStatus('error');
          setErrorMessage(
            `Unable to load PDF (${res.status}). Please open the original certificate in a new browser tab.`
          );
        } else {
          setStatus('ready');
        }
      })
      .catch(() => {
        if (cancelled) return;
        setStatus('error');
        setErrorMessage(
          'Unable to verify or load this PDF document. Please check your connection or open it in a new tab.'
        );
      });

    return () => {
      cancelled = true;
    };
  }, [certificate]);

  useEffect(() => {
    if (!certificate) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    document.body.style.overflow = 'hidden';

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = '';
    };
  }, [certificate, onClose]);

  return (
    <AnimatePresence>
      {certificate && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22 }}
          onClick={onClose}
          className="fixed inset-0 z-[80] flex items-center justify-center bg-black/90 p-3 backdrop-blur-sm sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="cert-modal-title"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.97, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: 8 }}
            transition={{ duration: 0.28, ease: ARC_EASE }}
            onClick={(e) => e.stopPropagation()}
            className="editorial-modal flex h-[88vh] w-full max-w-5xl flex-col overflow-hidden shadow-2xl sm:h-[90vh]"
          >
            {/* Modal Header (Open in New Tab + Close only, no download button) */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/[0.1] bg-[#050505] px-4 py-3.5 sm:px-6">
              <div className="flex min-w-0 items-center gap-3">
                <div className="hidden h-9 w-9 shrink-0 items-center justify-center border border-white/[0.14] bg-[#0D0D0D] text-[#438DFF] sm:flex">
                  <FileText className="h-4 w-4" />
                </div>
                <div className="min-w-0">
                  <p className="font-mono-tech text-[11px] font-semibold tracking-wider text-[#39D98A] uppercase">
                    {certificate.organization} · {certificate.year}
                  </p>
                  <h3
                    id="cert-modal-title"
                    className="truncate font-['Space_Grotesk'] text-sm font-bold text-[#F5F5F7] sm:text-base"
                  >
                    {certificate.title}
                  </h3>
                </div>
              </div>

              <div className="flex items-center gap-2.5">
                <a
                  href={certificate.filePath}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 border border-white/[0.16] bg-[#0D0D0D] px-4 py-2 font-mono-tech text-xs font-semibold text-[#F5F5F7] transition-colors hover:border-[#438DFF] hover:text-[#438DFF] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#438DFF]"
                >
                  <ExternalLink className="h-3.5 w-3.5" />
                  <span>Open in New Tab</span>
                </a>

                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close certificate viewer"
                  className="inline-flex h-9 w-9 items-center justify-center border border-white/[0.14] bg-[#0D0D0D] text-[#9CA3AF] transition-colors hover:border-[#FF4545] hover:text-[#FF4545] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#438DFF]"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            {certificate.accuracyNote && (
              <CertificateNote text={certificate.accuracyNote} variant="modal" />
            )}

            {/* Mobile Viewer Guidance (Open in New Tab only, no download button) */}
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/[0.08] bg-[#080808] px-4 py-2.5 text-xs text-[#9CA3AF] md:hidden">
              <div className="flex items-center gap-2">
                <Smartphone className="h-4 w-4 shrink-0 text-[#438DFF]" />
                <span>
                  If embedded PDF preview is unsupported on this mobile browser, open it in a new tab.
                </span>
              </div>
              <a
                href={certificate.filePath}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex w-full items-center justify-center gap-1.5 border border-white/[0.16] bg-[#0D0D0D] px-3 py-2 font-mono-tech text-xs font-semibold text-[#F5F5F7]"
              >
                <ExternalLink className="h-3.5 w-3.5 text-[#438DFF]" />
                <span>Open PDF in New Tab</span>
              </a>
            </div>

            {/* PDF Viewport */}
            <div className="relative flex-1 overflow-auto bg-[#050505]">
              {status === 'loading' && (
                <div className="absolute inset-0 z-10 flex flex-col items-center justify-center gap-3 bg-[#050505]/90">
                  <Loader2 className="h-7 w-7 animate-spin text-[#438DFF]" />
                  <p className="font-mono-tech text-xs tracking-wider text-[#9CA3AF] uppercase">
                    Loading original PDF certificate...
                  </p>
                </div>
              )}

              {status === 'error' ? (
                <div className="flex h-full flex-col items-center justify-center p-6 text-center">
                  <div className="flex h-14 w-14 items-center justify-center border border-[#FF4545]/40 bg-[#0D0D0D] text-[#FF4545]">
                    <AlertTriangle className="h-6 w-6" />
                  </div>
                  <h4 className="mt-4 font-['Space_Grotesk'] text-lg font-bold text-[#F5F5F7]">
                    PDF Preview Unavailable
                  </h4>
                  <p className="mt-2 max-w-md text-sm text-[#9CA3AF]">
                    {errorMessage}
                  </p>
                  <div className="mt-6">
                    <a
                      href={certificate.filePath}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 bg-[#F5F5F7] px-5 py-2.5 text-sm font-semibold text-[#050505] hover:bg-[#438DFF] hover:text-white"
                    >
                      <ExternalLink className="h-4 w-4" />
                      <span>Open in New Tab</span>
                    </a>
                  </div>
                </div>
              ) : (
                <iframe
                  title={`${certificate.title} PDF`}
                  src={`${certificate.filePath}#view=FitH`}
                  className="h-full w-full border-0"
                />
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
