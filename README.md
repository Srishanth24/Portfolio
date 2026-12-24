# Srishanth Gunday — Developer Portfolio

Personal engineering portfolio showcasing my work in backend development, cloud applications, full-stack software and applied Generative AI.

[![Portfolio](https://img.shields.io/badge/Portfolio-Live-16855b?style=flat-square)](https://srishanth-porfolio.tech/)
[![GitHub](https://img.shields.io/badge/GitHub-Srishanth24-24292e?style=flat-square&logo=github)](https://github.com/Srishanth24)
[![LinkedIn](https://img.shields.io/badge/LinkedIn-Srishanth%20Gunday-0a66c2?style=flat-square&logo=linkedin)](https://linkedin.com/in/srishanth-gunday)

**[Visit the portfolio](https://srishanth-porfolio.tech/)** · **[Engineering case studies](https://srishanth-porfolio.tech/case-studies.html)** · **[Resume](https://srishanth-porfolio.tech/assets/Srishanth_Gunday_Resume.pdf)**

![Portfolio social preview](assets/portfolio-social-card.png)

## About Me

I'm a Computer Science and Engineering undergraduate graduating in 2027 from Vignan Institute of Technology and Science, Hyderabad, with one year of professional software development experience at AbroadPlan (February 2025 – February 2026).

My focus is on building reliable APIs, relational database systems, asynchronous workflows and practical cloud applications. I also explore AI agents, multi-agent workflows and Retrieval-Augmented Generation (RAG).

- **Engineering interests:** Backend Engineering, Cloud Infrastructure, Generative AI and Forward Deployed Engineering
- **Leadership:** Google Student Ambassador (2026) and ByteBuzz Tech Club Lead
- **Location:** Hyderabad, India

## Featured Projects

| Project | Description | Links |
| --- | --- | --- |
| **Tomato Live** | Real-time order dispatch and tracking system with idempotent order creation, secure payment webhooks, background workers and SSE updates. | [Source](https://github.com/Srishanth24/Tomato_live) · [Case study](https://srishanth-porfolio.tech/case-studies.html#tomato-live) |
| **Blanket Run** | Role-based relief coordination platform with supply inventory, shelter requests, atomic stock allocation and volunteer delivery workflows. | [Source](https://github.com/Srishanth24/Blanket) · [Case study](https://srishanth-porfolio.tech/case-studies.html#blanket-run) |
| **Lucky Exotica** | Client-facing booking website with availability calendar, administrative controls and PostgreSQL persistence. | [Live site](https://luckyexotica.in/) · [Case study](https://srishanth-porfolio.tech/case-studies.html#lucky-exotica) |
| **AI Software Development Agency** | Multi-agent software planning workflow for requirements analysis, architecture and quality review. | [Case study](https://srishanth-porfolio.tech/case-studies.html#agentic-agency) |
| **Expert Legal Document Analyzer** | Document analysis using text chunking, semantic retrieval, vector embeddings and RAG. | [Case study](https://srishanth-porfolio.tech/case-studies.html#legal-rag) |
| **Cloud-Based Student Portal** | Academic portal project exploring Java, Spring Boot, relational data and cloud integration. | [Case study and source limitations](https://srishanth-porfolio.tech/case-studies.html#student-portal) |

## Portfolio Features

- Responsive layouts and mobile navigation with active-section highlighting.
- Featured project filtering by backend, full-stack and AI categories.
- Detailed engineering case studies covering architecture, implementation decisions and trade-offs.
- Case-study dialogs with standalone article links as a fallback.
- Professional experience, technical skills, leadership, education and credentials.
- Downloadable resume and certificate links.
- Contact form that opens a prefilled email draft; no server-side submission or storage.
- Semantic HTML, keyboard navigation, locally hosted fonts and social-sharing metadata.

## Website Technology Stack

| Layer | Technology |
| --- | --- |
| Structure | HTML5 |
| Styling | CSS3 |
| Interactivity | Vanilla JavaScript (ES6+) |
| Typography | Plus Jakarta Sans, Instrument Serif, JetBrains Mono |
| Deployment | Static hosting / GitHub Pages-compatible |

No frontend framework, backend server, database, npm packages or build process is required to run the portfolio itself. Technologies used in the featured projects are described separately in their case studies.

## Repository Structure

```text
Portfolio/
├── index.html             # Main portfolio page
├── case-studies.html      # Standalone engineering case studies
├── styles.css             # Layout, typography and responsive styles
├── script.js              # Navigation, filters, dialogs and contact form
├── assets/
│   ├── fonts/             # Local fonts and SIL OFL notices
│   ├── hero-portrait.png
│   ├── portfolio-social-card.png
│   ├── lucky-exotica-calendar.webp
│   ├── Srishanth_Gunday_Resume.pdf
│   └── ...                # Certificates and favicon
├── Images/                # Existing image assets
├── Files/                 # Existing document assets
├── robots.txt             # Search crawler instructions
├── sitemap.xml            # Sitemap
├── CNAME                  # Custom domain configuration
└── README.md
```

## Getting Started

### Prerequisites

- Git
- Python 3 (for the example local HTTP server)
- A modern web browser

### Run locally

```bash
git clone https://github.com/Srishanth24/Portfolio.git
cd Portfolio
python -m http.server 8000
```

On Windows, use `py -3 -m http.server 8000` if the `python` command is unavailable.

Open **http://localhost:8000/** in your browser.

Use an HTTP server rather than opening `index.html` directly as a `file://` URL to enable the case-study dialog. Direct file opening and JavaScript-disabled browsing still support standalone case-study links.

## Updating the Portfolio

| What to update | Where to edit |
| --- | --- |
| Profile, experience, skills and leadership | `index.html` |
| Featured projects | `.project-grid` in `index.html` |
| Engineering case studies | `case-studies.html` |
| Layout, colors and responsiveness | `styles.css` |
| Filters, navigation and interactions | `script.js` |
| Resume | `assets/Srishanth_Gunday_Resume.pdf` |
| Social preview | `assets/portfolio-social-card.png` |
| Search metadata | HTML metadata, `robots.txt`, `sitemap.xml` |

To add a featured project, create an `article.project-card` with a unique project fragment and space-separated `data-categories` values (`backend`, `fullstack`, `ai`). Add a matching `article.case-study` with the same fragment ID in `case-studies.html`, and link it using the card's `data-case-study` attribute and a valid standalone URL. Add the article to the case-study index.

When updating CSS or JavaScript, keep the asset version query strings in all relevant HTML files consistent. Keep resume links pointing to the existing PDF filename and test them after replacing the file.

## Deployment

The site is designed for static hosting and uses the custom domain `srishanth-porfolio.tech`.

1. Review changes on a separate branch before merging.
2. In GitHub Pages settings, select the approved production branch and the root (`/`) directory as the publishing source.
3. Preserve the existing `CNAME` file and custom domain configuration.
4. Verify HTTPS, canonical URLs, the sitemap and public asset links after deployment.

No build command is required.

## Verification Checklist

Before publishing changes, verify:

- [ ] Desktop, tablet and mobile layouts.
- [ ] Navigation, project filters and case-study dialogs.
- [ ] Standalone case-study links and keyboard navigation.
- [ ] Resume and certificate links.
- [ ] External project and social links.
- [ ] Contact form validation and email-draft behavior.
- [ ] Browser console and missing assets.
- [ ] SEO metadata, sitemap and HTTPS.

Project metrics shown in the portfolio should be supported by the relevant project documentation. Local tests and simulated workloads must not be presented as production traffic.

## Contact

- **Portfolio:** [srishanth-porfolio.tech](https://srishanth-porfolio.tech/)
- **GitHub:** [Srishanth24](https://github.com/Srishanth24)
- **LinkedIn:** [Srishanth Gunday](https://linkedin.com/in/srishanth-gunday)
- **Email:** [gundaysrishanth@gmail.com](mailto:gundaysrishanth@gmail.com)

---

Designed and maintained by **Srishanth Gunday**.
