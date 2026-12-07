# Brand pack

Your organisation's brands for the [animation template](https://github.com/hsma-tools/animation-template): their colours, fonts, logos and drawing style. **Keep this repository private.** Brand fonts, logos and guideline values usually can't be published.

The template is open and runs without a pack, in its demo brands. Add this pack to a project and its brands appear beside the demos in the preview's **Brand** menu, in `--brand`, and in `project.config.js`.

The template's guide, [Making a pack](https://hsma-tools.github.io/animation-template/guide/brands#making-a-pack), walks through all of this.

## 1. Make your copy

Click **Use this template → Create a new repository**. Choose the owner (your organisation, if colleagues will use it), give it a name, and choose **Private**.

## 2. Add it to a project

On your own computer (a GitHub Codespace can't fetch a private pack), in a project made from the animation template, ask Claude:

> Use the brand pack at `https://github.com/<organisation>/<this-repository>`.

Or do it yourself: see [Installing it](https://hsma-tools.github.io/animation-template/guide/brands#installing-it).

## 3. Make a brand

In the project, type `/make-brand` and give Claude your logo files, colours (with their names and where each is used), fonts and brand guidelines. It builds the brand in this folder, adds it to `index.js`, writes its rules into `STYLE.md` and a row in the table below, checks the contrast, and shows you stills of every scene in it.

To do it by hand, see [Make a brand](https://hsma-tools.github.io/animation-template/start/design#make-a-brand).

## 4. Save it

This pack is its own repository inside the project's `brands/` folder. Save a change here first, then record it in the project:

```sh
git -C brands add -A
git -C brands commit -m "Add <brand>"
git -C brands push
git add brands
git commit -m "Brand pack: add <brand>"
git push
```

Or ask Claude to save both. Push the pack before the project, or other copies of the project can't fetch the pack version it records.

## 5. Share it

In this repository's **Settings → Collaborators and teams**, give colleagues **Read** access. They can then add it to their own projects.

## Brands

| Name | Label | Look | Fonts | Logo |
|---|---|---|---|---|
| | | | | |

The rules for each are in [STYLE.md](STYLE.md).

## How it fits together

- `index.js` exports `brands` (name → brand) and `requiresBrandApi`, the version of the template's brand API these brands were written for. The template warns if its own version differs.
- Each brand is a folder: `index.js` (name, fonts, logos), `theme.js` (colours, fonts and other tokens, and its background surfaces), `devices.js` (how cards, headings, people and the rest are drawn), and its own fonts and images in `assets/`.
- Brand code imports from the template only through `../../src/brand-api.js`.
- There is deliberately no `package.json`: the template's own has to apply.

The files this template starts with (this README, `index.js`, `CLAUDE.md`, `STYLE.md`) are under the animation template's [MIT licence](https://github.com/hsma-tools/animation-template/blob/main/LICENSE). The brands you add, and their fonts and logos, are your organisation's, under their own terms.
