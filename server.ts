import 'dotenv/config';
import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import express from 'express';
import {
  validateContactPayload,
  validateNewsletterPayload,
  validateOrderPayload,
  validateCareerPayload,
  sanitizeHttpUrl,
} from './server/validation.ts';
import {
  isJooprCrmConfigured,
  sendLeadToJooprCrm,
  type JooprCrmLeadPayload,
} from './server/crmService.ts';
import { createRateLimiter } from './server/rateLimit.ts';
import {
  OFFICIAL_EMAIL,
  buildContactNotificationEmail,
  buildContactConfirmationEmail,
  buildNewsletterNotificationEmail,
  buildNewsletterWelcomeEmail,
  buildOrderNotificationEmail,
  buildOrderConfirmationEmail,
  buildCareerNotificationEmail,
  buildCareerConfirmationEmail,
} from './server/emailTemplates.ts';
import {
  EmailDeliveryError,
  EmailProviderNotConfiguredError,
  dispatchCommunicationPair,
  getEmailProviderStatus,
} from './server/emailService.ts';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const processedOrders = new Set<string>();

function createReferenceId(prefix: string): string {
  const shortHex = crypto.randomBytes(3).toString('hex').toUpperCase();
  const datePart = new Date().toISOString().slice(0, 10).replace(/-/g, '');
  return `${prefix}-${datePart}-${shortHex}`;
}

function handleEmailRouteError(res: express.Response, err: unknown) {
  res.setHeader('Cache-Control', 'no-store');

  if (err instanceof EmailProviderNotConfiguredError) {
    res.status(424).json({
      ok: false,
      code: err.code,
      error: `Email delivery is not activated yet because no server email provider credentials are configured. Please email ${OFFICIAL_EMAIL} directly.`,
    });
    return;
  }

  if (err instanceof EmailDeliveryError) {
    console.error('[JOOPMAN Email Delivery Error]', err.message);
    res.status(424).json({
      ok: false,
      code: err.code,
      error: `The email provider could not accept your message right now. Please try again shortly or email ${OFFICIAL_EMAIL} directly.`,
    });
    return;
  }

  const message = err instanceof Error ? err.message : 'Unexpected server error';
  console.error('[JOOPMAN Server Error]', message);
  res.status(500).json({
    ok: false,
    error: `Unable to send your message right now. Please try again shortly or email ${OFFICIAL_EMAIL} directly.`,
  });
}

export async function createApp() {
  const app = express();
  app.set('trust proxy', 1);
  app.use(express.json({ limit: '32kb' }));

  const contactRateLimiter = createRateLimiter({
    windowMs: 15 * 60 * 1000,
    maxRequests: 5,
    keyPrefix: 'contact',
  });

  const newsletterRateLimiter = createRateLimiter({
    windowMs: 15 * 60 * 1000,
    maxRequests: 5,
    keyPrefix: 'newsletter',
  });

  const orderRateLimiter = createRateLimiter({
    windowMs: 15 * 60 * 1000,
    maxRequests: 8,
    keyPrefix: 'order',
  });

  const careersRateLimiter = createRateLimiter({
    windowMs: 15 * 60 * 1000,
    maxRequests: 5,
    keyPrefix: 'careers',
  });

  // Non-sensitive configuration status endpoint (exposes zero secrets)
  app.get('/api/email/status', (_req, res) => {
    res.json({
      ok: true,
      ...getEmailProviderStatus(),
    });
  });

  // 1. Contact Form -> Internal notification to contact@joopman.co (Reply-To visitor) + Confirmation to visitor (Reply-To contact@joopman.co) + JOOPR CRM lead
  app.post('/api/contact', contactRateLimiter, async (req, res) => {
    const body = (req.body || {}) as Record<string, unknown>;
    const validated = validateContactPayload(body);
    if (!validated.ok) {
      res.status(400).json({ ok: false, error: validated.error });
      return;
    }

    const referenceId = createReferenceId('JPM-INQ');
    const pageUrl = sanitizeHttpUrl(body.pageUrl) || sanitizeHttpUrl(req.get('referer')) || '';

    const crmLeadPayload: JooprCrmLeadPayload = {
      name: validated.data.fullName,
      email: validated.data.email,
      company: validated.data.organization,
      message: validated.data.message,
      product: validated.data.subject,
      location: validated.data.region,
      source: 'joopman.co website',
      page: pageUrl,
    };

    const emailPromise = dispatchCommunicationPair({
      internalMessage: buildContactNotificationEmail(validated.data, referenceId),
      customerMessage: buildContactConfirmationEmail(validated.data, referenceId),
    });

    if (!isJooprCrmConfigured()) {
      try {
        const result = await emailPromise;
        res.status(200).json({
          ok: true,
          referenceId,
          recipient: OFFICIAL_EMAIL,
          provider: result.internalDelivery.provider,
          internalMessageId: result.internalDelivery.messageId,
          customerMessageId: result.customerDelivery?.messageId || null,
          message: `Thank you, ${validated.data.fullName}. Your enquiry (${referenceId}) has been sent to ${OFFICIAL_EMAIL}, and a confirmation email has been sent to ${validated.data.email}.`,
        });
      } catch (err) {
        handleEmailRouteError(res, err);
      }
      return;
    }

    const [emailOutcome, crmOutcome] = await Promise.allSettled([
      emailPromise,
      sendLeadToJooprCrm(crmLeadPayload),
    ]);

    const emailSucceeded = emailOutcome.status === 'fulfilled';
    const crmSucceeded = crmOutcome.status === 'fulfilled' && crmOutcome.value.status === 'sent';

    if (!crmSucceeded && crmOutcome.status === 'rejected') {
      const crmErrMsg =
        crmOutcome.reason instanceof Error ? crmOutcome.reason.message : 'Unknown CRM error';
      console.error(`[JOOPMAN CRM Lead Error] (${referenceId})`, crmErrMsg);
    }

    if (!emailSucceeded) {
      const emailErrMsg =
        emailOutcome.reason instanceof Error ? emailOutcome.reason.message : 'Unknown email error';
      console.error(`[JOOPMAN Contact Email Error] (${referenceId})`, emailErrMsg);
    }

    if (emailSucceeded) {
      const result = emailOutcome.value;
      res.status(200).json({
        ok: true,
        referenceId,
        recipient: OFFICIAL_EMAIL,
        provider: result.internalDelivery.provider,
        internalMessageId: result.internalDelivery.messageId,
        customerMessageId: result.customerDelivery?.messageId || null,
        message: `Thank you, ${validated.data.fullName}. Your enquiry (${referenceId}) has been sent to ${OFFICIAL_EMAIL}, and a confirmation email has been sent to ${validated.data.email}.`,
      });
      return;
    }

    if (crmSucceeded) {
      res.status(200).json({
        ok: true,
        referenceId,
        recipient: OFFICIAL_EMAIL,
        provider: 'crm',
        internalMessageId: null,
        customerMessageId: null,
        message: `Thank you, ${validated.data.fullName}. Your enquiry (${referenceId}) has been received by our team.`,
      });
      return;
    }

    handleEmailRouteError(res, emailOutcome.reason);
  });

  // 2. Newsletter Subscription -> Internal notification to contact@joopman.co + Welcome email to subscriber
  app.post('/api/newsletter', newsletterRateLimiter, async (req, res) => {
    const validated = validateNewsletterPayload(req.body || {});
    if (!validated.ok) {
      res.status(400).json({ ok: false, error: validated.error });
      return;
    }

    try {
      const result = await dispatchCommunicationPair({
        internalMessage: buildNewsletterNotificationEmail(validated.data),
        customerMessage: buildNewsletterWelcomeEmail(validated.data),
      });

      res.status(200).json({
        ok: true,
        recipient: OFFICIAL_EMAIL,
        provider: result.internalDelivery.provider,
        internalMessageId: result.internalDelivery.messageId,
        customerMessageId: result.customerDelivery?.messageId || null,
        message: `Thank you for subscribing. A welcome email has been sent to ${validated.data.email} from ${OFFICIAL_EMAIL}.`,
      });
    } catch (err) {
      handleEmailRouteError(res, err);
    }
  });

  // 3. Product Order / Preorder -> Internal notification to contact@joopman.co + Customer confirmation (if email provided)
  app.post('/api/submit-order', orderRateLimiter, async (req, res) => {
    const validated = validateOrderPayload(req.body || {});
    if (!validated.ok) {
      res.status(400).json({ ok: false, error: validated.error });
      return;
    }

    if (processedOrders.has(validated.data.orderNumber)) {
      res.status(409).json({ ok: false, error: 'Duplicate order submission detected.' });
      return;
    }

    try {
      const result = await dispatchCommunicationPair({
        internalMessage: buildOrderNotificationEmail(validated.data),
        customerMessage: buildOrderConfirmationEmail(validated.data),
      });

      // Only mark order number as processed after provider acceptance
      processedOrders.add(validated.data.orderNumber);

      res.status(200).json({
        ok: true,
        orderNumber: validated.data.orderNumber,
        recipient: OFFICIAL_EMAIL,
        provider: result.internalDelivery.provider,
        internalMessageId: result.internalDelivery.messageId,
        customerMessageId: result.customerDelivery?.messageId || null,
        message: validated.data.email
          ? `Order request #${validated.data.orderNumber} has been sent to ${OFFICIAL_EMAIL}, and a confirmation email has been sent to ${validated.data.email}.`
          : `Order request #${validated.data.orderNumber} has been sent to ${OFFICIAL_EMAIL}.`,
      });
    } catch (err) {
      handleEmailRouteError(res, err);
    }
  });

  // 4. Career Application -> Internal notification to contact@joopman.co + Confirmation to applicant
  app.post('/api/careers', careersRateLimiter, async (req, res) => {
    const validated = validateCareerPayload(req.body || {});
    if (!validated.ok) {
      res.status(400).json({ ok: false, error: validated.error });
      return;
    }

    const referenceId = createReferenceId('JPM-APP');
    try {
      const result = await dispatchCommunicationPair({
        internalMessage: buildCareerNotificationEmail(validated.data, referenceId),
        customerMessage: buildCareerConfirmationEmail(validated.data, referenceId),
      });

      res.status(200).json({
        ok: true,
        referenceId,
        recipient: OFFICIAL_EMAIL,
        provider: result.internalDelivery.provider,
        internalMessageId: result.internalDelivery.messageId,
        customerMessageId: result.customerDelivery?.messageId || null,
        message: `Thank you, ${validated.data.fullName}. Your application (${referenceId}) has been sent to ${OFFICIAL_EMAIL}, and a confirmation email has been sent to ${validated.data.email}.`,
      });
    } catch (err) {
      handleEmailRouteError(res, err);
    }
  });

  // Catch-all for unknown /api routes
  app.use('/api', (_req, res) => {
    res.status(404).json({ ok: false, error: 'API endpoint not found.' });
  });

  const isProd = process.env.NODE_ENV === 'production';
  const STATIC_FILE_EXT_RE =
    /\.(?:js|mjs|cjs|css|map|png|jpe?g|gif|webp|avif|svg|ico|woff2?|ttf|eot|otf|json|xml|txt|pdf|mp4|webm|ogg|mp3|wav)$/i;

  if (!isProd) {
    // Vite is loaded only in development so production/serverless bundles never need it.
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);

    app.get(/.*/, async (req, res, next) => {
      if (req.path === '/api' || req.path.startsWith('/api/')) {
        next();
        return;
      }
      if (STATIC_FILE_EXT_RE.test(req.path) || req.path.startsWith('/assets/')) {
        res.status(404).end();
        return;
      }
      try {
        const indexPath = path.resolve(__dirname, 'index.html');
        const rawHtml = fs.readFileSync(indexPath, 'utf-8');
        const html = await vite.transformIndexHtml(req.originalUrl, rawHtml);
        res.status(200).set({ 'Content-Type': 'text/html' }).end(html);
      } catch (err) {
        vite.ssrFixStacktrace(err as Error);
        next(err);
      }
    });
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    // Old address of the CEI division page: permanent redirect to the main address.
    app.get(['/services/construction-engineering-inspection', '/services/construction-engineering-inspection/'], (_req, res) => {
      res.redirect(301, '/businesses/construction-engineering-inspection');
    });
    // Remove trailing slashes so each page has one address (/about/ -> /about).
    app.use((req, res, next) => {
      if (req.path.length > 1 && req.path.endsWith('/') && !req.path.startsWith('/api')) {
        const query = req.originalUrl.slice(req.path.length);
        res.redirect(301, req.path.replace(/\/+$/, '') + query);
        return;
      }
      next();
    });
    // Pre-rendered pages are dist/<path>.html, so /about serves dist/about.html.
    // Checked first because /businesses has both businesses.html and a businesses/ folder.
    app.use((req, res, next) => {
      if ((req.method !== 'GET' && req.method !== 'HEAD') || req.path === '/' || path.extname(req.path)) {
        next();
        return;
      }
      const file = path.join(distDir, `${req.path.replace(/^\/+/, '')}.html`);
      if (!file.startsWith(distDir + path.sep)) {
        next();
        return;
      }
      res.sendFile(file, (err) => {
        if (err) next();
      });
    });
    app.use(express.static(distDir, { index: 'index.html', redirect: false }));

    app.get(/.*/, (req, res, next) => {
      if (req.path === '/api' || req.path.startsWith('/api/')) {
        next();
        return;
      }
      if (STATIC_FILE_EXT_RE.test(req.path) || req.path.startsWith('/assets/')) {
        res.status(404).end();
        return;
      }
      // Unknown address: real 404 status with the pre-rendered "page not found" page.
      res.status(404).sendFile(path.join(distDir, '404.html'));
    });
  }

  return app;
}

const isMainModule =
  process.argv[1] && path.resolve(process.argv[1]) === path.resolve(__filename);

if (isMainModule) {
  const PORT = Number(process.env.PORT || 3000);
  createApp()
    .then((app) => {
      app.listen(PORT, '0.0.0.0', () => {
        const status = getEmailProviderStatus();
        console.log(
          `[JOOPMAN Server] Running on http://0.0.0.0:${PORT} | Official Email: ${status.officialEmail} | Email Provider: ${status.provider}`
        );
      });
    })
    .catch((err) => {
      console.error('[JOOPMAN Server] Fatal startup error:', err);
      process.exit(1);
    });
}
