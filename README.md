# Alex Lavallee's portfolio

Next.js (pages router) and Tailwind CSS site for [lavallee.one](https://lavallee.one).

- Site copy, links, and the project list live in `data/site.ts`.
- Blog posts are markdown files in `_posts/` (front matter: `title`, `date` as a millisecond timestamp).
- Star counts are fetched from the GitHub API at build time. Setting `PAT` is optional and only raises the rate limit. If the request fails, the values in `data/site.ts` are used.

## Development

```sh
yarn install
yarn dev
yarn build
```
