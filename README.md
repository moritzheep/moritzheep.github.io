# moritzheep.github.io

Personal website of Moritz Heep, built with [Hugo](https://gohugo.io) and the
[Blowfish](https://blowfish.page) theme.

## Local preview

```
git clone --recurse-submodules https://github.com/moritzheep/moritzheep.github.io.git
cd moritzheep.github.io
hugo server --renderToMemory
```

Every push to `main` is built and published by GitHub Actions
(`.github/workflows/deploy.yml`).

## Where things are

| What | Where |
|---|---|
| Bio, interests and contact | `content/_index.md` |
| CV page and PDF | `content/cv.md`, `static/uploads/cv_moritz_heep.pdf` |
| Papers | `content/publication/<paper>/` with `index.md`, `cite.bib` and `featured.jpg` (3:2) |
| News | `content/event/` |
| Videos | `{{< youtube-on-click id="..." title="..." >}}`; the thumbnail is fetched at build time, `video.jpg` next to the page is the fallback |
| 3D sliders | `{{< mesh-comparison ... >}}`; shows the `featured` image until a click loads the viewer from Google |
| Imprint and privacy policy | `content/imprint.md`, `content/privacy.md` (update the latter when adding outside services) |
| Co-authors | `data/authors/` |
| Name, job title and social links | `config/_default/languages.en.toml` |
| Styling | `assets/css/custom.css`, `assets/css/schemes/emerald.css` |

## Updating Blowfish

```
cd themes/blowfish
git fetch --depth 1 origin tag <version>
git checkout <version>
```

Check that `HUGO_VERSION` in the workflow is in the range the new version supports, look
over the site locally, then commit `themes/blowfish`.
