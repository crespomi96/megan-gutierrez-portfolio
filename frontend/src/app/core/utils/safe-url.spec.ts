import { describe, expect, it } from 'vitest';
import { isSafeHref, sanitizeHref } from './safe-url';

describe('safe-url utilities', () => {
  it('allows internal app routes starting with a single slash', () => {
    expect(isSafeHref('/')).toBe(true);
    expect(isSafeHref('/work/prima-coffee')).toBe(true);
    expect(sanitizeHref(' /about ')).toBe('/about');
  });

  it('allows https, http, and mailto URLs', () => {
    expect(isSafeHref('https://example.com/profile')).toBe(true);
    expect(isSafeHref('http://example.com')).toBe(true);
    expect(isSafeHref('mailto:hello@example.com?subject=Portfolio')).toBe(true);
    expect(sanitizeHref('https://instagram.com/handle')).toBe('https://instagram.com/handle');
  });

  it('blocks dangerous protocols and protocol-relative URLs', () => {
    const blocked = [
      '',
      '   ',
      '//evil.example.com/path',
      '\\\\evil.example.com',
      'javascript:alert(1)',
      'JAVASCRIPT:alert(1)',
      'data:text/html,<script>alert(1)</script>',
      'vbscript:msgbox(1)',
      'mailto:',
      'ftp://example.com/file',
    ];

    for (const candidate of blocked) {
      expect(isSafeHref(candidate)).toBe(false);
      expect(sanitizeHref(candidate)).toBe('');
    }
  });
});
