# Anton Klapp's website

"Learning with AI": a professional, playful place where visitors can see and try what Anton makes with AI. The front page is about the things, not about Anton. Who Anton is comes last: "About me" (`About.astro`) is a dark navy section with the photo and the white logo. It closes the front page and is also its own page. Its words are in `src/site.ts`. It is the only dark section, so it stands apart. Never name Anton's employer or clients.

Built with Astro. No database, no paid services. The code is on GitHub, and every push to `main` publishes it at https://anton-klapp.pages.dev through Cloudflare Pages. The old address, anton-klapp.github.io, only forwards visitors.

## How it fits together

- **Menu bar** (`Header.astro`): on every page, built from the areas list. On the front page its links scroll, elsewhere they open the area page. On phones they sit behind "Menu".
- **Front page** (`Story.astro`): the text scrolls on the left, and one set of marbles on the right rebuilds itself into a figure for each area. On phones the figure stays at the top. An area shows its three newest things.
- **Area page** (`/games/`, `Split.astro`): everything in that area, newest first. An empty area shows one line that only says "Soon".
- **Project page** (`/games/name/`): the game, tool or text itself.

The areas and every word on the front page are in `src/site.ts`. To add, rename, reorder or remove an area, edit that list. An area needs one sentence and a `figure`; the scrolling follows by itself.

## Adding something

Copy `templates/work.md` to `src/content/work/name.md` and fill it in. The file name becomes the address. The list, label and page follow by themselves.

- **`area`** is one of the ids in `src/site.ts`.
- **A web game or tool:** put its built files in `public/play/name/` with an `index.html` that uses relative paths, then set `play: /play/name/index.html`. With an `image`, that picture is the cover and nothing loads until someone presses Play. On phones Play opens the game as its own page, so a frame never traps scrolling.
- **A piece of writing:** leave out `play` and write the text.
- **Lives on another website:** set `link:`. No page is made.
- **Not finished yet:** set `ready: false`. It is listed last, without a page, as "Soon". Remove it when it is done.
- **Picture:** `image: ../../assets/images/name.jpg` with an `imageAlt`. 3:2 works best.
- The headings in the template are suggestions.

### Castaway Island

- The game lives in its own private project, `~/Projects/castaway-island`. Read `WEBSITE_HANDOVER.md` there. Change nothing in it, and never copy anything but the contents of its `dist/`: this repository is public.
- The game's own chat publishes new versions straight to this repository (only `public/play/castaway-island/`). So run `git pull --rebase` before starting and before pushing, and never force a push.
- The opening scene always plays in full (about 11 seconds), so wait for it before testing.
- Do not spoil the story in texts or pictures: nothing beyond washing up on a palm island. The later chapters are a surprise in the game.
- Keep the game's text a relaxed introduction: no tech words and nothing practical (browser, saving, controls, length, chapters).
- The personal parts of the page are Anton's to write. Ask, do not invent.
- Players' progress belongs to the web address, so a move to another address resets it.

## Words

Short, for visitors who know nothing about the site. UK English, plain and confident, about what something is or lets you do. One sentence per area. Outside "About me", do not introduce Anton. Do not sound like a beginner. Do not invite people to get in touch: that is not what the site is for. The LinkedIn link is enough. Never include client or employer information.

## Look

- White (`--paper`), near-black and calm blues. Anton saw a warm off-white and chose white. No bright accent colour.
- All sizes come from the type scale at the top of `src/styles/site.css`. Do not add one-off sizes.
- Run titles and summaries through `tidy()` in `src/text.ts`: it prevents a lone word on the last line.
- No cartoons, icons in circles, gradients or stock photos.
- The logo is artwork in `src/components/Logo.astro`. Do not retype it in a font.

### The figures

They must never make scrolling lag. `Figure.astro` paints each marble once and reuses the picture, and rests while out of sight. After a change, measure frames per second while scrolling on a large, sharp screen: it should stay at 60.

`src/figure.ts` holds them all: network (AI), cube (games, a puzzle cube that twists), brain (learning), abacus, gears, page, helix and marble. A figure is a list of marbles and lines in 3D, so a new one is a short function plus a name in `figures`. Choose things that really are points joined by lines, such as a network, a molecule, a grid or a brain. Everyday objects covered in marbles look forced. Lines always run from marble to marble, never around them: that is the common thread. All of them share the style of the network and the DNA: light marbles, thin pale lines between them and air inside. The four on the site share one recipe, written at the top of `network` in `src/figure.ts`: navy, blue and sky marbles of about .08, links of one thickness (`link`), small sparks along them (`spark`), about 2.1 to 2.5 tall. Follow it for new ones, but it is a guide and not a hard limit: never giant marbles that look clumsy. Each must mean something for its area and be recognisable at once. Science stays one small nod, last in the list: the site is about tech, AI, learning and play.

## Before publishing

`npm run build` must pass. Then check 375 px and 1440 px wide: no sideways scrolling, no lone words, nothing cut off. Show Anton a preview and publish only when they say yes.

## Changing the address

To move to `www.antonklapp.com`: buy the domain, add it in Cloudflare under the Pages project, Custom domains, then change `address` in `astro.config.mjs` and `NEW` in `.github/workflows/deploy.yml`, and push. Warn Anton first: progress in the games belongs to the address, so players start over.

## Small logo

The full "Anton Klapp" wordmark is the main logo. The small AK mark (K in front of the A, a fine gap between them) is used only where the wordmark does not fit: `public/favicon.svg` (bolder, wider gap, for 16 points) and `public/apple-touch-icon.png`. When an icon changes, raise the `?v=` number in `src/layouts/Base.astro`, or browsers keep showing the old one.
