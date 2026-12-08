import { motion } from 'framer-motion';
import {
  Building2,
  CalendarCheck,
  Clock,
  Eye,
  FileBadge2,
  UserCheck,
} from 'lucide-react';
import { INTERNSHIP } from '../data/portfolio';
import { CERTIFICATES, type CertificateItem } from '../data/certificates';
import { CINEMATIC_EASE, VIEWPORT_ONCE } from '../lib/motion';
import { SectionHeading } from './SectionHeading';

interface InternshipProps {
  onViewCertificate: (certificate: CertificateItem) => void;
}

export function Internship({ onViewCertificate }: InternshipProps) {
  const internshipCert: CertificateItem =
    CERTIFICATES.find((c) => c.id === 'ybi-internship') ?? {
      id: 'ybi-internship',
      number: '08',
      title: `${INTERNSHIP.title} Internship`,
      organization: INTERNSHIP.organization,
      year: '2025',
      filePath: INTERNSHIP.certificateFile,
      downloadFilename: INTERNSHIP.certificateDownloadName,
      category: 'Internship & Participation',
      documentType: INTERNSHIP.documentLabel,
    };

  return (
    <section id="internship" className="relative py-24 sm:py-28 lg:py-32">
      <div className="section-rule absolute inset-x-0 top-0" />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          index="04"
          label="INTERNSHIP EXPERIENCE"
          title="Verified Industry Training."
          italicWord="Industry"
          accent="blue"
          description="Documented internship program in Data Science and Machine Learning."
        />

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={VIEWPORT_ONCE}
          transition={{ duration: 0.58, ease: CINEMATIC_EASE }}
          className="mt-14 border border-white/[0.12] bg-[#080808] p-6 sm:p-8 lg:p-10"
        >
          <div className="grid items-center gap-10 lg:grid-cols-12">
            {/* Left: Internship Record */}
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-2 border border-[#FFD447]/35 bg-[#0D0D0D] px-3.5 py-1.5 font-mono-tech text-xs font-medium text-[#FFD447]">
                <Building2 className="h-3.5 w-3.5" />
                <span>{INTERNSHIP.organization}</span>
              </div>

              <h3 className="mt-4 font-['Space_Grotesk'] text-2xl font-bold text-[#F5F5F7] sm:text-3xl">
                {INTERNSHIP.title}
              </h3>

              <dl className="mt-7 divide-y divide-white/[0.08] border-y border-white/[0.08]">
                <div className="flex items-center justify-between gap-4 py-3.5">
                  <dt className="flex items-center gap-2.5 font-mono-tech text-xs tracking-wider text-[#9CA3AF] uppercase">
                    <Clock className="h-4 w-4 text-[#438DFF]" />
                    <span>Duration</span>
                  </dt>
                  <dd className="font-['Space_Grotesk'] text-sm font-semibold text-[#F5F5F7] sm:text-base">
                    {INTERNSHIP.duration}
                  </dd>
                </div>

                <div className="flex items-center justify-between gap-4 py-3.5">
                  <dt className="flex items-center gap-2.5 font-mono-tech text-xs tracking-wider text-[#9CA3AF] uppercase">
                    <CalendarCheck className="h-4 w-4 text-[#39D98A]" />
                    <span>Completion Date</span>
                  </dt>
                  <dd className="font-['Space_Grotesk'] text-sm font-semibold text-[#F5F5F7] sm:text-base">
                    {INTERNSHIP.completionDate}
                  </dd>
                </div>

                <div className="flex items-center justify-between gap-4 py-3.5">
                  <dt className="flex items-center gap-2.5 font-mono-tech text-xs tracking-wider text-[#9CA3AF] uppercase">
                    <UserCheck className="h-4 w-4 text-[#FFD447]" />
                    <span>Certificate Holder</span>
                  </dt>
                  <dd className="font-['Space_Grotesk'] text-sm font-semibold text-[#F5F5F7] sm:text-base">
                    {INTERNSHIP.certificateHolder}
                  </dd>
                </div>
              </dl>

              <div className="mt-7">
                <button
                  type="button"
                  onClick={() => onViewCertificate(internshipCert)}
                  className="inline-flex items-center justify-center gap-2.5 bg-[#F5F5F7] px-6 py-3 text-sm font-semibold text-[#050505] transition-colors duration-200 hover:bg-[#438DFF] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#438DFF]"
                >
                  <Eye className="h-4 w-4" />
                  <span>View Certificate</span>
                </button>
              </div>
            </div>

            {/* Right: Document Dossier Trigger (No Download Button) */}
            <div className="lg:col-span-5">
              <button
                type="button"
                onClick={() => onViewCertificate(internshipCert)}
                className="group relative block w-full border border-white/[0.12] bg-[#0D0D0D] p-6 text-left transition-[transform,border-color,background-color] duration-250 ease-out hover:-translate-y-0.5 hover:border-[#438DFF]/65 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#438DFF]"
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="flex h-11 w-11 items-center justify-center border border-white/[0.14] bg-[#050505] text-[#438DFF]">
                    <FileBadge2 className="h-5 w-5" />
                  </div>
                  <span className="border border-white/[0.1] bg-[#050505] px-2.5 py-1 font-mono-tech text-[10px] font-medium text-[#9CA3AF] uppercase">
                    Original PDF
                  </span>
                </div>

                <div className="mt-6">
                  <p className="font-mono-tech text-xs font-semibold tracking-wider text-[#39D98A] uppercase">
                    {INTERNSHIP.organization}
                  </p>
                  <h4 className="mt-1.5 font-['Space_Grotesk'] text-lg font-bold text-[#F5F5F7]">
                    {INTERNSHIP.title}
                  </h4>
                  <p className="mt-2 text-xs text-[#9CA3AF]">
                    Issued to {INTERNSHIP.certificateHolder} · Completed{' '}
                    {INTERNSHIP.completionDate}
                  </p>
                </div>

                <div className="mt-6 flex items-center justify-between border-t border-white/[0.08] pt-4 font-mono-tech text-xs font-medium text-[#D1D5DB]">
                  <span>View Certificate PDF</span>
                  <Eye className="h-4 w-4 text-[#438DFF] transition-transform duration-200 group-hover:scale-110" />
                </div>
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
