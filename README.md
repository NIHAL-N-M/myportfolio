# Nihal N Maganur — Portfolio

Personal portfolio website showcasing applied AI engineering projects, peer-reviewed research, industry experience, and primary documents. Built as a fast, zero-dependency static site with a minimal Swiss editorial monochrome design.

**Live Site:** [nihalmaganur.netlify.app](https://nihalmaganur.netlify.app)

---

## Sections

- **Hero** — Introduction, quick links, and highlights (Scopus Q2 publication, NewGen IEDC grant, industry internships, 11 awards).
- **01 / Selected Work** — Full-width case study plates with interactive screenshot switchers, full-screen lightbox viewer, architecture summaries, and metric ledgers.
- **02 / Research** — Published EJPRD (2026) paper with an inline SVG benchmark chart, comparison table, PDF manuscript, and DOI link.
- **03 / Experience** — Industry internships (*Clavrit*, *SafeCloak*) and venture leadership (*FraudLens Technologies LLP*, DPIIT `DIPP250295`).
- **04 / Education & Honours** — Academic background, technical toolkit, and a filterable table of 11 competition awards (*All*, *National*, *State & Campus*).
- **05 / Documents** — Direct links to CV, 28-page Academic Achievements Booklet, published journal paper, and DPIIT recognition certificate.
- **06 / Contact** — Email with one-click copy and toast feedback, GitHub, and LinkedIn.

---

## Featured Projects

### 1. SentinelVision
**Repository:** [NIHAL-N-M/Criminal_Face_Detection_App](https://github.com/NIHAL-N-M/Criminal_Face_Detection_App) · **Brochure:** [PDF](assets/docs/SentinelVision_Brochure.pdf)

Self-hosted biometric identification and optical surveillance platform combining `dlib` ResNet-34 128-D embeddings, OpenCV HOG detection, Django/DRF, and Leaflet.js + Esri ArcGIS movement trails.

- `77.7 ms` frame match · `128-D` ResNet-34 · `0.002 ms` cached lookup · `0.35–0.70` tolerance
- 2nd Place — National AI Product Pitching, GM University (2026)

![SentinelVision Command Center](assets/projects/sv-command-center.png)

### 2. Gmail Spam Detector (`v2.8.1`)
**Repository:** [NIHAL-N-M/Gmail-Spam-Detector](https://github.com/NIHAL-N-M/Gmail-Spam-Detector) · **Brochure:** [PDF](assets/docs/Gmail_Spam_Detector_Brochure.pdf)

Local-first Chrome MV3 extension fusing a fine-tuned DistilBERT model on FastAPI with SPF/DKIM/DMARC inspection, URL threat correlation, Message-ID caching, and a local feedback console with zero cloud uploads of email bodies.

- `96.67%` accuracy · `97.73%` recall · `99.30%` ROC-AUC · `96.70%` F1-score (1,320 held-out emails)

![Gmail Spam Detector Popup Console](assets/projects/gsd-extension-popup.png)

---

## Publication

**Explainable and Efficient AI-Based Speech Assessment for Prosthodontic Rehabilitation Using Lightweight Sequential Models**  
Chetan K R & Nihal N Maganur — *European Journal of Prosthodontics and Restorative Dentistry* (Scopus Q2), Vol. 34(5s), pp. 125–141 (2026)

- [Read Paper (PDF)](assets/docs/EJPRD_2026_Speech_Assessment_Paper.pdf) · [DOI: 10.1922/ejprd.v34i5s.1686](https://doi.org/10.1922/ejprd.v34i5s.1686)

---

## Design & Tech Stack

- **HTML5 / CSS3 / Vanilla JavaScript** — zero build step, zero runtime frameworks or packages
- **Typography:** `Inter` (OpenType alternates `cv02`, `cv03`, `cv04`, `cv11`) & `JetBrains Mono` for tabular numerals and metadata
- **Features:** 12-column responsive Swiss grid, scroll progress hairline, active-section nav tracking, smooth screenshot gallery tabs, keyboard-accessible image lightbox (`ArrowLeft`, `ArrowRight`, `Escape`), honours filter tabs, one-click email copy, and `prefers-reduced-motion` support

---

## Project Structure

```text
.
├── index.html                           # Page markup and semantic sections
├── style.css                            # Editorial monochrome design system & responsive grid
├── script.js                            # Gallery tabs, lightbox, filters, scroll & copy logic
├── assets/
│   ├── profile-pic.jpg                  # Hero portrait
│   ├── projects/                        # Cropped SentinelVision & Gmail Spam Detector UI plates
│   │   ├── sv-command-center.png
│   │   ├── sv-live-surveillance.png
│   │   ├── sv-criminal-registry.png
│   │   ├── sv-geo-tracking.png
│   │   ├── gsd-extension-popup.png
│   │   ├── gsd-inbox-badges.png
│   │   ├── gsd-promo-banner.png
│   │   └── gsd-ham-banner.png
│   └── docs/                            # Primary PDFs linked from the portfolio
│       ├── Nihal_N_Maganur_CV.pdf
│       ├── Nihal_N_Maganur_Achievements_Booklet.pdf
│       ├── EJPRD_2026_Speech_Assessment_Paper.pdf
│       ├── DPIIT_FraudLens_Certificate.pdf
│       ├── SentinelVision_Brochure.pdf
│       └── Gmail_Spam_Detector_Brochure.pdf
└── README.md
```

---

## Run Locally

No installation or build step is required. Serve the root directory with any static HTTP server:

```bash
python3 -m http.server 5500 --bind 127.0.0.1
```

Then open [http://127.0.0.1:5500/](http://127.0.0.1:5500/) in your browser.

---

## Deployment

Deployed directly from the `main` branch via Netlify as a static site (no build command; publish directory: `.`).

---

## Contact

- **Email:** [nihalmagnur@gmail.com](mailto:nihalmagnur@gmail.com)
- **GitHub:** [github.com/NIHAL-N-M](https://github.com/NIHAL-N-M)
- **LinkedIn:** [linkedin.com/in/nihal-maganur-23b73a295](https://www.linkedin.com/in/nihal-maganur-23b73a295)
