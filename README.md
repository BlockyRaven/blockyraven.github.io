# BlockyRaven — studio site

Static site for BlockyRaven: the studio landing page, Clawpon, the voxel assets on itch.io, and the
pages Google Play needs (privacy policy, terms, data deletion, support). English at `/`, Spanish at `/es/`.

## Edit

- Emails, links, the Play Store URL and the legal date: `src/site.config.ts`.
- Home page text in both languages: `src/i18n.ts`.
- Legal pages: `src/pages/*.astro` (English) and `src/pages/es/*.astro` (Spanish).
- Images: `src/assets/` (Astro converts them to WebP when it builds).

## Run

```sh
npm install
npm run dev      # http://localhost:4321
npm run build    # static site in dist/
```

## Publish on GitHub Pages

1. Push this folder to a GitHub repository (branch `main`).
2. In the repository: Settings → Pages → Source: **GitHub Actions**.
3. Every push to `main` builds and publishes. The workflow sets the base path by itself:
   a repo named `<user>.github.io` publishes at the root, any other repo at `/<repo>/`.
   For a custom domain, add `public/CNAME` with the domain.

The URLs to give Google Play Console:

- Privacy policy: `<site>/privacy/`
- Account/data deletion: `<site>/delete-data/`

## Design skills

`.claude/skills/` holds the skills the page was designed with: `impeccable` (Paul Bakaus, Apache-2.0),
`taste-skill` (Leonxlnx, MIT), and `emil-design-eng` + `animate` (Emil Kowalski). Each folder keeps its
licence.
