import { escapeHtml } from './validation.ts';
import type { ContactPayload, NewsletterPayload, OrderPayload, CareerPayload } from './validation.ts';

export const OFFICIAL_EMAIL = 'contact@joopman.co';
export const OFFICIAL_FROM = 'JOOPMAN <contact@joopman.co>';

export interface OutboundEmail {
  from: string;
  to: string;
  replyTo: string;
  subject: string;
  text: string;
  html: string;
}

function wrapHtmlLayout(kicker: string, title: string, bodyHtml: string): string {
  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${escapeHtml(title)}</title>
</head>
<body style="margin:0;padding:0;background-color:#F6F6F4;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,'Helvetica Neue',Arial,sans-serif;color:#111111;">
  <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="background-color:#F6F6F4;padding:32px 16px;">
    <tr>
      <td align="center">
        <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="max-width:620px;background-color:#FFFFFF;border:1px solid #E5E5E2;">
          <tr>
            <td style="background-color:#0B0B0C;padding:24px 32px;border-bottom:3px solid #FFC400;">
              <div style="font-size:18px;font-weight:700;letter-spacing:0.22em;color:#FFFFFF;">JOOPMAN</div>
              <div style="margin-top:6px;font-size:11px;font-weight:600;letter-spacing:0.16em;color:#FFC400;text-transform:uppercase;">${escapeHtml(kicker)}</div>
            </td>
          </tr>
          <tr>
            <td style="padding:32px;">
              <h1 style="margin:0 0 18px 0;font-size:22px;line-height:1.3;font-weight:600;color:#0B0B0C;">${escapeHtml(title)}</h1>
              ${bodyHtml}
            </td>
          </tr>
          <tr>
            <td style="background-color:#F6F6F4;padding:20px 32px;border-top:1px solid #E5E5E2;font-size:12px;line-height:1.6;color:#5C5C60;">
              <div style="font-weight:600;color:#0B0B0C;">JOOPMAN</div>
              <div>Official Communications: <a href="mailto:${OFFICIAL_EMAIL}" style="color:#0B0B0C;text-decoration:underline;">${OFFICIAL_EMAIL}</a></div>
              <div style="margin-top:4px;">United States, Nigeria &amp; South Africa Operations</div>
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</body>
</html>`;
}

function renderDetailTable(rows: Array<[string, string]>): string {
  const items = rows
    .map(
      ([label, value]) => `<tr>
        <td style="padding:8px 12px;border-bottom:1px solid #E5E5E2;font-size:12px;font-weight:600;color:#5C5C60;text-transform:uppercase;letter-spacing:0.06em;width:36%;vertical-align:top;">${escapeHtml(label)}</td>
        <td style="padding:8px 12px;border-bottom:1px solid #E5E5E2;font-size:14px;color:#0B0B0C;vertical-align:top;">${escapeHtml(value)}</td>
      </tr>`
    )
    .join('');

  return `<table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="margin:18px 0;border-top:1px solid #E5E5E2;border-collapse:collapse;">${items}</table>`;
}

/* -------------------------------------------------------------------------- */
/* 1. CONTACT FORM EMAILS                                                     */
/* -------------------------------------------------------------------------- */

export function buildContactNotificationEmail(data: ContactPayload, referenceId: string): OutboundEmail {
  const subject = `[JOOPMAN Enquiry ${referenceId}] ${data.subject}`;
  const textLines = [
    `New Website Enquiry — Ref: ${referenceId}`,
    '',
    `Full Name: ${data.fullName}`,
    `Email: ${data.email}`,
    `Organization: ${data.organization || 'Not provided'}`,
    `Region: ${data.region}`,
  ];
  if (data.enquiryType) {
    textLines.push(`Enquiry Type: ${data.enquiryType}`);
  }
  textLines.push(
    `Subject: ${data.subject}`,
    `Privacy Consent Confirmed: Yes`,
    '',
    'Message:',
    data.message,
    '',
    'Reply directly to this email to respond to the visitor.'
  );
  const text = textLines.join('\n');

  const detailRows: Array<[string, string]> = [
    ['Reference', referenceId],
    ['Full Name', data.fullName],
    ['Visitor Email', data.email],
    ['Organization', data.organization || 'Not provided'],
    ['Region', data.region],
  ];
  if (data.enquiryType) {
    detailRows.push(['Enquiry Type', data.enquiryType]);
  }
  detailRows.push(['Subject', data.subject], ['Privacy Consent', 'Confirmed']);

  const bodyHtml = `
    <p style="margin:0 0 12px 0;font-size:14px;line-height:1.6;color:#3A3A3E;">
      A new enquiry has been submitted through the JOOPMAN website. Reply directly to this email to respond to the visitor.
    </p>
    ${renderDetailTable(detailRows)}
    <div style="margin-top:20px;padding:16px;background-color:#F6F6F4;border-left:3px solid #FFC400;">
      <div style="font-size:11px;font-weight:600;letter-spacing:0.12em;color:#5C5C60;text-transform:uppercase;margin-bottom:8px;">Message</div>
      <div style="font-size:14px;line-height:1.65;color:#111111;white-space:pre-wrap;">${escapeHtml(data.message)}</div>
    </div>
  `;

  return {
    from: OFFICIAL_FROM,
    to: OFFICIAL_EMAIL,
    replyTo: data.email,
    subject,
    text,
    html: wrapHtmlLayout('INTERNAL ENQUIRY NOTIFICATION', data.subject, bodyHtml),
  };
}

export function buildContactConfirmationEmail(data: ContactPayload, referenceId: string): OutboundEmail {
  const subject = `We received your enquiry (${referenceId}) — JOOPMAN`;
  const textLines = [
    `Dear ${data.fullName},`,
    '',
    `Thank you for contacting JOOPMAN. We have received your enquiry and logged it under reference ${referenceId}.`,
    '',
    `Region: ${data.region}`,
  ];
  if (data.enquiryType) {
    textLines.push(`Enquiry Type: ${data.enquiryType}`);
  }
  textLines.push(
    `Subject: ${data.subject}`,
    '',
    'A member of our team will review your message and respond promptly.',
    `If you need to add further details, simply reply to this email or write to ${OFFICIAL_EMAIL}.`,
    '',
    'Best regards,',
    'JOOPMAN',
    OFFICIAL_EMAIL
  );
  const text = textLines.join('\n');

  const confirmationRows: Array<[string, string]> = [
    ['Reference', referenceId],
    ['Region', data.region],
  ];
  if (data.enquiryType) {
    confirmationRows.push(['Enquiry Type', data.enquiryType]);
  }
  confirmationRows.push(['Subject', data.subject]);

  const bodyHtml = `
    <p style="margin:0 0 14px 0;font-size:15px;line-height:1.65;color:#3A3A3E;">
      Dear ${escapeHtml(data.fullName)},
    </p>
    <p style="margin:0 0 14px 0;font-size:14px;line-height:1.65;color:#3A3A3E;">
      Thank you for contacting JOOPMAN. We have received your enquiry and routed it to our team for review.
    </p>
    ${renderDetailTable(confirmationRows)}
    <p style="margin:16px 0 0 0;font-size:14px;line-height:1.65;color:#3A3A3E;">
      A JOOPMAN representative will reply promptly. If you wish to share additional documentation or context, simply reply to this email or contact <a href="mailto:${OFFICIAL_EMAIL}" style="color:#0B0B0C;text-decoration:underline;">${OFFICIAL_EMAIL}</a>.
    </p>
  `;

  return {
    from: OFFICIAL_FROM,
    to: data.email,
    replyTo: OFFICIAL_EMAIL,
    subject,
    text,
    html: wrapHtmlLayout('ENQUIRY CONFIRMATION', 'Thank You for Contacting JOOPMAN', bodyHtml),
  };
}

/* -------------------------------------------------------------------------- */
/* 2. NEWSLETTER SUBSCRIPTION EMAILS                                          */
/* -------------------------------------------------------------------------- */

export function buildNewsletterNotificationEmail(data: NewsletterPayload): OutboundEmail {
  const subject = `[JOOPMAN Newsletter] New Subscriber — ${data.email}`;
  const text = [
    'New JOOPMAN Newsletter Subscription',
    '',
    `Email: ${data.email}`,
    `First Name: ${data.firstName || 'Not provided'}`,
    `Consent Confirmed: Yes`,
    `Timestamp: ${new Date().toISOString()}`,
  ].join('\n');

  const bodyHtml = `
    <p style="margin:0 0 12px 0;font-size:14px;line-height:1.6;color:#3A3A3E;">
      A visitor has subscribed to JOOPMAN corporate updates and project dispatches.
    </p>
    ${renderDetailTable([
      ['Subscriber Email', data.email],
      ['First Name', data.firstName || 'Not provided'],
      ['Consent Confirmed', 'Yes'],
    ])}
  `;

  return {
    from: OFFICIAL_FROM,
    to: OFFICIAL_EMAIL,
    replyTo: data.email,
    subject,
    text,
    html: wrapHtmlLayout('NEWSLETTER SUBSCRIPTION', 'New Dispatch Subscriber', bodyHtml),
  };
}

export function buildNewsletterWelcomeEmail(data: NewsletterPayload): OutboundEmail {
  const greeting = data.firstName ? `Hello ${data.firstName},` : 'Hello,';
  const subject = 'Welcome to JOOPMAN Updates';
  const text = [
    greeting,
    '',
    'Thank you for subscribing to JOOPMAN Dispatch.',
    'You will receive selected project updates, company news, and market insights from JOOPMAN across the United States, Nigeria and South Africa.',
    '',
    `To reach our team or request to unsubscribe at any time, simply reply to this email or write to ${OFFICIAL_EMAIL}.`,
    '',
    'Best regards,',
    'JOOPMAN',
    OFFICIAL_EMAIL,
  ].join('\n');

  const bodyHtml = `
    <p style="margin:0 0 14px 0;font-size:15px;line-height:1.65;color:#3A3A3E;">${escapeHtml(greeting)}</p>
    <p style="margin:0 0 14px 0;font-size:14px;line-height:1.65;color:#3A3A3E;">
      Thank you for subscribing to JOOPMAN Dispatch. Your email address is now registered to receive selected project milestones, engineering perspectives, and corporate announcements.
    </p>
    <p style="margin:0;font-size:14px;line-height:1.65;color:#3A3A3E;">
      If you have a project enquiry or wish to update your subscription preferences at any time, simply reply to this email or write to <a href="mailto:${OFFICIAL_EMAIL}" style="color:#0B0B0C;text-decoration:underline;">${OFFICIAL_EMAIL}</a>.
    </p>
  `;

  return {
    from: OFFICIAL_FROM,
    to: data.email,
    replyTo: OFFICIAL_EMAIL,
    subject,
    text,
    html: wrapHtmlLayout('JOOPMAN DISPATCH', 'Welcome to JOOPMAN Updates', bodyHtml),
  };
}

/* -------------------------------------------------------------------------- */
/* 3. PRODUCT ORDER / PREORDER EMAILS                                         */
/* -------------------------------------------------------------------------- */

export function buildOrderNotificationEmail(data: OrderPayload): OutboundEmail {
  const kind = data.isPreorder ? 'PREORDER' : 'ORDER';
  const productLabel = data.size ? `${data.product} (${data.size})` : data.product;
  const subject = `[JOOPMAN ${kind} REQUEST] #${data.orderNumber} — ${productLabel}`;

  const text = [
    `New JOOPMAN Building Products ${kind} Request`,
    '',
    `Order Number: ${data.orderNumber}`,
    `Product: ${productLabel}`,
    `Quantity: ${data.quantity.toLocaleString()} units`,
    `Customer Name: ${data.fullName}`,
    `Phone: ${data.phone}`,
    `Email: ${data.email || 'Not provided'}`,
    `Submitted At: ${data.submittedAt}`,
  ].join('\n');

  const bodyHtml = `
    <p style="margin:0 0 12px 0;font-size:14px;line-height:1.6;color:#3A3A3E;">
      A new building products ${data.isPreorder ? 'preorder' : 'order'} request has been submitted on the JOOPMAN website.
    </p>
    ${renderDetailTable([
      ['Order Number', data.orderNumber],
      ['Request Type', data.isPreorder ? 'Preorder Request' : 'Order Request'],
      ['Product', productLabel],
      ['Quantity', `${data.quantity.toLocaleString()} units`],
      ['Customer Name', data.fullName],
      ['Phone', data.phone],
      ['Email', data.email || 'Not provided'],
      ['Submitted At', data.submittedAt],
    ])}
  `;

  return {
    from: OFFICIAL_FROM,
    to: OFFICIAL_EMAIL,
    replyTo: data.email || OFFICIAL_EMAIL,
    subject,
    text,
    html: wrapHtmlLayout(`PRODUCTS ${kind} REQUEST`, `Order #${data.orderNumber}`, bodyHtml),
  };
}

export function buildOrderConfirmationEmail(data: OrderPayload): OutboundEmail | null {
  if (!data.email) return null;

  const kindLabel = data.isPreorder ? 'Preorder Request' : 'Order Request';
  const productLabel = data.size ? `${data.product} (${data.size})` : data.product;
  const subject = `JOOPMAN ${kindLabel} Received — #${data.orderNumber}`;

  const text = [
    `Dear ${data.fullName},`,
    '',
    `Thank you for your JOOPMAN Building Products ${kindLabel.toLowerCase()}.`,
    '',
    `Order Number: ${data.orderNumber}`,
    `Product: ${productLabel}`,
    `Quantity: ${data.quantity.toLocaleString()} units`,
    `Contact Phone: ${data.phone}`,
    '',
    'A JOOPMAN representative will contact you to confirm availability, pricing, payment, and delivery scheduling.',
    `For immediate assistance, reply to this email or contact ${OFFICIAL_EMAIL}.`,
    '',
    'Best regards,',
    'JOOPMAN',
    OFFICIAL_EMAIL,
  ].join('\n');

  const bodyHtml = `
    <p style="margin:0 0 14px 0;font-size:15px;line-height:1.65;color:#3A3A3E;">
      Dear ${escapeHtml(data.fullName)},
    </p>
    <p style="margin:0 0 14px 0;font-size:14px;line-height:1.65;color:#3A3A3E;">
      We have received your JOOPMAN Building Products ${escapeHtml(kindLabel.toLowerCase())}. A representative will contact you to confirm availability, pricing, payment, and delivery scheduling.
    </p>
    ${renderDetailTable([
      ['Order Number', data.orderNumber],
      ['Request Type', kindLabel],
      ['Product', productLabel],
      ['Quantity', `${data.quantity.toLocaleString()} units`],
      ['Phone', data.phone],
    ])}
    <p style="margin:16px 0 0 0;font-size:14px;line-height:1.65;color:#3A3A3E;">
      If you need to update your request, simply reply to this email or contact <a href="mailto:${OFFICIAL_EMAIL}" style="color:#0B0B0C;text-decoration:underline;">${OFFICIAL_EMAIL}</a>.
    </p>
  `;

  return {
    from: OFFICIAL_FROM,
    to: data.email,
    replyTo: OFFICIAL_EMAIL,
    subject,
    text,
    html: wrapHtmlLayout('ORDER CONFIRMATION', `${kindLabel} #${data.orderNumber}`, bodyHtml),
  };
}

/* -------------------------------------------------------------------------- */
/* 4. CAREER APPLICATION EMAILS                                               */
/* -------------------------------------------------------------------------- */

export function buildCareerNotificationEmail(data: CareerPayload, referenceId: string): OutboundEmail {
  const subject = `[JOOPMAN Careers ${referenceId}] ${data.positionTitle} — ${data.fullName}`;
  const text = [
    `New Career Submission — Ref: ${referenceId}`,
    '',
    `Position: ${data.positionTitle}`,
    `Full Name: ${data.fullName}`,
    `Email: ${data.email}`,
    `Location: ${data.location || 'Not provided'}`,
    `Portfolio / LinkedIn: ${data.portfolioOrLinkedin || 'Not provided'}`,
    '',
    'Cover Note:',
    data.coverNote,
  ].join('\n');

  const bodyHtml = `
    <p style="margin:0 0 12px 0;font-size:14px;line-height:1.6;color:#3A3A3E;">
      A new career application has been submitted via the JOOPMAN website. Reply directly to this email to respond to the candidate.
    </p>
    ${renderDetailTable([
      ['Reference', referenceId],
      ['Position', data.positionTitle],
      ['Applicant Name', data.fullName],
      ['Applicant Email', data.email],
      ['Location', data.location || 'Not provided'],
      ['Portfolio / LinkedIn', data.portfolioOrLinkedin || 'Not provided'],
    ])}
    <div style="margin-top:20px;padding:16px;background-color:#F6F6F4;border-left:3px solid #FFC400;">
      <div style="font-size:11px;font-weight:600;letter-spacing:0.12em;color:#5C5C60;text-transform:uppercase;margin-bottom:8px;">Cover Note</div>
      <div style="font-size:14px;line-height:1.65;color:#111111;white-space:pre-wrap;">${escapeHtml(data.coverNote)}</div>
    </div>
  `;

  return {
    from: OFFICIAL_FROM,
    to: OFFICIAL_EMAIL,
    replyTo: data.email,
    subject,
    text,
    html: wrapHtmlLayout('CAREERS NOTIFICATION', data.positionTitle, bodyHtml),
  };
}

export function buildCareerConfirmationEmail(data: CareerPayload, referenceId: string): OutboundEmail {
  const subject = `Application Received (${referenceId}) — JOOPMAN Careers`;
  const text = [
    `Dear ${data.fullName},`,
    '',
    `Thank you for applying for "${data.positionTitle}" with JOOPMAN. Your application has been received under reference ${referenceId}.`,
    '',
    'Our hiring team will review your qualifications and reach out if your profile aligns with current openings.',
    `If you have questions, reply to this email or write to ${OFFICIAL_EMAIL}.`,
    '',
    'Best regards,',
    'JOOPMAN Careers',
    OFFICIAL_EMAIL,
  ].join('\n');

  const bodyHtml = `
    <p style="margin:0 0 14px 0;font-size:15px;line-height:1.65;color:#3A3A3E;">
      Dear ${escapeHtml(data.fullName)},
    </p>
    <p style="margin:0 0 14px 0;font-size:14px;line-height:1.65;color:#3A3A3E;">
      Thank you for submitting your application to JOOPMAN. We have recorded your submission and forwarded it to our team for review.
    </p>
    ${renderDetailTable([
      ['Reference', referenceId],
      ['Position', data.positionTitle],
    ])}
    <p style="margin:16px 0 0 0;font-size:14px;line-height:1.65;color:#3A3A3E;">
      Should you wish to share additional materials, reply directly to this email or reach us at <a href="mailto:${OFFICIAL_EMAIL}" style="color:#0B0B0C;text-decoration:underline;">${OFFICIAL_EMAIL}</a>.
    </p>
  `;

  return {
    from: OFFICIAL_FROM,
    to: data.email,
    replyTo: OFFICIAL_EMAIL,
    subject,
    text,
    html: wrapHtmlLayout('APPLICATION CONFIRMATION', 'Application Received', bodyHtml),
  };
}
