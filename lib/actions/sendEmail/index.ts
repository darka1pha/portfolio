'use server';

import { headers } from 'next/headers';
import { Resend } from 'resend';
import { contactFormSchema } from '@/lib/utils/validation';

export interface SendEmailResult {
  ok: boolean;
  id?: string;
  error?: string;
}

const RATE_LIMIT_WINDOW_MS = 15 * 60 * 1000;
const RATE_LIMIT_MAX_REQUESTS = 5;
const rateLimitStore = new Map<string, { count: number; resetAt: number }>();

function checkRateLimit(key: string): boolean {
  const now = Date.now();
  const entry = rateLimitStore.get(key);

  if (!entry || now > entry.resetAt) {
    rateLimitStore.set(key, { count: 1, resetAt: now + RATE_LIMIT_WINDOW_MS });
    return true;
  }

  if (entry.count >= RATE_LIMIT_MAX_REQUESTS) {
    return false;
  }

  entry.count += 1;
  return true;
}

function sanitizeHeaderValue(value: string): string {
  return value.replace(/[\r\n<>"]/g, '').trim() || 'Portfolio Visitor';
}

export default async function sendEmail(
  formData: FormData
): Promise<SendEmailResult> {
  const raw = {
    name: String(formData.get('name') ?? ''),
    email: String(formData.get('email') ?? ''),
    subject: String(formData.get('subject') ?? ''),
    message: String(formData.get('message') ?? ''),
    website: String(formData.get('website') ?? ''),
  };

  // Honeypot trap for bots
  if (raw.website.trim().length > 0) {
    return { ok: true, id: 'accepted' };
  }

  const parsed = contactFormSchema.safeParse(raw);
  if (!parsed.success) {
    const firstError =
      parsed.error.issues[0]?.message ?? 'Please check the form fields.';
    return { ok: false, error: firstError };
  }

  const requestHeaders = await headers();
  const clientIp =
    requestHeaders.get('x-forwarded-for')?.split(',')[0]?.trim() ||
    requestHeaders.get('x-real-ip') ||
    parsed.data.email.toLowerCase();

  if (!checkRateLimit(clientIp)) {
    return {
      ok: false,
      error: 'Too many messages sent recently. Please try again later.',
    };
  }

  const apiKey = process.env.RESEND_API_KEY;
  const emailTo = process.env.EMAIL_TO;

  if (!apiKey || !emailTo) {
    return {
      ok: false,
      error: 'Email service is temporarily unavailable.',
    };
  }

  const resend = new Resend(apiKey);
  const safeName = sanitizeHeaderValue(parsed.data.name);
  const safeSubject = sanitizeHeaderValue(parsed.data.subject);

  try {
    const result = await resend.emails.send({
      from: `${safeName} <mail@darkalpha.ir>`,
      to: [emailTo],
      subject: safeSubject,
      replyTo: parsed.data.email,
      text: parsed.data.message,
    });

    if (result.error) {
      return { ok: false, error: result.error.message };
    }

    return { ok: true, id: result.data?.id };
  } catch {
    return {
      ok: false,
      error: 'Could not dispatch email right now. Please try again.',
    };
  }
}
