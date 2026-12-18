# Samantha Wise Brooks

samantha.brooks@libertymutual.com | [linkedin.com/in/samanthawbrooks](https://linkedin.com/in/samanthawbrooks) | [github.com/samwise3](https://github.com/samwise3) | [samwisebrooks.dev](https://samwisebrooks.dev)

---

## Education

**University of Virginia** — Charlottesville, VA
*B.A. Computer Science & B.A. Economics* | Graduated May 2026
GPA: 3.789/4.0

---

## Experience

**Liberty Mutual Insurance Group** — Boston, MA
*Technology Associate* | July 2026 – Present

- Built a full-stack vanity-URL redirect management application (React, REST APIs, MongoDB) that lets stakeholders request, manage, and deploy redirects through a versioned lifecycle of drafts, approval statuses, scheduled activation, expiration, environment promotion, and history
- Secured the API and UI with LM JWT authentication middleware, Microsoft Entra ID access tokens and API scopes, token refresh with a user-facing reauthentication path, and role-, scope-, and ownership-aware access controls (RBAC) that stayed aligned with changing business requirements
- Automated redirect lifecycle operations with scheduled audit jobs for activation, expiration, promotion, and archiving, and built an admin dashboard with confirmations, progress messages, and error handling so authorized users can trigger jobs on demand
- Added user-attributed audit metadata (created/updated by and at, expiration, requester) sourced from authenticated sessions, making every change to a redirect traceable to who made it and when
- Strengthened quality and CI/CD by writing unit, integration, and Playwright end-to-end tests, isolating the test-only authentication path from production with per-run secrets and a regression test, and splitting integration tests into a dedicated GitHub Actions workflow with failure screenshots
- Reduced technical debt with a shared CRUD response-formatting utility, fixes to date parsing and MongoDB ID handling, pipeline secret injection for credentials, environment start-up scripts, and updated API specs and service documentation

**TechStart** — *Software Engineering Intern* | June 2025 – August 2025

- Built custom API integrations connecting non-standard backend systems to consistent front-end interfaces, standardizing diverse data formats for improved UX
- Delivered working software demos across agile sprints and designed an innovative dashboard solution presented to a panel of judges at a company hackathon
- Earned Extraordinary Impact rating, the highest performance designation, awarded to fewer than 5% of 350+ interns

---

## Projects

**Wallet Wise** | React, TypeScript, Supabase, Plaid, Clerk | [github.com/samwise3/finance-analyzer](https://github.com/samwise3/finance-analyzer)
- Built a personal finance app that imports bank and credit card statements (CSV/Excel) or syncs accounts through Plaid, then compares actual spending, income, and saving against a monthly budget plan
- Designed a statement importer that detects header rows, auto-matches columns, remembers mappings per file layout, handles sign and date-format differences between banks, and skips duplicate transactions
- Secured user data with Clerk authentication and Postgres row-level security in Supabase, and kept Plaid secrets server-side in Supabase Edge Functions for account linking, transaction sync, balances, and liabilities

**Just Wing It** | Next.js, TypeScript, Clerk, Turso (SQLite), Drizzle ORM | [just-wing-it.netlify.app](https://just-wing-it.netlify.app/)
- Built a full-stack travel reservation manager that keeps airlines, flight and confirmation numbers, and dates in one place, with trip search, airline filtering, and a calendar view
- Modeled flight times as UTC instants paired with each airport's time zone, so itineraries sort correctly while displaying the local times travelers see on their boarding passes
- Protected user data with Clerk authentication, per-user ownership checks on trip reads and writes, and server-side input validation with Zod

---

## Leadership Experience

**Women in Computer Science** — Charlottesville, VA
*Mentor* | December 2023 – December 2024

- Mentored underclassmen in CS course planning, career preparation, and professional development through advising sessions

**Enactus at UVA** — Charlottesville, VA
*Project Consultant* | September 2023 – May 2026

- Performed data analytics using R to evaluate hiring patterns and expansion opportunities for a caregiving company, translating findings into actionable recruitment strategies for non-technical stakeholders

**Delta Gamma** — Charlottesville, VA
*Vice President of Programming* | December 2023 – December 2024

- Managed a $5,000 budget to plan events for a 200+ member chapter, facilitating engagement and development opportunities

---

## Professional Development

- Completed the ISC2 Certified in Cybersecurity (CC) course and a practice exam
- Completed four O'Reilly design-pattern modules and implemented the patterns in Python in a public repository

---

## Technical Skills

**Languages:** JavaScript, TypeScript, Java, Python, C, SQL, HTML, R
**Frameworks & Technologies:** React, MongoDB, REST APIs, JWT Authentication, Role-Based Access Control, Microsoft Entra ID, AWS
**Tools & Practices:** Git, GitHub Actions, Playwright, Jest, OpenAPI/Swagger, GitHub Copilot, Jira, Agile Development, Pair Programming

---

## Interests

Sustainability, Renewable Energy, Skiing, Waterskiing, Hiking, Soccer, Fitness, Travel, Ceramics, Podcasts, Reading, Languages
