import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import { dirname, extname, join, relative } from 'node:path';
import { fileURLToPath } from 'node:url';

const scriptDir = dirname(fileURLToPath(import.meta.url));
const frontendRoot = join(scriptDir, '..');
const repoRoot = join(frontendRoot, '..');
const srcRoot = join(frontendRoot, 'src');
const mediaRoot = join(frontendRoot, 'public', 'media');

const RETIRED_EMAIL = ['mvannessag2025', 'gmail.com'].join('@').toLowerCase();
const US_PHONE_PATTERN = /\b\d{3}[-.\s]?\d{3}[-.\s]?\d{4}\b/;
const MAX_FILE_BYTES = 10 * 1024 * 1024;
const MAX_TOTAL_BYTES = 50 * 1024 * 1024;

const SKIP_DIRS = new Set(['.git', 'node_modules', 'dist', '.angular', 'coverage']);
const BINARY_EXTENSIONS = new Set([
  '.png',
  '.jpg',
  '.jpeg',
  '.webp',
  '.gif',
  '.ico',
  '.svg',
  '.mp4',
  '.webm',
  '.mov',
  '.woff',
  '.woff2',
  '.ttf',
  '.otf',
  '.pdf',
  '.zip',
]);

const BANNED_HTML_PATTERNS = [
  { label: '9:16', regex: /\b9:16\b/i },
  { label: '4:5', regex: /\b4:5\b/i },
  { label: '16:9', regex: /\b16:9\b/i },
  { label: 'Story Deck', regex: /\bstory deck\b/i },
  { label: 'Reel Theater', regex: /\breel theater\b/i },
  { label: 'Deck Hint', regex: /\bdeck hint\b/i },
  { label: 'Reel Cover', regex: /\breel cover\b/i },
  { label: 'Drop in:', regex: /\bdrop in:/i },
  { label: 'Static Graphics', regex: /\bstatic graphics?\b/i },
  { label: 'Mockup Reel', regex: /\bmockup reel\b/i },
  { label: 'short-form video showcase', regex: /\bshort-form video showcase\b/i },
  { label: 'Coming Soon', regex: /\bcoming soon\b/i },
  { label: 'case study', regex: /\bcase study\b/i },
  { label: 'em-dash', regex: /—/ },
];

const failures = [];

function walkFiles(dir, { skipDirs = new Set(), filter = null } = {}) {
  if (!existsSync(dir)) {
    return [];
  }
  const results = [];
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    if (entry.isDirectory()) {
      if (!skipDirs.has(entry.name)) {
        results.push(...walkFiles(join(dir, entry.name), { skipDirs, filter }));
      }
    } else if (entry.isFile()) {
      const fullPath = join(dir, entry.name);
      if (!filter || filter(fullPath, entry.name)) {
        results.push(fullPath);
      }
    }
  }
  return results;
}

function rel(filePath) {
  return relative(repoRoot, filePath);
}

function stripDarkThemeBlocks(css) {
  let result = '';
  let i = 0;
  while (i < css.length) {
    const darkIdx = css.indexOf("[data-theme='dark']", i);
    if (darkIdx === -1) {
      result += css.slice(i);
      break;
    }
    const prevBoundary = Math.max(css.lastIndexOf('}', darkIdx), css.lastIndexOf(';', darkIdx), -1);
    const keepEnd = prevBoundary === -1 ? i : Math.max(i, prevBoundary + 1);
    result += css.slice(i, keepEnd);

    const openBrace = css.indexOf('{', darkIdx);
    if (openBrace === -1) {
      break;
    }
    let depth = 1;
    let pos = openBrace + 1;
    while (pos < css.length && depth > 0) {
      if (css[pos] === '{') depth++;
      else if (css[pos] === '}') depth--;
      pos++;
    }
    i = pos;
  }
  return result;
}

// 1. CSS guardrails
const cssFiles = walkFiles(srcRoot, {
  filter: (fullPath) => extname(fullPath).toLowerCase() === '.css',
});

for (const filePath of cssFiles) {
  const content = readFileSync(filePath, 'utf8');
  if (/(?<![-\w])color\s*:\s*var\(\s*--color-cream\s*\)/i.test(content)) {
    failures.push(`[CSS] Forbidden "color: var(--color-cream)" in ${rel(filePath)}`);
  }
  if (
    [...content.matchAll(/font-variant-ligatures\s*:\s*([^;{}]+)/gi)].some(
      ([, value]) => !/^(none|inherit)$/i.test(value.trim()),
    ) ||
    /font-feature-settings\s*:[^;{}]*['"](?:liga|clig)['"]\s+(?:on|[1-9]\d*)/i.test(content)
  ) {
    failures.push(`[CSS] Ligatures must stay disabled in ${rel(filePath)}`);
  }
  if (/text-rendering\s*:\s*optimizeLegibility/i.test(content)) {
    failures.push(
      `[CSS] Forbidden "text-rendering: optimizeLegibility" (forces fi/fl ligatures) in ${rel(filePath)}`,
    );
  }
}

const sourceFiles = walkFiles(srcRoot, {
  filter: (fullPath) => /\.(css|html|ts)$/.test(fullPath) && !fullPath.endsWith('.spec.ts'),
});
for (const filePath of sourceFiles) {
  const content = readFileSync(filePath, 'utf8');
  if (/mobile-dock|mobile-about-link/i.test(rel(filePath) + '\n' + content)) {
    failures.push(`[NAV] Use the single top navigation in ${rel(filePath)}`);
  }
}

const globalStylesPath = join(srcRoot, 'styles.css');
if (existsSync(globalStylesPath)) {
  const globalStyles = readFileSync(globalStylesPath, 'utf8');
  if (
    !/font-feature-settings\s*:\s*['"]liga['"]\s+0\s*,\s*['"]clig['"]\s+0\s*;/i.test(globalStyles)
  ) {
    failures.push('[CSS] Global typography must disable both liga and clig font features');
  }
  if (!/font-variant-ligatures\s*:\s*none\b/i.test(globalStyles)) {
    failures.push(
      '[CSS] frontend/src/styles.css must set "font-variant-ligatures: none" to prevent odd fi/fl ligature rendering',
    );
  }
}

const homeCssPath = join(srcRoot, 'app', 'features', 'home', 'home-page.css');
if (existsSync(homeCssPath)) {
  const homeCss = readFileSync(homeCssPath, 'utf8');
  const lightHomeCss = stripDarkThemeBlocks(homeCss);
  if (lightHomeCss.includes('--color-theater-bg')) {
    failures.push(`[CSS] home-page.css references --color-theater-bg outside dark mode rules`);
  }
  if (/#141218\b/i.test(lightHomeCss)) {
    failures.push(`[CSS] home-page.css references #141218 outside dark mode rules`);
  }
}

const footerCssPath = join(srcRoot, 'app', 'shared', 'components', 'footer', 'footer.css');
if (existsSync(footerCssPath)) {
  const footerCss = readFileSync(footerCssPath, 'utf8');
  const footerNavBlocks = [...footerCss.matchAll(/\.footer-nav\s+ul\s*\{([^}]*)\}/g)];
  if (footerNavBlocks.length === 0) {
    failures.push(`[CSS] footer.css is missing a .footer-nav ul rule`);
  } else {
    for (const match of footerNavBlocks) {
      if (/display\s*:\s*grid\b/i.test(match[1])) {
        failures.push(`[CSS] footer.css sets display: grid inside .footer-nav ul`);
      }
    }
    const baseBlock = footerNavBlocks[0][1];
    if (!/display\s*:\s*flex\b/i.test(baseBlock)) {
      failures.push(`[CSS] footer.css .footer-nav ul must set display: flex`);
    }
  }
}

const stylesCssPath = join(srcRoot, 'styles.css');
if (existsSync(stylesCssPath)) {
  const stylesCss = readFileSync(stylesCssPath, 'utf8');
  if (!/--accent-allbreed\s*:\s*#d42341\b/i.test(stylesCss)) {
    failures.push(`[CSS] styles.css is missing light mode --accent-allbreed: #d42341`);
  }
  if (!/--accent-allbreed\s*:\s*#f33848\b/i.test(stylesCss)) {
    failures.push(`[CSS] styles.css is missing dark mode --accent-allbreed: #f33848`);
  }
}

// 2. HTML copy guardrails
const htmlFiles = walkFiles(srcRoot, {
  filter: (fullPath) => extname(fullPath).toLowerCase() === '.html',
});
for (const filePath of htmlFiles) {
  const content = readFileSync(filePath, 'utf8');
  for (const { label, regex } of BANNED_HTML_PATTERNS) {
    if (regex.test(content)) {
      failures.push(`[HTML] Banned phrase "${label}" found in ${rel(filePath)}`);
    }
  }
}

// 3. Repo-wide retired email scan
const repoTextFiles = walkFiles(repoRoot, {
  skipDirs: SKIP_DIRS,
  filter: (fullPath, name) =>
    name !== 'package-lock.json' && !BINARY_EXTENSIONS.has(extname(fullPath).toLowerCase()),
});
for (const filePath of repoTextFiles) {
  const content = readFileSync(filePath, 'utf8');
  if (content.toLowerCase().includes(RETIRED_EMAIL)) {
    failures.push(`[PII] Retired email found in ${rel(filePath)}`);
  }
}

// 4. US phone number scan across frontend/src, docs, README.md, .agents
const phoneScanTargets = [
  ...walkFiles(srcRoot),
  ...walkFiles(join(repoRoot, 'docs')),
  ...walkFiles(join(repoRoot, '.agents')),
];
const readmePath = join(repoRoot, 'README.md');
if (existsSync(readmePath)) {
  phoneScanTargets.push(readmePath);
}
for (const filePath of phoneScanTargets) {
  if (BINARY_EXTENSIONS.has(extname(filePath).toLowerCase())) {
    continue;
  }
  const content = readFileSync(filePath, 'utf8');
  if (US_PHONE_PATTERN.test(content)) {
    failures.push(`[PII] Potential US phone number found in ${rel(filePath)}`);
  }
}

// 5. Media asset budget check
const mediaFiles = walkFiles(mediaRoot);
let totalMediaBytes = 0;
let largestFileBytes = 0;
let largestFilePath = '';
for (const filePath of mediaFiles) {
  const size = statSync(filePath).size;
  totalMediaBytes += size;
  if (size > largestFileBytes) {
    largestFileBytes = size;
    largestFilePath = filePath;
  }
  if (size > MAX_FILE_BYTES) {
    failures.push(
      `[MEDIA] File exceeds 10 MB limit (${(size / (1024 * 1024)).toFixed(2)} MB): ${rel(filePath)}`,
    );
  }
}
if (totalMediaBytes > MAX_TOTAL_BYTES) {
  failures.push(
    `[MEDIA] Total frontend/public/media size exceeds 50 MB (${(totalMediaBytes / (1024 * 1024)).toFixed(2)} MB)`,
  );
}

console.log(
  `check-guardrails: scanned ${cssFiles.length} CSS, ${htmlFiles.length} HTML, ${repoTextFiles.length} repo text file(s), ${mediaFiles.length} media file(s) (${(totalMediaBytes / (1024 * 1024)).toFixed(2)} MB total, largest ${(largestFileBytes / (1024 * 1024)).toFixed(2)} MB${largestFilePath ? ` at ${rel(largestFilePath)}` : ''}).`,
);

if (failures.length > 0) {
  console.error(`check-guardrails: FAILED (${failures.length} violation(s)):`);
  for (const failure of failures) {
    console.error(`  - ${failure}`);
  }
  process.exit(1);
}

console.log('check-guardrails: PASSED');
