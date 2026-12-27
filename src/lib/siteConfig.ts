/**
 * Central switches for what the public website shows.
 * The underlying content stays in src/data/defaultCmsData.ts; these lists only hide it.
 */

/** Projects kept in the code but hidden everywhere on the public site (pages, menus, search, sitemap). */
export const HIDDEN_PROJECT_SLUGS: ReadonlySet<string> = new Set(['even-hotel-miami-airport']);

/** Software platforms kept in the code but hidden until their websites work. */
export const HIDDEN_PLATFORM_IDS: ReadonlySet<string> = new Set(['platform-ceinspector']);

/** True while CEinspector is hidden. Used to hide hard-coded CEinspector text and links. */
export const SHOW_CEINSPECTOR = !HIDDEN_PLATFORM_IDS.has('platform-ceinspector');

/** Official X (Twitter) profile. */
export const X_PROFILE_URL = 'https://x.com/JoopmanC';

/**
 * WhatsApp number for the Contact page button, in international format with digits only
 * (for example '2348012345678'). Leave empty to keep the button hidden.
 */
export const WHATSAPP_NUMBER = '';

/** Canonical site origin. */
export const SITE_ORIGIN = 'https://joopman.co';
