# Page Brief — Vibe Coding Cleanup Services

**Status:** Draft for review. Nothing built yet.
**Prepared:** 2026-12-09
**Owner:** Xgenious marketing / dev

---

## 0. Decisions to confirm before build

These are the defaults this brief assumes. Change any of them and the affected sections change with it.

| Decision | Default in this brief | Alternative |
|---|---|---|
| Service name | **Vibe Coding Cleanup** — ✅ confirmed 2026-12-09 | — |
| Prices | **Publish the audit price only**; Cleanup and Rebuild show "Get a quote" | All "Get a quote", like every other Xgenious service page |
| Audit price | **Audit menu, see 6a** — ✅ confirmed 2026-12-09 (earlier single price "From $490" superseded). Covers one small app (one repo, up to ~15 screens/pages). Larger apps priced by size after a free scope check. Market reference: $297–$1,500. | — |
| Free self-check tool | **Phase 2**, after the page is live | Ship with the page |
| Proof | Use existing production case studies, labelled honestly as "what we ship" | Wait for a real cleanup case study before launch |

---

## 1. Goal

Win buyers who built an app with AI tools (Lovable, Bolt, Cursor, Replit, v0, Base44, Claude Code, Copilot) and now need it secure, stable and ready for real users.

- **Primary conversion:** booked audit (or "Book a call").
- **Secondary:** move audit buyers into the Cleanup Sprint, then into the MVP / Custom SaaS tiers.
- **Success check:** Search Console impressions and clicks at 8 and 12 weeks after launch; audits booked per month.

## 2. Audience

| Segment | Situation | What they need to hear |
|---|---|---|
| Non-technical founder | Built an MVP in Lovable / Bolt / Replit, has users or a launch date, scared of a breach | Plain-language risk, fixed price, "we keep what works" |
| Small product team | Shipped fast with Cursor / Claude Code, codebase is getting hard to change | Architecture and test coverage, no full rewrite |
| Agency / freelancer | Inherited an AI-built codebase from a client | Independent written audit they can hand to the client |

## 3. Positioning

**Promise:** "Your AI-built app works. We make it safe to launch."

**Why us (the gap in the market):**
1. **Published audit price that leads into a fix.** Competitors either publish prices but only audit (Sherlock Forensics, Techpotions) or fix code but hide prices (Innowise, Acropolium, Instinctools, Inoxoft, Code23).
2. **Audit fee credited toward the fix.** Same pattern as Agent Validation and MVP → Production Bridge on our other pages.
3. **Keep / fix / rebuild per component.** We don't push a rewrite.
4. **We run our own SaaS products** (15 products, multi-tenant platforms in production). Marketplace freelancers can't say this.
5. **Monitoring after handover** via Genius Debug (our self-hosted Sentry alternative).

## 4. URL, metadata and keywords

- **URL:** `/vibe-coding-cleanup-services`
- **Title (59 chars):** `Vibe Coding Cleanup Services | Fix AI-Built Apps | Xgenious`
- **Description (149 chars):** `Fixed-price audit and cleanup for apps built with Lovable, Bolt, Cursor and Replit. We close security gaps, add tests and make your app launch-ready.`
- **H1:** `Vibe Coding Cleanup Services` + italic line: *for AI-Built Apps*
- **Canonical:** `https://xgenious.com/vibe-coding-cleanup-services`
- **OG / Twitter:** same title and description, `/og-image.png`

**Keyword map** (volumes unverified — pull from Ahrefs / Keyword Planner before launch):

| Role | Keyword | Where it goes |
|---|---|---|
| Primary | vibe coding cleanup services | Title, H1, first paragraph, URL |
| Secondary | vibe code audit | Pricing (Audit tier), H2 in Process |
| Secondary | AI-generated code audit | Definition block, FAQ |
| Secondary | fix vibe coded app | Hero subcopy, CTA section |
| Long tail | Lovable app production ready / Lovable security audit | Tools section, FAQ, blog post 1 |
| Long tail | Bolt / Replit / Cursor app security | Tools section, FAQ |
| Long tail | Supabase row level security fix | What We Find, blog post 1 |

`keywords` meta: vibe coding cleanup services, vibe code audit, AI-generated code audit, fix vibe coded app, Lovable app production ready, AI code security review.

## 5. Page structure

Follows the project rule: `page.tsx` imports only; one file per section in `app/vibe-coding-cleanup-services/_components/`. Shared parts reused where they exist.

Aligned with the existing service pages (checked 2026-12-09). All five share this skeleton: **Hero → TrustedBy → [page-specific sections] → CaseStudies → Pricing → TechStack → Testimonials → RegionalProof → BookCall → FAQ → CTASection**. Rows marked *shared* are the same components those pages use.

| # | Section | File | Content notes |
|---|---|---|---|
| 1 | Hero | `_components/Hero.tsx` | H1, one-line promise, subcopy naming the tools, two CTAs: "Book a Vibe Code Audit" / "See what we find". Row of tool logos or chips. |
| 2 | Trusted by | *shared* `TrustedBy` | Same logo strip as Web, Mobile, AI Agent and MVP pages. |
| 3 | Definition block | `_components/WhatIsCleanup.tsx` | The 40–60 word definition below. `<strong>` on "vibe coding cleanup". New for this page (SEO-SKILLS requirement); MVP's `AboutSection` fills the same slot. |
| 4 | Warning signs | `_components/WarningSigns.tsx` | 6 cards: "Every new prompt breaks something else", "You're not sure who can read your database", "API keys live in the frontend", "No tests, no staging", "Payments or webhooks fail silently", "A developer quoted you a full rewrite". Same role as Mobile's `WhyChooseUs` / MVP's `MVPQualifier`. |
| 5 | What we find | `_components/WhatWeFind.tsx` | Fills the `WhatWeBuild` slot every other page has. The common issues, each with a one-line fix: database access rules (Supabase RLS) off or set to allow-all; service-role / Stripe / OpenAI keys shipped to the browser; public storage buckets; no server-side validation or rate limits; auth and session bugs; hallucinated or abandoned packages; no error tracking. Include the Veracode stat and the Lovable CVE as cited proof. |
| 6 | Keep / fix / rebuild | `_components/KeepFixRebuild.tsx` | Three columns explaining how we decide per component. Line: "We don't rewrite what already works." |
| 7 | Process | *shared* `HowWeWork` (as Web and SaaS pages) | 4 steps: 1) Audit (5 business days) → 2) Ranked fix plan with effort per item → 3) Cleanup sprints → 4) Handover with tests, CI/CD, staging, monitoring. Doubles as the SEO "how it works" block. If `HowWeWork` props can't carry this copy, use a local `_components/Process.tsx` like Mobile and MVP. |
| 8 | Comparison table | `_components/Comparison.tsx` | Xgenious vs Freelance gig vs Full rewrite. Rows: fixed price, written report, fixes included, tests and CI/CD, keeps working code, post-launch support, team that ships its own SaaS. Same role as AI Agent's `VSComparison` / MVP's `MVPComparison`. |
| 9 | Proof | `_components/CaseStudies.tsx` | 2–3 existing studies (Multi-Tenant eCommerce SaaS, AI Support SaaS) framed as "production systems we build and run". Replace with a real cleanup case study once we have one. |
| 10 | Trust & compliance | *shared* `TrustCompliance` (as SaaS page) | NDA, access removed after engagement, GDPR. Optional — include if the audit copy needs a trust block. |
| 11 | Packages | `_components/Pricing.tsx` (uses `ServicePricing`) | See section 6. |
| 12 | Tools we work with | `_components/ToolsWeFix.tsx` | Fills the `TechStack` slot. Lovable, Bolt, Cursor, Replit, v0, Base44, Claude Code, GitHub Copilot, Windsurf, plus the stacks they output (React, Next.js, Supabase, Firebase). |
| 13 | Testimonials | *shared* `Testimonials` | Reuse. |
| 14 | Regional proof | *shared* `RegionalProof` | On all five service pages. |
| 15 | Book a call | `_components/BookCall.tsx` | Same pattern as Web / Mobile / SaaS / AI Agent. Heading: "Book a Vibe Code Audit". |
| 16 | FAQ | *shared* `FAQ` | See section 7. The component already emits FAQPage JSON-LD — do **not** add a second FAQPage block in `page.tsx`. |
| 17 | Final CTA | `_components/CTASection.tsx` | Last section on every service page. |

**Definition block (53 words):**
> Vibe coding cleanup is the work of making an app built mostly by AI tools safe and stable enough for real users. An engineer audits the AI-generated code, fixes security gaps such as missing database access rules and exposed keys, adds tests and monitoring, and rebuilds only the parts that will not scale.

## 6. Packages

### 6a. Audit menu (✅ confirmed 2026-12-09 — replaces the single $490 audit)

Prices are for one small app: one repo, up to ~15 screens/pages. Larger apps quoted by size. Built as a new `_components/AuditMenu.tsx` (ServicePricing is fixed at 3 cards).

| Module | Price | Covers |
|---|---|---|
| Security Audit | $149 | Database access rules, exposed keys, auth, storage, rate limits |
| Functionality & Code Health | $179 | Core user flows, bugs, error handling, code structure, tests |
| UI/UX Review | $99 | Usability, flows, consistency, accessibility basics |
| Responsive Check | $79 | Mobile, tablet and desktop layouts |
| **Full Audit (all four, most popular)** | **$390** (saves $116) | Everything above + how issues connect, one ranked fix plan, fee 100% credited toward Cleanup Sprint |

### 6b. Fix packages

| Package | Timeline | Best for | Includes | Price |
|---|---|---|---|---|
| ~~Vibe Code Audit~~ | — | — | Superseded by the audit menu (6a) | — |
| **Cleanup Sprint** (popular) | 2–4 weeks | Apps with users or a launch date | Everything in the audit · fix critical and high issues · database access rules and secrets moved server-side · server-side validation and rate limits · test suite for core flows · staging environment + CI/CD · error monitoring (Genius Debug or Sentry) · 30-day post-launch support | Get a quote |
| **Production Rebuild** | 6–12 weeks | Apps whose core won't scale | Keep / fix / rebuild per component · rebuild of failing modules on our production stack · data and user migration · multi-tenant or billing upgrades if needed · 6-month support · cross-link to MVP / Custom SaaS tiers | Get a quote |

`ServicePricing` already supports an optional `price` (omitted → "Get a quote") and a `crossLink` — no component change needed.

## 7. FAQ (draft answers, 40–80 words each)

1. **What is vibe coding cleanup?**
   Vibe coding cleanup turns an app built mostly by AI tools into software that is safe to run with real users. We audit the code, fix security gaps like open database rules and exposed API keys, add tests, staging and monitoring, and rebuild only the parts that will not hold up. The goal is a launch-ready app, not a rewrite.

2. **How much does a vibe code audit cost?**
   For a small app, a Security Audit is $149, and the Full Audit covering security, functionality, UI/UX and responsive layout is $390. You can also book UI/UX ($99), Responsive ($79) or Functionality ($179) checks on their own. Larger apps are priced by size, confirmed before you pay. The Full Audit fee is credited toward a Cleanup Sprint.

3. **Can you fix an app built with Lovable, Bolt or Replit?**
   Yes. We work directly in the exported codebase, not by re-prompting the builder. Most Lovable and Bolt apps run on React with Supabase, which we know well. Typical fixes include turning on database row level security, moving secret keys server-side, locking down storage buckets and adding validation and rate limits. You keep full ownership of the code.

4. **Do I need to rebuild my app from scratch?**
   Usually not. Most AI-built apps have working parts worth keeping. During the audit we mark each component as keep, fix or rebuild, with the cost of each. A full rebuild only makes sense when the core data model or architecture cannot support your users, and we will tell you if fixing would cost more than rebuilding.

5. **How long does cleanup take?**
   The audit takes five business days. A Cleanup Sprint usually runs two to four weeks, depending on how many critical issues the audit finds. A Production Rebuild runs six to twelve weeks. Every engagement starts with a committed timeline in the proposal, and we can keep your app live while we work.

6. **Is AI-generated code really less secure?**
   Often, yes. Veracode's 2026 testing found that about 45% of AI coding tasks produced code with a known security flaw, across more than 150 models. Real incidents back this up: a 2025 flaw (CVE-2025-48757) left data in many Lovable apps readable by anyone because database access rules were missing. An independent review catches these before your users do.

7. **How is this different from a normal code review or pen test?**
   A code review checks individual changes, and a pen test attacks a running app from outside. A vibe code audit looks at the whole AI-built codebase: security, data rules, architecture, tests and how easy it is to keep changing. Then, unlike most audits, we can fix what we find under the same team and fixed price.

8. **What access do you need?**
   Read access to your code repository, plus read-only access to your database project (for example Supabase) and hosting dashboard. We never need production passwords for your users. Everything is covered by an NDA, and all access is removed at the end of the engagement.

## 8. Structured data

- **Service** JSON-LD — same shape as `app/saas-mvp-development/page.tsx`: `@id` `…/vibe-coding-cleanup-services#service`, `serviceType: "Vibe Coding Cleanup"`, provider = `ORG`, same `areaServed`, `hasOfferCatalog` with the three packages (price only on the audit).
- **FAQPage** JSON-LD — emitted automatically by the shared `FAQ` component from the items above. Existing pages use 7 Q&As; this page has 8, which is fine.
- **BreadcrumbList** — Home › Services › Vibe Coding Cleanup, same shape as the other service pages.

## 9. Links

**Internal (out of this page):**
- `/saas-mvp-development` — "Need a proper MVP instead?" (Production Rebuild crossLink)
- `/custom-saas-development-company` — scaling after cleanup
- `/free-software/genius-debug` — monitoring we install
- `/case-studies` — proof section

**Internal (into this page):**
- Services dropdown in `data/nav.ts` — label **"Vibe Coding Cleanup"**, description "Audit and fix apps built with Lovable, Bolt & Cursor". Place after MVP Development.
- `/services` hub — new card in `SERVICES`.
- `/saas-mvp-development` — line near Pricing: "Already built it with Lovable or Bolt? Start with a Vibe Code Audit."
- `/ai-agent-development-services` — short mention in FAQ or WhyXgenious.

**External (authority):**
- Veracode 2026 GenAI Code Security Report — https://www.veracode.com/blog/2026-genai-code-security-report-ai-risk
- NVD CVE-2025-48757 — https://nvd.nist.gov/vuln/detail/CVE-2025-48757
- OWASP Top 10 — https://owasp.org/www-project-top-ten/

## 10. Build checklist

- [ ] `app/vibe-coding-cleanup-services/page.tsx` + `_components/` (section 5)
- [ ] Metadata per section 4 (`title: { absolute: … }` like other service pages)
- [ ] Service + FAQPage + Breadcrumb JSON-LD
- [ ] `app/sitemap.ts` entry — priority 0.9, monthly (pre-push hook blocks without it)
- [ ] `data/nav.ts` Services dropdown item
- [ ] `/services` hub card
- [ ] Cross-link on MVP page
- [ ] Book-a-call form: add "Vibe Code Audit" as an option if the form has a service selector
- [ ] Verify locally on `xgenious.test`, mobile and desktop

## 11. Supporting content (phase 2)

Tool-specific searches are easier to win than the main agency phrase, and they feed the service page.

| Piece | Target query | Links to |
|---|---|---|
| Blog: "Lovable + Supabase production checklist: 10 fixes before launch" | lovable app production ready, supabase rls lovable | Service page, Audit tier |
| Blog: "Is my vibe-coded app secure? 12 checks you can run today" | vibe coded app security | Service page, free self-check |
| Blog: "Fix, refactor or rebuild? How to decide for an AI-built app" | rebuild vibe coded app | Keep / fix / rebuild section |
| Free tool: "Vibe-Coded App Launch Readiness Check" (`/free-tools/…`) | vibe coding checklist, app launch checklist | Service page CTA |

The free tool should be a **self-assessment questionnaire with a score**, not a scanner that probes live sites — avoids misuse and legal risk.

## 12. Competitors (reference)

| Competitor | Pricing | Fixes code? | Notes |
|---|---|---|---|
| [Innowise](https://innowise.com/ai/vibe-coding-cleanup/) | Hidden | Yes | Strongest SEO structure; cites OX Security, CodeRabbit, GitLab stats |
| [Acropolium](https://acropolium.com/services/vibe-coding-cleanup/) | Hidden | Yes | "Rebuild if cheaper" framing; names no AI tools |
| [Instinctools](https://www.instinctools.com/vibe-code-audit-cleanup/) | Hidden | Yes | Clearest week-by-week timeline |
| [Inoxoft](https://inoxoft.com/service/vibe-coding-cleanup/) | Hidden | Yes | Productized "Readiness Assessment"; 23 FAQs |
| [Code23](https://code23.com/services/vibe-coding-cleanup/) | Hidden (£5k–£25k+ bands in form) | Yes | Keep / refactor / rebuild; tool-specific FAQ |
| [Sherlock Forensics](https://www.sherlockforensics.com/pages/ai-code-audit.html) | $1,500 / $5,000 / $12,000 | No | Security audit only |
| [Techpotions](https://techpotions.com/solutions/ai-code-audit) | $297 / $1,497 / $4,497 | Partly | Transparent tiers, thin proof |

**Our gap:** published audit price + fix path + named tools + own SaaS track record.

## 13. Risks

- **Crowded head term.** Established agencies hold "vibe coding cleanup services". Expect slow ranking; tool-specific long tail and blog posts are the early wins.
- **Trend risk.** Reports of falling AI-builder traffic in 2026. Mitigation: copy also targets "AI-generated code audit", which outlives the "vibe coding" label.
- **Delivery.** ✅ Confirmed 2026-12-09: audits are done by the in-house senior team. The page names no individuals; copy says "senior engineers building software since 2017" (matches the About page).
- **Proof gap.** No cleanup-specific case study yet. Collect one from the first 2–3 audits (with permission).
- **Volume unknown.** Run the keyword map through Ahrefs or Keyword Planner before build; adjust primary term if "AI code audit" variants are clearly larger.

## 14. Sources

- Veracode, 2026 GenAI Code Security Report — https://www.veracode.com/blog/2026-genai-code-security-report-ai-risk
- NVD, CVE-2025-48757 — https://nvd.nist.gov/vuln/detail/CVE-2025-48757
- Superblocks, Lovable RLS exposure write-up — https://www.superblocks.com/blog/lovable-rls-breach
- The Register, Lovable-hosted app exposed 18K users (Feb 2026) — https://www.theregister.com/2026/02/27/lovable_app_vulnerabilities
- Eunix, Lovable app to production guide — https://www.eunix.tech/blog/lovable-app-to-production
- Taskade, State of Vibe Coding 2026 (traffic trend claims, unverified) — https://www.taskade.com/blog/state-of-vibe-coding
- Competitor pages listed in section 12
