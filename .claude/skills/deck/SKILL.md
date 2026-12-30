---
name: deck
description: Add, edit or fix a talk in decks/. Use for a new presentation, changed slides, or a slide that looks wrong.
---

# Work on a deck

Read `AGENTS.md` first for the rules and the voice.

1. **Set up.** Run `npm ci` if `node_modules` is missing.
2. **Find the source.** For a new talk, run `npm run new -- <folder-name> "<Title>"`. Get the audience, the length and the points from the request. If one is missing, make a choice and say what you chose. For an existing talk, read the whole `slides.md`, notes included, before changing any of it.
3. **Write.** One idea per slide. Pictures go in the deck's `_images/`, or `assets/_shared/_images/` if a second deck uses them. A new talk keeps `status: draft` until adam says it is ready, then lose the line.
4. **Build.** Run `npm run lint` and `npm run build`. Both must pass. The build stops on a missing picture or front matter.
5. **Look at it.** Run `npm run shots -- <folder-name>` and open the picture of every slide you changed. Done means no text runs off the slide or under a picture, and every picture loads. A slide that is too full gets split, or gets `<!-- _class: dense -->`.
6. **Commit** `slides.md`, the pictures and everything the build wrote. After that, `npm run build` must leave `git status` clean.
7. **Open a pull request.** Name the slides that changed, so adam can go straight to them.
