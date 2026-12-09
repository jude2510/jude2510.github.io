# Jude Pereira — personal website

Source for <https://jude2510.github.io>: a small Jekyll site with no CSS or JS framework.
The look is a trading desk: dark by default (with a light mode), one signal-green accent,
IBM Plex Sans for words and IBM Plex Mono for numbers, labels and dates.

## Publishing

Every push to `main` runs `.github/workflows/deploy.yml`, which fetches citation stats from
INSPIRE-HEP, builds the site with Jekyll and pushes the result to the `gh-pages` branch.
GitHub Pages serves that branch (Settings → Pages → Deploy from a branch → `gh-pages`, `/ (root)`).
The workflow also runs weekly so citation counts stay current.

## Running it locally

```bash
./.docker/run.sh            # serve with live reload → http://localhost:8080
python3 .github/scripts/fetch_inspire_stats.py --strict   # optional: citation numbers
```

## Where things live

| To change… | Edit |
|---|---|
| Name, summary, "Now" line, status under the photo, nav, site URL | `_config.yml` |
| Home-page intro and one-line summary (`hero:`) | `_pages/about.md` |
| The four numbers under the hero | `_data/metrics.yml` |
| Focus rows (ticker, area, question, proof points) | `_data/focus.yml` |
| Experience and education on the home page | `_data/timeline.yml` |
| Contact buttons and footer links | `_data/socials.yml` |
| Publications | `_data/publications.yml` |
| News | `_data/news.yml` |
| The CV page | `_data/cv.yml` |
| Résumé and academic CV PDFs | `assets/pdf/` (file names set in `_pages/cv.md`) |
| Projects (one file each: `group`, `importance`, `metric`, `featured: true` for the home page, `thumb:` for its tile image) | `_projects/` |
| Colours, fonts, widths | `_sass/_tokens.scss` |

Styles are split by area: `_base.scss` (type, prose, buttons, chips), `_shell.scss` (top bar,
section grid, footer), `_home.scss`, `_pages.scss` (projects, publications, CV).

## Citation counts

`.github/scripts/fetch_inspire_stats.py` reads `inspire_author_id` from `_config.yml`, queries the
public [INSPIRE-HEP API](https://github.com/inspirehep/rest-api-doc) and writes
`_data/inspire_stats.yml` (gitignored). That feeds the citation number on the home page, the
Impact section on `/publications/` and the per-paper counts, matched by each paper's `arxiv:` ID.
If INSPIRE is unreachable the build still succeeds and those numbers are simply hidden.

## Credits

Fonts: IBM Plex Sans and IBM Plex Mono (SIL Open Font License, `assets/fonts/OFL-IBM-Plex.txt`).
Some build plumbing (Docker setup, deploy workflow, head tags) originally came from
veedata.github.io under the MIT license; see `LICENSE`.
