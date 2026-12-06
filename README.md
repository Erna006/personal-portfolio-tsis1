# Personal Portfolio Website — TSIS #01 (Software Engineering)

A minimalist, responsive, three-language (**Kazakh, Russian, English**) personal portfolio website built through a documented vibe-coding workflow for **Teacher-Supervised Individual Study #01** at **Kazakh-British Technical University (KBTU)**.

## Overview & Scope
* **Author:** Yernazar Sarsemkhan (KBTU, School of Information Technology and Engineering — SITE, Major: Information Systems)
* **Vibe-Coding Assistant Used:** Google Gemini
* **Hosting Environment:** InfinityFree Static Web Hosting (HTTPS)
* **Design Inspiration:** Minimalist engineering portfolios (Andrej Karpathy, Mihail Eric, Lex Fridman)

## Project Structure
```text
├── index.html              # Semantic HTML5 markup with UTF-8 & data-i18n attributes
├── css/
│   └── custom.css          # Custom styles, focus states, and smooth transitions
├── js/
│   ├── translations.js     # Complete KZ, RU, and EN content dictionary
│   ├── i18n.js             # Language switching logic, localStorage persistence, metadata updates
│   └── main.js             # Mobile menu navigation, active section observer, UI interactions
├── docs/
│   └── diagrams/           # Editable Mermaid source files (.mmd) for Sequence & Component UML
├── README.md               # Project documentation, setup, and licensing
└── AGENTS.md               # AI coding assistant rules, conventions, and acceptance criteria