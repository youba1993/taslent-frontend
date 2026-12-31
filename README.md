# Taslent

Website of the village of Taslent (Kabylie, Algeria), built with React (Create React App) and hosted on Netlify.

## Getting started

Requires Node.js 18 or later.

```bash
npm install
npm start
```

The site opens at <http://localhost:3000>.

| Command          | Purpose                                      |
| ---------------- | -------------------------------------------- |
| `npm start`      | Development server                           |
| `npm test`       | Tests in watch mode (`CI=true` to run once)  |
| `npm run build`  | Production build in `build/`                 |
| `npm run format` | Format the source code with Prettier         |

## Project structure

```text
public/            HTML template (with the static copy of the contact form) and redirects
src/
  App.js           URLs of the site
  pages/           One component per page
  components/
    layout/        Menu, footer and frame shared by all pages
    common/        Banner, cards and slider reused across pages
    home/ village/ localLife/ contact/   Sections specific to one page
  data/            Content shown on the pages (texts, photo addresses, links)
```

## Good to know

- **Contact form:** Netlify Forms reads the static HTML at deploy time. When a field changes in
  `src/components/contact/ContactForm.js`, make the same change in the hidden form of `public/index.html`.
- **Photos** are hosted on ImageKit; the files in `src/data` only hold their addresses.
- **Deployment:** Netlify publishes `main` and builds a preview for each pull request.
