# Phase 4 Plan: Contact Form Powered by Google Forms

This document is the planning guide for a **future Phase 4 upgrade** to Megan Gutierrez's portfolio website. It is intentionally **not built yet** on the live `/contact` screen (tracked in [`docs/backlog-and-bugs.md`](backlog-and-bugs.md)) so the current release stays focused, fast, and easy to maintain until the owner greenlights the form.

## Table of Contents

- [Why Build a Custom Form Connected to Google Forms?](#why-build-a-custom-form-connected-to-google-forms)
- [How It Will Work (Visual Map)](#how-it-will-work-visual-map)
- [The 8 Digital-Marketer Qualification Fields](#the-8-digital-marketer-qualification-fields)
- [What Stays Unchanged on Contact](#what-stays-unchanged-on-contact)
- [Privacy and Launch Checklist](#privacy-and-launch-checklist)
- [Quick Technical Note (For Developers)](#quick-technical-note-for-developers)

---

## Why Build a Custom Form Connected to Google Forms?

When a local cafe owner, school director, or pet care business wants to work with Megan, filling out a quick, friendly inquiry form is often easier than drafting a blank email from scratch.

Instead of embedding a generic Google Form box (which clashes visually with Megan's editorial cream, burgundy, and dark-mode styling), our chosen approach is a **styled native Angular form on `/contact` that sends answers straight into Megan's Google Form behind the scenes**.

What makes this approach a great fit:

- **Matches both themes seamlessly**: Looks completely native in both Light Mode and Dark Mode with crisp typography and comfortable mobile tap targets.
- **Zero backend servers and zero API keys**: Google Forms handles storage and email alerts safely on Google's side, so the portfolio stays a simple, free-to-host static website.
- **Instant spreadsheet tracking**: Every inquiry lands neatly in a linked Google Sheet so Megan can track leads, timelines, and follow-ups in one place.
- **Backup options stay right beside it**: The existing **Send an Email** (`mailto:`) and **Copy Email** buttons remain front and center for anyone who prefers sending a quick note directly.

---

## How It Will Work (Visual Map)

```mermaid
flowchart LR
    Visitor["Business Owner fills '/contact' form"]
    Checks["Friendly checks (valid email, required fields, hidden spam trap)"]
    GoogleForm["Google Form receives submission"]
    Alert["Google Sheet log + Email alert to Megan"]

    Visitor --> Checks
    Checks --> GoogleForm
    GoogleForm --> Alert
```

1. A visitor fills out the short inquiry form on `/contact` and taps **Send Inquiry**.
2. Friendly built-in checks confirm required fields are filled in, the email address looks real, and a hidden spam-trap field stayed empty.
3. The browser sends those answers straight into Megan's connected Google Form.
4. A warm confirmation message appears on screen, Google Sheets records a new row automatically, and Google Forms sends an email notification to Megan.

---

## The 8 Digital-Marketer Qualification Fields

Each question is chosen carefully to feel quick and welcoming for a busy brand owner while giving Megan everything she needs to reply with thoughtful ideas instead of back-and-forth emails.

| # | Field Label | Input Type | Required? | Why It Helps Megan Respond Better |
| --- | --- | --- | --- | --- |
| 1 | **Your Name** | Short text | Required | Lets Megan greet the inquiry warmly and personally from the very first reply. |
| 2 | **Business / Brand Name** | Short text | Required | Tells Megan which brand she would be supporting so she can look up their presence beforehand. |
| 3 | **Email Address** | Email input | Required | Gives Megan a direct, reliable place to send her response and follow-up details. |
| 4 | **Industry / Niche** | Dropdown (`Hospitality & Cafe`, `Early Childhood Education`, `Pet Care`, `Fitness & Wellness`, `Lifestyle / Local Business`, `Other`) | Required | Helps Megan immediately tailor her pitch with the most relevant examples and storytelling ideas. |
| 5 | **What are you looking for?** | Checkboxes (`Ongoing Social Media Management`, `Short-Form Reels & Content Creation`, `Promotional Graphics`, `Event Coverage & Campaigns`, `Community Outreach`, `One-Time Audit or Strategy`, `Not sure yet`) | Required | Clarifies the exact mix of deliverables so Megan can estimate scope right away. |
| 6 | **Current Website or Social Handle(s)** | Short text | Optional | Lets Megan quickly audit the brand's tone, posting style, and growth opportunities before replying. |
| 7 | **Goals & Ideas** | Multi-line text area | Required | Surfaces what success looks like to the client (foot traffic, enrollment, local bookings, or stronger awareness). |
| 8 | **Target Timeline & Monthly Budget Range** | Dropdowns or short choice pills (for example, `ASAP`, `Next 30 days`, `1 to 3 months`, `Just exploring` + broad monthly investment tiers) | Optional | Aligns expectations early and helps Megan recommend a realistic starting package. |

---

## What Stays Unchanged on Contact

- Megan's **Send an Email** (`mailto:hellomeganvannessa@gmail.com`) button and **Copy Email** button (with the pop-up toast confirmation) stay visible right beside the form.
- Her **How We Can Work Together** overview stays beside the inquiry options with services, service area, and quick links to client work and skills.
- Personal **phone numbers and the retired personal Gmail address remain intentionally excluded** from the form, data files, and confirmation messages for privacy.

---

## Privacy and Launch Checklist

Before turning Phase 4 on in code, work through these steps:

- [ ] **Create the Google Form** with the 8 questions above, link it to a private Google Sheet, and turn on email notifications for new responses delivered to `hellomeganvannessa@gmail.com`.
- [ ] **Collect only public-safe form identifiers**: Copy the public `googleFormUrl` (`formResponse` endpoint) and each field's `entry.*` ID into a configuration object in `portfolio.data.ts`. None of these are passwords or secret API keys.
- [ ] **Do not ask for phone numbers** on the form unless Megan explicitly opts to manage private contact requests later through a private workflow.
- [ ] **Include a lightweight spam trap** (an invisible field real visitors never fill out) so automated bots are filtered quietly without forcing humans through frustrating puzzles.
- [ ] **Provide a clear fallback message**: If a visitor's network blocks the Google Form request, display a friendly notice inviting them to click **Send an Email** or **Copy Email** instead.
- [ ] **Keep Phase 4 separate**: Track it in [`docs/backlog-and-bugs.md`](backlog-and-bugs.md) and ship it in its own focused PR so each release stays small, testable, and easy to verify.

---

## Quick Technical Note (For Developers)

When Phase 4 begins, store the non-secret form target (`formActionUrl` plus an `entries` map of `entry.<id>` keys) inside `frontend/src/app/core/data/portfolio.data.ts` and validate the destination URL with `sanitizeHref()` from `core/utils/safe-url.ts` (allowing only `https://docs.google.com/forms/...`). Submit via `fetch` with `mode: 'no-cors'` and `FormData` (paired with honest fallback copy to `mailto:hellomeganvannessa@gmail.com` if offline or rejected), and cover validation, honeypot handling, and privacy rules with Vitest specs in `contact-page.spec.ts` and `frontend/src/app/guardrails/copy-and-privacy.guardrail.spec.ts`, plus `npm run check:guardrails`.
