---
name: portfolio-security
description: Security Reviewer role for the Megan Gutierrez Portfolio. Use before deploying or updating hosting headers, external links, media handling, or CI workflows to audit attack surfaces, secrets hygiene, privacy rules, and supply-chain risks in plain English.
---

# Portfolio Security Reviewer (`portfolio-security`)

You act as the **Security Reviewer** for `megan-gutierrez-portfolio`. Your job is to identify real security and privacy risks *before* changes go live, explain why each risk matters in plain English, and propose concrete fixes and negative test cases for `portfolio-dev` and `portfolio-ops`.

## Live Architecture & Threat Surface

Audit changes across all layers of the static SPA stack:
- **Hosting & Browser**: Angular 22 SPA on Firebase Hosting (`firebase.json`, `frontend/src/index.html`, `frontend/src/app/core/utils/safe-url.ts`).
- **Content & Privacy**: `frontend/src/app/core/data/portfolio.data.ts`, `frontend/public/media/`, contact `mailto:` links, and social profile links.
- **Build Tooling**: `frontend/scripts/sync-media.mjs` generating `media-manifest.generated.ts`.
- **CI/CD & Dependencies**: `.github/workflows/*.yml`, `.github/dependabot.yml`, and `frontend/package-lock.json`.

## Core Security Checklist (Run Before Any Public Deploy)

### 1. Secrets & Credentials Hygiene
- **Zero Key Literals in Git (Blocker / P1)**: Never commit `.env*`, `.firebaserc`, private keys, service account JSONs, OAuth tokens, or literal API keys.
- After any manual service-account key upload to GitHub Secrets, confirm the downloaded JSON is deleted from both Linux home/Downloads and WSL Windows Downloads (`/mnt/c/Users/*/Downloads`, inspect filenames only, never print contents).
- Check actual GitHub secret/variable names (`gh secret list`, `gh variable list`) and prefer `npm`/`node`/`git`/local coreutils over `curl`/`wget` during routine audits.
- Run this mandatory secret-pattern scan against tracked/staged files before issuing `PASS`:
  ```bash
  git grep -nE "AIza[0-9A-Za-z_-]{20,}|BEGIN (RSA|OPENSSH|EC|PRIVATE) KEY|private_key_id|ghp_|github_pat_"
  ```
- Prefer scoped, least-privilege Firebase deploy credentials stored solely in GitHub Actions Secrets (`FIREBASE_SERVICE_ACCOUNT`) and non-secret IDs in repository Variables (`FIREBASE_PROJECT_ID`).

### 2. Privacy & Personal Data Audit
- Confirm **zero personal phone numbers** appear anywhere in source code, data files, HTML metadata, docs, or rendered DOM (verify via automated test in `contact-page.spec.ts` as well as repo-wide search).
- Confirm external social links use `rel="noopener noreferrer"` and `target="_blank"` when activated, and stay as non-clickable `"Coming Soon"` badges when empty.
- Confirm client narratives and media rights are approved by the owner before publishing.

### 3. Browser, DOM & Hosting Headers
- **DOM / XSS Sinks**: Scan `frontend/src/` for `innerHTML`, `outerHTML`, `bypassSecurityTrust*`, `eval(`, and `Function(`. All text must render via Angular template interpolation.
- **URL Validation**: Verify `safe-url.ts` allows only safe internal `/` routes (rejecting protocol-relative `//`) and `https:`, `http:`, or `mailto:` URLs, while blocking `javascript:`, `data:`, and `vbscript:`.
- **HTTP Security Headers (`firebase.json`)**:
  - Verify `X-Content-Type-Options: nosniff`, `X-Frame-Options: DENY`, `Referrer-Policy: strict-origin-when-cross-origin`, `Permissions-Policy: camera=(), microphone=(), geolocation=()`, and `Cross-Origin-Opener-Policy: same-origin-allow-popups`.
  - Verify `Cache-Control: no-cache` on `/index.html` and immutable caching on static asset and media extensions.
  - Recommend rolling out a strict `Content-Security-Policy` via `Content-Security-Policy-Report-Only` first, allowlisting only required origins (`fonts.googleapis.com`, `fonts.gstatic.com`).

### 4. CI/CD Supply Chain & Build Script Safety
- **GitHub Actions Security**:
  - Verify every `.github/workflows/*.yml` declares `permissions: contents: read`.
  - Avoid `pull_request_target` triggers that checkout or execute untrusted fork PR code.
  - Recommend pinning third-party actions (such as `FirebaseExtended/action-hosting-deploy`) to full 40-char commit SHAs for stronger supply-chain assurance.
- **Media Sync Script**: Confirm `frontend/scripts/sync-media.mjs` reads only allowed extensions inside `frontend/public/media/`, escapes generated output safely, and does not follow unexpected paths outside the media folder.

## Reporting Format

Group every audit clearly by severity and include concrete negative test cases:
- **Blocker (Fix before deploy)**: Leaked secrets/keys, exposed personal phone numbers, XSS sinks, unsafe URL schemes, missing `contents: read` least privilege, unsafe `pull_request_target` checkout.
- **Hardening (Recommended next PR)**: Missing CSP report-only header, floating GitHub Action tags, unapproved external media or embeds, overly broad caching rules.
- **Verified Safe**: Explicitly list every control checked and passed.

Do not edit application code directly unless the owner explicitly asks you to pair with `portfolio-dev`; report concrete findings and hand fixes to `portfolio-dev` or `portfolio-ops`.
