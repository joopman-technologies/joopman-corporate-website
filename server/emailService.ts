import nodemailer from 'nodemailer';
import { OFFICIAL_EMAIL, OFFICIAL_FROM } from './emailTemplates.ts';
import type { OutboundEmail } from './emailTemplates.ts';
import { validateEmail } from './validation.ts';

export type EmailProviderKind = 'resend' | 'smtp' | 'none';

export class EmailProviderNotConfiguredError extends Error {
  readonly code = 'EMAIL_PROVIDER_NOT_CONFIGURED';
  constructor() {
    super(
      `Email delivery is not yet configured on the server. Configure RESEND_API_KEY or SMTP credentials on the server, or email ${OFFICIAL_EMAIL} directly.`
    );
    this.name = 'EmailProviderNotConfiguredError';
  }
}

export class EmailDeliveryError extends Error {
  readonly code = 'EMAIL_DELIVERY_FAILED';
  constructor(message: string) {
    super(message);
    this.name = 'EmailDeliveryError';
  }
}

export interface EmailSendResult {
  provider: Exclude<EmailProviderKind, 'none'>;
  messageId: string;
}

export function getEmailProviderStatus(): {
  configured: boolean;
  provider: EmailProviderKind;
  officialEmail: string;
  sender: string;
} {
  if (process.env.RESEND_API_KEY?.trim()) {
    return {
      configured: true,
      provider: 'resend',
      officialEmail: OFFICIAL_EMAIL,
      sender: OFFICIAL_FROM,
    };
  }
  if (process.env.SMTP_HOST?.trim()) {
    return {
      configured: true,
      provider: 'smtp',
      officialEmail: OFFICIAL_EMAIL,
      sender: OFFICIAL_FROM,
    };
  }
  return {
    configured: false,
    provider: 'none',
    officialEmail: OFFICIAL_EMAIL,
    sender: OFFICIAL_FROM,
  };
}

function assertSafeHeaderAddress(address: string, label: string): string {
  const checked = validateEmail(address);
  if (!checked.ok) {
    throw new EmailDeliveryError(`Invalid ${label} address.`);
  }
  return checked.data;
}

async function sendViaResend(message: OutboundEmail): Promise<EmailSendResult> {
  const apiKey = process.env.RESEND_API_KEY?.trim();
  if (!apiKey) {
    throw new EmailProviderNotConfiguredError();
  }

  const response = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${apiKey}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      from: OFFICIAL_FROM,
      to: [message.to],
      reply_to: message.replyTo,
      subject: message.subject,
      text: message.text,
      html: message.html,
    }),
  });

  const payload = (await response.json().catch(() => ({}))) as { id?: string; message?: string; error?: string };

  if (!response.ok || !payload.id) {
    const providerDetail = payload.message || payload.error || `HTTP ${response.status}`;
    throw new EmailDeliveryError(`Email provider rejected the message: ${providerDetail}`);
  }

  return {
    provider: 'resend',
    messageId: payload.id,
  };
}

async function sendViaSmtp(message: OutboundEmail): Promise<EmailSendResult> {
  const host = process.env.SMTP_HOST?.trim();
  if (!host) {
    throw new EmailProviderNotConfiguredError();
  }

  const port = Number(process.env.SMTP_PORT || 587);
  const secure = process.env.SMTP_SECURE === 'true' || port === 465;
  const user = process.env.SMTP_USER?.trim();
  const pass = process.env.SMTP_PASS?.trim();

  const isLocalHost = host === '127.0.0.1' || host === 'localhost';
  const transport = nodemailer.createTransport({
    host,
    port,
    secure,
    requireTLS: !secure && !isLocalHost,
    ...(user && pass ? { auth: { user, pass } } : {}),
    connectionTimeout: 10_000,
    greetingTimeout: 10_000,
    socketTimeout: 15_000,
  });

  const info = await transport.sendMail({
    from: OFFICIAL_FROM,
    to: message.to,
    replyTo: message.replyTo,
    subject: message.subject,
    text: message.text,
    html: message.html,
  });

  if (!info.accepted || info.accepted.length === 0) {
    throw new EmailDeliveryError('SMTP server did not accept the recipient address.');
  }

  return {
    provider: 'smtp',
    messageId: info.messageId || 'smtp-accepted',
  };
}

export async function sendEmail(message: OutboundEmail): Promise<EmailSendResult> {
  const safeTo = assertSafeHeaderAddress(message.to, 'recipient');
  const safeReplyTo = assertSafeHeaderAddress(message.replyTo, 'Reply-To');

  const sanitizedMessage: OutboundEmail = {
    ...message,
    from: OFFICIAL_FROM,
    to: safeTo,
    replyTo: safeReplyTo,
  };

  const status = getEmailProviderStatus();
  if (!status.configured) {
    throw new EmailProviderNotConfiguredError();
  }

  if (status.provider === 'resend') {
    return sendViaResend(sanitizedMessage);
  }
  return sendViaSmtp(sanitizedMessage);
}

export async function dispatchCommunicationPair(params: {
  internalMessage: OutboundEmail;
  customerMessage?: OutboundEmail | null;
}): Promise<{
  internalDelivery: EmailSendResult;
  customerDelivery: EmailSendResult | null;
}> {
  const internalDelivery = await sendEmail(params.internalMessage);
  let customerDelivery: EmailSendResult | null = null;

  if (params.customerMessage) {
    customerDelivery = await sendEmail(params.customerMessage);
  }

  return {
    internalDelivery,
    customerDelivery,
  };
}
