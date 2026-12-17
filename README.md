# JOOPMAN Corporate Website

Full-stack React + Express application for JOOPMAN (`joopman.co`).

## Environment Variables

Configure these server-side environment variables in your environment or `.env` file (never prefix secrets with `VITE_`):

- `RESEND_API_KEY` — Resend HTTPS API key for outbound email delivery.
- `SMTP_HOST`, `SMTP_PORT`, `SMTP_SECURE`, `SMTP_USER`, `SMTP_PASS` — SMTP credentials when using an SMTP relay instead of Resend.
- `JOOPR_CRM_URL` — JOOPR CRM lead ingestion endpoint URL (server-side only).
- `JOOPR_CRM_API_KEY` — Bearer token for authenticating requests to `JOOPR_CRM_URL` (server-side only).

If `JOOPR_CRM_URL` or `JOOPR_CRM_API_KEY` is not set, CRM lead forwarding is silently skipped and email-only behaviour is preserved.

## JOOPR CRM Lead Payload

On each valid `POST /api/contact` submission, the Express server sends a `POST` JSON request to `JOOPR_CRM_URL` in parallel with email delivery using `Authorization: Bearer <JOOPR_CRM_API_KEY>` and a 10-second timeout:

```json
{
  "name": "Jane Doe",
  "email": "jane@example.com",
  "company": "Example Developments",
  "message": "Project scope and timeline details.",
  "product": "BIM & Virtual Design and Construction",
  "location": "United States",
  "source": "joopman.co website",
  "page": "https://joopman.co/contact"
}
```

- `product` contains the selected Subject / Project Scope, or the custom text entered when `Other` is selected.
- If either email delivery or the CRM call succeeds, the visitor receives a success response; failures are logged server-side (HTTP status only for CRM errors, without secrets).
