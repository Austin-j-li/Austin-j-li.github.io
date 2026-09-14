# Austin Li — academic website

Static HTML, CSS, and a small navigation enhancement. GitLab Pages publishes
the default branch to https://austin-li.gitlab.io/.

## Preview

From this directory:

```sh
python -m http.server 8768 --bind 127.0.0.1
```

Open http://127.0.0.1:8768/. No package installation or build step is needed.

## Editing

- `index.html`: biography, research, experience, code, teaching, CV and contact.
- `assets/site.css`: typography, colours, responsive layout, focus and print styles.
- `assets/site.js`: current-section indicator in the navigation. All links and
  the native abstract disclosure also work without JavaScript.
- `cv/`: the two downloadable CVs; preserve their existing filenames.
- `headshot.jpg`: the existing portrait.
- `404.html`: missing-page destination with a route back to the homepage.

The full paper abstract and original research descriptions are retained.
Review research wording against the manuscript before changing claims.

Fonts are self-hosted Newsreader and Source Sans 3, distributed under the
SIL Open Font License. Their licenses are in `assets/fonts/`. There are no
analytics, cookies, external font requests, frameworks, or runtime dependencies.

## Release checks

Check desktop and phone layouts, keyboard navigation and abstract expansion,
the two CV links, paper/appendix links, and the custom 404 page. Run
`node --check assets/site.js` and `git diff --check` before committing.

`.gitlab-ci.yml` copies only the public website files to the Pages artifact.
After deployment, verify the live HTML and assets, not only the pipeline status.
