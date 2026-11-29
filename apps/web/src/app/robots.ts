import type { MetadataRoute } from 'next';

/**
 * Crawler rules. Search engines may read the public pages; they are kept out of the signed-in
 * app, the sign-in screens and the API, which have nothing to index and cost a function run on
 * every visit. Bulk data-collection crawlers for AI training are turned away completely: they
 * add load and send no visitors.
 */
const BULK_CRAWLERS = [
  'GPTBot',
  'ChatGPT-User',
  'CCBot',
  'ClaudeBot',
  'anthropic-ai',
  'Google-Extended',
  'Bytespider',
  'PerplexityBot',
  'Amazonbot',
  'Applebot-Extended',
  'meta-externalagent',
  'AhrefsBot',
  'SemrushBot',
  'MJ12bot',
  'DotBot',
];

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      { userAgent: BULK_CRAWLERS, disallow: '/' },
      {
        userAgent: '*',
        allow: '/',
        disallow: [
          '/app/',
          '/auth/',
          '/api/',
          '/collect/',
          '/oauth/',
          '/callback/',
          '/share-target/',
        ],
      },
    ],
  };
}
