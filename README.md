# World Explorer Academy

A playful, learning-first geography experience for curious kids.

## Current MVP
- Country and flag discovery cards with short learning facts.
- Multiple-choice flag recognition practice.
- Review mode for questions answered incorrectly.
- Stars and learning progress saved locally in the current browser.
- Responsive layout for desktop and mobile, with reduced-motion support.

## Run locally
Open `index.html` in a modern browser.

## Publish
The GitHub Actions workflow in `.github/workflows/deploy.yml` publishes the static site to GitHub Pages after pushes to `main`. In repository Settings → Pages, select **GitHub Actions** as the build and deployment source if it is not already selected.

Progress is currently stored only in the browser using local storage. There are no accounts, cloud sync, or backend services in this MVP.

<!-- Trigger a clean GitHub Pages deployment after the previous run produced duplicate artifacts. -->
