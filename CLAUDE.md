# Brand pack: instructions for Claude

This folder is a private brand pack: a separate git repository, added to an animation project as a submodule at `brands/`. The project's own CLAUDE.md still applies; these rules are added to it.

- To make a brand here, use the project's make-brand skill.
- The rules for these brands are in [STYLE.md](STYLE.md). The template's `STYLE.md` has the rules every brand follows.
- Every scene must work in **every** brand: the template's demo brands and the ones here. Check with `npm run frames -- --scene N` (all brands by default) and look at each contact sheet, especially the stills after logo and image cues. `npm run contrast` checks every brand's colours.
- Brand code imports from the template only through `../../src/brand-api.js`, never another `src/` path. If a brand needs more from the engine, that is a change to the template's `src/brand-api.js`. When the template's `BRAND_API_VERSION` changes, update `requiresBrandApi` in `index.js` once the brands here are updated to match.
- Image and font paths must be written out in full, relative to the file: `new URL('./assets/logos/x.png', import.meta.url).href`. Never build them from a variable or template string.
- A font is added only once its licence is known to allow embedding in video and shipping with a web page. Its licence file goes beside it.
- Don't add a `package.json` here.
- This is its own repository. Never commit here, or record a new pack commit in the project, without asking. A commit here changes nothing in a project until the project records the new submodule commit. Push the pack before the project.
