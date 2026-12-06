# AGENTS.md — Engineering Conventions & AI Assistant Guidelines

## 1. Project Scope & Factual Integrity
- Build a static, accessible, three-language (`kk`, `ru`, `en`) personal portfolio for **Yernazar Sarsemkhan** (KBTU, School of Information Technology and Engineering — SITE, Major: Information Systems).
- **Zero Hallucination Policy:** Never invent fake internships, work experience, GPA numbers, awards, or unverified metrics. Use only explicitly provided factual data.
- **Privacy Boundary:** Never include national ID (IIN), residential address, personal phone number, personal photographs, KBTU credentials, or third-party personal data.

## 2. Architecture & Code Conventions
- **Stack:** Semantic HTML5 (`UTF-8`), Tailwind CSS via CDN, and modular Vanilla JavaScript (ES6+). Keep static deployment compatible with InfinityFree (`htdocs/`).
- **Separation of Concerns:** Keep all translatable UI copy, page titles, and `aria-label` descriptions inside `js/translations.js`. Do not hardcode language-specific strings inside JavaScript logic.
- **Dynamic Accessibility:** Every language switch must update `document.documentElement.lang` (`kk`, `ru`, or `en`), `document.title`, `aria-pressed` states, and persist the user's choice in `localStorage`.
- **Security:** All external links opening in a new tab (`target="_blank"`) must include `rel="noopener noreferrer"`. Do not store API keys, tokens, or hosting passwords anywhere in the repository.

## 3. Acceptance Criteria Checklist
- [ ] All sections (Hero, Education, Coursework, Projects, Extracurriculars, Future Plans, Contact & Privacy) render completely in Kazakh, Russian, and English.
- [ ] Extended Kazakh characters (`ә, ғ, қ, ң, ө, ұ, ү, һ, і`) render cleanly without encoding artifacts.
- [ ] Responsive layout works cleanly from `360px` mobile viewports to `1920px` desktop monitors without horizontal overflow.
- [ ] Zero console errors, zero broken links, and zero placeholder text (`Lorem ipsum`).