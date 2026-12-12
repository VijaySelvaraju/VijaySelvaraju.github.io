# Portfolio setup

Use Node.js 24 and npm. From the repository root, run `npm ci` followed by
`npm run dev`. Open the local address printed by Next.js.

## Content

- Edit the bio, contact details, timeline, community and favorites in `app/data.ts`.
- Edit books, ratings, tags and highlights in `app/bookshelf/books.ts`. Put covers in `public/images/books/`. Keep private reading exports outside the public directory.
- The homepage uses the photo in `ABOUT.photo`. When replacing it, update the description and the small square copy at `public/images/avatar.png` used for the header and browser icon.

## GitHub Pages

Run these checks before publishing.

```sh
npm run lint
npm run typecheck
npm run build:pages
npm run check:pages
```

The Pages build writes a static site to `out/`. Pushes to `main` run the same
checks before deployment. If the public domain changes, update the default
URL in `app/site.ts` or set `NEXT_PUBLIC_SITE_URL` during the build. Configure
the custom domain separately in GitHub Pages and DNS.
