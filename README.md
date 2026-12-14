# Portfolio

A one-page portfolio for a computer science student. Warm paper background, serif
display type, a ruled list of projects, a toolkit section and a contact block.

## Run

```sh
bun install
bun run dev
```

Vite serves the page at `http://127.0.0.1:5197`.

## Edit your details

All text on the page comes from `src/client/content.ts`:

- `profile`: your name, role, location, links, email and the short texts.
- `projects`: title, summary, description, tags, year and link for each project.
- `skills`: the toolkit groups.

The examples in `content.ts` are already filled with real links. Change the
sentences and the links whenever your work changes. Update the title and
description in `index.html` too.

The photo is `public/portrait-cutout.webp`: the wall behind it was removed. Set
the `photo` field in `content.ts` to use another image.

Colors, type and spacing live in `src/client/style.css`. The fonts (Fraunces and
DM Sans) are installed locally, so the page needs no font network.

## Build

```sh
bun run typecheck
bun run build
```

The static site is written to `dist/`.
