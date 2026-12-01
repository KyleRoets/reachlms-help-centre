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
| `img/` | Screenshots, ReachLMS logos and feature images |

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
