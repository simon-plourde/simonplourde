import { createHash } from 'node:crypto';

/**
 * Small scripts that must run inline (e.g. applying the saved theme before
 * the page paints) are not covered by Astro's automatic CSP hashes.
 * This registers the script's SHA-256 hash with the page's
 * Content-Security-Policy so the browser allows exactly this code.
 * Render the returned string with <script is:inline set:html={...} />.
 */
export function allowInlineScript(csp: { insertScriptHash: (h: `sha256-${string}`) => void } | undefined, code: string): string {
  const hash = createHash('sha256').update(code).digest('base64');
  csp?.insertScriptHash(`sha256-${hash}`);
  return code;
}
