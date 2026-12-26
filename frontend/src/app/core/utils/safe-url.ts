// Rejects javascript:, data:, vbscript:, backslash paths, and protocol-relative // URLs.
export function isSafeHref(url: string): boolean {
  const trimmed = url.trim();
  if (!trimmed) {
    return false;
  }

  // Allow internal app routes starting with a single slash.
  if (/^\/(?![/\\])[^\s]*$/.test(trimmed)) {
    return true;
  }

  // Reject protocol-relative URLs and anything with control characters.
  if (trimmed.startsWith('//') || /[\u0000-\u001f\u007f]/.test(trimmed)) {
    return false;
  }

  try {
    const parsed = new URL(trimmed);
    const protocol = parsed.protocol.toLowerCase();
    if (protocol === 'https:' || protocol === 'http:') {
      return Boolean(parsed.hostname);
    }
    if (protocol === 'mailto:') {
      return trimmed.length > 'mailto:'.length && !/\s/.test(trimmed);
    }
    return false;
  } catch {
    return false;
  }
}

export function sanitizeHref(url: string): string {
  const trimmed = url.trim();
  return isSafeHref(trimmed) ? trimmed : '';
}
