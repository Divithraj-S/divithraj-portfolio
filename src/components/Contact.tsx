import { useState, type FormEvent } from 'react';
import { motion } from 'framer-motion';
import {
  AlertCircle,
  ArrowUpRight,
  CheckCircle2,
  Github,
  Info,
  Linkedin,
  Loader2,
  Mail,
  MapPin,
  Send,
} from 'lucide-react';
import { CONTACT_CONTENT, SOCIAL_LINKS } from '../data/portfolio';
import { getEmailJsConfigStatus, sendContactEmail } from '../lib/emailjs';
import { CINEMATIC_EASE, VIEWPORT_ONCE } from '../lib/motion';
import { SectionHeading } from './SectionHeading';

interface FormState {
  fullName: string;
  email: string;
  subject: string;
  message: string;
}

interface FormErrors {
  fullName?: string;
  email?: string;
  subject?: string;
  message?: string;
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const INITIAL_FORM: FormState = {
  fullName: '',
  email: '',
  subject: '',
  message: '',
};

export function Contact() {
  const [form, setForm] = useState<FormState>(INITIAL_FORM);
  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitState, setSubmitState] = useState<{
    type: 'idle' | 'success' | 'error';
    message: string;
  }>({ type: 'idle', message: '' });

  const emailJsStatus = getEmailJsConfigStatus();

  const validate = (): FormErrors => {
    const nextErrors: FormErrors = {};
    if (!form.fullName.trim()) {
      nextErrors.fullName = 'Full name is required.';
    } else if (form.fullName.trim().length < 2) {
      nextErrors.fullName = 'Please enter at least 2 characters.';
    }

    if (!form.email.trim()) {
      nextErrors.email = 'Email address is required.';
    } else if (!EMAIL_REGEX.test(form.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }

    if (!form.subject.trim()) {
      nextErrors.subject = 'Subject is required.';
    } else if (form.subject.trim().length < 3) {
      nextErrors.subject = 'Subject should be at least 3 characters.';
    }

    if (!form.message.trim()) {
      nextErrors.message = 'Message is required.';
    } else if (form.message.trim().length < 10) {
      nextErrors.message = 'Please enter a message of at least 10 characters.';
    }

    return nextErrors;
  };

  const handleChange = (field: keyof FormState, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
    if (submitState.type !== 'idle') {
      setSubmitState({ type: 'idle', message: '' });
    }
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (isSubmitting) return;

    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    if (!emailJsStatus.isConfigured) {
      setSubmitState({
        type: 'error',
        message:
          'Contact form email delivery is not configured yet. Add your EmailJS environment variables in .env or reach out directly via email.',
      });
      return;
    }

    setIsSubmitting(true);
    setSubmitState({ type: 'idle', message: '' });

    try {
      await sendContactEmail(form);
      setForm(INITIAL_FORM);
      setErrors({});
      setSubmitState({
        type: 'success',
        message:
          'Your message has been delivered successfully. Thank you for reaching out!',
      });
    } catch (err) {
      const msg =
        err instanceof Error
          ? err.message
          : 'Failed to send message. Please try again or email directly.';
      setSubmitState({
        type: 'error',
        message: msg,
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="relative py-24 sm:py-28 lg:py-32">
      <div className="section-rule absolute inset-x-0 top-0" />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          index="09"
          label="CONTACT"
          title={CONTACT_CONTENT.heading}
          italicWord="GREAT"
          accent="blue"
          description={CONTACT_CONTENT.description}
        />

        <div className="mt-14 grid gap-10 lg:grid-cols-12">
          {/* Left Column: Direct Channels */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={VIEWPORT_ONCE}
            transition={{ duration: 0.58, ease: CINEMATIC_EASE }}
            className="lg:col-span-5"
          >
            <div className="flex h-full flex-col justify-between border border-white/[0.12] bg-[#080808] p-6 sm:p-8">
              <div>
                <h3 className="font-['Space_Grotesk'] text-xl font-bold text-[#F5F5F7]">
                  Direct Channels
                </h3>
                <p className="mt-2 text-sm text-[#9CA3AF]">
                  Reach out directly via email or professional networks.
                </p>

                <div className="mt-7 divide-y divide-white/[0.08] border-y border-white/[0.08]">
                <a
                  href={SOCIAL_LINKS.mailto}
                  className="group flex items-center justify-between gap-3 py-4 transition-colors"
                >
                  <div className="flex min-w-0 items-center gap-3.5">
                    <Mail className="h-4 w-4 shrink-0 text-[#FF4545]" />
                    <div className="min-w-0">
                      <p className="font-mono-tech text-[10px] tracking-wider text-[#9CA3AF] uppercase">
                        Email
                      </p>
                      <p className="truncate text-sm font-semibold text-[#F5F5F7] group-hover:text-[#FF4545]">
                        {SOCIAL_LINKS.email}
                      </p>
                    </div>
                  </div>
                  <ArrowUpRight className="h-4 w-4 shrink-0 text-[#71717A] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#FF4545]" />
                </a>

                <a
                  href={SOCIAL_LINKS.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center justify-between gap-3 py-4 transition-colors"
                >
                  <div className="flex min-w-0 items-center gap-3.5">
                    <Github className="h-4 w-4 shrink-0 text-[#438DFF]" />
                    <div className="min-w-0">
                      <p className="font-mono-tech text-[10px] tracking-wider text-[#9CA3AF] uppercase">
                        GitHub
                      </p>
                      <p className="truncate text-sm font-semibold text-[#F5F5F7] group-hover:text-[#438DFF]">
                        github.com/Divithraj-S
                      </p>
                    </div>
                  </div>
                  <ArrowUpRight className="h-4 w-4 shrink-0 text-[#71717A] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#438DFF]" />
                </a>

                <a
                  href={SOCIAL_LINKS.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center justify-between gap-3 py-4 transition-colors"
                >
                  <div className="flex min-w-0 items-center gap-3.5">
                    <Linkedin className="h-4 w-4 shrink-0 text-[#39D98A]" />
                    <div className="min-w-0">
                      <p className="font-mono-tech text-[10px] tracking-wider text-[#9CA3AF] uppercase">
                        LinkedIn
                      </p>
                      <p className="truncate text-sm font-semibold text-[#F5F5F7] group-hover:text-[#39D98A]">
                        linkedin.com/in/divithraj-s
                      </p>
                    </div>
                  </div>
                  <ArrowUpRight className="h-4 w-4 shrink-0 text-[#71717A] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#39D98A]" />
                </a>

                <div className="flex items-start gap-3.5 py-4">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#FFD447]" />
                  <div className="space-y-2">
                    <div>
                      <p className="font-mono-tech text-[10px] tracking-wider text-[#9CA3AF] uppercase">
                        Current Location
                      </p>
                      <p className="text-sm font-semibold text-[#F5F5F7]">
                        {CONTACT_CONTENT.currentLocation}
                      </p>
                    </div>
                    <div>
                      <p className="font-mono-tech text-[10px] tracking-wider text-[#9CA3AF] uppercase">
                        Native Place
                      </p>
                      <p className="text-sm font-semibold text-[#D1D5DB]">
                        {CONTACT_CONTENT.nativePlace}
                      </p>
                    </div>
                  </div>
                </div>
                </div>
              </div>

              <p className="mt-6 font-mono-tech text-[11px] tracking-wider text-[#71717A] uppercase">
                // Open to Software Development Opportunities
              </p>
            </div>
          </motion.div>

          {/* Right Column: EmailJS Contact Form */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={VIEWPORT_ONCE}
            transition={{ duration: 0.58, delay: 0.06, ease: CINEMATIC_EASE }}
            className="border border-white/[0.12] bg-[#080808] p-6 sm:p-8 lg:col-span-7"
          >
            <div className="border-b border-white/[0.08] pb-4">
              <h3 className="font-['Space_Grotesk'] text-xl font-bold text-[#F5F5F7]">
                Send a Message
              </h3>
            </div>

            {!emailJsStatus.isConfigured && (
              <div className="mt-4 border border-[#438DFF]/25 border-l-2 border-l-[#FFD447] bg-[#0D0D0D] p-4 text-xs leading-relaxed text-[#D1D5DB]">
                <div className="flex items-start gap-2.5">
                  <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#FFD447]" />
                  <div>
                    <p className="font-semibold text-[#F5F5F7]">
                      EmailJS Environment Variables Not Configured
                    </p>
                    <p className="mt-1 text-[#9CA3AF]">
                      Copy <code className="bg-black px-1 py-0.5">.env.example</code> to{' '}
                      <code className="bg-black px-1 py-0.5">.env</code> and set{' '}
                      <code className="bg-black px-1 py-0.5">
                        {emailJsStatus.missingKeys.join(', ')}
                      </code>
                      . Meanwhile, email directly at{' '}
                      <a
                        href={SOCIAL_LINKS.mailto}
                        className="text-[#438DFF] underline underline-offset-2"
                      >
                        {SOCIAL_LINKS.email}
                      </a>
                      .
                    </p>
                  </div>
                </div>
              </div>
            )}

            <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-5">
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-fullName"
                    className="font-mono-tech block text-[11px] font-semibold tracking-wider text-[#D1D5DB] uppercase"
                  >
                    Name <span className="text-[#FF4545]">*</span>
                  </label>
                  <input
                    id="contact-fullName"
                    name="fullName"
                    type="text"
                    autoComplete="name"
                    required
                    value={form.fullName}
                    onChange={(e) => handleChange('fullName', e.target.value)}
                    placeholder="Your full name"
                    aria-invalid={Boolean(errors.fullName)}
                    aria-describedby={errors.fullName ? 'error-fullName' : undefined}
                    className="mt-2 w-full border border-white/[0.12] bg-[#050505] px-4 py-3 text-sm text-[#F5F5F7] placeholder-[#52525B] transition-colors focus:border-[#438DFF] focus:outline-none"
                  />
                  {errors.fullName && (
                    <p id="error-fullName" className="mt-1.5 text-xs text-[#FF4545]">
                      {errors.fullName}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="font-mono-tech block text-[11px] font-semibold tracking-wider text-[#D1D5DB] uppercase"
                  >
                    Email <span className="text-[#FF4545]">*</span>
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    required
                    value={form.email}
                    onChange={(e) => handleChange('email', e.target.value)}
                    placeholder="you@example.com"
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={errors.email ? 'error-email' : undefined}
                    className="mt-2 w-full border border-white/[0.12] bg-[#050505] px-4 py-3 text-sm text-[#F5F5F7] placeholder-[#52525B] transition-colors focus:border-[#438DFF] focus:outline-none"
                  />
                  {errors.email && (
                    <p id="error-email" className="mt-1.5 text-xs text-[#FF4545]">
                      {errors.email}
                    </p>
                  )}
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-subject"
                  className="font-mono-tech block text-[11px] font-semibold tracking-wider text-[#D1D5DB] uppercase"
                >
                  Subject <span className="text-[#FF4545]">*</span>
                </label>
                <input
                  id="contact-subject"
                  name="subject"
                  type="text"
                  required
                  value={form.subject}
                  onChange={(e) => handleChange('subject', e.target.value)}
                  placeholder="Opportunity, collaboration, or inquiry"
                  aria-invalid={Boolean(errors.subject)}
                  aria-describedby={errors.subject ? 'error-subject' : undefined}
                  className="mt-2 w-full border border-white/[0.12] bg-[#050505] px-4 py-3 text-sm text-[#F5F5F7] placeholder-[#52525B] transition-colors focus:border-[#438DFF] focus:outline-none"
                />
                {errors.subject && (
                  <p id="error-subject" className="mt-1.5 text-xs text-[#FF4545]">
                    {errors.subject}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="font-mono-tech block text-[11px] font-semibold tracking-wider text-[#D1D5DB] uppercase"
                >
                  Message <span className="text-[#FF4545]">*</span>
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={5}
                  required
                  value={form.message}
                  onChange={(e) => handleChange('message', e.target.value)}
                  placeholder="Tell me about the role, project, or collaboration..."
                  aria-invalid={Boolean(errors.message)}
                  aria-describedby={errors.message ? 'error-message' : undefined}
                  className="mt-2 w-full resize-y border border-white/[0.12] bg-[#050505] px-4 py-3 text-sm text-[#F5F5F7] placeholder-[#52525B] transition-colors focus:border-[#438DFF] focus:outline-none"
                />
                {errors.message && (
                  <p id="error-message" className="mt-1.5 text-xs text-[#FF4545]">
                    {errors.message}
                  </p>
                )}
              </div>

              {submitState.type !== 'idle' && (
                <div
                  role="status"
                  aria-live="polite"
                  className={`flex items-start gap-2.5 border p-4 text-sm ${
                    submitState.type === 'success'
                      ? 'border-[#39D98A]/40 bg-[#0D0D0D] text-[#39D98A]'
                      : 'border-[#FF4545]/40 bg-[#0D0D0D] text-[#FF4545]'
                  }`}
                >
                  {submitState.type === 'success' ? (
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" />
                  ) : (
                    <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                  )}
                  <span>{submitState.message}</span>
                </div>
              )}

              <button
                type="submit"
                disabled={isSubmitting}
                className="inline-flex w-full items-center justify-center gap-2 bg-[#F5F5F7] px-7 py-3.5 text-sm font-semibold text-[#050505] transition-colors duration-200 hover:bg-[#438DFF] hover:text-white disabled:cursor-not-allowed disabled:opacity-60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#438DFF] sm:w-auto"
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    <span>Sending Message...</span>
                  </>
                ) : (
                  <>
                    <Send className="h-4 w-4" />
                    <span>Send Message</span>
                  </>
                )}
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
