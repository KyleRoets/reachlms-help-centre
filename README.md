# ReachLMS Help Centre

Step-by-step guides for students, instructors and administrators using ReachLMS, with annotated screenshots from a ReachLMS demo course.

## What is here

| File | Purpose |
| --- | --- |
| `index.html` | The site: layout, styles, search, routing and page templates |
| `content-students.js` | Student guides (33) |
| `content-faculty.js` | Instructor guides (48) |
| `content-admins.js` | Administrator guides (26) |
| `legends.js` | Numbered callout labels for each annotated screenshot |
| `img/` | Screenshots and feature images as WebP: full size (1800px) in `img/`, 1000px in `img/m/` and 600px in `img/s/`. The browser picks the smallest size that looks sharp. |
| `_headers` | Netlify cache rules (images cached for 7 days) |
| `favicon*`, `apple-touch-icon.png` | Site icons |

It is a static site with no build step. Open `index.html` in a browser, or serve the folder with any static host (for example GitHub Pages: Settings, Pages, deploy from the `main` branch root).

## Editing a guide

Each guide is one call in a content file:

```js
S('Category', 'guide-id', 'Title', 'One-line summary', 'search keywords', () => `
${fig('image_name', 'Caption.')}
${steps(['First step.', 'Second step.'])}
`);
```

Helpers: `P`, `H` (section heading), `steps`, `ul`, `fig`, `tip`, `note`, `warn`, `ok` (result), `pre` (before you start), `applies` and `L('guide-id')` for a link to another guide.

Guides show "Last reviewed 1 December 2026". Update that date in `index.html` when guides are re-checked against the live system.

## Adding or replacing a screenshot

Save the image as WebP in all four sizes with the same file name (`img/name.webp`, `img/l/name.webp`, `img/m/name.webp`, `img/s/name.webp`), then add its width and height to `window.IMGSZ` at the end of `legends.js`. Use a new file name when replacing an image so browsers do not show a cached copy.
