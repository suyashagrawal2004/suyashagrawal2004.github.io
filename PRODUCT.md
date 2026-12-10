# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Recruiters and hiring managers filling AI/ML engineering roles, in India and abroad. They arrive from a resume, LinkedIn or a job application, usually short on time, and need to decide quickly whether Suyash is worth an interview. Success is that they open the resume or reach out (email, LinkedIn, phone).

Other visitors (founders, potential clients, collaborators) are welcome but are not the audience the site is designed around.

## Product Purpose

A personal portfolio for Suyash Agrawal, AI/ML Engineer at Appiness Interactive Private Limited (Bengaluru, Jan 2026 to present), that turns a recruiter's skim into an interview request. It presents his shipped work, skills, experience, education and certifications, with verifiable proof (live product links, certificate PDFs, marksheets) one click away.

## Positioning

Suyash ships production AI products end to end, alone. Two of his products are live businesses he designed, built and runs himself: EduJobs (a sole proprietorship, edujobs.in) and ZapFee (zapfee.in), each with thousands of automated tests. Most early-career AI engineers can show models, demos or team contributions; he can show complete, live, solo-built products, alongside production team work at Appiness.

## Operating Context

- Visitors land from a resume, LinkedIn or a job board, often on a laptop between other candidates, sometimes on a phone.
- The resume is a Google Drive PDF linked from the site.
- Proof is meant to be checked: live product URLs, certificate and marksheet PDFs in `public/assets/`.
- Open to immediate relocation, India and worldwide; open to full-time roles, contracts and collaborations.

## Capabilities and Constraints

- Must stay a free static site: Next.js 16 static export (`output: 'export'`) deployed to GitHub Pages via `.github/workflows/nextjs.yml`. No server, API routes or paid hosting.
- Site content lives in `src/data/portfolio.ts` (projects, skills); the page is `src/app/page.tsx`.
- Not binding (the redesign may keep, rework or drop them): the "Ask about Suyash" chat assistant (`src/components/ChatWidget.tsx`: ready-made answers, plus a Gemini relay in `worker/` for typed questions), and the three-theme switcher.
- `docs/archive/portfolio-v1/` is a keepsake of the previous design (v1). It is not design authority: never read it, reference it, or reuse anything from it when designing.
- Project attribution rules: EduJobs, ZapFee, Stonks, Music Maestro and MixNMatch are solo builds. Vola, Saha and Smart Physio are team products at Appiness Interactive; only attribute to Suyash the specific contributions listed for them in `portfolio.ts`.

## Brand Commitments

- Name: Suyash Agrawal. Role title: AI/ML Engineer.
- EduJobs is named EduJobs (formerly EduHire; never use the old name) and is a sole proprietorship owned and run by Suyash alone.
- Project links: EduJobs → https://edujobs.in, ZapFee → https://zapfee.in, Vola → https://vola.appyverse.ai/.
- No photograph of Suyash appears on the site. He is represented by a crafted likeness instead (the user pointed to joelkahn.dev, where a lump of clay sculpts itself into the owner's bust as you scroll).
- The site is one long scrolling page with animation throughout, not a fixed or single-screen experience.
- The main focus is the case for hiring or working with Suyash. Projects are supporting proof, not the lead.
- Sites the user admires, as a craft bar rather than a look to copy: joelkahn.dev, moonshot-designs.vercel.app/v3, therishithakor.com, tovmach.com, moonshot-aarushi.vercel.app.

## Evidence on Hand

- Projects with stats, highlights and stacks: `src/data/portfolio.ts` (EduJobs, ZapFee, Vola, Smart Physio, Saha, Stonks, Music Maestro, MixNMatch). Live demos for Stonks, Music Maestro and MixNMatch, with screenshots in `public/assets/project-*.png`.
- Experience: AI/ML Engineer, Appiness Interactive (Jan 2026 to present). Internship completion certificates: Appiness Interactive and StartupB (`public/assets/`).
- Education: B.Tech CSE, VIT-AP University, 2022 to 2026, CGPA 8.52/10 (marksheet PDF); CBSE Class 12, Deens Academy, 92.8%; CBSE Class 10, Deens Academy, 94.4% (board results and certificate of merit PDFs).
- Certifications: Microsoft Azure AI Fundamentals (AI-900), AWS Academy Cloud Architecting, Google Project Management, University of Illinois Digital Media & Marketing, LearnQuest OOP with Java, University of Michigan Python, Wadhwani Employability Skills (PDFs in `public/assets/`).
- Leadership: organised a blood donation camp with the Indian Red Cross Society, Vijayawada, Nov 2025 (appreciation letter PDF).
- Headshot: `public/assets/suyash_photo.jpg`. Never shown as a photo; usable only as source material for a crafted likeness.
- Absent, never fabricate: testimonials, recommendations, employer or client logos, user counts, revenue, press, awards.

## Product Principles

1. Lead with why to hire him; back every claim with proof (shipped products, live links, real numbers), not adjectives.
2. Respect a recruiter's minute: role, positioning and the way to reach out must land within the first screen.
3. Every claim is verifiable in one click (live product, certificate, marksheet, resume).
4. Attribute honestly: solo work is the differentiator, so team work is never presented as solo.
