# Srishanth Gunday Portfolio

A static engineering portfolio for Srishanth Gunday. The site uses HTML, CSS, and JavaScript and can be served directly from the repository root.

## Run locally

```sh
python -m http.server 8000
```

Open [http://localhost:8000](http://localhost:8000). Use the local HTTP server to preview the case-study dialog. A case-study link also opens the relevant article directly when JavaScript is unavailable.

## Update content

- **Home and profile sections** live in `index.html`. Update the title, profile metadata, and structured data there when public profile details change.
- **Featured projects** use `article.project-card` elements inside `.project-grid`. Add a card with a unique project fragment and space-separated `data-categories` values drawn from `backend`, `fullstack`, and `ai`. Filter counts are computed from the visible cards.
- **Case studies** live in `case-studies.html`. Add an `article.case-study` using the same fragment ID as the card’s `data-case-study` link. Add it to the case-study index. The dialog reads that article from the static page.
- **Project evidence** belongs beside the relevant claims. Check the current source before updating technology and architecture descriptions. Include the scenario, workload, and source for any benchmark. Add screenshots from the actual product or local demo and identify the environment.
- **Resume** links all use `assets/Srishanth_Gunday_Resume.pdf`. Replace that file in place with the approved PDF. Test the hero’s browser view and the navigation and contact downloads.
- **Certifications** link to PDF files under `assets/`.
- **Social sharing** uses `assets/portfolio-social-card.png` (1200 × 630). When updating the card, keep the Open Graph and Twitter image URLs and alt text in `index.html` in sync.
- **Typography** is served locally from `assets/fonts/`. The original font families and their SIL Open Font License notices are included.

## Deploy

Review the changes on `portfolio-modernization` and merge only after approval. In GitHub Pages, publish from the approved production branch with the source set to the root folder. Keep `CNAME` and the existing custom domain. There is no build step. After publishing, open the home page and a case-study fragment on the custom domain, verify both PDF downloads, and confirm the expected canonical URLs, sitemap, and HTTPS.

If the stylesheet or script changes, update its version query string in every HTML file that loads it. If no email handler is installed, visitors can use the displayed email address directly. The contact form creates a draft in the visitor’s email app. It does not transmit or store submissions on the site.
