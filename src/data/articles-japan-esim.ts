import { Article } from '../types';

// The 12 near-duplicate Japan eSIM pages were consolidated into /best-esim-japan
// on 2026-12-15. They are no longer generated and must not return 200.
// Legacy URLs redirect in vercel.json; update internal links to the canonical.
export const ARTICLES_JAPAN_ESIM: Article[] = [];
