export interface JooprCrmLeadPayload {
  name: string;
  email: string;
  company: string;
  message: string;
  product: string;
  location: string;
  source: 'joopman.co website';
  page: string;
}

export type CrmDispatchResult =
  | { status: 'skipped' }
  | { status: 'sent'; httpStatus: number };

const CRM_TIMEOUT_MS = 10_000;

export function isJooprCrmConfigured(): boolean {
  return Boolean(process.env.JOOPR_CRM_URL?.trim() && process.env.JOOPR_CRM_API_KEY?.trim());
}

export async function sendLeadToJooprCrm(
  payload: JooprCrmLeadPayload
): Promise<CrmDispatchResult> {
  const rawUrl = process.env.JOOPR_CRM_URL?.trim();
  const apiKey = process.env.JOOPR_CRM_API_KEY?.trim();

  if (!rawUrl || !apiKey) {
    return { status: 'skipped' };
  }

  let parsedUrl: URL;
  try {
    parsedUrl = new URL(rawUrl);
  } catch {
    throw new Error('JOOPR_CRM_URL is not a valid URL.');
  }

  if (parsedUrl.protocol !== 'http:' && parsedUrl.protocol !== 'https:') {
    throw new Error('JOOPR_CRM_URL must use http:// or https://.');
  }

  const controller = new AbortController();
  const timeoutId = setTimeout(() => {
    controller.abort();
  }, CRM_TIMEOUT_MS);

  try {
    const response = await fetch(parsedUrl.toString(), {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify(payload),
      signal: controller.signal,
    });

    if (!response.ok) {
      throw new Error(`JOOPR CRM responded with HTTP ${response.status}`);
    }

    return { status: 'sent', httpStatus: response.status };
  } catch (err) {
    if (err instanceof Error && err.name === 'AbortError') {
      throw new Error(`JOOPR CRM request timed out after ${CRM_TIMEOUT_MS / 1000} seconds.`);
    }
    throw err;
  } finally {
    clearTimeout(timeoutId);
  }
}
