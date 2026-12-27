/**
 * Build-time pre-rendering entry. Not used in the browser.
 * scripts/prerender.mjs loads the server build of this file and renders every public page to HTML.
 */
import { Writable } from 'node:stream';
import { prerenderToNodeStream } from 'react-dom/static';
import App from './App';
import { DEFAULT_CMS_DATA } from './data/defaultCmsData';
import { HIDDEN_PLATFORM_IDS, HIDDEN_PROJECT_SLUGS } from './lib/siteConfig';
import { SeoCollectorContext, organizationSchema, publicRoutes, type SeoCollector } from './lib/seo';
import type { CmsData } from './types/cms';

/** The same content the public site shows (hidden projects and platforms removed). */
function publicCmsData(): CmsData {
  const cms = DEFAULT_CMS_DATA;
  return {
    ...cms,
    projects: cms.projects.filter((p) => !HIDDEN_PROJECT_SLUGS.has(p.slug)),
    platforms: cms.platforms.filter((p) => !HIDDEN_PLATFORM_IDS.has(p.id)),
  };
}

export function getRoutes() {
  return publicRoutes(publicCmsData());
}

export function getOrganizationSchema() {
  return organizationSchema(publicCmsData());
}

export async function render(url: string): Promise<{ html: string; seo: SeoCollector }> {
  const seo: SeoCollector = {};
  const { prelude } = await prerenderToNodeStream(
    <SeoCollectorContext.Provider value={seo}>
      <App location={url} />
    </SeoCollectorContext.Provider>
  );
  const chunks: Buffer[] = [];
  await new Promise<void>((resolve, reject) => {
    prelude
      .pipe(
        new Writable({
          write(chunk, _enc, cb) {
            chunks.push(Buffer.from(chunk));
            cb();
          },
        })
      )
      .on('finish', resolve)
      .on('error', reject);
  });
  return { html: Buffer.concat(chunks).toString('utf8'), seo };
}
