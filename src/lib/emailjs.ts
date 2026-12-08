import emailjs from '@emailjs/browser';

export interface ContactPayload {
  fullName: string;
  email: string;
  subject: string;
  message: string;
}

export interface EmailJsConfigStatus {
  isConfigured: boolean;
  missingKeys: string[];
}

const getEnvValue = (value: string | undefined): string => {
  if (!value) return '';
  const trimmed = value.trim();
  if (
    trimmed.startsWith('your_') ||
    trimmed === 'undefined' ||
    trimmed === 'null'
  ) {
    return '';
  }
  return trimmed;
};

export function getEmailJsConfigStatus(): EmailJsConfigStatus {
  const serviceId = getEnvValue(import.meta.env.VITE_EMAILJS_SERVICE_ID);
  const templateId = getEnvValue(import.meta.env.VITE_EMAILJS_TEMPLATE_ID);
  const publicKey = getEnvValue(import.meta.env.VITE_EMAILJS_PUBLIC_KEY);

  const missingKeys: string[] = [];
  if (!serviceId) missingKeys.push('VITE_EMAILJS_SERVICE_ID');
  if (!templateId) missingKeys.push('VITE_EMAILJS_TEMPLATE_ID');
  if (!publicKey) missingKeys.push('VITE_EMAILJS_PUBLIC_KEY');

  return {
    isConfigured: missingKeys.length === 0,
    missingKeys,
  };
}

export async function sendContactEmail(payload: ContactPayload): Promise<void> {
  const serviceId = getEnvValue(import.meta.env.VITE_EMAILJS_SERVICE_ID);
  const templateId = getEnvValue(import.meta.env.VITE_EMAILJS_TEMPLATE_ID);
  const publicKey = getEnvValue(import.meta.env.VITE_EMAILJS_PUBLIC_KEY);

  if (!serviceId || !templateId || !publicKey) {
    throw new Error(
      'EmailJS is not configured yet. Please set VITE_EMAILJS_SERVICE_ID, VITE_EMAILJS_TEMPLATE_ID, and VITE_EMAILJS_PUBLIC_KEY in your .env file.'
    );
  }

  const templateParams = {
    from_name: payload.fullName.trim(),
    from_email: payload.email.trim(),
    subject: payload.subject.trim(),
    message: payload.message.trim(),
  };

  const response = await emailjs.send(serviceId, templateId, templateParams, {
    publicKey,
  });

  if (response.status !== 200) {
    throw new Error(`Email service returned unexpected status (${response.status}).`);
  }
}
