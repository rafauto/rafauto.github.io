# rafauto.github.io

Personal portfolio of **Rafaela Uto**: Product Owner for digital products, data and generative AI, production engineer, MSc and PhD candidate at PUCPR.

Live site: https://rafauto.github.io

## What's inside

| Page | Content |
|---|---|
| `index.html` | Home: results, three featured projects, how I work, experience, recommendations, three featured talks, education, contact |
| `projetos.html` | All projects: personal projects you can try and projects delivered at companies |
| `palestras.html` | All talks, panels, judging and research, grouped by type |
| `assets/cv/` | Downloadable CV (PDF, Portuguese) |

The site is available in **Portuguese, English, Spanish and Japanese**. Portuguese text lives in the HTML; the other languages are in `assets/i18n.js`, keyed by the `data-i18n`, `data-i18n-aria` and `data-i18n-alt` attributes.

## Stack

Plain HTML, CSS and JavaScript, with no build step, published with GitHub Pages.

- **Fonts:** Unbounded (display), Alegreya Sans (text), Permanent Marker (handwritten notes), Noto Sans JP and Yomogi for Japanese.
- **Palette "sumi & shu":** night ink `#0D0B22`, indigo `#28264B`, crimson `#DF0139`, violet `#6700A3`, rose `#FF4D73`, lilac `#B57BFF`, periwinkle `#959EC9`.
- **Interaction:** hover effects only on devices with a mouse, scroll reveal, cursor spotlight and hero tilt. Everything turns off with the "reduce motion" setting, and nothing depends on hover to be read.
- **Accessibility:** keyboard focus on every control, alt text in all languages, pause control for demo videos, WCAG AA contrast.

## Editing

- **Talks:** edit the `TALKS` array in `assets/script.js`. Use `featured: 1`–`3` to show a talk on the home page and `cat` to group it (`talks`, `research`, `panels`, `leadership`).
- **Text:** change the Portuguese in the HTML and the same key in `assets/i18n.js`.
- **Preview locally:** open `index.html` in a browser, or run `python3 -m http.server` and visit `http://localhost:8000`.

## Notes

Company logos are shown in their original colours as organizations I have delivered projects for or worked with. For confidentiality, the case studies never say which project was done for which company.

© Rafaela Uto
