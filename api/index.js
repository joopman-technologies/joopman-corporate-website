// Vercel serverless entry: runs the existing Express app (server.ts) for all /api/* requests.
// The static React site is served by Vercel from dist/.
import { createApp } from '../server-dist/server.js';

let appPromise;

export default async function handler(req, res) {
  appPromise ??= createApp();
  const app = await appPromise;
  return app(req, res);
}
