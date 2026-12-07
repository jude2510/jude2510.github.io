# Jude Pereira — personal website

A small Jekyll site with no CSS or JS framework, adapted from
[veedata.github.io](https://github.com/veedata/veedata.github.io) (MIT; see `LICENSE`).

## Publishing on GitHub Pages

1. Create a public repository named **`jude2510.github.io`** and push this folder to its `main` branch.
2. The workflow in `.github/workflows/deploy.yml` builds the site and pushes the result to a `gh-pages` branch on every push to `main` (and weekly, to refresh citation counts).
3. After the first run, open **Settings → Pages** and set *Source* to **Deploy from a branch**, branch **`gh-pages`**, folder **`/ (root)`**.
4. The site is then live at <https://jude2510.github.io>.

If you use a different repository name or a custom domain, change `url` (and `baseurl` for a project site) in `_config.yml`.

## Running it locally

Everything runs through Docker; no local Ruby needed.

```bash
./.docker/run.sh            # serve with live reload → http://localhost:8080
```

Citation numbers only appear when `_data/inspire_stats.yml` exists. To see them locally:

```bash
python3 .github/scripts/fetch_inspire_stats.py --strict
```

## Where things live

| To change… | Edit |
|---|---|
| Name, tagline, research-area labels, nav, site URL | `_config.yml` |
| Home-page intro and one-line hero | `_pages/about.md` |
| The three highlight tiles on the home page | `_data/highlights.yml` |
| "What I Work On" panels on the home page | `_data/research.yml` |
| Email / LinkedIn / GitHub / Scholar / INSPIRE links | `_data/socials.yml` |
| Publications (and which appear on the home page: `selected: true`) | `_data/publications.yml` |
| News items | `_data/news.yml` |
| The CV page | `_data/cv.yml` |
| Résumé and academic CV PDFs | `assets/pdf/` (file names set in `_pages/cv.md`; the résumé is the main download) |
| Projects (one file each; `group` and `importance` set placement and order; `featured: true` puts one on the home page) | `_projects/` |
| Colours, fonts, sizes | `_sass/_tokens.scss` |

## Citation counts

`.github/scripts/fetch_inspire_stats.py` reads `inspire_author_id` from `_config.yml`, queries the public
[INSPIRE-HEP API](https://github.com/inspirehep/rest-api-doc) and writes `_data/inspire_stats.yml` (gitignored).
That file feeds the *Research Impact* card on `/publications/` and the per-paper citation badges, which are matched
by each paper's `arxiv:` ID. If INSPIRE is unreachable the build still succeeds; the card and badges are just hidden.

## Conventions worth knowing

- **Colours, fonts and sizes live only in `_sass/_tokens.scss`.** Re-theme from there.
- **Only `.container` sets a `max-width`.** Every other element fills 100% of its parent.
- **Liquid `assign` cannot evaluate a comparison.** Use a real `if`/`elsif` block (see `_includes/nav-link.liquid`).
- **Publication filters** come from each entry's `type`: `journal`, `preprint`, `proceedings`, `thesis`. A filter button only appears when at least one paper has that type.
- **News dates** show as month and year. Add `day: true` to an entry to show the full date.
- **Link previews** use `assets/img/og-card.png` (2400×1260).
