# Presentations

Each folder in [`decks`](decks) is one presentation: a `slides.md` you can read here, present as slides, or open as a web page. The published index is [`index.html`](index.html).

<!-- decks: npm run build writes this table -->

| Deck | Slides |
| --- | --- |
| Automating, Configuring and Managing Security | [markdown](decks/puppetizing_security/slides.md) |
| Chicken or the Eggs | [markdown](decks/cote/slides.md) |
| Complementary, not Competitive | [markdown](decks/comp/slides.md) |
| DevOps Distilled | [markdown](decks/devops_distilled/slides.md) |
| Roles-First Implementation | [markdown](decks/roleplay/slides.md) |
| Terraform with Compliments | [markdown](decks/terraform-with-compliments/slides.md) |
| Three Days of Change | [markdown](decks/3daysofchange/slides.md) |

<!-- /decks -->

## Presenting

Open a deck's `index.html` in a browser. Arrow keys move, `f` is full screen and `p` opens the presenter view with speaker notes.

## Writing

The slides use [Marp](https://marp.app): `---` starts a new slide, and an HTML comment is a speaker note. You need Node 22 or later.

```bash
npm install
npm run new -- my-talk "My Talk"        # start a deck from templates/slides.md
npm start                               # preview at http://localhost:8080, reloads as you type
npm run build                           # rebuild every deck, the index page and the table above
npm run lint                            # check the markdown
npm run shots -- my-talk                # a picture of each slide, in tmp/shots (needs Chrome or Edge)
npm run pdf -- decks/my-talk/slides.md  # export a PDF (needs Chrome, Edge or Firefox)
npm run pptx -- decks/my-talk/slides.md # export a PowerPoint
```

Things worth knowing:

- `title` and `description` at the top of `slides.md` appear on the index page, beside a picture of the title slide. `status` sets the banner across its corner: `draft`, `live` or `archived`. Leave it out and the talk is live.
- `header` is the talk's month and year, such as `"April 2014"`. It shows at the bottom right of every slide and on the index page. `npm run new` fills in the current month.
- The build takes those pictures again when a title slide or the theme changes, which needs Chrome. The index page's look is in [`assets/index.css`](assets/index.css), and its menu is a copy of the blog's in [`scripts/index-page.mjs`](scripts/index-page.mjs).
- Write lists with `-`. Marp reveals lists written with `*` one item at a time.
- `![bg right:45% fit](_images/picture.png)` puts a picture beside the text.
- `<!-- _class: lead -->` is for title slides, `dense` for slides with a lot of text, and `columns` for text beside code.
- The look is in [`themes/abuxton.css`](themes/abuxton.css), and matches the [blog](https://blog.abcdevelopment.co.uk). The Marp extension for VS Code previews slides with it.
- Slides follow your device, so a laptop in dark mode presents dark slides. To always present light ones, change `color-scheme` in the theme to `light`.

## Publishing

GitHub Pages serves the `main` branch as it is, so run `npm run build` and commit the HTML along with the markdown. The `check` workflow fails if you forget.

## Contributing

See [CONTRIBUTING.md](CONTRIBUTING.md). Coding agents start at [AGENTS.md](AGENTS.md).

## Licence

The words, theme and scripts are released into the public domain under the [Unlicense](LICENSE). That doesn't cover other people's work shown in the decks, such as xkcd comics, photographs, logos and vendor diagrams. Those belong to their owners, on their own terms. The fonts in [`assets/fonts`](assets/fonts), Lato and Source Sans 3, are under the SIL Open Font License, which is kept beside them.
