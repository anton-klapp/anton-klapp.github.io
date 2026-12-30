# Anton Klapp's website

A personal hobby site: a place for playful things Anton builds with AI, mostly around making learning fun, and whatever else catches their curiosity. It is a home for projects, not a consultancy page.

Built with Astro. No database, no paid services. Every push to `main` publishes the site through GitHub Pages.

## Adding things

Copy a file from `templates/` and fill it in. The page, homepage card and menu item appear by themselves. A section with nothing in it is hidden, including from the menu.

| To add | Copy | To |
|---|---|---|
| A project | `templates/project.md` | `src/content/projects/name.md` |
| A piece of writing | `templates/insight.md` | `src/content/insights/name.md` |
| A tool Anton likes | `templates/tool.md` | `src/content/tools/name.md` |

- **A web game:** put its built files in `public/play/name/` with an `index.html` that uses relative paths, then set `play: /play/name/index.html`. It runs in a frame on the project page with a full screen button.
- **Not finished yet:** set `ready: false` and `status: Almost ready`. It shows on the homepage without a page or link. Remove both when it is done.
- **Lives on another website:** set `link:` instead of `play:`.
- **Keep it at the top:** `featured: true`. Otherwise the newest comes first.
- The headings in a project are suggestions. Leave out what does not fit.

The first project, `first-game.md`, is a placeholder until the game is finished.

## Words

Everything on every page is in `src/site.ts`. UK English, short and plain, first person. Do not announce things that are not there yet. Do not write personal claims Anton has not made. Never include client or employer information.

## Look

- White, near-black and blue. Orange (`--marble`) is only for the marble and the status dot.
- All sizes come from the type scale at the top of `src/styles/site.css`. Do not add one-off sizes.
- Run titles and summaries through `tidy()` in `src/text.ts`: it prevents a lone word on the last line.
- No cartoons, icons in circles, gradients or stock photos.
- The logo is artwork in `src/components/Logo.astro`. Do not retype it in a font.

### A new picture

Each project gets its own paper landscape. Try several `seed` values small, then make the final one large:

```bash
node tools/landscape.cjs '{"seed":12,"pal":"night","b":[0.5,0.5,0.12],"w":420,"h":280,"span":560,"r":17}' /tmp/try.png
node tools/landscape.cjs '{"seed":12,"pal":"night","b":[0.5,0.5,0.12],"w":1800,"h":1200,"span":560,"r":17,"spp":25}' /tmp/final.png
node tools/finish.mjs /tmp/final.png src/assets/images/name.jpg
```

`pal` is `blue`, `night` or `white`; `b` is where to look for a flat spot for the marble. A screenshot of the project works as well, in 3:2.

## Before publishing

`npm run build` must pass. Then check 375 px and 1440 px wide: no sideways scrolling, no lone words, nothing cut off.

## Changing the address

The site uses whatever address GitHub Pages has. To move to `www.antonklapp.com`: buy the domain, add it under the repository's Settings, Pages, Custom domain, point the DNS as GitHub describes, tick Enforce HTTPS and run the workflow once more. No code changes.
