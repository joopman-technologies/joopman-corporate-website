const EMAIL_REGEX = /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)+$/;
const CONTROL_CHAR_REGEX = /[\r\n\0\x01-\x08\x0b\x0c\x0e-\x1f\x7f]/;

export interface ValidationResult<T> {
  ok: true;
  data: T;
}

export interface ValidationError {
  ok: false;
  error: string;
}

export type ValidationOutcome<T> = ValidationResult<T> | ValidationError;

export function escapeHtml(input: string): string {
  return input
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

export function validateEmail(raw: unknown): ValidationOutcome<string> {
  if (typeof raw !== 'string') {
    return { ok: false, error: 'Please enter a valid email address.' };
  }
  const trimmed = raw.trim().toLowerCase();
  if (!trimmed || trimmed.length > 254) {
    return { ok: false, error: 'Please enter a valid email address.' };
  }
  if (CONTROL_CHAR_REGEX.test(trimmed) || /[<>,"';\s]/.test(trimmed)) {
    return { ok: false, error: 'Email address contains invalid characters.' };
  }
  if (!EMAIL_REGEX.test(trimmed)) {
    return { ok: false, error: 'Please enter a valid email address.' };
  }
  return { ok: true, data: trimmed };
}

export function cleanText(
  raw: unknown,
  fieldLabel: string,
  options: { required?: boolean; minLength?: number; maxLength?: number; multiline?: boolean } = {}
): ValidationOutcome<string> {
  const { required = false, minLength = 0, maxLength = 500, multiline = false } = options;

  if (raw === undefined || raw === null || raw === '') {
    if (required) {
      return { ok: false, error: `${fieldLabel} is required.` };
    }
    return { ok: true, data: '' };
  }

  if (typeof raw !== 'string') {
    return { ok: false, error: `${fieldLabel} must be valid text.` };
  }

  const normalized = multiline
    ? raw.replace(/\r\n/g, '\n').replace(/[\0\x01-\x08\x0b\x0c\x0e-\x1f\x7f]/g, '').trim()
    : raw.replace(/[\r\n\0\x01-\x08\x0b\x0c\x0e-\x1f\x7f]+/g, ' ').trim();

  if (required && !normalized) {
    return { ok: false, error: `${fieldLabel} is required.` };
  }
  if (normalized.length < minLength) {
    return {
      ok: false,
      error: `${fieldLabel} must be at least ${minLength} characters.`,
    };
  }
  if (normalized.length > maxLength) {
    return {
      ok: false,
      error: `${fieldLabel} must be ${maxLength} characters or fewer.`,
    };
  }
  return { ok: true, data: normalized };
}

export function validateOptionalUrl(raw: unknown, fieldLabel: string): ValidationOutcome<string> {
  const textRes = cleanText(raw, fieldLabel, { required: false, maxLength: 500 });
  if (!textRes.ok) return textRes;
  if (!textRes.data) return { ok: true, data: '' };

  try {
    const parsed = new URL(textRes.data);
    if (parsed.protocol !== 'http:' && parsed.protocol !== 'https:') {
      return { ok: false, error: `${fieldLabel} must begin with http:// or https://.` };
    }
    return { ok: true, data: parsed.toString() };
  } catch {
    return { ok: false, error: `${fieldLabel} must be a valid http:// or https:// URL.` };
  }
}

export function sanitizeHttpUrl(raw: unknown, maxLength = 500): string {
  if (typeof raw !== 'string') return '';
  const trimmed = raw.replace(/[\r\n\0\x01-\x08\x0b\x0c\x0e-\x1f\x7f]/g, '').trim();
  if (!trimmed || trimmed.length > maxLength) return '';
  try {
    const parsed = new URL(trimmed);
    if (parsed.protocol !== 'http:' && parsed.protocol !== 'https:') return '';
    return parsed.toString();
  } catch {
    return '';
  }
}

export interface ContactPayload {
  fullName: string;
  email: string;
  organization: string;
  region: string;
  enquiryType?: string;
  subject: string;
  message: string;
  consentGiven: boolean;
}

const ALLOWED_REGIONS = new Set(['United States', 'Nigeria', 'South Africa', 'International']);
const ALLOWED_SOUTH_AFRICA_ENQUIRY_TYPES = new Set([
  'Buying property',
  'Selling property',
  'Development sales / off-plan',
  'Investment enquiry',
  'Other',
]);

export function validateContactPayload(body: Record<string, unknown>): ValidationOutcome<ContactPayload> {
  const fullName = cleanText(body.fullName, 'Full Name', { required: true, minLength: 2, maxLength: 120 });
  if (!fullName.ok) return fullName;

  const email = validateEmail(body.email);
  if (!email.ok) return email;

  const organization = cleanText(body.organization, 'Organization', { required: false, maxLength: 160 });
  if (!organization.ok) return organization;

  const regionRaw = cleanText(body.region, 'Project Jurisdiction / Region', { required: true, maxLength: 60 });
  if (!regionRaw.ok || !ALLOWED_REGIONS.has(regionRaw.data)) {
    return { ok: false, error: 'Please select a project jurisdiction / region.' };
  }
  const region = regionRaw.data;

  let enquiryType: string | undefined;
  if (region === 'South Africa' && body.enquiryType !== undefined && body.enquiryType !== null && body.enquiryType !== '') {
    const enquiryTypeRaw = cleanText(body.enquiryType, 'Enquiry type', { required: false, maxLength: 60 });
    if (!enquiryTypeRaw.ok || !ALLOWED_SOUTH_AFRICA_ENQUIRY_TYPES.has(enquiryTypeRaw.data)) {
      return { ok: false, error: 'Please select a valid South Africa enquiry type.' };
    }
    enquiryType = enquiryTypeRaw.data;
  }

  const subject = cleanText(body.subject, 'Subject', { required: true, minLength: 2, maxLength: 200 });
  if (!subject.ok) return subject;

  const message = cleanText(body.message, 'Message', {
    required: true,
    minLength: 5,
    maxLength: 5000,
    multiline: true,
  });
  if (!message.ok) return message;

  if (body.consentGiven !== true) {
    return {
      ok: false,
      error: 'Please confirm your consent to our Privacy Policy before submitting your enquiry.',
    };
  }

  return {
    ok: true,
    data: {
      fullName: fullName.data,
      email: email.data,
      organization: organization.data,
      region,
      ...(enquiryType ? { enquiryType } : {}),
      subject: subject.data,
      message: message.data,
      consentGiven: true,
    },
  };
}

export interface NewsletterPayload {
  email: string;
  firstName: string;
  consentGiven: boolean;
}

export function validateNewsletterPayload(body: Record<string, unknown>): ValidationOutcome<NewsletterPayload> {
  const email = validateEmail(body.email);
  if (!email.ok) return email;

  const firstName = cleanText(body.firstName, 'First Name', { required: false, maxLength: 80 });
  if (!firstName.ok) return firstName;

  if (body.consentGiven !== true) {
    return {
      ok: false,
      error: 'Please confirm your consent to receive JOOPMAN updates before subscribing.',
    };
  }

  return {
    ok: true,
    data: {
      email: email.data,
      firstName: firstName.data,
      consentGiven: true,
    },
  };
}

export interface OrderPayload {
  orderNumber: string;
  product: string;
  size: string;
  isPreorder: boolean;
  quantity: number;
  fullName: string;
  phone: string;
  email?: string;
  submittedAt: string;
}

export function validateOrderPayload(body: Record<string, unknown>): ValidationOutcome<OrderPayload> {
  const orderNumber = cleanText(body.orderNumber, 'Order Number', { required: true, minLength: 4, maxLength: 60 });
  if (!orderNumber.ok) return orderNumber;

  const product = cleanText(body.product, 'Product', { required: true, minLength: 2, maxLength: 160 });
  if (!product.ok) return product;

  const size = cleanText(body.size, 'Size', { required: false, maxLength: 80 });
  if (!size.ok) return size;

  const fullName = cleanText(body.fullName, 'Full Name', { required: true, minLength: 2, maxLength: 120 });
  if (!fullName.ok) return fullName;

  const phone = cleanText(body.phone, 'Phone Number', { required: true, minLength: 5, maxLength: 40 });
  if (!phone.ok) return phone;

  const rawQty = Number(body.quantity);
  if (!Number.isFinite(rawQty) || !Number.isInteger(rawQty) || rawQty < 1 || rawQty > 1000000) {
    return { ok: false, error: 'Quantity must be a whole number between 1 and 1,000,000.' };
  }

  let email: string | undefined;
  if (body.email !== undefined && body.email !== null && String(body.email).trim() !== '') {
    const emailRes = validateEmail(body.email);
    if (!emailRes.ok) return emailRes;
    email = emailRes.data;
  }

  const submittedAt =
    typeof body.submittedAt === 'string' && !Number.isNaN(Date.parse(body.submittedAt))
      ? body.submittedAt
      : new Date().toISOString();

  return {
    ok: true,
    data: {
      orderNumber: orderNumber.data,
      product: product.data,
      size: size.data,
      isPreorder: Boolean(body.isPreorder),
      quantity: rawQty,
      fullName: fullName.data,
      phone: phone.data,
      email,
      submittedAt,
    },
  };
}

export interface CareerPayload {
  positionSlug: string;
  positionTitle: string;
  fullName: string;
  email: string;
  location: string;
  portfolioOrLinkedin: string;
  coverNote: string;
}

export function validateCareerPayload(body: Record<string, unknown>): ValidationOutcome<CareerPayload> {
  const positionSlug = cleanText(body.positionSlug, 'Position Slug', { required: true, maxLength: 120 });
  if (!positionSlug.ok) return positionSlug;

  const positionTitle = cleanText(body.positionTitle, 'Position Title', { required: true, maxLength: 160 });
  if (!positionTitle.ok) return positionTitle;

  const fullName = cleanText(body.fullName, 'Full Name', { required: true, minLength: 2, maxLength: 120 });
  if (!fullName.ok) return fullName;

  const email = validateEmail(body.email);
  if (!email.ok) return email;

  const location = cleanText(body.location, 'Location', { required: false, maxLength: 120 });
  if (!location.ok) return location;

  const portfolioOrLinkedin = validateOptionalUrl(body.portfolioOrLinkedin, 'Portfolio / LinkedIn URL');
  if (!portfolioOrLinkedin.ok) return portfolioOrLinkedin;

  const coverNote = cleanText(body.coverNote, 'Cover Note', {
    required: true,
    minLength: 5,
    maxLength: 5000,
    multiline: true,
  });
  if (!coverNote.ok) return coverNote;

  return {
    ok: true,
    data: {
      positionSlug: positionSlug.data,
      positionTitle: positionTitle.data,
      fullName: fullName.data,
      email: email.data,
      location: location.data,
      portfolioOrLinkedin: portfolioOrLinkedin.data,
      coverNote: coverNote.data,
    },
  };
}
