# AGENTS.md: presentations

adam's talks. Each folder in `decks/` is one talk, written in `slides.md` and built with Marp. [README.md](README.md) has the commands and the Marp conventions.

## Rules

1. **Merging publishes.** GitHub Pages serves `main` from the repository root, at <https://blog.abcdevelopment.co.uk/presentations/>. Every committed file is public.
2. **Edit the source, commit the build.** `slides.md` is the source. `npm run build` writes each deck's `index.html`, its `cover-*.jpg` pictures for the index page, the root `index.html` and the table in `README.md`. Commit them together, or the `check` workflow fails.
3. **Keep every deck** unless adam asks for one to go. adam wants old talks kept. The originals from before the move to Marp are on the `archive` branch.
4. **Old decks are a record.** Fix spelling and broken slides. Ask adam before changing what a talk says, and leave dated facts as they were.
5. **Working files go in `./tmp/`**, which git ignores.

## Working on a deck

Follow [`.claude/skills/deck/SKILL.md`](.claude/skills/deck/SKILL.md) to add, edit or fix a talk. In Claude Code that is `/deck`.

### Shared slides

Every deck has the same introduction as its second slide, and the same thank you picture straight after Q&A. Both are in [`templates/slides.md`](templates/slides.md). To change one, change it there and in every deck. Anything about adam that belongs to one talk goes in that slide's speaker notes.

## Voice

This is for slide text, speaker notes and the `description` on the index page. It comes from the Voice section of [`AGENTS.md` in abuxton/abuxton.github.io](https://github.com/abuxton/abuxton.github.io/blob/main/AGENTS.md), which adam keeps. If the two differ, that one wins.

Write as adam from the first draft: **Northern, English (UK), humorous and slightly self-deprecating.**

- UK spelling and natural, modern Northern English: contractions, everyday British slang (kit, dodgy, bin it), short punchy fragments, plain opinions, and jokes at his own expense.
- Leave dialect out. No "nowt", "summat" or "owt".
- Only write what he said or did. If a line needs a personal detail, experience or opinion you don't have, ask or leave it out.
- Use his own words where you can, from the session or an earlier deck. A phrase he typed beats a polished one.
- Avoid the tidy, explanatory agent sound: neat colon reveals and summing-up lines.
- Read two existing decks before writing a new one, and match how they open and close.
- Ground technical points in what actually happened: what he built, what broke, how it got fixed.
- Back an opinion up, or flag it as one ("I think", "in my view").

A slide holds less than a blog post. Put the short version on the slide and the chat in the speaker notes.

Quotations, product names, code and commands stay exactly as their owners write them.

## Pull requests

- Branch from `main` and open a pull request. `main` takes no direct pushes.
- One talk or one tooling change per pull request, so decks can be reviewed on their own.
- If `index.html` or the README table conflicts, resolve `slides.md`, then run `npm run build` again.
- A Dependabot update to Marp changes the built pages, so `check` fails until you run `npm install && npm run build` on that branch and commit the result.
- The `check` job name is what branch protection requires. Renaming it blocks every merge until the rule is changed too.

## Pictures

The [licence](LICENSE) covers adam's own work only. For anyone else's picture, link or name the source on the slide or in its notes.
