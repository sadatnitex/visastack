import { describe, expect, it } from 'vitest';
import robots from './robots';

describe('robots.txt', () => {
  const rules = robots().rules;
  const list = Array.isArray(rules) ? rules : [rules];

  it('keeps every crawler out of the signed-in app, sign-in and the API', () => {
    const all = list.find((r) => r.userAgent === '*');
    expect(all?.disallow).toEqual(expect.arrayContaining(['/app/', '/auth/', '/api/']));
  });

  it('turns bulk data-collection crawlers away completely', () => {
    const bulk = list.find((r) => Array.isArray(r.userAgent) && r.userAgent.includes('GPTBot'));
    expect(bulk?.disallow).toBe('/');
  });

  it('leaves the public pages open to search engines', () => {
    const all = list.find((r) => r.userAgent === '*');
    expect(all?.allow).toBe('/');
  });
});
