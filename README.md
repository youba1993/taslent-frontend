# Taslent

Website of the village of Taslent (Kabylie, Algeria), built with React (Create React App) and hosted on Netlify.

## Getting started

Requires Node.js 18 or later.

```bash
npm install
npm start
```

The site opens at <http://localhost:3000>.

| Command                 | Purpose                                                    |
| ----------------------- | ---------------------------------------------------------- |
| `npm start`             | Development server                                         |
| `npm test`              | Tests in watch mode (`CI=true` to run once)                |
| `npm run build`         | Production build in `build/`                               |
| `npm run format`        | Format the source code with Prettier                       |
| `npm run test:firebase` | Security tests, in the Firestore emulator (needs Java 11+) |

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
    news/          News published from the dashboard
  admin/           Dashboard (/admin); sections.js lists what can be edited
  hooks/           useContent: published content of a section, or the built-in one
  services/        Firebase and ImageKit access
  utils/           Small helpers
  data/            Built-in content (texts, photo addresses, links)
netlify/functions/ upload-auth: lets admins upload photos without exposing the ImageKit key
firestore.rules    Who can read and publish the content
tests/             Security tests of the rules and of the upload function
```

## Dashboard

Admins edit the news, gallery, projects, traditions, clubs, associations, links and banners at
`/admin`, after signing in with Google. See [docs/dashboard-setup.md](docs/dashboard-setup.md).

To work on it locally, copy `.env.example` to `.env.local` and run `npx netlify dev`, which also
serves the upload function.

## Good to know

- **Contact form:** Netlify Forms reads the static HTML at deploy time. When a field changes in
  `src/components/contact/ContactForm.js`, make the same change in the hidden form of `public/index.html`.
- **Photos** are hosted on ImageKit; the files in `src/data` only hold their addresses.
- **Deployment:** Netlify publishes `main` and builds a preview for each pull request.
