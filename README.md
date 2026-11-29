# Vijay’s portfolio

Hi, I’m Vijay. I live in Paris and work on the systems people at Danone use for learning and safety. Outside work, I run with Outrun and help organize badminton sessions.

[Visit my portfolio](https://vijayselvaraju.github.io/)

## Around the site

- [Work and education](https://vijayselvaraju.github.io/portfolio/) follows my career and studies.
- [Community](https://vijayselvaraju.github.io/community/) is where you’ll find the clubs and groups I’m part of.
- [Favorites](https://vijayselvaraju.github.io/favorites/) has the books and podcasts I recommend. My [bookshelf](https://vijayselvaraju.github.io/bookshelf/) has the full reading list, ratings, and a few passages I highlighted.

## Working on the site

The portfolio uses Next.js. From the repository root, run these commands with Node.js 22 to start the local preview.

```sh
npm ci
npm run dev
```

Open the local address printed in the terminal. The bio, timelines, social links, and favorites live in [app/data.ts](app/data.ts). The reading list and highlights live in [app/bookshelf/books.ts](app/bookshelf/books.ts), with [cover images](public/images/books/) stored alongside the site.

Pushes to `main` publish the site through the [GitHub Pages workflow](.github/workflows/pages.yml). To test the same static export locally, run `PAGES_EXPORT=1 npm run build`. The generated site is in `out/`.

## Credits

Based on [Nim by ibelick](https://github.com/ibelick/nim/tree/f797dc5f2689a5e28bd9d6d93b767e9fbbd10bec). © 2024 Nim. Built with [Motion-Primitives](https://motion-primitives.com).
