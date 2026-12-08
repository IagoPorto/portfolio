// Cloudflare Web Analytics beacon (cookieless, no consent banner needed).
// The token is public by design: it ships in every page's HTML. It is read
// from the CF_BEACON_TOKEN environment variable at build time (a GitHub
// Actions repository variable in CI) so forks and local builds of this
// public repo don't report visits to the real site's analytics.
const TOKEN_FORMAT = /^[a-f0-9]{32}$/;

/**
 * @param {string | undefined} token
 * @returns {string} the <script> tag, or "" when there is no token
 */
export function analyticsTag(token) {
  if (!token) return "";
  if (!TOKEN_FORMAT.test(token)) {
    throw new Error("CF_BEACON_TOKEN must be 32 lowercase hex characters");
  }
  return `<script type="module" src="https://static.cloudflareinsights.com/beacon.min.js" data-cf-beacon='{"token": "${token}"}'></script>`;
}
