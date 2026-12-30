# Presentations

Each folder in [`decks`](decks) is one presentation: a `slides.md` you can read here, present as slides, or open as a web page. The published index is [`index.html`](index.html).

| Deck | Slides |
| --- | --- |
| Automating, Configuring and Managing Security | [markdown](decks/puppetizing_security/slides.md) |
| Chicken or the Eggs | [markdown](decks/cote/slides.md) |
| Complementary, not Competitive | [markdown](decks/comp/slides.md) |
| DevOps Distilled | [markdown](decks/devops_distilled/slides.md) |
| Roles-First Implementation | [markdown](decks/roleplay/slides.md) |
| Terraform with Compliments | [markdown](decks/terraform-with-compliments/slides.md) |
| Terraform with Configuration Management (draft) | [markdown](decks/terraform-cfgmgmt/slides.md) |
| Three Days of Change | [markdown](decks/3daysofchange/slides.md) |

## Presenting

Open a deck's `index.html` in a browser. Arrow keys move, `f` is full screen and `p` opens the presenter view with speaker notes.

## Writing

The slides use [Marp](https://marp.app): `---` starts a new slide, and an HTML comment is a speaker note. You need Node 22 or later.

```bash
npm install
npm run new -- my-talk "My Talk"        # start a deck from templates/slides.md
npm start                               # preview at http://localhost:8080, reloads as you type
npm run build                           # rebuild every deck and the index page
npm run lint                            # check the markdown
npm run pdf -- decks/my-talk/slides.md  # export a PDF (needs Chrome, Edge or Firefox)
npm run pptx -- decks/my-talk/slides.md # export a PowerPoint
```

Things worth knowing:

- `title` and `description` at the top of `slides.md` appear on the index page. `draft: true` adds a draft label.
- Write lists with `-`. Marp reveals lists written with `*` one item at a time.
- `![bg right:45% fit](_images/picture.png)` puts a picture beside the text.
- `<!-- _class: lead -->` is for title slides, `dense` for slides with a lot of text, and `columns` for text beside code.
- The look is in [`themes/abuxton.css`](themes/abuxton.css). The Marp extension for VS Code previews slides with it.

## Publishing

GitHub Pages serves the `main` branch as it is, so run `npm run build` and commit the HTML along with the markdown. The `check` workflow fails if you forget.
