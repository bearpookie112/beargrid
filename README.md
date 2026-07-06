# Beargrid

A one-page marketing site for Beargrid, a brand & digital studio. Built with plain HTML, CSS, and JavaScript — no build step, no framework, no dependencies to install.

## Structure

```
beargrid/
├── index.html    # Page markup
├── styles.css    # All styling (design tokens as CSS variables at the top)
├── script.js     # Nav toggle, smooth scroll, dynamic content, form handling
└── README.md
```

## Running locally

Just open `index.html` in a browser, or serve the folder with any static server:

```bash
npx serve .
# or
python3 -m http.server 8000
```

## Deploying

This is a static site, so it works out of the box with:
- **GitHub Pages** — push to a repo, then enable Pages in Settings → Pages, pointing at the `main` branch / root folder.
- **Netlify / Vercel** — drag-and-drop the folder or connect the repo; no build command needed.

## Notes

- Fonts: [Libre Baskerville](https://fonts.google.com/specimen/Libre+Baskerville) and [DM Sans](https://fonts.google.com/specimen/DM+Sans), loaded from Google Fonts.
- Icons: [Lucide](https://lucide.dev/) via CDN.
- The contact form currently simulates a submission client-side. Wire up `script.js`'s `initForm()` to a real endpoint (e.g. [Formspree](https://formspree.io/), [Netlify Forms](https://docs.netlify.com/forms/setup/), or your own backend) to actually receive messages.
