# Anton Klapp's website

"Learning with AI": a professional, playful place where visitors can see and try what Anton makes with AI. It is about the things, not about Anton, so there is no About section and no "this is me".

Built with Astro. No database, no paid services. Every push to `main` publishes the site through GitHub Pages.

## How it fits together

- **Front page** (`Story.astro`): the text scrolls on the left, and each area's picture slides in over the last one on the right. On phones the picture stays at the top. An area shows its three newest things.
- **Area page** (`/games/`, `Split.astro`): everything in that area, newest first. An empty area says "Soon".
- **Project page** (`/games/name/`): the game, tool or text itself.

The areas and every word on the front page are in `src/site.ts`. To add, rename, reorder or remove an area, edit that list. An area needs one sentence and a picture; the scrolling follows by itself.

## Adding something

Copy `templates/work.md` to `src/content/work/name.md` and fill it in. The file name becomes the address. The list, label and page follow by themselves.

- **`area`** is one of the ids in `src/site.ts`.
- **A web game or tool:** put its built files in `public/play/name/` with an `index.html` that uses relative paths, then set `play: /play/name/index.html`. It runs in a frame with a full screen button.
- **A piece of writing:** leave out `play` and write the text.
- **Lives on another website:** set `link:`. No page is made.
- **Not finished yet:** set `ready: false` and `status: In progress`. It is listed without a page. Remove both when it is done.
- **Picture:** `image: ../../assets/images/name.jpg` with an `imageAlt`. Without one, the area's picture is used.
- The headings in the template are suggestions.

`untitled-game.md` is a placeholder until Anton's first game is finished. Replace it then.

## Words

Short, for visitors who know nothing about the site. UK English, plain and confident, about what something is or lets you do. One sentence per area. Do not introduce Anton, and do not sound like a beginner. Never include client or employer information.

## Look

- White, near-black and calm blues. No bright accent colour.
- All sizes come from the type scale at the top of `src/styles/site.css`. Do not add one-off sizes.
- Run titles and summaries through `tidy()` in `src/text.ts`: it prevents a lone word on the last line.
- No cartoons, icons in circles, gradients or stock photos.
- The logo is artwork in `src/components/Logo.astro`. Do not retype it in a font.

### A new picture

Try several `seed` values small, then make the final one large:

```bash
node tools/landscape.cjs '{"seed":12,"pal":"deep"}' /tmp/try.png
node tools/landscape.cjs '{"seed":12,"pal":"deep","w":1200,"h":1200,"spp":16}' /tmp/final.png
node tools/finish.mjs /tmp/final.png src/assets/images/name.jpg
```

`pal` is `sky`, `deep`, `ink`, `slate` or `mist`. A screenshot of the project works as well, if it still looks good when cropped to a tall shape.

## Before publishing

`npm run build` must pass. Then check 375 px and 1440 px wide: no sideways scrolling, no lone words, nothing cut off.

## Changing the address

The site uses whatever address GitHub Pages has. To move to `www.antonklapp.com`: buy the domain, add it under the repository's Settings, Pages, Custom domain, point the DNS as GitHub describes, tick Enforce HTTPS and run the workflow once more. No code changes.
